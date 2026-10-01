// src/controllers/categoriesController.js
// Controlador de Categorias: responsável por listar, criar e remover categorias do catálogo
const db = require('../config/database');

// 1. Listar todas as categorias
// GET /api/categories
async function getAllCategories(req, res) {
  try {
    if (!db.isUsingFallback()) {
      const rows = await db.query('SELECT * FROM categories ORDER BY name ASC');
      return res.json(rows);
    }
    // Modo Contingência (Fallback)
    return res.json(db.mockData.categories);
  } catch (error) {
    console.error('Erro ao listar categorias:', error);
    res.status(500).json({ erro: 'Erro interno ao buscar categorias.' });
  }
}

// 2. Criar uma nova categoria
// POST /api/categories
async function createCategory(req, res) {
  try {
    const { name } = req.body;
    if (!name || name.trim() === '') {
      return res.status(400).json({ erro: 'O nome da categoria é obrigatório.' });
    }

    // Gera um slug amigável (ex: "Óleos e Cremes" -> "oleos-e-cremes")
    const slug = name
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (!db.isUsingFallback()) {
      const sql = 'INSERT INTO categories (name, slug) VALUES (?, ?)';
      const result = await db.query(sql, [name.trim(), slug]);
      return res.status(201).json({
        id: result.insertId,
        name: name.trim(),
        slug,
        mensagem: 'Categoria criada com sucesso!'
      });
    }

    // Modo Contingência
    const novaCategoria = {
      id: db.mockData.categories.length + 1,
      name: name.trim(),
      slug,
      created_at: new Date()
    };
    db.mockData.categories.push(novaCategoria);
    return res.status(201).json({ ...novaCategoria, mensagem: 'Categoria criada com sucesso!' });
  } catch (error) {
    console.error('Erro ao criar categoria:', error);
    res.status(500).json({ erro: 'Erro ao criar nova categoria.' });
  }
}

// 3. Deletar categoria por ID
// DELETE /api/categories/:id
async function deleteCategory(req, res) {
  try {
    const { id } = req.params;

    if (!db.isUsingFallback()) {
      await db.query('DELETE FROM categories WHERE id = ?', [id]);
      return res.json({ mensagem: 'Categoria removida com sucesso!' });
    }

    // Modo Contingência
    db.mockData.categories = db.mockData.categories.filter(c => c.id !== parseInt(id));
    return res.json({ mensagem: 'Categoria removida com sucesso!' });
  } catch (error) {
    console.error('Erro ao deletar categoria:', error);
    res.status(500).json({ erro: 'Erro ao remover categoria. Verifique se existem produtos associados a ela.' });
  }
}

module.exports = {
  getAllCategories,
  createCategory,
  deleteCategory
};

