// src/controllers/ordersController.js
// Controlador de Pedidos e Geração de Mensagem para o WhatsApp
const db = require('../config/database');

// 1. Criar novo pedido (Checkout do Cliente)
// POST /api/orders
// Body esperado:
// {
//   customer_name: "Maria Silva",
//   customer_phone: "11988887777",
//   delivery_address: "Rua das Rosas, 100",
//   items: [ { product_id: 1, quantity: 2, price: 129.90, name: "Perfume..." } ]
// }
async function createOrder(req, res) {
  try {
    const { 
      customer_name, 
      customer_phone, 
      delivery_address, 
      payment_method, 
      change_for, 
      notes, 
      items 
    } = req.body;

    if (!customer_name || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ erro: 'Por favor, informe seu nome e ao menos um produto no carrinho.' });
    }

    if (!delivery_address || !delivery_address.trim()) {
      return res.status(400).json({ erro: 'Por favor, informe o endereço completo para entrega.' });
    }

    // Calcula o valor total do pedido
    const total_amount = items.reduce((total, item) => {
      return total + (parseFloat(item.price || item.unit_price) * parseInt(item.quantity || 1));
    }, 0);

    // Obtém o número de WhatsApp da loja configurado no banco (parâmetro configurável)
    let whatsappStore = process.env.WHATSAPP_NUMBER || '';
    let storeName = process.env.STORE_NAME || 'FRANCISCO — Produtos & Bem-Estar';

    const cleanPayment = payment_method || 'pix';
    const cleanChange = change_for ? String(change_for).trim() : '';
    const cleanNotes = notes ? String(notes).trim() : '';
    const phoneInformado = customer_phone && customer_phone.trim() ? customer_phone.trim() : 'Direto no WhatsApp';

    if (!db.isUsingFallback()) {
      try {
        const [settings] = await db.query('SELECT * FROM store_settings LIMIT 1');
        if (settings && settings.whatsapp_number) {
          whatsappStore = settings.whatsapp_number;
          storeName = settings.store_name;
        }

        // 1. Tenta inserir com as novas colunas ou compatibilidade
        let orderId = null;
        try {
          const orderSql = `
            INSERT INTO orders (customer_name, customer_phone, delivery_address, total_amount, payment_method, change_for, notes, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'pendente')
          `;
          const orderResult = await db.query(orderSql, [
            customer_name.trim(),
            phoneInformado,
            delivery_address.trim(),
            total_amount.toFixed(2),
            cleanPayment,
            cleanChange,
            cleanNotes
          ]);
          orderId = orderResult.insertId;
        } catch (colErr) {
          // Fallback para schema sem as colunas extras de pagamento
          const simpleSql = `
            INSERT INTO orders (customer_name, customer_phone, delivery_address, total_amount, status)
            VALUES (?, ?, ?, ?, 'pendente')
          `;
          const orderResult = await db.query(simpleSql, [
            customer_name.trim(),
            phoneInformado,
            `${delivery_address.trim()} [Pagamento: ${cleanPayment}${cleanChange ? ` | Troco: ${cleanChange}` : ''}] ${cleanNotes ? `(Obs: ${cleanNotes})` : ''}`,
            total_amount.toFixed(2)
          ]);
          orderId = orderResult.insertId;
        }

        // 2. Insere itens
        for (const item of items) {
          const itemSql = `
            INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity)
            VALUES (?, ?, ?, ?, ?)
          `;
          await db.query(itemSql, [
            orderId,
            item.product_id || item.id,
            item.name || item.product_name,
            parseFloat(item.price || item.unit_price),
            parseInt(item.quantity || 1)
          ]);
        }

        const whatsappUrl = formatWhatsAppLink(
          whatsappStore,
          orderId,
          customer_name.trim(),
          phoneInformado,
          delivery_address.trim(),
          cleanPayment,
          cleanChange,
          cleanNotes,
          items,
          total_amount
        );

        return res.status(201).json({
          mensagem: 'Pedido registrado com sucesso!',
          order_id: orderId,
          total_amount,
          whatsapp_url: whatsappUrl
        });
      } catch (sqlError) {
        console.warn('Erro ao gravar pedido no MySQL, utilizando contingência:', sqlError.message);
      }
    }

    // Modo Contingência (Fallback)
    const orderId = db.mockData.orders.length > 0 ? Math.max(...db.mockData.orders.map(o => o.id)) + 1 : 101;
    const novoPedido = {
      id: orderId,
      customer_name: customer_name.trim(),
      customer_phone: phoneInformado,
      delivery_address: delivery_address.trim(),
      payment_method: cleanPayment,
      change_for: cleanChange,
      notes: cleanNotes,
      total_amount,
      status: 'pendente',
      created_at: new Date()
    };
    db.mockData.orders.unshift(novoPedido);

    // Itens
    items.forEach(item => {
      db.mockData.order_items.push({
        id: db.mockData.order_items.length + 1,
        order_id: orderId,
        product_id: item.product_id || item.id,
        product_name: item.name || item.product_name,
        unit_price: parseFloat(item.price || item.unit_price),
        quantity: parseInt(item.quantity || 1)
      });
    });

    const whatsappUrl = formatWhatsAppLink(
      whatsappStore,
      orderId,
      customer_name.trim(),
      phoneInformado,
      delivery_address.trim(),
      cleanPayment,
      cleanChange,
      cleanNotes,
      items,
      total_amount
    );

    return res.status(201).json({
      mensagem: 'Pedido registrado com sucesso!',
      order_id: orderId,
      total_amount,
      whatsapp_url: whatsappUrl
    });
  } catch (error) {
    console.error('Erro ao processar pedido:', error);
    res.status(500).json({ erro: 'Erro interno ao salvar pedido.' });
  }
}

// 2. Listar pedidos (para o Painel do Administrador)
// GET /api/orders
async function getAllOrders(req, res) {
  try {
    if (!db.isUsingFallback()) {
      try {
        const sql = 'SELECT * FROM orders ORDER BY created_at DESC';
        const orders = await db.query(sql);
        return res.json(orders);
      } catch (err) {
        console.warn('Fallback para mockData em getAllOrders:', err.message);
      }
    }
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
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ erro: 'Status é obrigatório.' });
    }

    if (!db.isUsingFallback()) {
      try {
        await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        return res.json({ mensagem: 'Status do pedido atualizado com sucesso!' });
      } catch (err) {
        console.warn('Fallback para mockData em updateOrderStatus:', err.message);
      }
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
      paymentText += ` — Precisa de troco para: R$ ${changeFor}`;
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
    const preco = parseFloat(item.price || item.unit_price);
    const subtotal = preco * qtd;
    texto += `${index + 1}. ${nome} (${qtd}x R$ ${preco.toFixed(2).replace('.', ',')}) = *R$ ${subtotal.toFixed(2).replace('.', ',')}*\n`;
  });

  texto += `\n💰 *VALOR TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n\n`;
  texto += `Aguardando confirmação de entrega e atendimento! ✨`;

  return `https://api.whatsapp.com/send?phone=${phoneClean}&text=${encodeURIComponent(texto)}`;
}

module.exports = {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  formatWhatsAppLink
};

