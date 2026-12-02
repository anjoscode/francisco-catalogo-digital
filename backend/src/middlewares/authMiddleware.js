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
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ erro: 'Token inválido ou expirado. Faça login novamente.' });
  }
}

/**
 * Garante que o usuário autenticado tenha privilégio de Administrador ('admin')
 */
function requireAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user && req.user.role === 'admin') {
      return next();
    }
    return res.status(403).json({ erro: 'Acesso negado. Apenas administradores podem acessar este recurso.' });
  });
}

module.exports = {
  verifyToken,
  requireAdmin
};

