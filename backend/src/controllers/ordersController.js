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
    const { customer_name, customer_phone, delivery_address, items } = req.body;

    if (!customer_name || !customer_phone || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ erro: 'Por favor, informe seu nome, telefone e ao menos um produto no carrinho.' });
    }

    // Calcula o valor total do pedido
    const total_amount = items.reduce((total, item) => {
      return total + (parseFloat(item.price || item.unit_price) * parseInt(item.quantity || 1));
    }, 0);

    // Obtém o número de WhatsApp da loja configurado no banco (parâmetro configurável)
    let whatsappStore = process.env.WHATSAPP_NUMBER || '';
    let storeName = process.env.STORE_NAME || 'FRANCISCO — Produtos & Bem-Estar';

    if (!db.isUsingFallback()) {
      const [settings] = await db.query('SELECT * FROM store_settings LIMIT 1');
      if (settings && settings.whatsapp_number) {
        whatsappStore = settings.whatsapp_number;
        storeName = settings.store_name;
      }

      // 1. Insere o pedido mestre na tabela 'orders'
      const orderSql = `
        INSERT INTO orders (customer_name, customer_phone, delivery_address, total_amount, status)
        VALUES (?, ?, ?, ?, 'pendente')
      `;
      const orderResult = await db.query(orderSql, [
        customer_name.trim(),
        customer_phone.trim(),
        delivery_address ? delivery_address.trim() : 'Retirada a combinar',
        total_amount.toFixed(2)
      ]);
      const orderId = orderResult.insertId;

      // 2. Insere cada produto na tabela 'order_items' (Relacionamento 1:N)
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

      // 3. Monta o texto elegante para o WhatsApp
      const whatsappUrl = formatWhatsAppLink(whatsappStore, orderId, customer_name, customer_phone, delivery_address, items, total_amount);

      return res.status(201).json({
        mensagem: 'Pedido registrado com sucesso!',
        order_id: orderId,
        total_amount,
        whatsapp_url: whatsappUrl
      });
    }

    // Modo Contingência (Fallback)
    const orderId = db.mockData.orders.length > 0 ? Math.max(...db.mockData.orders.map(o => o.id)) + 1 : 1;
    const novoPedido = {
      id: orderId,
      customer_name: customer_name.trim(),
      customer_phone: customer_phone.trim(),
      delivery_address: delivery_address || 'A combinar',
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

    const whatsappUrl = formatWhatsAppLink(whatsappStore, orderId, customer_name, customer_phone, delivery_address, items, total_amount);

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
      const sql = 'SELECT * FROM orders ORDER BY created_at DESC';
      const orders = await db.query(sql);
      return res.json(orders);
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
      await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
      return res.json({ mensagem: 'Status do pedido atualizado com sucesso!' });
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
function formatWhatsAppLink(storePhone, orderId, clientName, clientPhone, address, items, total) {
  // Limpa caracteres especiais do telefone da loja (mantém apenas dígitos)
  const phoneClean = storePhone.replace(/\D/g, '');

  let texto = `🌿 *NOVO PEDIDO — FRANCISCO PRODUTOS & BEM-ESTAR* 🌿\n`;
  texto += `*Pedido #:* ${orderId}\n\n`;
  texto += `👤 *Cliente:* ${clientName}\n`;
  texto += `📱 *Telefone:* ${clientPhone}\n`;
  texto += `📍 *Endereço:* ${address || 'A combinar'}\n\n`;
  texto += `🛍️ *ITENS DO PEDIDO:*\n`;

  items.forEach((item, index) => {
    const nome = item.name || item.product_name;
    const qtd = item.quantity || 1;
    const preco = parseFloat(item.price || item.unit_price);
    const subtotal = preco * qtd;
    texto += `${index + 1}. ${nome} (${qtd}x R$ ${preco.toFixed(2).replace('.', ',')}) = *R$ ${subtotal.toFixed(2).replace('.', ',')}*\n`;
  });

  texto += `\n💰 *VALOR TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n\n`;
  texto += `Aguardando confirmação de pagamento e envio! ✨`;

  return `https://api.whatsapp.com/send?phone=${phoneClean}&text=${encodeURIComponent(texto)}`;
}

module.exports = {
  createOrder,
  getAllOrders,
  updateOrderStatus
};

