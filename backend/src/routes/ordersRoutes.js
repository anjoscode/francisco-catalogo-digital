// src/routes/ordersRoutes.js
// Definição das rotas de Pedidos da API REST
const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middlewares/authMiddleware');
const ordersController = require('../controllers/ordersController');
const { createLimiter } = require('../middlewares/authProtection');
const limitOrders = createLimiter(20);
const { requireCommercialOrders } = require('../config/storeFeatures');

// POST /api/orders -> Registra um novo pedido e devolve link do WhatsApp
router.post('/', requireCommercialOrders, limitOrders, ordersController.createOrder);
router.post('/recover', requireCommercialOrders, limitOrders, ordersController.recoverOrder);

// GET /api/orders -> Lista todos os pedidos (para painel admin)
router.get('/', requireAdmin, ordersController.getAllOrders);
router.get('/:id/items', requireAdmin, ordersController.getOrderItems);

// PATCH /api/orders/:id/status -> Atualiza a situação do pedido (ex: confirmado, entregue)
router.patch('/:id/status', requireAdmin, ordersController.updateOrderStatus);

module.exports = router;

