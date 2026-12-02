// src/controllers/adminController.js
// Controlador Administrativo: autenticação do gestor e configurações gerais do catálogo
const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Segredo de assinatura dos tokens JWT.
// OBRIGATÓRIO: defina JWT_SECRET no .env (veja backend/.env.example).
// Nunca versione o valor real.
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error(
    'JWT_SECRET não configurado. Copie backend/.env.example para backend/.env e defina um segredo forte.'
  );
}

// 1. Login do Administrador
// POST /api/admin/login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ erro: 'Informe e-mail e senha para prosseguir.' });
    }

    let admin = null;

    if (!db.isUsingFallback()) {
      const rows = await db.query('SELECT * FROM administrators WHERE email = ?', [email.trim().toLowerCase()]);
      if (rows.length > 0) {
        admin = rows[0];
      }
    } else {
      admin = db.mockData.administrators.find(a => a.email.toLowerCase() === email.trim().toLowerCase());
    }

    const senhaValida = Boolean(admin) && typeof password === 'string' && Boolean(admin.password_hash) &&
      await bcrypt.compare(password, admin.password_hash).catch(() => false);

    if (!admin || !senhaValida) {
      return res.status(401).json({ erro: 'Credenciais inválidas. Verifique seu e-mail e senha.' });
    }

    // Gera o token JWT com validade de 24 horas
    const token = jwt.sign(
      { id: admin.id, name: admin.name, email: admin.email, role: 'admin' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({
      mensagem: 'Login realizado com sucesso!',
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email
      }
    });
  } catch (error) {
    console.error('Erro no login de admin:', error);
    res.status(500).json({ erro: 'Erro interno durante a autenticação.' });
  }
}

// 2. Obter configurações da loja
// GET /api/admin/settings
async function getSettings(req, res) {
  try {
    if (!db.isUsingFallback()) {
      const rows = await db.query('SELECT * FROM store_settings LIMIT 1');
      if (rows.length > 0) {
        return res.json(rows[0]);
      }
    }
    return res.json(db.mockData.store_settings);
  } catch (error) {
    console.error('Erro ao buscar configurações:', error);
    res.status(500).json({ erro: 'Erro ao consultar configurações da loja.' });
  }
}

// 3. Atualizar configurações da loja (ex: novo WhatsApp)
// PUT /api/admin/settings
async function updateSettings(req, res) {
  try {
    const { store_name, whatsapp_number, greeting_message } = req.body || {};

    if (typeof store_name !== 'string' || !store_name.trim() || store_name.trim().length > 100 ||
        typeof whatsapp_number !== 'string' || !/^\d{10,15}$/.test(whatsapp_number) ||
        (greeting_message != null && (typeof greeting_message !== 'string' || greeting_message.length > 1000))) {
      return res.status(400).json({ erro: 'Informe um nome válido e o WhatsApp com DDI e DDD, somente números.' });
    }

    if (!db.isUsingFallback()) {
      const sql = `
        UPDATE store_settings 
        SET store_name = ?, whatsapp_number = ?, greeting_message = ? 
        WHERE id = 1
      `;
      const result = await db.query(sql, [store_name.trim(), whatsapp_number, greeting_message || '']);
      if (!result.affectedRows) return res.status(503).json({ erro: 'Configurações da loja não encontradas.' });
      return res.json({ mensagem: 'Configurações atualizadas com sucesso!' });
    }

    db.mockData.store_settings = {
      ...db.mockData.store_settings,
      store_name: store_name.trim(),
      whatsapp_number,
      greeting_message: greeting_message || ''
    };

    return res.json({
      mensagem: 'Configurações atualizadas com sucesso!',
      settings: db.mockData.store_settings
    });
  } catch (error) {
    console.error('Erro ao salvar configurações:', error);
    res.status(500).json({ erro: 'Erro ao salvar configurações.' });
  }
}

module.exports = {
  login,
  getSettings,
  updateSettings
};

