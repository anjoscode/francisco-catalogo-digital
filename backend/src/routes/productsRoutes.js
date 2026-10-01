// src/routes/productsRoutes.js
// Definição das rotas de Produtos da API REST
const express = require('express');
const router = express.Router();
const productsController = require('../controllers/productsController');

// GET /api/products -> Lista todos os produtos (suporta ?category_id=X e ?search=Y)
router.get('/', productsController.getAllProducts);

// GET /api/products/:id -> Detalhes de um produto específico
router.get('/:id', productsController.getProductById);

// POST /api/products -> Cadastra um novo produto (usado no painel admin)
router.post('/', productsController.createProduct);

// PUT /api/products/:id -> Atualiza os dados de um produto
router.put('/:id', productsController.updateProduct);

// DELETE /api/products/:id -> Remove um produto do catálogo
router.delete('/:id', productsController.deleteProduct);

module.exports = router;

