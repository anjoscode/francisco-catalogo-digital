// Verificação de integração somente leitura. Não usa credenciais nem altera dados.
const assert = require('node:assert/strict');
const base = new URL(process.argv[2] || 'http://127.0.0.1:5000/api/');
if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
  throw new Error('Informe uma URL base HTTP(S) da API, sem credenciais.');
}
if (!base.pathname.endsWith('/')) base.pathname += '/';
let failures = 0;
async function get(route, expected = 200) {
  const response = await fetch(new URL(route, base), { signal: AbortSignal.timeout(10000), redirect: 'error' });
  assert.equal(response.status, expected, 'HTTP inesperado em ' + route);
  return response.json();
}
async function check(name, action) {
  try { await action(); console.log('OK: ' + name); }
  catch (error) { failures++; console.error('FALHA: ' + name + ' — ' + error.message); }
}
async function main() {
  let categories = [], products = [];
  await check('API em modo MySQL', async () => {
    const status = await get('status');
    assert.equal(status.status, 'ok');
    assert.match(status.modo_banco, /^MySQL Ativo/i);
  });
  await check('Categorias públicas', async () => {
    const data = await get('categories');
    assert.ok(Array.isArray(data) && data.length > 0);
    assert.equal(new Set(data.map(c => String(c.id))).size, data.length);
    categories = data;
    console.log('Categorias: ' + data.length);
  });
  await check('Catálogo público e integridade básica', async () => {
    const data = await get('products');
    assert.ok(Array.isArray(data) && data.length > 0);
    const ids = new Set(categories.map(c => String(c.id)));
    assert.equal(new Set(data.map(p => String(p.id))).size, data.length);
    for (const p of data) {
      assert.ok(typeof p.name === 'string' && p.name.trim(), 'Produto sem nome');
      assert.ok(Number(p.is_active) === 1, 'Produto inativo exposto');
      assert.ok(p.price != null && Number.isFinite(Number(p.price)) && Number(p.price) > 0, 'Preço inválido no produto ' + p.id);
      assert.ok(ids.has(String(p.category_id)), 'Categoria ausente no produto ' + p.id);
    }
    products = data;
    console.log('Produtos públicos: ' + data.length);
  });
  await check('Detalhe e filtro por categoria', async () => {
    assert.ok(products.length, 'Catálogo não validado');
    const p = products[0];
    const detail = await get('products/' + encodeURIComponent(p.id));
    assert.equal(String(detail.id), String(p.id));
    const filtered = await get('products?category_id=' + encodeURIComponent(p.category_id));
    assert.ok(Array.isArray(filtered) && filtered.some(item => String(item.id) === String(p.id)));
    assert.ok(filtered.every(item => String(item.category_id) === String(p.category_id)));
  });
  for (const route of ['products?all=true', 'orders', 'orders/1/items', 'reviews/moderation', 'auth/me']) {
    await check('Bloqueio anônimo: ' + route, () => get(route, 401));
  }
  await check('Avaliações públicas', async () => {
    assert.ok(products.length, 'Catálogo não validado');
    const data = await get('reviews/products/' + encodeURIComponent(products[0].id));
    assert.ok(Number.isInteger(data.total) && data.total >= 0 && Array.isArray(data.reviews));
    assert.ok(data.average === null || (Number.isFinite(data.average) && data.average >= 1 && data.average <= 5));
  });
  console.log(failures ? failures + ' verificação(ões) falharam.' : 'Todas as verificações de leitura passaram.');
  process.exitCode = failures ? 1 : 0;
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
