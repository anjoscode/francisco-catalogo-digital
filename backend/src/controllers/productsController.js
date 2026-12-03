// src/controllers/productsController.js
// Controlador de Produtos: gerencia o catálogo de perfumes e itens de bem-estar
const db = require('../config/database');
const { withOlfactoryProfile } = require('../config/bortolettoCatalog');

const normalizeSearch = (value) => String(value || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

// 1. Listar todos os produtos (com filtros opcionais por categoria ou termo de busca)
// GET /api/products?category_id=1&search=floral
async function getAllProducts(req, res) {
  try {
    const { category_id, search, featured, all } = req.query;

    if (!db.isUsingFallback()) {
      let sql = `
        SELECT p.*, c.name AS category_name 
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE 1 = 1
      `;
      const params = [];

      // Por padrão, esconde inativos a não ser que all=true (usado no painel admin)
      if (all !== 'true') {
        sql += ' AND p.is_active = 1';
      }

      if (category_id) {
        sql += ' AND p.category_id = ?';
        params.push(category_id);
      }

      if (featured === 'true') {
        sql += ' AND p.is_featured = 1';
      }

      if (search) {
        sql += ' AND (p.name LIKE ? OR p.description LIKE ?)';
        params.push(`%${search}%`, `%${search}%`);
      }

      sql += ' ORDER BY p.id DESC';
      const products = await db.query(sql, params);
      return res.json(products.map(withOlfactoryProfile));
    }

    // Modo Contingência (Fallback)
    let filtered = [...db.mockData.products];
    if (all !== 'true') {
      filtered = filtered.filter(p => p.is_active === 1 || p.is_active === true);
    }
    if (category_id) {
      filtered = filtered.filter(p => p.category_id === parseInt(category_id));
    }
    if (featured === 'true') {
      filtered = filtered.filter(p => p.is_featured === 1 || p.is_featured === true);
    }
    if (search) {
      const termo = normalizeSearch(search);
      filtered = filtered.filter(p =>
        normalizeSearch(p.name).includes(termo) || normalizeSearch(p.description).includes(termo)
      );
    }

    return res.json(filtered.map(withOlfactoryProfile));
  } catch (error) {
    console.error('Erro ao listar produtos:', error);
    res.status(500).json({ erro: 'Erro interno ao buscar produtos.' });
  }
}

// 2. Obter um produto por ID
// GET /api/products/:id
async function getProductById(req, res) {
  try {
    const { id } = req.params;

    if (!db.isUsingFallback()) {
      const sql = `
        SELECT p.*, c.name AS category_name 
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE p.id = ? AND p.is_active = 1
      `;
      const rows = await db.query(sql, [id]);
      if (rows.length === 0) {
        return res.status(404).json({ erro: 'Produto não encontrado.' });
      }
      return res.json(withOlfactoryProfile(rows[0]));
    }

    // Modo Contingência
    const produto = db.mockData.products.find(p => p.id === parseInt(id) && Number(p.is_active) === 1);
    if (!produto) {
      return res.status(404).json({ erro: 'Produto não encontrado.' });
    }
    return res.json(withOlfactoryProfile(produto));
  } catch (error) {
    console.error('Erro ao buscar produto por ID:', error);
    res.status(500).json({ erro: 'Erro interno ao consultar produto.' });
  }
}

// 3. Cadastrar novo produto
// POST /api/products
// Fluxo didático: Formulário Admin -> POST /api/products -> Controller -> INSERT INTO products -> Retorna Produto Criado
async function createProduct(req, res) {
  try {
    const { category_id, name, description, price, image_url, is_featured, is_active } = req.body;

    if (!name || price == null || !category_id) {
      return res.status(400).json({ erro: 'Nome, preço e categoria são campos obrigatórios.' });
    }

    const valorPreco = Number(price);
    const idCategoria = Number(category_id);
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 150 ||
        !['string', 'number'].includes(typeof price) || String(price).trim() === '' ||
        !Number.isFinite(valorPreco) || valorPreco < 0 || valorPreco > 99999999.99 ||
        !Number.isSafeInteger(idCategoria) || idCategoria < 1) {
      return res.status(400).json({ erro: 'Informe nome, preço e categoria válidos.' });
    }
    const emDestaque = is_featured ? 1 : 0;
    const ativo = is_active !== undefined ? (is_active ? 1 : 0) : 1;
    const foto = image_url || 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop';

    if (!db.isUsingFallback()) {
      const sql = `
        INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      const result = await db.query(sql, [
        idCategoria,
        name.trim(),
        description || '',
        valorPreco,
        foto,
        emDestaque,
        ativo
      ]);

      return res.status(201).json({
        id: result.insertId,
        mensagem: 'Produto cadastrado com sucesso!',
        produto: {
          id: result.insertId,
          category_id: idCategoria,
          name: name.trim(),
          description,
          price: valorPreco,
          image_url: foto,
          is_featured: emDestaque,
          is_active: ativo
        }
      });
    }

    // Modo Contingência
    const categoria = db.mockData.categories.find(c => c.id === idCategoria);
    const novoProduto = {
      id: db.mockData.products.length > 0 ? Math.max(...db.mockData.products.map(p => p.id)) + 1 : 1,
      category_id: idCategoria,
      category_name: categoria ? categoria.name : 'Geral',
      name: name.trim(),
      description: description || '',
      price: valorPreco,
      image_url: foto,
      is_featured: emDestaque,
      is_active: ativo,
      created_at: new Date()
    };

    db.mockData.products.unshift(novoProduto);
    return res.status(201).json({
      mensagem: 'Produto cadastrado com sucesso!',
      produto: novoProduto
    });
  } catch (error) {
    console.error('Erro ao cadastrar produto:', error);
    res.status(500).json({ erro: 'Erro interno ao cadastrar produto.' });
  }
}

// 4. Atualizar produto existente
// PUT /api/products/:id
async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { category_id, name, description, price, image_url, is_featured, is_active } = req.body;

    const valorPreco = Number(price);
    const idCategoria = Number(category_id);
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 150 ||
        !['string', 'number'].includes(typeof price) || String(price).trim() === '' ||
        !Number.isFinite(valorPreco) || valorPreco < 0 || valorPreco > 99999999.99 ||
        !Number.isSafeInteger(idCategoria) || idCategoria < 1) {
      return res.status(400).json({ erro: 'Informe nome, preço e categoria válidos.' });
    }
    const emDestaque = is_featured ? 1 : 0;
    const ativo = is_active !== undefined ? (is_active ? 1 : 0) : 1;

    if (!db.isUsingFallback()) {
      const sql = `
        UPDATE products 
        SET category_id = ?, name = ?, description = ?, price = ?, image_url = ?, is_featured = ?, is_active = ?
        WHERE id = ?
      `;
      await db.query(sql, [idCategoria, name, description, valorPreco, image_url, emDestaque, ativo, id]);
      return res.json({ mensagem: 'Produto atualizado com sucesso!' });
    }

    // Modo Contingência
    const index = db.mockData.products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
      return res.status(404).json({ erro: 'Produto não encontrado.' });
    }

    const categoria = db.mockData.categories.find(c => c.id === idCategoria);
    db.mockData.products[index] = {
      ...db.mockData.products[index],
      category_id: idCategoria,
      category_name: categoria ? categoria.name : db.mockData.products[index].category_name,
      name,
      description,
      price: valorPreco,
      image_url,
      is_featured: emDestaque,
      is_active: ativo
    };

    return res.json({ mensagem: 'Produto atualizado com sucesso!', produto: db.mockData.products[index] });
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    res.status(500).json({ erro: 'Erro interno ao atualizar produto.' });
  }
}

// 5. Excluir produto por ID
// DELETE /api/products/:id
async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    if (!db.isUsingFallback()) {
      await db.query('DELETE FROM products WHERE id = ?', [id]);
      return res.json({ mensagem: 'Produto excluído com sucesso!' });
    }

    // Modo Contingência
    db.mockData.products = db.mockData.products.filter(p => p.id !== parseInt(id));
    return res.json({ mensagem: 'Produto excluído com sucesso!' });
  } catch (error) {
    console.error('Erro ao excluir produto:', error);
    res.status(500).json({ erro: 'Erro ao excluir produto. Ele pode estar vinculado a pedidos passados.' });
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};

