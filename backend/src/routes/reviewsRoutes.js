const express = require('express');
const db = require('../config/database');
const { verifyToken, requireAdmin } = require('../middlewares/authMiddleware');
const router = express.Router();
const { customerAccountsEnabled } = require('../config/storeFeatures');

const validId = value => /^\d+$/.test(String(value)) && Number.isSafeInteger(Number(value)) && Number(value) > 0 && Number(value) <= 2147483647;
const persistent = (req, res, next) => db.isUsingFallback()
  ? res.status(503).json({ erro: 'Avaliações exigem o banco de dados conectado.' })
  : next();
const safe = handler => async (req, res) => {
  try { await handler(req, res); }
  catch (error) {
    console.error('Falha nas avaliações:', error.code || 'erro interno');
    res.status(503).json({ erro: 'Avaliações temporariamente indisponíveis.' });
  }
};

// Apenas avaliações aprovadas são públicas, sem dados pessoais do cliente.
router.get('/products/:id', persistent, safe(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ erro: 'Produto inválido.' });
  const id = Number(req.params.id);
  const products = await db.query('SELECT id FROM products WHERE id = ? AND is_active = 1', [id]);
  if (!products.length) return res.status(404).json({ erro: 'Produto indisponível.' });
  const [summary] = await db.query("SELECT COUNT(*) AS total, AVG(rating) AS average FROM product_reviews WHERE product_id = ? AND status = 'approved'", [id]);
  const reviews = await db.query("SELECT id, rating, comment, updated_at FROM product_reviews WHERE product_id = ? AND status = 'approved' ORDER BY updated_at DESC, id DESC LIMIT 50", [id]);
  res.json({ total: Number(summary.total), average: summary.average == null ? null : Number(summary.average), reviews });
}));

// Uma avaliação por cliente e produto. Qualquer alteração volta para moderação.
router.put('/products/:id', (req, res, next) => customerAccountsEnabled() ? next() : res.status(403).json({ erro: 'Envio de avaliações temporariamente desativado.' }), verifyToken, persistent, safe(async (req, res) => {
  if (req.user.role !== 'client' || !validId(req.user.id)) return res.status(403).json({ erro: 'Apenas clientes podem avaliar.' });
  const { rating, comment = '' } = req.body || {};
  if (!validId(req.params.id) || !Number.isInteger(rating) || rating < 1 || rating > 5 || typeof comment !== 'string' || comment.length > 500) {
    return res.status(400).json({ erro: 'Informe uma nota de 1 a 5 e comentário de até 500 caracteres.' });
  }
  const users = await db.query("SELECT id FROM users WHERE id = ? AND email = ? AND role = 'client'", [req.user.id, req.user.email]);
  if (!users.length) return res.status(403).json({ erro: 'Conta de cliente indisponível.' });
  const products = await db.query('SELECT id FROM products WHERE id = ? AND is_active = 1', [Number(req.params.id)]);
  if (!products.length) return res.status(404).json({ erro: 'Produto indisponível.' });
  await db.query("INSERT INTO product_reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE rating = ?, comment = ?, status = 'pending'", [Number(req.params.id), req.user.id, rating, comment.trim(), rating, comment.trim()]);
  res.json({ status: 'pending', mensagem: 'Avaliação recebida para moderação.' });
}));

router.get('/moderation', requireAdmin, persistent, safe(async (req, res) => {
  const status = req.query.status || 'pending';
  if (!['pending','approved','rejected'].includes(status)) return res.status(400).json({ erro: 'Situação inválida.' });
  const reviews = await db.query('SELECT r.id, r.product_id, p.name AS product_name, r.rating, r.comment, r.status, r.updated_at FROM product_reviews r JOIN products p ON p.id = r.product_id WHERE r.status = ? ORDER BY r.updated_at DESC, r.id DESC LIMIT 100', [status]);
  res.json(reviews);
}));

router.patch('/moderation/:id', requireAdmin, persistent, safe(async (req, res) => {
  const { status } = req.body || {};
  if (!validId(req.params.id) || !['approved','rejected'].includes(status)) return res.status(400).json({ erro: 'Moderação inválida.' });
  const result = await db.query('UPDATE product_reviews SET status = ? WHERE id = ?', [status, Number(req.params.id)]);
  if (!result.affectedRows) return res.status(404).json({ erro: 'Avaliação não encontrada.' });
  res.json({ status });
}));

module.exports = router;
