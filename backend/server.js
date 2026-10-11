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

// Inicialização da aplicação Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares essenciais
app.use(cors()); // Permite requisições do frontend React
app.use(express.json()); // Permite ler o corpo das requisições em formato JSON

// Rotas da API REST
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/admin', adminRoutes);

// Rota de saúde e status do sistema
app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    projeto: 'FRANCISCO — Produtos & Bem-Estar',
    mensagem: 'API Express rodando com sucesso!',
    modo_banco: db.isUsingFallback() ? 'Fallback (Armazenamento Integrado)' : 'MySQL Ativo na porta 3306'
  });
});

// Inicialização do servidor
app.listen(PORT, async () => {
  console.log('====================================================');
  console.log(`🌿 FRANCISCO — Produtos & Bem-Estar - Back-End Ativo`);
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`🔗 Teste: http://localhost:${PORT}/api/status`);
  console.log('====================================================');
  
  // Testa a conexão com o MySQL
  await db.testConnection();
});
