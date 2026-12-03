// Carga incremental do catálogo, sem copiar usuários ou pedidos de demonstração.
// Execute apenas após criar as tabelas e configurar o .env.
require('dotenv').config();
const db = require('../src/config/database');
const { normalizeName, variants, variantNames } = require('../src/config/bortolettoCatalog');

async function main() {
  const connection = await db.pool.getConnection();
  try {
    await connection.beginTransaction();
    const [existingCategories] = await connection.query('SELECT id, slug FROM categories');
    const categoryIds = new Map(existingCategories.map(c => [c.slug, c.id]));
    for (const category of db.mockData.categories) {
      if (categoryIds.has(category.slug)) continue;
      const [result] = await connection.execute('INSERT INTO categories (name, slug) VALUES (?, ?)', [category.name, category.slug]);
      categoryIds.set(category.slug, result.insertId);
    }
    const [existing] = await connection.query('SELECT p.name, c.slug FROM products p JOIN categories c ON c.id = p.category_id');
    const known = new Set(existing.map(p => p.slug + ':' + normalizeName(p.name)));
    const aliasIndex = new Map();
    for (const variant of variants) {
      const aliases = variantNames(variant).map(name => variant.categorySlug + ':' + normalizeName(name));
      for (const alias of aliases) aliasIndex.set(alias, aliases);
    }
    let inserted = 0;
    let skipped = 0;
    for (const product of db.mockData.products) {
      const category = db.mockData.categories.find(c => c.id === product.category_id);
      if (!category) throw new Error('Categoria não encontrada na carga.');
      const key = category.slug + ':' + normalizeName(product.name);
      const aliases = aliasIndex.get(key) || [key];
      if (aliases.some(alias => known.has(alias))) { skipped++; continue; }
      await connection.execute(
        'INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [categoryIds.get(category.slug), product.name, product.description || '', product.price, product.image_url || null, Number(Boolean(product.is_featured)), Number(Boolean(product.is_active))]
      );
      for (const alias of aliases) known.add(alias);
      inserted++;
    }
    await connection.commit();
    console.log('Catálogo: ' + inserted + ' produtos inseridos; ' + skipped + ' cadastros existentes preservados.');
    console.log('Nenhum cliente, pedido ou avaliação de demonstração foi importado.');
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally { connection.release(); }
}
main().catch(error => {
  console.error('Carga interrompida: ' + (error.code || error.message));
  process.exitCode = 1;
}).finally(() => db.pool.end());
