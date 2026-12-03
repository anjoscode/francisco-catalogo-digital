// Inicialização explícita de banco remoto, sem DROP, sem pedidos fictícios.
require('dotenv').config();
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
async function main() {
  if (process.env.DB_SSL !== 'true' || !process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || process.env.DB_NAME !== 'francisco_catalog') {
    throw new Error('Configure o banco remoto francisco_catalog e DB_SSL=true antes de inicializar.');
  }
  const db = require('../src/config/database');
  try {
    const sql = fs.readFileSync(path.resolve(__dirname, '../../database/init_seguro.sql'), 'utf8');
    const statements = sql.replace(/^--.*$/gm, '').split(';').map(s => s.trim()).filter(Boolean);
    const tables = statements.filter(s => /^CREATE TABLE IF NOT EXISTS /i.test(s));
    if (tables.length !== 8 || statements.length !== 10) throw new Error('Estrutura SQL inesperada.');
    for (const statement of tables) await db.pool.query(statement);
    // A linha inicial é necessária para o painel salvar o WhatsApp posteriormente.
    // A cláusula de duplicidade preserva integralmente uma configuração existente.
    await db.pool.execute(
      'INSERT INTO store_settings (id, store_name, whatsapp_number, greeting_message) VALUES (1, ?, ?, ?) ON DUPLICATE KEY UPDATE id = id',
      [db.mockData.store_settings.store_name, '', db.mockData.store_settings.greeting_message]
    );
    console.log('Oito comandos de criação aditiva executados; configurações existentes preservadas.');
  } finally { await db.pool.end(); }
  for (const script of ['seedCatalog.js', 'bootstrapAdmin.js']) {
    const result = spawnSync(process.execPath, [path.join(__dirname, script)], { stdio: 'inherit', env: process.env });
    if (result.status !== 0) throw new Error('Falha em ' + script);
  }
}
main().catch(error => { console.error(error.code || error.message); process.exitCode = 1; });
