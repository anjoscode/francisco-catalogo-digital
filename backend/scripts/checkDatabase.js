// Diagnóstico somente leitura. Não altera tabelas, dados ou credenciais.
require('dotenv').config();
const mysql = require('mysql2/promise');

async function main() {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD ?? '',
      database: process.env.DB_NAME || 'francisco_catalog',
      connectTimeout: 5000
    });
    console.log('MySQL: conexão estabelecida.');
    const [rows] = await connection.execute('SELECT TABLE_NAME AS name FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()');
    const tables = new Set(rows.map(row => row.name));
    const required = ['categories','products','users','orders','order_items','store_settings'];
    const missing = required.filter(name => !tables.has(name));
    for (const name of [...required,'product_reviews']) {
      if (!tables.has(name)) { console.log(name + ': ausente'); continue; }
      const [[row]] = await connection.query('SELECT COUNT(*) AS total FROM `' + name + '`');
      console.log(name + ': ' + row.total + ' registros');
    }
    if (missing.length) {
      console.error('Estrutura incompleta. Faça backup antes de qualquer migração.');
      process.exitCode = 1;
    } else {
      console.log('Tabelas essenciais presentes. Ainda é necessário validar operações e persistência.');
    }
    if (!tables.has('product_reviews')) console.log('Avaliações: migração 001 pendente.');
  } catch (error) {
    const hints = {
      ECONNREFUSED: 'Verifique se o serviço MySQL está iniciado e a porta está correta.',
      ER_ACCESS_DENIED_ERROR: 'Verifique usuário, senha e permissões no .env local.',
      ER_BAD_DB_ERROR: 'O banco configurado não existe. Confira DB_NAME.',
      ETIMEDOUT: 'Verifique endereço, porta e conectividade.'
    };
    console.error('Diagnóstico MySQL: ' + (error.code || 'erro de conexão'));
    console.error(hints[error.code] || 'Confira a configuração local do banco.');
    process.exitCode = 1;
  } finally { if (connection) await connection.end(); }
}
main().catch(() => { process.exitCode = 1; });
