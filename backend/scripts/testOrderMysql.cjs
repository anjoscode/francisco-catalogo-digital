// Integração em uma base nova e descartável, exclusivamente em MySQL local.
const assert = require('node:assert/strict');
const { randomBytes, randomUUID } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { once } = require('node:events');
const { resolve } = require('node:path');
const mysql = require('mysql2/promise');

async function run() {
  const port = Number(process.env.CHECKOUT_TEST_MYSQL_PORT);
  assert.ok(Number.isInteger(port) && port > 1024 && port !== 3306 && port <= 65535, 'Use a porta de uma instância MySQL descartável.');
  const name = 'francisco_checkout_test_' + randomUUID().replace(/-/g, '').slice(0, 12);
  const instance = await mysql.createConnection({
    host: '127.0.0.1', port, user: 'root', password: '', multipleStatements: true,
  });
  try {
    const schema = readFileSync(resolve(__dirname, '../../database/init_seguro.sql'), 'utf8')
      .replaceAll('francisco_catalog', name)
      .replace(/^  (payment_method|change_for|notes) .*\r?\n/gm, '');
    await instance.query(schema);
    await instance.query("INSERT INTO categories (id, name, slug) VALUES (1, 'Categoria fictícia', 'categoria-ficticia')");
    await instance.query("INSERT INTO products (id, category_id, name, price) VALUES (1, 1, 'Produto fictício', 50)");
    await instance.query("INSERT INTO orders (customer_name, customer_phone, delivery_address, total_amount, status) VALUES ('Registro fictício legado', '', 'Local anterior', 20, 'entregue')");
  } finally {
    await instance.end();
  }
  Object.assign(process.env, {
    DB_HOST: '127.0.0.1', DB_PORT: String(port), DB_USER: 'root', DB_PASSWORD: '', DB_NAME: name,
    DB_SSL: 'false', WHATSAPP_NUMBER: '5500000000000', VERCEL: '1', FRANCISCO_IMPORT_DEMO_CATALOG: 'false',
    JWT_SECRET: randomBytes(32).toString('hex'),
  });
  const db = require('../src/config/database');
  const app = require('../server');
  const server = app.listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const origin = 'http://127.0.0.1:' + server.address().port;
    const post = async (path, body) => {
      const response = await fetch(origin + path, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      return { status: response.status, body: await response.json() };
    };
    const body = {
      request_key: randomUUID(), fulfillment_method: 'delivery', customer_name: 'Cliente fictício',
      address: { postal_code: '12345678', street: 'Rua Fictícia', number: '10', district: 'Bairro Teste', city: 'Cidade Teste', state: 'SP' },
      payment_method: 'cash', change_for: 'R$ 80', items: [{ product_id: 1, price: 50, quantity: 1 }],
    };
    // O modo acadêmico deve bloquear escrita e recuperação antes de habilitar
    // o fluxo comercial exclusivamente nesta instância descartável.
    process.env.ENABLE_COMMERCIAL_ORDERS = 'false';
    const features = await (await fetch(origin + '/api/features')).json();
    assert.equal(features.commercialOrders, false);
    assert.equal((await post('/api/orders', body)).status, 403);
    assert.equal((await post('/api/orders/recover', { request_key: body.request_key })).status, 403);
    assert.equal((await db.query('SELECT COUNT(*) AS total FROM orders'))[0].total, 1);
    process.env.ENABLE_COMMERCIAL_ORDERS = 'true';
    const first = await Promise.all([post('/api/orders', body), post('/api/orders', body)]);
    assert.deepEqual(first.map(row => row.status).sort(), [200, 201], JSON.stringify(first));
    assert.deepEqual(first[0].body, first[1].body);
    const recovery = await post('/api/orders/recover', { request_key: body.request_key });
    assert.equal(recovery.status, 200);
    assert.deepEqual(recovery.body, first[0].body);
    assert.match(new URL(recovery.body.whatsapp_url).searchParams.get('text'), /Rua Fictícia, 10/);

    const pickup = await post('/api/orders', { ...body, request_key: randomUUID(), fulfillment_method: 'pickup' });
    assert.equal(pickup.status, 201);
    const entries = await db.query('SELECT o.id, o.customer_name, o.delivery_address, c.fulfillment_method, c.address_details FROM orders o LEFT JOIN order_checkout c ON c.order_id = o.id ORDER BY o.id');
    assert.equal(entries.length, 3);
    assert.equal(entries[0].fulfillment_method, null);
    assert.equal(entries[0].delivery_address, 'Local anterior');
    assert.equal(entries[1].fulfillment_method, 'delivery');
    assert.equal(entries[2].fulfillment_method, 'pickup');
    assert.equal(entries[2].address_details, null);
    assert.match(entries[2].delivery_address, /Condomínio Ipês/);
    assert.equal((await db.query('SELECT COUNT(*) AS total FROM order_items'))[0].total, 2);
    assert.equal((await fetch(origin + '/api/orders')).status, 401);
    assert.ok(await db.testConnection(), 'A migração deve permitir nova inicialização.');
    console.log('Integração MySQL aprovada: migração legada, transações, concorrência, recuperação, retirada, entrega e autorização.');
  } finally {
    await new Promise((done) => server.close(done));
    await db.pool.end();
  }
}

run().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
