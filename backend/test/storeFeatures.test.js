const test = require('node:test');
const assert = require('node:assert/strict');
const { commercialOrdersEnabled, customerAccountsEnabled, requireCommercialOrders } = require('../src/config/storeFeatures');
test('modo acadêmico bloqueia pedidos e contas por padrão e exige autorização explícita', () => {
  const saved = { orders:process.env.ENABLE_COMMERCIAL_ORDERS, accounts:process.env.ENABLE_CUSTOMER_ACCOUNTS };
  try {
    delete process.env.ENABLE_COMMERCIAL_ORDERS;
    process.env.ENABLE_CUSTOMER_ACCOUNTS='true';
    assert.equal(commercialOrdersEnabled(),false);
    assert.equal(customerAccountsEnabled(),false);
    let status, payload, called=false;
    const res={status(code){status=code;return this},json(body){payload=body;return this}};
    requireCommercialOrders({},res,()=>{called=true});
    assert.equal(status,403);
    assert.equal(payload.code,'ACADEMIC_MODE');
    assert.equal(called,false);
    process.env.ENABLE_COMMERCIAL_ORDERS='true';
    assert.equal(customerAccountsEnabled(),true);
    requireCommercialOrders({},res,()=>{called=true});
    assert.equal(called,true);
  } finally {
    for(const [key,value] of [['ENABLE_COMMERCIAL_ORDERS',saved.orders],['ENABLE_CUSTOMER_ACCOUNTS',saved.accounts]]) {
      if(value===undefined) delete process.env[key];else process.env[key]=value;
    }
  }
});
