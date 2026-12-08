const { test } = require('node:test');
const assert = require('node:assert/strict');
const { evaluate, limits, medianPerformance } = require('./criterios-lighthouse.cjs');
const report = score => ({ categories: Object.fromEntries(Object.keys(limits).map(key => [key, { score }])) });
test('aceita as metas documentadas', () => assert.deepEqual(evaluate(report(0.9), 'mobile').failures, []));
test('rejeita regressão de desempenho', () => {
  const r = report(1);
  r.categories.performance.score = 0.89;
  assert.match(evaluate(r, 'mobile').failures[0], /performance/);
});
test('rejeita ausência de categorias, pontuação nula e erro de execução', () => {
  assert.equal(evaluate({}, 'desktop').failures.length, 4);
  const r = report(1);
  r.categories.seo.score = null;
  r.runtimeError = { code: 'NO_FCP' };
  assert.equal(evaluate(r, 'desktop').failures.length, 2);
});

test('usa a mediana de três medições mobile sem reduzir a meta', () => {
  assert.equal(medianPerformance([report(0.81), report(0.91), report(0.95)]), 0.91);
  assert.equal(medianPerformance([report(0.81), report(0.82), report(0.95)]), 0.82);
  assert.throws(() => medianPerformance([report(1), report(1), {}]));
});
