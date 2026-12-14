// Smoke test somente leitura; nunca registra pedidos, usa credenciais ou imprime respostas privadas.
const assert = require('node:assert/strict');
const storefront = 'https://francisco-catalogo-digital.vercel.app';
const api = 'https://francisco-catalogo-digital-q4g7.vercel.app/api';
const failures = [];
async function get(url, expected, headers = {}) {
  const response = await fetch(url, { method: 'GET', headers, redirect: 'manual', signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, expected, 'HTTP inesperado');
  return response;
}
async function check(label, fn) {
  try { await fn(); console.log('OK:', label); }
  catch (error) { failures.push(label); console.error('FALHA:', label, error.message); }
}
async function main() {
  await check('API persistente', async () => {
    const data = await (await get(api + '/status', 200)).json();
    assert.equal(data.status, 'ok');
    assert.equal(data.modo_banco, 'MySQL Ativo');
  });
  await check('Checkout comercial sem cadastro de clientes', async () => {
    const features = await (await get(api + '/features', 200)).json();
    assert.equal(features.commercialOrders, true, 'Checkout comercial indisponível');
    assert.equal(features.customerAccounts, false, 'Cadastro de clientes habilitado');
  });
  await check('Catálogo público', async () => {
    const data = await (await get(api + '/products', 200)).json();
    assert.ok(Array.isArray(data) && data.length > 0, 'Catálogo vazio');
    assert.ok(data.every(p => Number(p.is_active) === 1 && p.price !== null && p.price !== '' && Number.isFinite(Number(p.price)) && Number(p.price) >= 0), 'Produto inválido ou inativo');
    console.log('Produtos públicos:', data.length);
  });
  await check('Categorias públicas', async () => {
    const data = await (await get(api + '/categories', 200)).json();
    assert.ok(Array.isArray(data) && data.length > 0, 'Categorias vazias');
    console.log('Categorias:', data.length);
  });
  await check('Pedidos e catálogo privado protegidos', async () => {
    await get(api + '/orders', 401);
    await get(api + '/products?all=true', 401);
    await get(api + '/reviews/moderation?status=pending', 401);
  });
  await check('Origem da loja autorizada', async () => {
    const r = await get(api + '/status', 200, { Origin: storefront });
    assert.equal(r.headers.get('access-control-allow-origin'), storefront);
    await get(api + '/status', 403, { Origin: 'https://example.invalid' });
  });
  await check('Página pública', async () => {
    const r = await get(storefront + '/', 200);
    assert.match(await r.text(), /FRANCISCO/i);
  });
  await check('Painel sem indexação', async () => {
    const r = await get(storefront + '/admin', 200);
    assert.match(r.headers.get('x-robots-tag') || '', /noindex/i);
  });
  await check('Página inexistente retorna 404', async () => {
    await get(storefront + '/verificacao-rota-inexistente-francisco', 404);
  });
  await check('Sitemap e robots', async () => {
    assert.ok((await (await get(storefront + '/sitemap.xml', 200)).text()).includes(storefront + '/'));
    assert.match(await (await get(storefront + '/robots.txt', 200)).text(), /sitemap:/i);
  });
  if (failures.length) process.exitCode = 1;
}
main().catch(error => { console.error('Falha na auditoria:', error.message); process.exitCode = 1; });
