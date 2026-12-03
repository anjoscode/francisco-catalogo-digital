// src/controllers/authController.js
// Controlador de Autenticação para Clientes e Administradores
const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET não configurado. Defina JWT_SECRET no arquivo .env');
}

/**
 * 1. Registro de novos clientes
 * POST /api/auth/register
 */
async function register(req, res) {
  if (process.env.ENABLE_CUSTOMER_ACCOUNTS !== 'true') return res.status(403).json({ erro: 'Cadastro de clientes temporariamente desativado.' });
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ erro: 'Nome, e-mail e senha são obrigatórios.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ erro: 'A senha deve conter no mínimo 6 caracteres.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanPhone = phone ? phone.trim() : '';
    const cleanAddress = address ? address.trim() : '';

    // Verifica se e-mail já está cadastrado
    if (!db.isUsingFallback()) {
      try {
        const existingUsers = await db.query(
          'SELECT id FROM users WHERE email = ?',
          [cleanEmail]
        );
        if (existingUsers && existingUsers.length > 0) {
          return res.status(409).json({ erro: 'Este e-mail já está cadastrado. Faça login ou use outro.' });
        }
      } catch (dbErr) {
        // Se a tabela users ainda não existir no MySQL, tenta fallback de tabela administrators
        console.warn('Falha na consulta de cadastro:', dbErr.code || dbErr.name);
        return res.status(503).json({ erro: 'Cadastro temporariamente indisponível.' });
      }
    }

    // Verificação no fallback de contingência
    const existingInMock = (db.mockData.users || []).find(
      (u) => u.email.toLowerCase() === cleanEmail
    );
    if (existingInMock) {
      return res.status(409).json({ erro: 'Este e-mail já está cadastrado. Faça login ou use outro.' });
    }

    // Criptografia da senha com bcrypt
    const passwordHash = await bcrypt.hash(password, 10);
    const role = 'client';

    let userId = null;

    if (!db.isUsingFallback()) {
      try {
        const insertRes = await db.query(
          `INSERT INTO users (name, email, password_hash, role, phone, address)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [cleanName, cleanEmail, passwordHash, role, cleanPhone, cleanAddress]
        );
        userId = insertRes.insertId;
      } catch (insertErr) {
        if (insertErr.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ erro: 'Este e-mail já está cadastrado.' });
        }
        console.warn('Falha ao registrar cliente:', insertErr.code || insertErr.name);
        return res.status(503).json({ erro: 'Cadastro temporariamente indisponível.' });
      }
    }

    if (!userId && !db.isUsingFallback()) {
      return res.status(503).json({ erro: 'Não foi possível confirmar o cadastro no banco.' });
    }

    if (!userId) {
      const usersList = db.mockData.users || [];
      userId = usersList.length > 0 ? Math.max(...usersList.map((u) => u.id)) + 1 : 10;
      const newUser = {
        id: userId,
        name: cleanName,
        email: cleanEmail,
        password_hash: passwordHash,
        role,
        phone: cleanPhone,
        address: cleanAddress,
        created_at: new Date()
      };
      if (!db.mockData.users) db.mockData.users = [];
      db.mockData.users.push(newUser);
    }

    // Gera o token JWT com role de cliente
    const token = jwt.sign(
      { id: userId, name: cleanName, email: cleanEmail, role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      mensagem: 'Cadastro realizado com sucesso!',
      token,
      user: {
        id: userId,
        name: cleanName,
        email: cleanEmail,
        role,
        phone: cleanPhone,
        address: cleanAddress
      }
    });
  } catch (error) {
    console.error('Erro no registro de cliente:', error);
    res.status(500).json({ erro: 'Erro interno ao realizar cadastro.' });
  }
}

/**
 * 2. Login unificado (Clientes e Administrador)
 * POST /api/auth/login
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ erro: 'Informe e-mail e senha para prosseguir.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    let user = null;

    // Busca no MySQL
    if (!db.isUsingFallback()) {
      try {
        // Tenta buscar na tabela users
        const rows = await db.query('SELECT * FROM users WHERE email = ?', [cleanEmail]);
        if (rows && rows.length > 0) {
          user = rows[0];
        }
      } catch (err) {
        console.warn('Consulta a users no MySQL:', err.message);
      }

      // Se não encontrou, busca na tabela administrators para retrocompatibilidade
      if (!user) {
        try {
          const adminRows = await db.query('SELECT * FROM administrators WHERE email = ?', [cleanEmail]);
          if (adminRows && adminRows.length > 0) {
            user = { ...adminRows[0], role: 'admin' };
          }
        } catch (adminErr) {
          console.warn('Consulta a administrators no MySQL:', adminErr.message);
        }
      }
    }

    // Contas da contingência ficam restritas ao modo de contingência.
    if (!user && db.isUsingFallback()) {
      const mockUsers = db.mockData.users || [];
      user = mockUsers.find((u) => u.email.toLowerCase() === cleanEmail);

      if (!user) {
        const mockAdmins = db.mockData.administrators || [];
        const adminFound = mockAdmins.find((a) => a.email.toLowerCase() === cleanEmail);
        if (adminFound) {
          user = { ...adminFound, role: 'admin' };
        }
      }
    }

    if (!user) {
      return res.status(401).json({ erro: 'Credenciais inválidas. Verifique seu e-mail e senha.' });
    }

    const senhaValida = typeof password === 'string' && Boolean(user.password_hash) &&
      await bcrypt.compare(password, user.password_hash).catch(() => false);

    if (!senhaValida) {
      return res.status(401).json({ erro: 'Credenciais inválidas. Verifique seu e-mail e senha.' });
    }

    const userRole = user.role || 'client';
    if (userRole === 'client' && process.env.ENABLE_CUSTOMER_ACCOUNTS !== 'true') return res.status(403).json({ erro: 'Contas de clientes temporariamente desativadas.' });

    // Emissão do token JWT com payload enriquecido
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: userRole
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({
      mensagem: 'Login realizado com sucesso!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: userRole,
        phone: user.phone || '',
        address: user.address || ''
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ erro: 'Erro interno durante a autenticação.' });
  }
}

/**
 * 3. Obter dados do usuário conectado
 * GET /api/auth/me
 */
async function getProfile(req, res) {
  try {
    const userPayload = req.user;
    if (!userPayload) {
      return res.status(401).json({ erro: 'Não autenticado.' });
    }

    return res.json({
      user: userPayload
    });
  } catch (error) {
    console.error('Erro ao obter perfil:', error);
    res.status(500).json({ erro: 'Erro ao consultar usuário.' });
  }
}

module.exports = {
  register,
  login,
  getProfile
};

