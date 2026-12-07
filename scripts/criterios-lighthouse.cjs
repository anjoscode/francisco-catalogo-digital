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

function medianPerformance(reports) {
  const scores = reports.map(report => report?.categories?.performance?.score);
  if (scores.length !== 3 || scores.some(score => typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 1)) {
    throw new Error('São necessárias três medições mobile válidas.');
  }
  return [...scores].sort((a,b) => a-b)[1];
}

function main(directory) {
  const failures = [];
  for (const name of ['mobile', 'desktop']) {
    try {
      const report = JSON.parse(fs.readFileSync(path.join(directory, name + '.report.json'), 'utf8'));
      if (name === 'mobile') {
        const reports = [report, ...[2,3].map(n => JSON.parse(fs.readFileSync(path.join(directory, 'mobile-' + n + '.report.json'), 'utf8')))];
        // Cada execução ainda precisa satisfazer os demais critérios; somente performance usa a mediana.
        for (const [index, sample] of reports.entries()) {
          const sampleResult = evaluate(sample, 'mobile ' + (index + 1));
          console.log('Amostra mobile', index + 1, JSON.stringify(sampleResult.scores));
          failures.push(...sampleResult.failures.filter(failure => !/^mobile \d+: performance \d+ < /.test(failure)));
        }
        report.categories.performance.score = medianPerformance(reports);
      }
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
module.exports = { evaluate, limits, medianPerformance };
