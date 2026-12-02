// src/routes/adminRoutes.js
// Definição das rotas de Administração do Catálogo
const express = require('express');
const router = express.Router();
const { limitLogin, validateCredentials } = require('../middlewares/authProtection');
const { requireAdmin } = require('../middlewares/authMiddleware');
const adminController = require('../controllers/adminController');

// POST /api/admin/login -> Login do administrador
router.post('/login', limitLogin, validateCredentials, adminController.login);

// GET /api/admin/settings -> Consulta configurações da loja
router.get('/settings', adminController.getSettings);

// PUT /api/admin/settings -> Atualiza configurações (WhatsApp, nome, mensagem)
router.put('/settings', requireAdmin, adminController.updateSettings);

module.exports = router;

