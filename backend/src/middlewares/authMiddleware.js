// src/middlewares/authMiddleware.js
// Middleware para verificação e decodificação de tokens JWT e controle de permissões por Role
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET não configurado no backend. Defina a variável no arquivo .env');
}

/**
 * Verifica se a requisição possui um token JWT válido no cabeçalho Authorization
 */
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ erro: 'Acesso não autorizado. Token não fornecido.' });
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ erro: 'Formato de token inválido. Esperado: Bearer <token>' });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    if (!decoded || typeof decoded !== 'object' || !Number.isSafeInteger(decoded.id) || decoded.id <= 0 ||
        typeof decoded.email !== 'string' || !decoded.email.trim() || !['admin', 'client'].includes(decoded.role) ||
        !Number.isFinite(decoded.exp)) {
      return res.status(401).json({ erro: 'Sessão inválida. Faça login novamente.' });
    }
    if (decoded.role === 'client' && process.env.ENABLE_CUSTOMER_ACCOUNTS !== 'true') return res.status(403).json({ erro: 'Contas de clientes temporariamente desativadas.' });
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ erro: 'Token inválido ou expirado. Faça login novamente.' });
  }
}

/**
 * Garante que o usuário autenticado tenha privilégio de Administrador ('admin')
 */
function requireAdmin(req, res, next) {
  return verifyToken(req, res, async () => {
    const user = req.user;
    const denied = () => res.status(403).json({ erro: 'Acesso negado. Apenas administradores podem acessar este recurso.' });
    if (user?.role !== 'admin' || !Number.isSafeInteger(user.id) || user.id <= 0 ||
        typeof user.email !== 'string' || !user.email.trim()) return denied();
    try {
      const db = require('../config/database');
      const email = user.email.trim().toLowerCase();
      let account;
      if (db.isUsingFallback()) {
        account = db.mockData.users.find(row => row.email.toLowerCase() === email);
        if (!account) {
          const legacy = db.mockData.administrators.find(row => row.email.toLowerCase() === email);
          if (legacy) account = { ...legacy, role: 'admin' };
        }
      } else {
        const rows = await db.query('SELECT id, role FROM users WHERE email = ?', [email]);
        account = rows[0];
        if (!account) {
          const legacy = await db.query('SELECT id FROM administrators WHERE email = ?', [email]);
          if (legacy[0]) account = { ...legacy[0], role: 'admin' };
        }
      }
      if (!account || account.role !== 'admin' || Number(account.id) !== user.id) return denied();
    } catch (error) {
      console.warn('Falha na verificação administrativa:', error.code || error.name);
      return res.status(503).json({ erro: 'Não foi possível confirmar as permissões administrativas.' });
    }
    return next();
  });
}

module.exports = {
  verifyToken,
  requireAdmin
};

