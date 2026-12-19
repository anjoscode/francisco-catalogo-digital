const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadController(name, db) {
  const filename = path.join(__dirname, '../src/controllers', name + 'Controller.js');
  const module = { exports: {} };
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), {
    module, exports: module.exports, Buffer, process: { env: {} }, console,
    require(id) {
      if (id === 'node:crypto') return require(id);
      if (id === '../config/database') return db;
      if (id === '../config/bortolettoCatalog') return { withOlfactoryProfile: p => p };
      throw new Error('Dependência inesperada: ' + id);
    }
  }, { filename });
  return module.exports;
}

function setup() {
  const db = { isUsingFallback: () => true, mockData: {
    categories: [{ id: 1, name: 'Teste' }],
    products: [{ id: 1, name: 'Produto teste', category_id: 1, price: 50, is_active: 1 },
      { id: 2, name: 'Produto inativo', category_id: 1, price: 20, is_active: 0 }],
    orders: [], order_items: [], store_settings: { whatsapp_number: '5500000000000' }
  }};
  return { db, products: loadController('products', db), orders: loadController('orders', db) };
}

async function invoke(handler, req) {
  const result = { status: 200 };
  const res = { status(code) { result.status = code; return this; }, json(body) { result.body = body; return this; } };
  await handler(req, res);
  return result;
}

const product = { name: 'Produto teste', category_id: 1, price: 50, image_url: '/images/teste.webp' };
const order = { customer_name: 'Cliente fictício', 
  payment_method: 'pix', items: [{ product_id: 1, quantity: 2, price: 50 }] };

test('rejeita dados inválidos de produtos sem gravar', async () => {
  const { db, products } = setup();
  for (const fields of [{ price: -1 }, { price: '50abc' }, { price: 1.001 }, { category_id: true }, { category_id: 99 }, { name: ' ' }, { image_url: 'javascript:alert(1)' }]) {
    assert.equal((await invoke(products.createProduct, { body: { ...product, ...fields } })).status, 400);
  }
  assert.equal(db.mockData.products.length, 2);
});

test('permite produto válido e impede consulta pública do inativo', async () => {
  const { products } = setup();
  assert.equal((await invoke(products.createProduct, { body: product })).status, 201);
  assert.equal((await invoke(products.getProductById, { params: { id: '1' } })).status, 200);
  assert.equal((await invoke(products.getProductById, { params: { id: '2' } })).status, 404);
  assert.equal((await invoke(products.getProductById, { params: { id: '1abc' } })).status, 400);
});

test('rejeita quantidades inválidas e forma de pagamento desconhecida', async () => {
  const { db, orders } = setup();
  for (const quantity of [0, -1, 1.5, 101, true, {}]) {
    assert.equal((await invoke(orders.createOrder, { body: { ...order, items: [{ product_id: 1, quantity }] } })).status, 400);
  }
  assert.equal((await invoke(orders.createOrder, { body: { ...order, payment_method: 'outro' } })).status, 400);
  assert.equal((await invoke(orders.createOrder, { body: { ...order, items: [{ product_id: 1, quantity: 60 }, { product_id: 1, quantity: 60 }] } })).status, 400);
  assert.equal(db.mockData.orders.length, 0);
});

test('rejeita preço divergente e produto inativo', async () => {
  const { db, orders } = setup();
  assert.equal((await invoke(orders.createOrder, { body: { ...order, items: [{ product_id: 1, quantity: 1, price: 1 }] } })).status, 409);
  assert.equal((await invoke(orders.createOrder, { body: { ...order, items: [{ product_id: 2, quantity: 1 }] } })).status, 409);
  assert.equal(db.mockData.orders.length, 0);
});

test('calcula total oficial e registra pedido fictício', async () => {
  const { db, orders } = setup();
  const result = await invoke(orders.createOrder, { body: { ...order, total_amount: 1 } });
  assert.equal(result.status, 201);
  assert.equal(result.body.total_amount, 100);
  assert.equal(db.mockData.orders[0].total_amount, 100);
  assert.equal(db.mockData.orders[0].delivery_address, 'Av. Papa João Paulo, 5444, Vila Aeroporto, Condomínio Ipês — retirada na portaria');
  assert.equal(db.mockData.order_items[0].unit_price, 50);
  const url = new URL(result.body.whatsapp_url);
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/5500000000000');
  assert.match(url.searchParams.get('text'), /Produto teste/);
  assert.match(url.searchParams.get('text'), /100,00/);
  assert.match(url.searchParams.get('text'), /Av\. Papa João Paulo, 5444, Vila Aeroporto, Condomínio Ipês — retirada na portaria/);
});

 test('bloqueia pedido sem WhatsApp válido antes de gravar', async () => {
  const { db, orders } = setup();
  for (const number of ['', '123', 'invalido']) {
    db.mockData.store_settings.whatsapp_number = number;
    const result = await invoke(orders.createOrder, { body: order });
    assert.equal(result.status, 503);
    assert.equal(db.mockData.orders.length, 0);
    assert.equal(db.mockData.order_items.length, 0);
  }
});

test('ignora endereço enviado pelo cliente e mantém retirada fixa', async () => {
  const { db, orders } = setup();
  const result = await invoke(orders.createOrder, { body: { ...order, delivery_address: 'Endereço externo' } });
  assert.equal(result.status, 201);
  assert.equal(db.mockData.orders[0].delivery_address, 'Av. Papa João Paulo, 5444, Vila Aeroporto, Condomínio Ipês — retirada na portaria');
  assert.ok(!new URL(result.body.whatsapp_url).searchParams.get('text').includes('Endereço externo'));
});

const deliveryAddress = {
  postal_code: '12345-678', street: 'Rua Fictícia', number: '10', district: 'Bairro Teste',
  city: 'Cidade Teste', state: 'sp', complement: 'Bloco A', reference: 'Praça de teste',
};
const key = 'b785f276-b310-4260-90a3-b43087fc00bb';

test('valida campos da entrega e prepara endereço e total a combinar', async () => {
  const { db, orders } = setup();
  for (const fields of [{ postal_code: '123' }, { street: ' ' }, { number: '' }, { district: '' }, { city: '' }, { state: 'XX' }]) {
    const response = await invoke(orders.createOrder, { body: {
      ...order, fulfillment_method: 'delivery', address: { ...deliveryAddress, ...fields },
    } });
    assert.equal(response.status, 400);
  }
  assert.equal(db.mockData.orders.length, 0);
  const response = await invoke(orders.createOrder, { body: {
    ...order, fulfillment_method: 'delivery', address: deliveryAddress, payment_method: 'cash', change_for: 'R$ 120',
  } });
  assert.equal(response.status, 201);
  assert.equal(response.body.fulfillment_method, 'delivery');
  assert.equal(db.mockData.orders[0].address_details.state, 'SP');
  const message = new URL(response.body.whatsapp_url).searchParams.get('text');
  assert.match(message, /Rua Fictícia, 10.*Bloco A.*CEP 12345-678.*Praça de teste/);
  assert.match(message, /Entrega via correio/);
  assert.match(message, /Frete e prazo a combinar pelo WhatsApp/);
  assert.match(message, /Troco: R\$ 120/);
  assert.doesNotMatch(message, /portaria|sem cobrança/);
});

test('retirada descarta os campos residenciais e aceita cartão sem troco', async () => {
  const { db, orders } = setup();
  const response = await invoke(orders.createOrder, { body: {
    ...order, fulfillment_method: 'pickup', address: deliveryAddress, payment_method: 'card', change_for: 'Ignorado',
  } });
  assert.equal(response.status, 201);
  assert.equal(db.mockData.orders[0].address_details, null);
  const message = new URL(response.body.whatsapp_url).searchParams.get('text');
  assert.match(message, /Retirada no local[\s\S]*Cartão[\s\S]*sem cobrança/);
  assert.doesNotMatch(message, /Rua Fictícia|Ignorado/);
});

test('deduplica envios simultâneos e recupera o mesmo pedido após perda de resposta', async () => {
  const { db, orders } = setup();
  const body = { ...order, request_key: key };
  const [first, replay] = await Promise.all([
    invoke(orders.createOrder, { body }),
    invoke(orders.createOrder, { body }),
  ]);
  assert.deepEqual([first.status, replay.status].sort(), [200, 201]);
  assert.equal(first.body.order_id, replay.body.order_id);
  assert.equal(db.mockData.orders.length, 1);
  assert.equal(db.mockData.order_items.length, 1);
  db.mockData.products[0].price = 75;
  db.mockData.store_settings.whatsapp_number = '';
  const recovery = await invoke(orders.recoverOrder, { body: { request_key: key } });
  assert.deepEqual(recovery.body, first.body);
  assert.equal((await invoke(orders.recoverOrder, { body: { request_key: 'invalid' } })).status, 400);
  assert.equal((await invoke(orders.recoverOrder, { body: { request_key: key.replace('00bb', '00cc') } })).status, 404);
  const conflict = await invoke(orders.createOrder, { body: { ...body, customer_name: 'Outro cliente fictício' } });
  assert.equal(conflict.status, 409);
  assert.equal(conflict.body.code, 'ORDER_ALREADY_REGISTERED');
});

test('aceita situações novas apenas para a modalidade correspondente e preserva pedidos antigos', async () => {
  const { db, orders } = setup();
  const response = await invoke(orders.createOrder, { body: { ...order, fulfillment_method: 'pickup' } });
  const request = { params: { id: String(response.body.order_id) } };
  assert.equal((await invoke(orders.updateOrderStatus, { ...request, body: { status: 'saiu_entrega' } })).status, 400);
  assert.equal((await invoke(orders.updateOrderStatus, { ...request, body: { status: 'pronto_retirada' } })).status, 200);
  db.mockData.orders.push({ id: 99, status: 'entregue' });
  assert.equal((await invoke(orders.updateOrderStatus, { params: { id: '99' }, body: { status: 'saiu_entrega' } })).status, 200);
  assert.equal((await invoke(orders.createOrder, { body: { ...order, payment_method: 'cash' } })).status, 400);
});
