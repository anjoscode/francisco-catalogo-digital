-- ====================================================================
-- PROJETO FRANCISCO: Catálogo Digital de Revenda - Francisco - Perfumes & Bem-Estar
-- Script de Criação do Banco de Dados (DDL) e Carga Inicial de Dados (DML)
-- SGBD Recomendado: MySQL 8.0+
-- ====================================================================

-- 1. Criação e Seleção do Banco de Dados
CREATE DATABASE IF NOT EXISTS francisco_catalog
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE francisco_catalog;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS administrators;
DROP TABLE IF EXISTS store_settings;
SET FOREIGN_KEY_CHECKS = 1;

-- ====================================================================
-- 2. TABELA: categories (Categorias dos Produtos)
-- ====================================================================
CREATE TABLE categories (
  id INT AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_categories PRIMARY KEY (id),
  CONSTRAINT uq_categories_slug UNIQUE (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- 3. TABELA: products (Catálogo de Perfumes e Bem-Estar)
-- ====================================================================
CREATE TABLE products (
  id INT AUTO_INCREMENT,
  category_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(255),
  is_featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_products PRIMARY KEY (id),
  CONSTRAINT fk_products_categories FOREIGN KEY (category_id)
    REFERENCES categories (id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- 4. TABELA: users (Autenticação de Clientes e Administradores)
-- ====================================================================
CREATE TABLE users (
  id INT AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'client') NOT NULL DEFAULT 'client',
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_users PRIMARY KEY (id),
  CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Retrocompatibilidade para administradores
CREATE TABLE administrators (
  id INT AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_administrators PRIMARY KEY (id),
  CONSTRAINT uq_administrators_email UNIQUE (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- 5. TABELA: orders (Pedidos)
-- ====================================================================
CREATE TABLE orders (
  id INT AUTO_INCREMENT,
  customer_name VARCHAR(100) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  delivery_address TEXT NOT NULL,
  payment_method VARCHAR(30) DEFAULT 'pix',
  change_for VARCHAR(50),
  notes TEXT,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pendente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_orders PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- 6. TABELA: order_items (Itens de Cada Pedido)
-- ====================================================================
CREATE TABLE order_items (
  id INT AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(150) NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  CONSTRAINT pk_order_items PRIMARY KEY (id),
  CONSTRAINT fk_order_items_orders FOREIGN KEY (order_id)
    REFERENCES orders (id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  CONSTRAINT fk_order_items_products FOREIGN KEY (product_id)
    REFERENCES products (id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- 7. TABELA: store_settings (Configurações da Loja)
-- ====================================================================
CREATE TABLE store_settings (
  id INT AUTO_INCREMENT,
  store_name VARCHAR(100) NOT NULL,
  whatsapp_number VARCHAR(20) NOT NULL,
  greeting_message TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT pk_store_settings PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ====================================================================
-- 8. CARGA INICIAL DE DADOS REAIS (Linha Atlântica Natural & Bem-Estar)
-- ====================================================================

-- Categorias Oficiais
INSERT INTO categories (id, name, slug) VALUES
  (1, 'Perfumes Femininos', 'perfumes-femininos'),
  (2, 'Perfumes Masculinos', 'perfumes-masculinos'),
  (3, 'Óleos Corporais & Hidratantes', 'oleos-e-hidratantes'),
  (4, 'Massagem & Alívio (Geoflex)', 'massagem-alivio'),
  (5, 'Saúde & Cafés (Marita)', 'saude-cafes');

-- Produtos Reais com Imagens
INSERT INTO products (id, category_id, name, description, price, image_url, is_featured, is_active) VALUES
  -- Perfumaria Fina — Linha Pocket 15ml
  (1, 1, "Deo Colônia 521 Sexy's - 15ml", 'Fragrância feminina sedutora e marcante, perfeita para momentos especiais. Alta fixação em embalagem de bolso prática de 15ml.', 50.00, '/images/atlantica-1.jpg', TRUE, TRUE),
  (2, 2, "Polo Club Men's - 15ml", 'Fragrância masculina elegante e clássica com toque refrescante e amadeirado. Ideal para o dia a dia e trabalho.', 50.00, '/images/atlantica-2.jpg', TRUE, TRUE),
  (3, 1, "Amore (Inspirado em J'adore) - 15ml", 'Sofisticação floral refinada inspirada em um dos maiores clássicos da perfumaria mundial. Aroma luminoso e feminino.', 50.00, '/images/atlantica-3.jpg', TRUE, TRUE),
  (4, 2, "Champion Men's - 15ml", 'Fragrância enérgica para homens de presença e determinação. Combinação potente de notas aromáticas e especiarias.', 50.00, '/images/atlantica-2.jpg', FALSE, TRUE),

  -- Perfumaria Fina — Frascos Médios (50ml — R$ 100,00)
  (6, 1, 'Deo Colônia Lady Millionaire - Frasco Médio 50ml', 'Fragrância feminina marcante em frasco médio de 50ml. Buquê floral refinado com acordes de flor de laranjeira e mel. Ref. Lady Million.', 100.00, '/images/atlantica-1.jpg', TRUE, TRUE),
  (7, 2, 'Deo Colônia Invictus Men - Frasco Médio 50ml', 'Fragrância masculina vibrante em frasco médio de 50ml. Notas marinhas frescas com acordes amadeirados nobres. Ref. Invictus.', 100.00, '/images/atlantica-2.jpg', TRUE, TRUE),

  -- Perfumaria Fina — Frascos Grandes (100ml — R$ 240,00)
  (8, 1, 'Eau de Parfum Sublime Velvet - Frasco Grande 100ml', 'Fragrância floral oriental de alta concentração em frasco grande de 100ml. Elegância absoluta com projeção marcante. Ref. Good Girl.', 240.00, '/images/atlantica-3.jpg', TRUE, TRUE),
  (9, 2, 'Eau de Parfum Sauvage Noir - Frasco Grande 100ml', 'Fragrância masculina nobre em frasco grande de 100ml. Bergamota fresca e âmbar potente com longa duração. Ref. Sauvage.', 240.00, '/images/atlantica-2.jpg', TRUE, TRUE),

  -- Massagem & Alívio Muscular (Geoflex — R$ 35,00)
  (5, 4, 'Geoflex Massageador Pós-Treino 120g', 'Gel massageador com ação refrescante e revigorante. Alivia tensões musculares, cansaço físico e auxilia na recuperação pós-treino.', 35.00, '/images/geoflex.jpg', TRUE, TRUE),

  -- Saúde & Suplementação — Linha Café Marita Funcional
  (10, 5, 'Café Marita Moro (135g)', 'Café solúvel funcional enriquecido com Laranja Moro, Psyllium e Colágeno. Auxilia no metabolismo lipídico, queima de gordura e redução de medidas.', 159.98, '/images/atlantica-1.jpg', TRUE, TRUE),
  (11, 5, 'Café Marita Vermelho (135g)', 'Café funcional rico em antioxidantes com Extrato de Cacau e Erva-Mate. Auxilia na saúde cardiovascular, energia e combate aos radicais livres.', 149.98, '/images/atlantica-1.jpg', TRUE, TRUE),
  (12, 5, 'Café Marita Verde (100g)', 'Café enriquecido com Café Verde e Erva-Mate. Ação termogênica potente que estimula a queima de gordura e fornece disposição diária.', 139.98, '/images/atlantica-1.jpg', TRUE, TRUE),
  (13, 5, 'Café Marita 6.0 (100g)', 'Fórmula premium com 6 ativos funcionais (Romã, Guaraná, Acerola, Menta, Café e Erva-Mate). Concentração máxima, energia e reforço imunológico.', 139.98, '/images/atlantica-1.jpg', TRUE, TRUE),
  (14, 5, 'Café Marita 3.0 Plus (100g)', 'Blend gourmet enriquecido com Psyllium, Erva-Mate e Garcinia Mangostana na versão plus. Saciedade prolongada e equilíbrio digestivo.', 119.98, '/images/atlantica-1.jpg', TRUE, TRUE),
  (15, 5, 'Café Marita 3.0 (100g)', 'O consagrado café funcional com Psyllium, Erva-Mate e Garcinia Mangostana. Bloqueador natural de apetite e controle da saciedade.', 119.98, '/images/atlantica-1.jpg', TRUE, TRUE);

INSERT INTO categories (name, slug)
SELECT 'Cuidados Pessoais', 'cuidados-pessoais'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE slug = 'cuidados-pessoais');

INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Sabonete Antiacne (100 ml) — Atlântica Natural', 'Sabonete facial com enxofre e ácido salicílico para a limpeza da pele oleosa e com tendência à acne. Auxilia no controle da oleosidade.', 59.90, '/images/sabonete-antiacne-100ml.webp', FALSE, TRUE
FROM categories AS c
WHERE c.slug = 'cuidados-pessoais'
  AND NOT EXISTS (
    SELECT 1 FROM products AS existing
    WHERE existing.category_id = c.id
      AND (existing.name = 'Sabonete Antiacne (100 ml) — Atlântica Natural' OR existing.image_url = '/images/sabonete-antiacne-100ml.webp')
  );

INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Perfume 521 VIP Rose (15 ml) — Bortoletto', 'Fragrância feminina da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, '/images/521-vip-rose-15ml.webp', FALSE, TRUE
FROM categories AS c
WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (
    SELECT 1 FROM products AS existing
    WHERE existing.category_id = c.id
      AND (existing.name = 'Perfume 521 VIP Rose (15 ml) — Bortoletto' OR existing.image_url = '/images/521-vip-rose-15ml.webp')
  );

-- Administrador Padrão
INSERT INTO administrators (name, email, password_hash) VALUES
  ('Francisco Admin', 'admin@francisco.com', '$2b$10$wT8.kZzK7fP4aV8i7U4WqeR9sN6qVz4mZ6q4y7qKj4U6v8mK4y9Wy');

-- Configurações da Loja
INSERT INTO store_settings (id, store_name, whatsapp_number, greeting_message) VALUES
  (1, 'FRANCISCO — Produtos & Bem-Estar', '5511999999999', 'Olá! Seja bem-vindo ao catálogo FRANCISCO — Produtos & Bem-Estar. Escolha seus produtos e envie seu pedido diretamente para nosso atendimento no WhatsApp.');

-- Carga adicional da linha Bortoletto: execute database/expandir_catalogo_bortoletto.sql.
