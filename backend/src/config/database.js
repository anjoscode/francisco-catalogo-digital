// src/config/database.js
// Configuração do pool de conexões MySQL e Mock Store atualizado com a linha de produtos Francisco - Perfumes & Bem-Estar
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const mysql = require('mysql2/promise');
const { loadBortolettoCatalog } = require('./bortolettoCatalog');
const { addDemoToMemory, importDemoCatalog } = require('./demoCatalog');
require('dotenv').config();

const poolConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME || 'francisco_catalog',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Remote databases can require TLS; certificate verification remains enabled.
if (process.env.DB_SSL === 'true' || process.env.DB_HOST?.endsWith('.tidbcloud.com')) {
  poolConfig.ssl = { rejectUnauthorized: true };
  if (process.env.DB_SSL_CA) poolConfig.ssl.ca = process.env.DB_SSL_CA.replace(/\\n/g, '\n');
}
const pool = mysql.createPool(poolConfig);

let isUsingFallback = false;

// Carga com os produtos reais da linha Atlântica Natural & Bem-Estar
const initialMockData = {
  categories: [
    { id: 1, name: 'Perfumes Femininos', slug: 'perfumes-femininos', created_at: new Date() },
    { id: 2, name: 'Perfumes Masculinos', slug: 'perfumes-masculinos', created_at: new Date() },
    { id: 3, name: 'Óleos Corporais & Hidratantes', slug: 'oleos-e-hidratantes', created_at: new Date() },
    { id: 4, name: 'Massagem & Alívio (Geoflex)', slug: 'massagem-alivio', created_at: new Date() },
    { id: 5, name: 'Saúde & Cafés (Marita)', slug: 'saude-cafes', created_at: new Date() },
    { id: 6, name: 'Cuidados Pessoais', slug: 'cuidados-pessoais', created_at: new Date() }
  ],
  products: [
    // Perfumaria Masculina — Linha Pocket 15ml (R$ 50,00)
    {
      id: 1,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Imortal Black (15ml)',
      description: 'Fragrância masculina intensa e marcante em frasco pocket de 15ml. Fixação prolongada para o dia a dia.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/39bf9755-8129-4e3b-ac2a-ea8b99011c14.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 2,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Zeus (15ml)',
      description: 'Fragrância masculina poderosa e envolvente em frasco pocket de 15ml. Presença marcante em qualquer ocasião.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/dadd1172-cafb-4217-a68c-0c057eecadd0.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 3,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Fortune (15ml)',
      description: 'Fragrância masculina amadeirada e sofisticada em frasco pocket de 15ml. Ideal para o dia a dia.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/cf649d86-7a35-4c70-9892-35c57bd0f53a.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 4,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Phakar Black (15ml)',
      description: 'Fragrância masculina envigorante e marcante em frasco pocket de 15ml. Blend de especiarias e notas amadeiradas.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/7b36791f-8976-4c19-81d6-031753416390.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 5,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Polo Club (15ml)',
      description: 'Clássico masculino elegante e atemporal em frasco pocket de 15ml. Toque fresco e amadeirado, ideal para o dia a dia.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/1b7398c4-a30f-4c23-94c9-0db226efdba1.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },

    // Perfumaria Masculina — Frasco Grande 100ml (R$ 240,00)
    {
      id: 6,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Fortune (100ml)',
      description: 'Eau de Parfum masculina amadeirada e sofisticada em frasco grande de 100ml. Projeção marcante e longa duração.',
      price: 240.00,
      image_url: 'https://http2.mlstatic.com/D_NQ_NP_666342-MLB89081656245_072025-O.webp',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 7,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: '521 VIP Men (100ml)',
      description: 'Fragrância masculina fresca e vibrante em frasco grande de 100ml. Blend aromático com madeiras nobres.',
      price: 240.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/9c076407-311b-49c3-b74f-028394d3541a.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },

    // Perfumaria Masculina — Frasco Grande 100ml (continuação)
    {
      id: 8,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Imortal (100ml)',
      description: 'Deo Colônia masculina de alta concentração em frasco grande de 100ml. Clássico atemporal com excelente fixação.',
      price: 240.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/07845ddc-87a7-4d06-bc86-47b7d30350a0.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 9,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Racing Car (100ml)',
      description: 'Fragrância masculina esportiva e dinâmica em frasco grande de 100ml. Notas fresh e amadeiradas de alta projeção.',
      price: 240.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/8465cfcf-4a6b-4693-b9ab-80fd1b52cacb.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },

    // Perfumaria Masculina — Frasco Grande 100ml (Club For Men)
    {
      id: 10,
      category_id: 2,
      category_name: 'Perfumes Masculinos',
      name: 'Club For Men (100ml)',
      description: 'Fragrância masculina elegante e marcante em frasco grande de 100ml. Equilíbrio entre frescores e madeiras.',
      price: 240.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/4f79d13b-41a3-48d4-adaa-bc091a256c5d.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },

    // Massagem & Alívio Muscular (Geoflex — R$ 35,00)
    {
      id: 11,
      category_id: 4,
      category_name: 'Massagem & Alívio (Geoflex)',
      name: 'Geoflex Massageador Pós-Treino (120g)',
      description: 'Gel massageador com ação refrescante e revigorante. Alivia tensões musculares, cansaço físico e auxilia na recuperação pós-treino.',
      price: 35.00,
      image_url: '/images/geoflex.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },

    // Saúde & Suplementação — Linha Café Marita Funcional
    {
      id: 12,
      category_id: 5,
      category_name: 'Saúde & Cafés (Marita)',
      name: 'Café Marita Moro (135g)',
      description: 'Café solúvel funcional enriquecido com Laranja Moro, Psyllium e Colágeno. Auxilia no metabolismo lipídico, queima de gordura e redução de medidas.',
      price: 159.98,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/70db9ac7-f393-4247-a01d-dcded7bfc0ce.jpeg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 14,
      category_id: 5,
      category_name: 'Saúde & Cafés (Marita)',
      name: 'Café Marita Verde (100g)',
      description: 'Café enriquecido com Café Verde e Erva-Mate. Ação termogênica potente que estimula a queima de gordura e fornece disposição diária.',
      price: 139.98,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/7d7d71e5-f545-42e1-bd40-0da64afe2634.jpeg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 16,
      category_id: 5,
      category_name: 'Saúde & Cafés (Marita)',
      name: 'Café Marita 3.0 Plus (100g)',
      description: 'Blend gourmet enriquecido com Psyllium, Erva-Mate e Garcinia Mangostana na versão plus. Saciedade prolongada e equilíbrio digestivo.',
      price: 119.98,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/cc88ec86-0d4b-4823-bc3b-d3cbe9cb2d76.jpeg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },

    // ── Perfumaria Feminina — Linha Pocket 15ml (R$ 50,00) ───────────────
    {
      id: 18,
      category_id: 1,
      category_name: 'Perfumes Femininos',
      name: "Fragrância 521 Sexy's (15ml)",
      description: 'Fragrância feminina sedutora e marcante em frasco pocket de 15ml. Presença envolvente e ótima fixação para o dia a dia.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/a9e372ec-d10c-4ccc-877a-c9248ff32a00.jpeg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 19,
      category_id: 1,
      category_name: 'Perfumes Femininos',
      name: "Fragrância Royale (15ml)",
      description: 'Fragrância feminina elegante e sofisticada em frasco pocket de 15ml. Acordes florais refinados com toque amadeirado.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/73bf168b-db1e-4061-94de-7316065f78b7.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 20,
      category_id: 1,
      category_name: 'Perfumes Femininos',
      name: 'Fragrância Madeleine (15ml)',
      description: 'Fragrância feminina delicada e envolvente em frasco pocket de 15ml. Floral sutil com projeção delicada para o dia a dia.',
      price: 50.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/d94597e2-6af6-4f42-97bc-1777b0d7910a.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },

    // ── Perfumaria Feminina — Frasco Grande 100ml (R$ 240,00) ─────────────
    {
      id: 21,
      category_id: 1,
      category_name: 'Perfumes Femininos',
      name: "Fragrância 521 Sexy's (100ml)",
      description: 'Fragrância feminina sedutora e marcante em frasco grande de 100ml. Alta concentração e longa duração.',
      price: 240.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/ae55a321-6c1f-4feb-a509-bcf58457010d.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 22,
      category_id: 1,
      category_name: 'Perfumes Femininos',
      name: 'Fragrância Royale (100ml)',
      description: 'Fragrância feminina luxuosa e envolvente em frasco grande de 100ml. Floral orientado com acabamento amadeirado nobre.',
      price: 240.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/7d173f82-a4b2-43a8-8182-9b3237780ed2.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 23,
      category_id: 1,
      category_name: 'Perfumes Femininos',
      name: 'Fragrância Madeleine (100ml)',
      description: 'Fragrância feminina romântica e marcante em frasco grande de 100ml. Buquê floral refinado com ótima fixação.',
      price: 240.00,
      image_url: 'https://s3.amazonaws.com/atlanticafiles/produtos/a1360614-0cb7-4099-834c-b2c281816c92.jpg',
      is_featured: 1,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 24,
      category_id: 6,
      category_name: "Cuidados Pessoais",
      name: "Sabonete Antiacne (100 ml) — Atlântica Natural",
      description: "Sabonete facial com enxofre e ácido salicílico para a limpeza da pele oleosa e com tendência à acne. Auxilia no controle da oleosidade.",
      price: 59.90,
      image_url: "/images/sabonete-antiacne-100ml.webp",
      is_featured: 0,
      is_active: 1,
      created_at: new Date()
    },
    {
      id: 25,
      category_id: 1,
      category_name: "Perfumes Femininos",
      name: "Perfume 521 VIP Rose (15 ml) — Bortoletto",
      description: "Fragrância feminina da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.",
      price: 50.00,
      image_url: "/images/521-vip-rose-15ml.webp",
      is_featured: 0,
      is_active: 1,
      created_at: new Date()
    }
  ],
  users: [
    {
      id: 1,
      name: 'Francisco Gestor',
      email: 'admin@francisco.com',
      password_hash: '$2b$10$wT8.kZzK7fP4aV8i7U4WqeR9sN6qVz4mZ6q4y7qKj4U6v8mK4y9Wy',
      role: 'admin',
      phone: '5511999999999',
      address: 'Sede Administrativa Francisco',
      created_at: new Date('2026-01-10T10:00:00Z')
    },
    {
      id: 2,
      name: 'Mariana Souza',
      email: 'mariana@exemplo.com',
      password_hash: '$2b$10$wT8.kZzK7fP4aV8i7U4WqeR9sN6qVz4mZ6q4y7qKj4U6v8mK4y9Wy',
      role: 'client',
      phone: '11987654321',
      address: 'Rua das Camélias, 240, Apto 32 - Bairro Jardim',
      created_at: new Date('2026-02-15T14:30:00Z')
    }
  ],
  administrators: [
    {
      id: 1,
      name: 'Francisco Gestor',
      email: 'admin@francisco.com',
      password_hash: '$2b$10$wT8.kZzK7fP4aV8i7U4WqeR9sN6qVz4mZ6q4y7qKj4U6v8mK4y9Wy',
      role: 'admin',
      created_at: new Date()
    }
  ],
  orders: [
    {
      id: 101,
      customer_name: 'Camila Fernandes',
      customer_phone: '11987654321',
      delivery_address: 'Av. Paulista, 1500, Bela Vista - Ponto Ref: Próximo ao MASP',
      payment_method: 'pix',
      change_for: '',
      notes: 'Por favor, embalar com papel de presente elegante.',
      total_amount: 280.00,
      status: 'entregue',
      created_at: new Date(Date.now() - 86400000 * 3)
    },
    {
      id: 102,
      customer_name: 'Rodrigo Medeiros',
      customer_phone: '11976543210',
      delivery_address: 'Rua Augusta, 450, Consolação - Ponto Ref: Portaria 2',
      payment_method: 'card',
      change_for: '',
      notes: 'Levar maquininha com aproximação.',
      total_amount: 180.00,
      status: 'confirmado',
      created_at: new Date(Date.now() - 86400000 * 2)
    },
    {
      id: 103,
      customer_name: 'Beatriz Vasconcelos',
      customer_phone: '11965432109',
      delivery_address: 'Rua Oscar Freire, 820, Jardins',
      payment_method: 'cash',
      change_for: '200.00',
      notes: 'Entregar preferencialmente após as 14h.',
      total_amount: 135.00,
      status: 'pendente',
      created_at: new Date(Date.now() - 86400000 * 1)
    },
    {
      id: 104,
      customer_name: 'Lucas Antunes',
      customer_phone: '11954321098',
      delivery_address: 'Rua Vergueiro, 1200, Vila Mariana',
      payment_method: 'pix',
      change_for: '',
      notes: '',
      total_amount: 259.98,
      status: 'preparando',
      created_at: new Date()
    }
  ],
  order_items: [
    { id: 1, order_id: 101, product_id: 18, product_name: "Fragrância 521 Sexy's (15ml)", unit_price: 100.00, quantity: 1, category_name: 'Perfumes Femininos' },
    { id: 2, order_id: 101, product_id: 21, product_name: "Fragrância 521 Sexy's (100ml)", unit_price: 180.00, quantity: 1, category_name: 'Perfumes Femininos' },
    { id: 3, order_id: 102, product_id: 6, product_name: 'Fortune (100ml)', unit_price: 180.00, quantity: 1, category_name: 'Perfumes Masculinos' },
    { id: 4, order_id: 103, product_id: 11, product_name: 'Geoflex Massageador Pós-Treino (120g)', unit_price: 35.00, quantity: 1, category_name: 'Massagem & Alívio (Geoflex)' },
    { id: 5, order_id: 103, product_id: 3, product_name: 'Fortune (15ml)', unit_price: 100.00, quantity: 1, category_name: 'Perfumes Masculinos' },
    { id: 6, order_id: 104, product_id: 12, product_name: 'Café Marita Moro (135g)', unit_price: 159.98, quantity: 1, category_name: 'Saúde & Cafés (Marita)' },
    { id: 7, order_id: 104, product_id: 2, product_name: 'Zeus (15ml)', unit_price: 100.00, quantity: 1, category_name: 'Perfumes Masculinos' }
  ],
  store_settings: {
    id: 1,
    store_name: process.env.STORE_NAME || 'FRANCISCO — Produtos & Bem-Estar',
    whatsapp_number: process.env.WHATSAPP_NUMBER || '',
    greeting_message: 'Olá! Seja bem-vindo ao catálogo FRANCISCO — Produtos & Bem-Estar. Escolha seus produtos e envie seu pedido diretamente para nosso atendimento no WhatsApp.'
  }
};

const localAdminHash = process.env.FRANCISCO_LOCAL_ADMIN_PASSWORD_HASH;
if (localAdminHash) {
  if (!/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(localAdminHash)) {
    throw new Error('FRANCISCO_LOCAL_ADMIN_PASSWORD_HASH deve ser um hash bcrypt válido.');
  }
  const email = 'admin@francisco.com';
  const accounts = [
    ...initialMockData.users.filter(({ role }) => role === 'admin'),
    ...initialMockData.administrators,
  ];
  for (const account of accounts) {
    if (account.email.toLowerCase() === email) account.password_hash = localAdminHash;
  }
}

loadBortolettoCatalog(initialMockData);
addDemoToMemory(initialMockData);

async function migrateOrders() {
  const [columns] = await pool.query("SELECT COLUMN_NAME AS name FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders'");
  const existing = new Set(columns.map(({ name }) => name));
  const updates = [
    ['payment_method', "ALTER TABLE orders ADD COLUMN payment_method VARCHAR(30) DEFAULT NULL"],
    ['change_for', 'ALTER TABLE orders ADD COLUMN change_for VARCHAR(50)'],
    ['notes', 'ALTER TABLE orders ADD COLUMN notes TEXT'],
  ];
  for (const [name, sql] of updates) {
    if (existing.has(name)) continue;
    try { await pool.query(sql); } catch (error) {
      if (error.code !== 'ER_DUP_FIELDNAME') throw error;
    }
  }
  const checkoutSchema = readFileSync(resolve(__dirname, '../../database/migrations/002_order_checkout.sql'), 'utf8');
  await pool.query(checkoutSchema);
}

async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conexão com o banco de dados MySQL realizada com sucesso!');
    connection.release();
    if (process.env.VERCEL) {
      await pool.query("CREATE TABLE IF NOT EXISTS product_reviews (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  product_id INT NOT NULL,\n  user_id INT NOT NULL,\n  rating TINYINT UNSIGNED NOT NULL,\n  comment VARCHAR(500) NOT NULL DEFAULT '',\n  status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',\n  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,\n  CONSTRAINT chk_review_rating CHECK (rating BETWEEN 1 AND 5),\n  CONSTRAINT uq_review_product_user UNIQUE (product_id, user_id),\n  CONSTRAINT fk_review_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,\n  CONSTRAINT fk_review_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,\n  INDEX idx_review_public (product_id, status, updated_at)\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");
    }
    await migrateOrders();
    // Migração restrita ao número de teste anterior; não substitui contatos editados pelo gestor.
    const previousPhone = String(process.env.WHATSAPP_PREVIOUS_NUMBER || '').replace(/\D/g, '');
    const newPhone = String(process.env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    if (process.env.VERCEL && /^\d{10,15}$/.test(previousPhone) && /^\d{10,15}$/.test(newPhone) && previousPhone !== newPhone) {
      await pool.query('UPDATE store_settings SET whatsapp_number = ? WHERE id = 1 AND whatsapp_number = ?', [newPhone, previousPhone]);
    }
    if (process.env.FRANCISCO_IMPORT_DEMO_CATALOG === 'true') {
      const result = await importDemoCatalog(pool);
      console.log('Migração de catálogo de demonstração:', result);
    }
    isUsingFallback = false;
    return true;
  } catch (error) {
    console.warn('MySQL indisponível ou migração incompleta:', error.code || error.name);
    isUsingFallback = true;
    return false;
  }
}

async function query(sql, params = []) {
  if (!isUsingFallback) {
    try {
      const [results] = await pool.query(sql, params);
      return results;
    } catch (err) {
      console.error('Falha na consulta ao banco:', err.code || err.name);
      throw err;
    }
  }
  return null;
}

module.exports = {
  pool,
  query,
  testConnection,
  isUsingFallback: () => isUsingFallback,
  mockData: initialMockData
};
