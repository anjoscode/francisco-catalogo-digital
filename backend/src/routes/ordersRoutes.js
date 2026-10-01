// src/routes/ordersRoutes.js
// Definição das rotas de Pedidos da API REST
const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/ordersController');

// POST /api/orders -> Registra um novo pedido e devolve link do WhatsApp
router.post('/', ordersController.createOrder);

// GET /api/orders -> Lista todos os pedidos (para painel admin)
router.get('/', ordersController.getAllOrders);

// PATCH /api/orders/:id/status -> Atualiza a situação do pedido (ex: confirmado, entregue)
router.patch('/:id/status', ordersController.updateOrderStatus);

module.exports = router;

