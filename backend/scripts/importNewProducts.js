// Importação separada dos novos produtos. Por padrão, apenas valida o cadastro.
require('dotenv').config();
const fs = require('node:fs');
const path = require('node:path');
const manifest = require('../../database/pending/novos-produtos-atlantica.json');
const { normalizeName } = require('../src/config/bortolettoCatalog');
const imagesDir = path.resolve(__dirname, '../../frontend/public/images');
const apply = process.argv.includes('--apply');
const selected = process.argv.filter(arg => arg.startsWith('--only=')).map(arg => arg.slice('--only='.length));

async function main() {
  if (!Array.isArray(manifest.products) || !manifest.products.length) throw new Error('Manifesto vazio.');
  for (const image of selected) {
    if (manifest.products.filter(p => p.image === image).length !== 1) throw new Error('Seleção ausente ou ambígua: ' + image);
  }
  const products = selected.length ? manifest.products.filter(p => selected.includes(p.image)) : manifest.products;
  if (selected.length) console.log('Importação seletiva: ' + products.length + ' de ' + manifest.products.length + ' cadastros.');
  const keys = new Set();
  const problems = [];
  for (const product of products) {
    const { name, category, price, description, image } = product;
    if (apply && (product.approved !== true || product.price_confirmed !== true || product.image_visually_verified !== true)) {
      problems.push('Aprovação comercial, preço e foto original ainda não confirmados: ' + name);
    }
    if (typeof name !== 'string' || !name.trim() || name.length > 150 ||
        typeof category !== 'string' || !category.trim() ||
        typeof description !== 'string' || !description.trim() ||
        typeof price !== 'number' || !Number.isFinite(price) || price <= 0 ||
        price > 99999999.99 || Math.abs(price * 100 - Math.round(price * 100)) > 0.000001) {
      problems.push('Cadastro inválido: ' + (name || '(sem nome)'));
      continue;
    }
    const key = category + ':' + normalizeName(name);
    if (keys.has(key)) problems.push('Cadastro duplicado: ' + name);
    keys.add(key);
    if (typeof image !== 'string' || !/^[a-z0-9-]+\.webp$/.test(image)) {
      problems.push('Nome de imagem inválido: ' + name);
      continue;
    }
    const file = path.join(imagesDir, image);
    try {
      const bytes = fs.readFileSync(file);
      if (bytes.length < 16 || bytes.toString('ascii', 0, 4) !== 'RIFF' ||
          bytes.toString('ascii', 8, 12) !== 'WEBP') throw new Error('Formato inválido');
    } catch {
      problems.push('Imagem WebP ausente ou inválida: ' + image);
    }
  }
  if (problems.length) {
    for (const problem of problems) console.error(problem);
    throw new Error('Corrija as pendências antes de importar. Nenhum dado foi alterado.');
  }
  console.log(products.length + ' cadastros passaram pela validação estrutural.');
  if (!apply) {
    console.log('Simulação: nenhum dado alterado. Revise preços, disponibilidade e imagens antes de executar com --apply.');
    return;
  }
  const db = require('../src/config/database');
  let connection;
  try {
    connection = await db.pool.getConnection();
    await connection.beginTransaction();
    const [categories] = await connection.query('SELECT id, slug FROM categories');
    const ids = new Map(categories.map(c => [c.slug, c.id]));
    const [existing] = await connection.query('SELECT p.name, c.slug FROM products p JOIN categories c ON p.category_id = c.id');
    const known = new Set(existing.map(p => p.slug + ':' + normalizeName(p.name)));
    let inserted = 0;
    let skipped = 0;
    for (const p of products) {
      if (!ids.has(p.category)) throw new Error('Categoria não encontrada: ' + p.category);
      const key = p.category + ':' + normalizeName(p.name);
      if (known.has(key)) { skipped++; continue; }
      // Cadastros entram inativos; a publicação é feita pelo administrador após revisão.
      await connection.execute(
        'INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active) VALUES (?, ?, ?, ?, ?, 0, 0)',
        [ids.get(p.category), p.name, p.description, p.price, '/images/' + p.image]
      );
      known.add(key);
      inserted++;
    }
    await connection.commit();
    console.log(inserted + ' produtos inativos inseridos; ' + skipped + ' existentes preservados.');
  } catch (error) {
    if (connection) await connection.rollback();
    throw error;
  } finally {
    if (connection) connection.release();
    await db.pool.end();
  }
}
main().catch(error => {
  console.error(error.code || error.message);
  process.exitCode = 1;
});
