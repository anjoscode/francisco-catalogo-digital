const test = require('node:test');
const assert = require('node:assert/strict');
const { createLimiter, validateCredentials, validateRegistration } = require('../src/middlewares/authProtection');

function invoke(middleware, req) {
  const result = { status: 200, next: false, headers: {} };
  const res = {
    set(key, value) { result.headers[key] = value; return this; },
    status(code) { result.status = code; return this; },
    json(body) { result.body = body; return this; }
  };
  middleware(req, res, () => { result.next = true; });
  return result;
}

test('limita tentativas, separa IPs e libera após a janela', () => {
  let now = 0;
  const limit = createLimiter(2, () => now);
  assert.equal(invoke(limit, { ip: '192.0.2.1' }).next, true);
  assert.equal(invoke(limit, { ip: '192.0.2.1' }).next, true);
  const blocked = invoke(limit, { ip: '192.0.2.1' });
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers['Retry-After'], '900');
  assert.equal(invoke(limit, { ip: '192.0.2.2' }).next, true);
  now = 900000;
  assert.equal(invoke(limit, { ip: '192.0.2.1' }).next, true);
});

test('rejeita credenciais malformadas sem lançar exceção', () => {
  for (const body of [undefined, {}, { email: {}, password: '12345678' },
    { email: 'teste@example.com', password: {} },
    { email: 'teste@example.com', password: 'á'.repeat(37) },
    { email: 'inválido', password: '12345678' }]) {
    assert.equal(invoke(validateCredentials, { body }).status, 400);
  }
  assert.equal(invoke(validateCredentials, { body: { email: 'teste@example.com', password: '123456' } }).next, true);
});

test('cadastro exige senha de oito caracteres e campos válidos', () => {
  const body = { name: 'Cliente Teste', password: '12345678' };
  assert.equal(invoke(validateRegistration, { body }).next, true);
  assert.equal(invoke(validateRegistration, { body: { ...body, password: '1234567' } }).status, 400);
  assert.equal(invoke(validateRegistration, { body: { ...body, name: '  ' } }).status, 400);
  assert.equal(invoke(validateRegistration, { body: { ...body, phone: {} } }).status, 400);
});
