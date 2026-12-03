// Provisionamento explícito, local e não destrutivo de um administrador.
require('dotenv').config();
const mysql = require('mysql2/promise');

async function main() {
  const email = (process.env.FRANCISCO_ADMIN_EMAIL || 'admin@francisco.com').trim().toLowerCase();
  const name = (process.env.FRANCISCO_ADMIN_NAME || 'Francisco Gestor').trim();
  const hash = process.env.FRANCISCO_LOCAL_ADMIN_PASSWORD_HASH || '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150 || !name || name.length > 100) {
    throw new Error('Nome ou e-mail do administrador inválido.');
  }
  if (!/^\$2[aby]\$(?:1[0-4])\$[./A-Za-z0-9]{53}$/.test(hash)) {
    throw new Error('Configure um hash bcrypt válido (custo 10 a 14) em FRANCISCO_LOCAL_ADMIN_PASSWORD_HASH.');
  }
  if (!process.env.DB_USER || !process.env.DB_PASSWORD) {
    throw new Error('Configure DB_USER e DB_PASSWORD antes de executar.');
  }
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'francisco_catalog',
    ...(process.env.DB_SSL === 'true' ? { ssl: { rejectUnauthorized: true, ...(process.env.DB_SSL_CA ? { ca: process.env.DB_SSL_CA.replace(/\\n/g, '\n') } : {}) } } : {})
  });
  try {
    const [existing] = await connection.execute('SELECT role FROM users WHERE email = ?', [email]);
    if (existing.length) {
      if (existing[0].role !== 'admin') throw new Error('E-mail pertence a um cliente; nenhuma alteração realizada.');
      console.log('Administrador já existente. Nenhuma alteração realizada.');
      return;
    }
    const [legacy] = await connection.execute('SELECT id FROM administrators WHERE email = ?', [email]);
    if (legacy.length) throw new Error('Administrador legado encontrado. Revise a conta antes de migrar.');
    await connection.execute(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name, email, hash, 'admin']
    );
    console.log('Administrador permanente criado com sucesso.');
  } finally {
    await connection.end();
  }
}
main().catch(error => {
  console.error('Falha no provisionamento:', error.code || error.message);
  process.exitCode = 1;
});
