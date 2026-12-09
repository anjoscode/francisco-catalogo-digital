// src/routes/authRoutes.js
// Definição das rotas de autenticação (Cadastro de Clientes, Login e Perfil)
const express = require('express');
const router = express.Router();
const { customerAccountsEnabled } = require('../config/storeFeatures');
const { limitLogin, limitRegistration, validateCredentials, validateRegistration } = require('../middlewares/authProtection');
const authController = require('../controllers/authController');
const { verifyToken } = require('../middlewares/authMiddleware');

// POST /api/auth/register -> Cadastro de novos clientes
router.post('/register', (req, res, next) => customerAccountsEnabled() ? next() : res.status(403).json({ erro: 'Cadastro de clientes temporariamente desativado.' }), limitRegistration, validateCredentials, validateRegistration, authController.register);

// POST /api/auth/login -> Login unificado (clientes e administradores)
router.post('/login', limitLogin, validateCredentials, authController.login);

// GET /api/auth/me -> Consulta dados do usuário autenticado via JWT
router.get('/me', verifyToken, authController.getProfile);

module.exports = router;

