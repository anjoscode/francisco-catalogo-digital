// server.js
// Ponto de entrada da API REST do Projeto FRANCISCO (Catálogo de Perfumes e Bem-Estar)
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Módulo de banco de dados
const db = require('./src/config/database');

// Importação das rotas da aplicação
const categoriesRoutes = require('./src/routes/categoriesRoutes');
const productsRoutes = require('./src/routes/productsRoutes');
const ordersRoutes = require('./src/routes/ordersRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const authRoutes = require('./src/routes/authRoutes');
const reviewsRoutes = require('./src/routes/reviewsRoutes');

// Inicialização da aplicação Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares essenciais
app.disable('x-powered-by');
const allowedOrigins = new Set(
  (process.env.CORS_ORIGINS || (process.env.VERCEL ? 'https://francisco-catalogo-digital.vercel.app' : (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174')))
    .split(',').map(value => value.trim()).filter(Boolean)
);
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  res.set('Referrer-Policy', 'no-referrer');
  if (req.path.startsWith('/api/')) res.set('Cache-Control', 'no-store');
  if (req.headers.origin && !allowedOrigins.has(req.headers.origin)) {
    return res.status(403).json({ erro: 'Origem não autorizada.' });
  }
  next();
});
app.use(cors({ origin: (origin, callback) => callback(null, !origin || allowedOrigins.has(origin)) }));
app.use(express.json({ limit: '100kb' }));

let databaseReady;
if (process.env.VERCEL) {
  app.use(async (req,res,next) => {
    if (!databaseReady) databaseReady = db.testConnection();
    if (!(await databaseReady)) {
      databaseReady = undefined;
      return res.status(503).json({erro:'Banco de dados indisponível.'});
    }
    next();
  });
}
// Rotas da API REST
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/reviews', reviewsRoutes);

app.get('/api/features', (req, res) => res.json({ customerAccounts: process.env.ENABLE_CUSTOMER_ACCOUNTS === 'true' }));

// Rota de saúde e status do sistema
app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    projeto: 'FRANCISCO — Produtos & Bem-Estar',
    mensagem: 'API Express rodando com sucesso!',
    modo_banco: db.isUsingFallback() ? 'Fallback (Armazenamento Integrado)' : 'MySQL Ativo'
  });
});

// Confirma o banco antes de aceitar requisições.
async function startServer() {
  const connected = await db.testConnection();
  if (!connected && process.env.NODE_ENV === 'production') {
    throw new Error('MySQL indisponível. A contingência não é permitida em produção.');
  }
  app.listen(PORT, () => {
    console.log(`FRANCISCO — API ativa na porta ${PORT}`);
  });
}

if (!process.env.VERCEL) startServer().catch(async () => {
  console.error('Não foi possível iniciar a API com segurança.');
  try { await db.pool.end(); } catch {}
  process.exitCode = 1;
});

module.exports = app;
