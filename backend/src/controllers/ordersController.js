// src/controllers/ordersController.js
// Controlador de Pedidos e Geração de Mensagem para o WhatsApp
const db = require('../config/database');

const MAX_TOTAL_CENTS = 9999999999;
const MAX_ORDER_QUANTITY = 100;
const optionalText = (value, max) => value == null || (typeof value === 'string' && value.length <= max);

function requestedLines(items) {
  if (!Array.isArray(items) || !items.length || items.length > 100) return null;
  const numeric = value => typeof value === 'number' || (typeof value === 'string' && /^\d+$/.test(value));
  if (!items.every(item => item && typeof item === 'object' && !Array.isArray(item) &&
    numeric(item.product_id ?? item.id) && numeric(item.quantity ?? 1))) return null;
  const lines = items.map((item) => ({
    id: Number(item?.product_id ?? item?.id),
    quantity: Number(item?.quantity ?? 1),
    quotedName: typeof item?.name === 'string' ? item.name : null,
    quotedPrice: item?.price ?? item?.unit_price,
  }));
  return lines.every(({ id, quantity }) =>
    Number.isSafeInteger(id) && id > 0 && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_ORDER_QUANTITY
  ) && lines.reduce((sum, line) => sum + line.quantity, 0) <= MAX_ORDER_QUANTITY ? lines : null;
}

function priceOrder(lines, products) {
  const catalog = new Map(products.filter((p) => Number(p.is_active) === 1).map((p) => [Number(p.id), p]));
  const items = [];
  let totalCents = 0;
  for (const line of lines) {
    const product = catalog.get(line.id);
    if (!product || (line.quotedName && line.quotedName !== product.name)) return { error: 'Um produto do carrinho não está mais disponível. Remova o item e tente novamente.' };
    const cents = Math.round(Number(product.price) * 100);
    if (!Number.isSafeInteger(cents) || cents < 0) return { error: 'Não foi possível confirmar o preço de um dos produtos.' };
    if (line.quotedPrice != null && Math.round(Number(line.quotedPrice) * 100) !== cents) {
      return { error: 'O preço de um item mudou. Atualize o catálogo e confira o carrinho antes de continuar.' };
    }
    totalCents += cents * line.quantity;
    if (totalCents > MAX_TOTAL_CENTS) return { error: 'O valor do pedido excede o limite aceito.' };
    items.push({ product_id: Number(product.id), name: product.name, quantity: line.quantity, price: cents / 100 });
  }
  return { items, total: totalCents / 100 };
}

async function insertMysqlOrder(connection, order, items) {
  const common = [order.customer_name, order.customer_phone];
  let result;
  try {
    [result] = await connection.query(
      'INSERT INTO orders (customer_name, customer_phone, delivery_address, total_amount, payment_method, change_for, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [...common, order.delivery_address, order.total_amount, order.payment_method, order.change_for, order.notes, order.status]
    );
  } catch (error) {
    if (error.code !== 'ER_BAD_FIELD_ERROR') throw error;
    const details = [`Pagamento: ${order.payment_method}`, order.change_for && `Troco: ${order.change_for}`, order.notes && `Obs: ${order.notes}`].filter(Boolean);
    [result] = await connection.query(
      'INSERT INTO orders (customer_name, customer_phone, delivery_address, total_amount, status) VALUES (?, ?, ?, ?, ?)',
      [...common, `${order.delivery_address} [${details.join(' | ')}]`, order.total_amount, order.status]
    );
  }
  await connection.query(
    'INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES ?',
    [items.map((item) => [result.insertId, item.product_id, item.name, item.price, item.quantity])]
  );
  return result.insertId;
}

async function createOrder(req, res) {
  const { customer_name, customer_phone, delivery_address, payment_method, change_for, notes, items: requested } = req.body || {};
  const lines = requestedLines(requested);
  if (typeof customer_name !== 'string' || !customer_name.trim() ||
      customer_name.trim().length > 100 ||
      typeof delivery_address !== 'string' || !delivery_address.trim() || delivery_address.length > 1000 ||
      !optionalText(customer_phone, 20) || !optionalText(notes, 1000) ||
      !optionalText(change_for, 30) ||
      (payment_method != null && !['pix', 'card', 'cash'].includes(payment_method)) || !lines) {
    return res.status(400).json({ erro: 'Informe nome, endereço e produtos com quantidades válidas.' });
  }

  const phone = typeof customer_phone === 'string' ? customer_phone.trim() : '';
  const order = {
    customer_name: customer_name.trim(),
    customer_phone: phone || 'Direto no WhatsApp',
    delivery_address: delivery_address.trim(),
    payment_method: payment_method || 'pix',
    change_for: typeof change_for === 'string' ? change_for.trim() : '',
    notes: typeof notes === 'string' ? notes.trim() : '',
    status: 'pendente',
  };

  let connection;
  let inTransaction = false;
  try {
    const fallback = db.isUsingFallback();
    let products = db.mockData.products;
    let settings = db.mockData.store_settings;
    if (!fallback) {
      connection = await db.pool.getConnection();
      await connection.beginTransaction();
      inTransaction = true;
      const ids = [...new Set(lines.map(({ id }) => id))].sort((a, b) => a - b);
      [products] = await connection.query('SELECT id, name, price, is_active FROM products WHERE id IN (?) ORDER BY id FOR UPDATE', [ids]);
      [[settings]] = await connection.query('SELECT whatsapp_number FROM store_settings LIMIT 1');
    }

    const configuredPhone = String(settings?.whatsapp_number || process.env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    if (!/^\d{10,15}$/.test(configuredPhone)) {
      if (inTransaction) { await connection.rollback(); inTransaction = false; }
      return res.status(503).json({ erro: 'WhatsApp da loja indisponível. Tente novamente mais tarde.' });
    }
    const quote = priceOrder(lines, products);
    if (quote.error) {
      if (inTransaction) { await connection.rollback(); inTransaction = false; }
      return res.status(409).json({ erro: quote.error });
    }
    order.total_amount = quote.total;
    let orderId;
    if (fallback) {
      orderId = db.mockData.orders.length ? Math.max(...db.mockData.orders.map((p) => p.id)) + 1 : 101;
      const nextItemId = db.mockData.order_items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const newItems = quote.items.map((item, index) => ({
        id: nextItemId + index, order_id: orderId, product_id: item.product_id,
        product_name: item.name, unit_price: item.price, quantity: item.quantity,
      }));
      db.mockData.orders.unshift({ id: orderId, ...order, created_at: new Date() });
      db.mockData.order_items.push(...newItems);
    } else {
      orderId = await insertMysqlOrder(connection, order, quote.items);
      await connection.commit();
      inTransaction = false;
    }

    const whatsappUrl = formatWhatsAppLink(
      configuredPhone, orderId, order.customer_name, order.customer_phone, order.delivery_address,
      order.payment_method, order.change_for, order.notes, quote.items, quote.total
    );
    return res.status(201).json({
      mensagem: 'Pedido registrado com sucesso!',
      order_id: orderId,
      total_amount: quote.total,
      whatsapp_url: whatsappUrl,
    });
  } catch (error) {
    if (inTransaction) {
      try { await connection.rollback(); } catch (rollbackError) { console.error('Falha ao reverter pedido:', rollbackError.code); }
    }
    console.error('Erro ao processar pedido:', error.code || error.name);
    return res.status(500).json({ erro: 'Não foi possível registrar o pedido.' });
  } finally {
    connection?.release();
  }
}

// 2. Listar pedidos (para o Painel do Administrador)
// GET /api/orders
async function getAllOrders(req, res) {
  try {
    if (!db.isUsingFallback()) return res.json(await db.query('SELECT * FROM orders ORDER BY created_at DESC'));
    return res.json(db.mockData.orders);
  } catch (error) {
    console.error('Erro ao listar pedidos:', error);
    res.status(500).json({ erro: 'Erro interno ao consultar pedidos.' });
  }
}

// 3. Atualizar status do pedido
// PATCH /api/orders/:id/status
async function updateOrderStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body || {};
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) < 1) {
      return res.status(400).json({ erro: 'Pedido inválido.' });
    }

    if (!['pendente', 'preparando', 'confirmado', 'saiu_entrega', 'entregue', 'cancelado'].includes(status)) {
      return res.status(400).json({ erro: 'Situação do pedido inválida.' });
    }

    if (!db.isUsingFallback()) {
      const result = await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
      if (!result.affectedRows) return res.status(404).json({ erro: 'Pedido não encontrado.' });
      return res.json({ mensagem: 'Status atualizado.' });
    }

    const pedido = db.mockData.orders.find(o => o.id === parseInt(id));
    if (pedido) {
      pedido.status = status;
      return res.json({ mensagem: 'Status do pedido atualizado com sucesso!' });
    }
    return res.status(404).json({ erro: 'Pedido não encontrado.' });
  } catch (error) {
    console.error('Erro ao atualizar status:', error);
    res.status(500).json({ erro: 'Erro interno ao atualizar status.' });
  }
}

// Função auxiliar para formatar a mensagem enviada ao WhatsApp
function formatWhatsAppLink(
  storePhone,
  orderId,
  clientName,
  clientPhone,
  address,
  paymentMethod,
  changeFor,
  notes,
  items,
  total
) {
  const phoneClean = storePhone ? storePhone.replace(/\D/g, '') : '';

  // Descrição amigável do método de pagamento
  let paymentText = '🟢 PIX (Pagamento na entrega ou chave direta)';
  if (paymentMethod === 'card') {
    paymentText = '💳 Cartão de Crédito / Débito na Entrega (Levar maquininha)';
  } else if (paymentMethod === 'cash') {
    paymentText = '💵 Dinheiro na Entrega';
    if (changeFor) {
      paymentText += ` — Precisa de troco para: ${changeFor}`;
    } else {
      paymentText += ' — Não precisa de troco';
    }
  }

  let texto = `🌿 *NOVO PEDIDO — FRANCISCO PRODUTOS & BEM-ESTAR* 🌿\n`;
  texto += `*Pedido #:* ${orderId}\n\n`;
  texto += `👤 *Cliente:* ${clientName}\n`;
  if (clientPhone && clientPhone !== 'Direto no WhatsApp') {
    texto += `📱 *Telefone:* ${clientPhone}\n`;
  }
  texto += `📍 *Endereço para Entrega:* ${address}\n`;
  texto += `💳 *Forma de Pagamento:* ${paymentText}\n`;
  if (notes) {
    texto += `📝 *Observações:* ${notes}\n`;
  }
  texto += `\n🛍️ *ITENS DO PEDIDO:*\n`;

  items.forEach((item, index) => {
    const nome = item.name || item.product_name;
    const qtd = item.quantity || 1;
    const preco = parseFloat(item.price ?? item.unit_price);
    const subtotal = preco * qtd;
    texto += `${index + 1}. ${nome} (${qtd}x R$ ${preco.toFixed(2).replace('.', ',')}) = *R$ ${subtotal.toFixed(2).replace('.', ',')}*\n`;
  });

  texto += `\n💰 *VALOR TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n\n`;
  texto += `Aguardando confirmação de entrega e atendimento! ✨`;

  return `https://wa.me/${phoneClean}?text=${encodeURIComponent(texto)}`;
}

async function getOrderItems(req, res) {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ erro: 'Pedido inválido.' });
  try {
    const items = db.isUsingFallback()
      ? db.mockData.order_items.filter((item) => Number(item.order_id) === id)
      : await db.query('SELECT id, product_name, unit_price, quantity FROM order_items WHERE order_id = ? ORDER BY id', [id]);
    return res.json(items);
  } catch {
    return res.status(500).json({ erro: 'Não foi possível carregar os itens do pedido.' });
  }
}

module.exports = {
  getOrderItems,
  createOrder,
  getAllOrders,
  updateOrderStatus,
  formatWhatsAppLink
};

