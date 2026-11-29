// src/routes/categoriesRoutes.js
// Definição das rotas de Categorias da API REST
const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middlewares/authMiddleware');
const categoriesController = require('../controllers/categoriesController');

// GET /api/categories -> Lista todas as categorias
router.get('/', categoriesController.getAllCategories);

// POST /api/categories -> Cadastra uma nova categoria
router.post('/', requireAdmin, categoriesController.createCategory);

// DELETE /api/categories/:id -> Remove uma categoria
router.delete('/:id', requireAdmin, categoriesController.deleteCategory);

module.exports = router;

