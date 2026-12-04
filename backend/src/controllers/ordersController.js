// src/controllers/ordersController.js
// Controlador de Pedidos e Geração de Mensagem para o WhatsApp
const { createHash } = require('node:crypto');
const db = require('../config/database');

const PICKUP_ADDRESS = 'Av. Papa João Paulo, 5444, Vila Aeroporto, Condomínio Ipês — retirada na portaria';
const DELIVERY_NOTICE = 'Disponibilidade, valor e prazo da entrega serão combinados com o revendedor pelo WhatsApp.';
const ADDRESS_LIMITS = { street: 160, number: 20, district: 100, city: 100, state: 2, complement: 120, reference: 160 };
const BRAZIL_STATES = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
const REQUEST_KEY = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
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

function readAddress(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const { postal_code: postalCode } = value;
  if (typeof postalCode !== 'string' || !/^\d{5}-?\d{3}$/.test(postalCode.trim())) return null;
  const address = { postal_code: postalCode.trim().replace('-', '') };
  for (const [field, max] of Object.entries(ADDRESS_LIMITS)) {
    if (!optionalText(value[field], max)) return null;
    address[field] = value[field]?.trim() || '';
  }
  address.state = address.state.toUpperCase();
  if (!address.street || !address.number || !address.district || !address.city || !BRAZIL_STATES.includes(address.state)) return null;
  return address;
}

function formatAddress(address) {
  return [
    [address.street, address.number].join(', '),
    address.complement,
    address.district,
    [address.city, address.state].join(' - '),
    'CEP ' + address.postal_code.replace(/^(\d{5})(\d{3})$/, '$1-$2'),
    address.reference && 'Referência: ' + address.reference,
  ].filter(Boolean).join(', ');
}

async function insertMysqlOrder(connection, order, items, details) {
  const [result] = await connection.query(
    'INSERT INTO orders (customer_name, customer_phone, delivery_address, total_amount, payment_method, change_for, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [order.customer_name, order.customer_phone, order.delivery_address, order.total_amount,
      order.payment_method, order.change_for, order.notes, order.status]
  );
  await connection.query(
    'INSERT INTO order_checkout (order_id, fulfillment_method, address_details, request_key, request_hash, whatsapp_number) VALUES (?, ?, ?, ?, ?, ?)',
    [result.insertId, order.fulfillment_method, details.address && JSON.stringify(details.address),
      details.key, details.hash, details.phone]
  );
  await connection.query(
    'INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES ?',
    [items.map((item) => [result.insertId, item.product_id, item.name, item.price, item.quantity])]
  );
  return result.insertId;
}

function orderResult(id, order, items, phone) {
  const total = Number(order.total_amount);
  const whatsappUrl = formatWhatsAppLink(
    phone, id, order.customer_name, order.customer_phone, order.delivery_address,
    order.payment_method, order.change_for, order.notes, items, total, order.fulfillment_method
  );
  return { order_id: id, total_amount: total, fulfillment_method: order.fulfillment_method, whatsapp_url: whatsappUrl };
}

const demoRequests = new Map();

async function findRequest(key) {
  if (!key) return null;
  if (db.isUsingFallback()) return demoRequests.get(key) || null;
  const [order] = await db.query(
    'SELECT o.*, c.fulfillment_method, c.request_hash, c.whatsapp_number FROM order_checkout c JOIN orders o ON o.id = c.order_id WHERE c.request_key = ?',
    [key]
  );
  if (!order) return null;
  const items = await db.query('SELECT product_name, unit_price, quantity FROM order_items WHERE order_id = ? ORDER BY id', [order.id]);
  return { hash: order.request_hash, result: orderResult(order.id, order, items, order.whatsapp_number) };
}

function sendReplay(res, previous, hash) {
  if (previous.hash !== hash) {
    return res.status(409).json({ code: 'ORDER_ALREADY_REGISTERED', erro: 'Este envio já registrou um pedido com outros dados. Consulte o pedido registrado.' });
  }
  return res.json(previous.result);
}

async function recoverOrder(req, res) {
  const key = req.body?.request_key;
  if (typeof key !== 'string' || !REQUEST_KEY.test(key)) {
    return res.status(400).json({ erro: 'Identificador de recuperação inválido.' });
  }
  try {
    const previous = await findRequest(key);
    if (!previous) return res.status(404).json({ erro: 'Pedido ainda não encontrado. Confira os dados e tente novamente com o mesmo envio.' });
    return res.json(previous.result);
  } catch (error) {
    console.error('Falha ao recuperar pedido:', error.code || error.name);
    return res.status(503).json({ erro: 'Não foi possível consultar o pedido agora.' });
  }
}

async function createOrder(req, res) {
  const {
    customer_name, customer_phone, payment_method, change_for, notes, items: requested,
    fulfillment_method: method = 'pickup', address: suppliedAddress, request_key: key = null,
  } = req.body || {};
  if (typeof customer_name !== 'string' || !customer_name.trim() || customer_name.trim().length > 100) {
    return res.status(400).json({ erro: 'Informe seu nome (até 100 caracteres).' });
  }
  const lines = requestedLines(requested);
  if (!lines) return res.status(400).json({ erro: 'Confira os produtos e as quantidades do pedido.' });
  if (!['pickup', 'delivery'].includes(method)) return res.status(400).json({ erro: 'Selecione retirada ou entrega.' });
  const address = method === 'delivery' ? readAddress(suppliedAddress) : null;
  if (method === 'delivery' && !address) return res.status(400).json({ erro: 'Confira o CEP, rua, número, bairro, cidade e estado da entrega.' });
  const payment = payment_method ?? 'pix';
  if (!['pix', 'card', 'cash'].includes(payment) ||
      !optionalText(change_for, 30) || (payment === 'cash' && !change_for?.trim())) {
    return res.status(400).json({ erro: 'Confira a forma de pagamento e informe se precisa de troco.' });
  }
  if (!optionalText(customer_phone, 20) || !optionalText(notes, 1000) ||
      (key !== null && (typeof key !== 'string' || !REQUEST_KEY.test(key)))) {
    return res.status(400).json({ erro: 'Confira os dados do pedido e tente novamente.' });
  }

  const order = {
    customer_name: customer_name.trim(),
    customer_phone: customer_phone?.trim() || 'Direto no WhatsApp',
    delivery_address: address ? formatAddress(address) : PICKUP_ADDRESS,
    fulfillment_method: method,
    payment_method: payment,
    change_for: payment === 'cash' ? change_for.trim() : '',
    notes: notes?.trim() || '',
    status: 'pendente',
  };
  const hash = key ? createHash('sha256').update(JSON.stringify([order, address, lines])).digest('hex') : null;

  let connection;
  let inTransaction = false;
  try {
    const previous = await findRequest(key);
    if (previous) return sendReplay(res, previous, hash);
    const fallback = db.isUsingFallback();
    let products = db.mockData.products;
    let settings = db.mockData.store_settings;
    if (!fallback) {
      connection = await db.pool.getConnection();
      await connection.beginTransaction();
      inTransaction = true;
      const ids = [...new Set(lines.map(({ id }) => id))].sort((a, b) => a - b);
      [products] = await connection.query('SELECT id, name, price, is_active FROM products WHERE id IN (?) ORDER BY id FOR UPDATE', [ids]);
      [[settings]] = await connection.query('SELECT whatsapp_number FROM store_settings WHERE id = 1');
    }

    const phone = [settings?.whatsapp_number, process.env.WHATSAPP_NUMBER]
      .map(value => String(value || '').replace(/\D/g, ''))
      .find(value => /^\d{10,15}$/.test(value));
    if (!phone) return res.status(503).json({ erro: 'WhatsApp do Revendedor indisponível. Tente novamente mais tarde.' });
    const quote = priceOrder(lines, products);
    if (quote.error) return res.status(409).json({ erro: quote.error });
    order.total_amount = quote.total;

    let result;
    if (fallback) {
      // Outro pedido pode ter sido registrado durante a consulta inicial.
      const replay = key && demoRequests.get(key);
      if (replay) return sendReplay(res, replay, hash);
      const orderId = db.mockData.orders.reduce((max, item) => Math.max(max, item.id), 100) + 1;
      result = orderResult(orderId, order, quote.items, phone);
      const nextItemId = db.mockData.order_items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      db.mockData.orders.unshift({ id: orderId, ...order, address_details: address, created_at: new Date() });
      db.mockData.order_items.push(...quote.items.map((item, index) => ({
        id: nextItemId + index, order_id: orderId, product_id: item.product_id,
        product_name: item.name, unit_price: item.price, quantity: item.quantity,
      })));
      if (key) demoRequests.set(key, { hash, result });
    } else {
      const orderId = await insertMysqlOrder(connection, order, quote.items, { address, key, hash, phone });
      result = orderResult(orderId, order, quote.items, phone);
      await connection.commit();
      inTransaction = false;
    }
    return res.status(201).json(result);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY' && key && connection) {
      // Libera a conexão antes de consultar o registro confirmado pela outra transação.
      try {
        await connection.rollback();
        inTransaction = false;
        connection.release();
        connection = undefined;
        const previous = await findRequest(key);
        if (previous) return sendReplay(res, previous, hash);
      } catch (recoveryError) {
        console.error('Falha ao recuperar envio simultâneo:', recoveryError.code || recoveryError.name);
      }
    }
    console.error('Erro ao processar pedido:', error.code || error.name);
    return res.status(500).json({ erro: 'Não foi possível confirmar o registro agora. Consulte o pedido antes de tentar novamente.' });
  } finally {
    if (inTransaction) {
      try { await connection.rollback(); } catch (error) { console.error('Falha ao reverter pedido:', error.code || error.name); }
    }
    connection?.release();
  }
}

// 2. Listar pedidos (para o Painel do Administrador)
// GET /api/orders
async function getAllOrders(req, res) {
  try {
    if (!db.isUsingFallback()) return res.json(await db.query('SELECT o.*, c.fulfillment_method, c.address_details FROM orders o LEFT JOIN order_checkout c ON c.order_id = o.id ORDER BY o.created_at DESC'));
    return res.json(db.mockData.orders);
  } catch (error) {
    console.error('Erro ao listar pedidos:', error.code || error.name);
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

    const common = ['pendente', 'preparando', 'confirmado', 'cancelado'];
    const pickupStatuses = ['pronto_retirada', 'retirado'];
    const deliveryStatuses = ['saiu_entrega', 'entregue'];
    if (![...common, ...pickupStatuses, ...deliveryStatuses].includes(status)) {
      return res.status(400).json({ erro: 'Situação do pedido inválida.' });
    }

    const fallback = db.isUsingFallback();
    const order = fallback ? db.mockData.orders.find(o => Number(o.id) === Number(id))
      : (await db.query('SELECT o.id, c.fulfillment_method FROM orders o LEFT JOIN order_checkout c ON c.order_id = o.id WHERE o.id = ?', [id]))[0];
    if (!order) return res.status(404).json({ erro: 'Pedido não encontrado.' });
    const allowed = order.fulfillment_method === 'pickup' ? pickupStatuses : deliveryStatuses;
    if (!common.includes(status) && !allowed.includes(status)) {
      return res.status(400).json({ erro: 'Situação incompatível com a forma de recebimento.' });
    }
    if (fallback) order.status = status;
    else await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
    return res.json({ mensagem: 'Status atualizado.' });
  } catch (error) {
    console.error('Erro ao atualizar status:', error.code || error.name);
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
  total,
  method = 'pickup'
) {
  const phoneClean = storePhone ? storePhone.replace(/\D/g, '') : '';

  const delivery = method === 'delivery';
  const paymentLabels = { pix: 'PIX', card: 'Cartão', cash: 'Dinheiro' };
  let paymentText = paymentLabels[paymentMethod];
  if (paymentMethod === 'cash' && changeFor) paymentText += ' — Troco: ' + changeFor;

  let texto = `🌿 *NOVO PEDIDO — FRANCISCO PRODUTOS & BEM-ESTAR* 🌿\n`;
  texto += `*Pedido #:* ${orderId}\n\n`;
  texto += `👤 *Cliente:* ${clientName}\n`;
  if (clientPhone && clientPhone !== 'Direto no WhatsApp') {
    texto += `📱 *Telefone:* ${clientPhone}\n`;
  }
  texto += `📍 *Recebimento:* ${delivery ? 'Entrega em domicílio' : 'Retirada no local'}\n`;
  texto += `*${delivery ? 'Endereço de entrega' : 'Local de retirada'}:* ${address}\n`;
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

  const subtotal = total.toFixed(2).replace('.', ',');
  texto += `\n💰 *Subtotal dos produtos: R$ ${subtotal}*\n`;
  texto += delivery
    ? `Taxa de entrega: a combinar\nTotal dos produtos: R$ ${subtotal}\nO valor final será confirmado pelo revendedor.\n${DELIVERY_NOTICE}`
    : `Entrega: sem cobrança\n*Total do pedido: R$ ${subtotal}*\nConfirme o horário de retirada pelo WhatsApp.`;

  return `https://wa.me/${phoneClean}?text=${encodeURIComponent(Buffer.from(texto, 'utf8').toString('utf8'))}`;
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
  recoverOrder,
  getAllOrders,
  updateOrderStatus,
  formatWhatsAppLink
};

