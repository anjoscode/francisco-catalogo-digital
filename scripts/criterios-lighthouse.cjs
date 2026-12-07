const fs = require('node:fs');
const path = require('node:path');

const limits = Object.freeze({ performance: 90, accessibility: 90, 'best-practices': 90, seo: 90 });

function evaluate(report, label) {
  const failures = [];
  const scores = {};
  if (report?.runtimeError) failures.push(label + ': auditoria interrompida.');
  for (const [key, minimum] of Object.entries(limits)) {
    const raw = report?.categories?.[key]?.score;
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > 1) {
      failures.push(label + ': pontuação ausente ou inválida em ' + key);
      continue;
    }
    scores[key] = Math.round(raw * 100);
    if (scores[key] < minimum) failures.push(label + ': ' + key + ' ' + scores[key] + ' < ' + minimum);
  }
  return { scores, failures };
}

function main(directory) {
  const failures = [];
  for (const name of ['mobile', 'desktop']) {
    try {
      const report = JSON.parse(fs.readFileSync(path.join(directory, name + '.report.json'), 'utf8'));
      const result = evaluate(report, name);
      console.log(name, JSON.stringify(result.scores));
      failures.push(...result.failures);
    } catch {
      failures.push(name + ': relatório ausente ou ilegível.');
    }
  }
  for (const failure of failures) console.error(failure);
  if (failures.length) process.exitCode = 1;
}

if (require.main === module) main(process.argv[2] || 'auditoria');
module.exports = { evaluate, limits };
