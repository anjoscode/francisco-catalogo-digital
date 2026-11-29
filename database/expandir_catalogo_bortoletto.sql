-- Gerado por database/gerar-catalogo-bortoletto.cjs a partir do inventário verificado.

-- Migração incremental para MySQL. Execute com a conexão em utf8mb4.

-- Mantém IDs, nomes, descrições, visibilidade e destaque dos cadastros existentes.

-- Executar após atualizar_precos_perfumes.sql e adicionar_sabonete_e_521_vip_rose.sql.

SET NAMES utf8mb4;

START TRANSACTION;

-- 521 Hera VIP (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/6782a270-c6f3-4b73-bdcc-c4514fc50282.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521HeraVIP(15ml)', '521HeraVIP-15ml', '521HeraVIP15ml', 'Fragrância521HeraVIP(15ml)', 'Fragrância521HeraVIP15ml', 'Perfume521HeraVIP(15ml)', 'Perfume521HeraVIP15ml', 'Perfume521HeraVIP(15ml)—Bortoletto', 'Bortoletto-Fragrância521HeraVIP15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/6782a270-c6f3-4b73-bdcc-c4514fc50282.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 Hera VIP (15 ml)', '521 Hera VIP é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/6782a270-c6f3-4b73-bdcc-c4514fc50282.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521HeraVIP(15ml)', '521HeraVIP-15ml', '521HeraVIP15ml', 'Fragrância521HeraVIP(15ml)', 'Fragrância521HeraVIP15ml', 'Perfume521HeraVIP(15ml)', 'Perfume521HeraVIP15ml', 'Perfume521HeraVIP(15ml)—Bortoletto', 'Bortoletto-Fragrância521HeraVIP15ml'));

-- 521 Hera VIP (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/8395f721-9014-459d-a834-bffb23ad1708.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521HeraVIP(100ml)', '521HeraVIP-100ml', '521HeraVIP100ml', 'Fragrância521HeraVIP(100ml)', 'Fragrância521HeraVIP100ml', 'Perfume521HeraVIP(100ml)', 'Perfume521HeraVIP100ml', 'Perfume521HeraVIP(100ml)—Bortoletto', 'Bortoletto-Fragrância521HeraVIP100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/8395f721-9014-459d-a834-bffb23ad1708.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 Hera VIP (100 ml)', '521 Hera VIP é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/8395f721-9014-459d-a834-bffb23ad1708.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521HeraVIP(100ml)', '521HeraVIP-100ml', '521HeraVIP100ml', 'Fragrância521HeraVIP(100ml)', 'Fragrância521HeraVIP100ml', 'Perfume521HeraVIP(100ml)', 'Perfume521HeraVIP100ml', 'Perfume521HeraVIP(100ml)—Bortoletto', 'Bortoletto-Fragrância521HeraVIP100ml'));

-- 521 Number Men (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/0ebe4db1-bdc1-40fa-83b4-ef49318bc0c9.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521NumberMen(15ml)', '521NumberMen-15ml', '521NumberMen15ml', 'Fragrância521NumberMen(15ml)', 'Fragrância521NumberMen15ml', 'Perfume521NumberMen(15ml)', 'Perfume521NumberMen15ml', 'Perfume521NumberMen(15ml)—Bortoletto', 'Bortoletto-Fragrância521NumberMen15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/0ebe4db1-bdc1-40fa-83b4-ef49318bc0c9.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 Number Men (15 ml)', '521 Number Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/0ebe4db1-bdc1-40fa-83b4-ef49318bc0c9.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521NumberMen(15ml)', '521NumberMen-15ml', '521NumberMen15ml', 'Fragrância521NumberMen(15ml)', 'Fragrância521NumberMen15ml', 'Perfume521NumberMen(15ml)', 'Perfume521NumberMen15ml', 'Perfume521NumberMen(15ml)—Bortoletto', 'Bortoletto-Fragrância521NumberMen15ml'));

-- 521 Number Men (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/7b686e92-870e-441c-b590-05bded5cfbc2.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521NumberMen(100ml)', '521NumberMen-100ml', '521NumberMen100ml', 'Fragrância521NumberMen(100ml)', 'Fragrância521NumberMen100ml', 'Perfume521NumberMen(100ml)', 'Perfume521NumberMen100ml', 'Perfume521NumberMen(100ml)—Bortoletto', 'Bortoletto-Fragrância521NumberMen100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/7b686e92-870e-441c-b590-05bded5cfbc2.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 Number Men (100 ml)', '521 Number Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/7b686e92-870e-441c-b590-05bded5cfbc2.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521NumberMen(100ml)', '521NumberMen-100ml', '521NumberMen100ml', 'Fragrância521NumberMen(100ml)', 'Fragrância521NumberMen100ml', 'Perfume521NumberMen(100ml)', 'Perfume521NumberMen100ml', 'Perfume521NumberMen(100ml)—Bortoletto', 'Bortoletto-Fragrância521NumberMen100ml'));

-- 521 Sexy's (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/1cb19ab6-45ae-478a-ad65-beb1a11876d9.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521Sexy''s(15ml)', '521Sexy''s-15ml', '521Sexy''s15ml', 'Fragrância521Sexy''s(15ml)', 'Fragrância521Sexy''s15ml', 'Perfume521Sexy''s(15ml)', 'Perfume521Sexy''s15ml', 'Perfume521Sexy''s(15ml)—Bortoletto', 'Bortoletto-Fragrância521Sexy''s15ml', 'DeoColônia521Sexy''s-15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/1cb19ab6-45ae-478a-ad65-beb1a11876d9.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 Sexy''s (15 ml)', '521 Sexy''s é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/1cb19ab6-45ae-478a-ad65-beb1a11876d9.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521Sexy''s(15ml)', '521Sexy''s-15ml', '521Sexy''s15ml', 'Fragrância521Sexy''s(15ml)', 'Fragrância521Sexy''s15ml', 'Perfume521Sexy''s(15ml)', 'Perfume521Sexy''s15ml', 'Perfume521Sexy''s(15ml)—Bortoletto', 'Bortoletto-Fragrância521Sexy''s15ml', 'DeoColônia521Sexy''s-15ml'));

-- 521 Sexy's (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ae55a321-6c1f-4feb-a509-bcf58457010d.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521Sexy''s(100ml)', '521Sexy''s-100ml', '521Sexy''s100ml', 'Fragrância521Sexy''s(100ml)', 'Fragrância521Sexy''s100ml', 'Perfume521Sexy''s(100ml)', 'Perfume521Sexy''s100ml', 'Perfume521Sexy''s(100ml)—Bortoletto', 'Bortoletto-Fragrância521Sexy''s100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ae55a321-6c1f-4feb-a509-bcf58457010d.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 Sexy''s (100 ml)', '521 Sexy''s é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ae55a321-6c1f-4feb-a509-bcf58457010d.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521Sexy''s(100ml)', '521Sexy''s-100ml', '521Sexy''s100ml', 'Fragrância521Sexy''s(100ml)', 'Fragrância521Sexy''s100ml', 'Perfume521Sexy''s(100ml)', 'Perfume521Sexy''s100ml', 'Perfume521Sexy''s(100ml)—Bortoletto', 'Bortoletto-Fragrância521Sexy''s100ml'));

-- 521 VIP Black (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/d56f80df-294e-4b06-ad6d-bac3d81f0af6.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPBlack(15ml)', '521VIPBlack-15ml', '521VIPBlack15ml', 'Fragrância521VIPBlack(15ml)', 'Fragrância521VIPBlack15ml', 'Perfume521VIPBlack(15ml)', 'Perfume521VIPBlack15ml', 'Perfume521VIPBlack(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPBlack15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/d56f80df-294e-4b06-ad6d-bac3d81f0af6.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Black (15 ml)', '521 VIP Black é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/d56f80df-294e-4b06-ad6d-bac3d81f0af6.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPBlack(15ml)', '521VIPBlack-15ml', '521VIPBlack15ml', 'Fragrância521VIPBlack(15ml)', 'Fragrância521VIPBlack15ml', 'Perfume521VIPBlack(15ml)', 'Perfume521VIPBlack15ml', 'Perfume521VIPBlack(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPBlack15ml'));

-- 521 VIP Black (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/00ed85c2-4ff0-4138-a46b-5a4db3bab459.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPBlack(100ml)', '521VIPBlack-100ml', '521VIPBlack100ml', 'Fragrância521VIPBlack(100ml)', 'Fragrância521VIPBlack100ml', 'Perfume521VIPBlack(100ml)', 'Perfume521VIPBlack100ml', 'Perfume521VIPBlack(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPBlack100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/00ed85c2-4ff0-4138-a46b-5a4db3bab459.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Black (100 ml)', '521 VIP Black é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/00ed85c2-4ff0-4138-a46b-5a4db3bab459.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPBlack(100ml)', '521VIPBlack-100ml', '521VIPBlack100ml', 'Fragrância521VIPBlack(100ml)', 'Fragrância521VIPBlack100ml', 'Perfume521VIPBlack(100ml)', 'Perfume521VIPBlack100ml', 'Perfume521VIPBlack(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPBlack100ml'));

-- 521 VIP Men (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://http2.mlstatic.com/D_Q_NP_972167-MLA86774535654_072025-O.webp'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPMen(15ml)', '521VIPMen-15ml', '521VIPMen15ml', 'Fragrância521VIPMen(15ml)', 'Fragrância521VIPMen15ml', 'Perfume521VIPMen(15ml)', 'Perfume521VIPMen15ml', 'Perfume521VIPMen(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPMen15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://http2.mlstatic.com/D_Q_NP_972167-MLA86774535654_072025-O.webp'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Men (15 ml)', '521 VIP Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://http2.mlstatic.com/D_Q_NP_972167-MLA86774535654_072025-O.webp', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPMen(15ml)', '521VIPMen-15ml', '521VIPMen15ml', 'Fragrância521VIPMen(15ml)', 'Fragrância521VIPMen15ml', 'Perfume521VIPMen(15ml)', 'Perfume521VIPMen15ml', 'Perfume521VIPMen(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPMen15ml'));

-- 521 VIP Men (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/9c076407-311b-49c3-b74f-028394d3541a.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPMen(100ml)', '521VIPMen-100ml', '521VIPMen100ml', 'Fragrância521VIPMen(100ml)', 'Fragrância521VIPMen100ml', 'Perfume521VIPMen(100ml)', 'Perfume521VIPMen100ml', 'Perfume521VIPMen(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPMen100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/9c076407-311b-49c3-b74f-028394d3541a.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Men (100 ml)', '521 VIP Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/9c076407-311b-49c3-b74f-028394d3541a.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPMen(100ml)', '521VIPMen-100ml', '521VIPMen100ml', 'Fragrância521VIPMen(100ml)', 'Fragrância521VIPMen100ml', 'Perfume521VIPMen(100ml)', 'Perfume521VIPMen100ml', 'Perfume521VIPMen(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPMen100ml'));

-- 521 VIP Rose (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = '/images/521-vip-rose-15ml.webp'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRose(15ml)', '521VIPRose-15ml', '521VIPRose15ml', 'Fragrância521VIPRose(15ml)', 'Fragrância521VIPRose15ml', 'Perfume521VIPRose(15ml)', 'Perfume521VIPRose15ml', 'Perfume521VIPRose(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRose15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> '/images/521-vip-rose-15ml.webp'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Rose (15 ml)', '521 VIP Rose é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, '/images/521-vip-rose-15ml.webp', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRose(15ml)', '521VIPRose-15ml', '521VIPRose15ml', 'Fragrância521VIPRose(15ml)', 'Fragrância521VIPRose15ml', 'Perfume521VIPRose(15ml)', 'Perfume521VIPRose15ml', 'Perfume521VIPRose(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRose15ml'));

-- 521 VIP Rose (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/e0518de3-368f-4800-9b87-fc4cbe0a4ce6.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRose(100ml)', '521VIPRose-100ml', '521VIPRose100ml', 'Fragrância521VIPRose(100ml)', 'Fragrância521VIPRose100ml', 'Perfume521VIPRose(100ml)', 'Perfume521VIPRose100ml', 'Perfume521VIPRose(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRose100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/e0518de3-368f-4800-9b87-fc4cbe0a4ce6.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Rose (100 ml)', '521 VIP Rose é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/e0518de3-368f-4800-9b87-fc4cbe0a4ce6.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRose(100ml)', '521VIPRose-100ml', '521VIPRose100ml', 'Fragrância521VIPRose(100ml)', 'Fragrância521VIPRose100ml', 'Perfume521VIPRose(100ml)', 'Perfume521VIPRose100ml', 'Perfume521VIPRose(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRose100ml'));

-- 521 VIP Rose Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/0f232200-5fc4-4052-b70a-64a7f3137e1b.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRoseElixir(15ml)', '521VIPRoseElixir-15ml', '521VIPRoseElixir15ml', 'Fragrância521VIPRoseElixir(15ml)', 'Fragrância521VIPRoseElixir15ml', 'Perfume521VIPRoseElixir(15ml)', 'Perfume521VIPRoseElixir15ml', 'Perfume521VIPRoseElixir(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRoseElixir15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/0f232200-5fc4-4052-b70a-64a7f3137e1b.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Rose Elixir (15 ml)', '521 VIP Rose Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/0f232200-5fc4-4052-b70a-64a7f3137e1b.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRoseElixir(15ml)', '521VIPRoseElixir-15ml', '521VIPRoseElixir15ml', 'Fragrância521VIPRoseElixir(15ml)', 'Fragrância521VIPRoseElixir15ml', 'Perfume521VIPRoseElixir(15ml)', 'Perfume521VIPRoseElixir15ml', 'Perfume521VIPRoseElixir(15ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRoseElixir15ml'));

-- 521 VIP Rose Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/13e16f96-dd77-4c6f-8017-9e8a080e2c47.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRoseElixir(100ml)', '521VIPRoseElixir-100ml', '521VIPRoseElixir100ml', 'Fragrância521VIPRoseElixir(100ml)', 'Fragrância521VIPRoseElixir100ml', 'Perfume521VIPRoseElixir(100ml)', 'Perfume521VIPRoseElixir100ml', 'Perfume521VIPRoseElixir(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRoseElixir100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/13e16f96-dd77-4c6f-8017-9e8a080e2c47.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, '521 VIP Rose Elixir (100 ml)', '521 VIP Rose Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/13e16f96-dd77-4c6f-8017-9e8a080e2c47.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('521VIPRoseElixir(100ml)', '521VIPRoseElixir-100ml', '521VIPRoseElixir100ml', 'Fragrância521VIPRoseElixir(100ml)', 'Fragrância521VIPRoseElixir100ml', 'Perfume521VIPRoseElixir(100ml)', 'Perfume521VIPRoseElixir100ml', 'Perfume521VIPRoseElixir(100ml)—Bortoletto', 'Bortoletto-Fragrância521VIPRoseElixir100ml'));

-- Advance (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/aabd22fa-049e-4356-a93d-0b2ac6ae3ef5.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Advance(15ml)', 'Advance-15ml', 'Advance15ml', 'FragrânciaAdvance(15ml)', 'FragrânciaAdvance15ml', 'PerfumeAdvance(15ml)', 'PerfumeAdvance15ml', 'PerfumeAdvance(15ml)—Bortoletto', 'Bortoletto-FragrânciaAdvance15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/aabd22fa-049e-4356-a93d-0b2ac6ae3ef5.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Advance (15 ml)', 'Advance é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/aabd22fa-049e-4356-a93d-0b2ac6ae3ef5.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Advance(15ml)', 'Advance-15ml', 'Advance15ml', 'FragrânciaAdvance(15ml)', 'FragrânciaAdvance15ml', 'PerfumeAdvance(15ml)', 'PerfumeAdvance15ml', 'PerfumeAdvance(15ml)—Bortoletto', 'Bortoletto-FragrânciaAdvance15ml'));

-- Advance (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/d1d63986-e58f-4b56-9034-2bf0dc480bfd.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Advance(100ml)', 'Advance-100ml', 'Advance100ml', 'FragrânciaAdvance(100ml)', 'FragrânciaAdvance100ml', 'PerfumeAdvance(100ml)', 'PerfumeAdvance100ml', 'PerfumeAdvance(100ml)—Bortoletto', 'Bortoletto-FragrânciaAdvance100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/d1d63986-e58f-4b56-9034-2bf0dc480bfd.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Advance (100 ml)', 'Advance é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/d1d63986-e58f-4b56-9034-2bf0dc480bfd.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Advance(100ml)', 'Advance-100ml', 'Advance100ml', 'FragrânciaAdvance(100ml)', 'FragrânciaAdvance100ml', 'PerfumeAdvance(100ml)', 'PerfumeAdvance100ml', 'PerfumeAdvance(100ml)—Bortoletto', 'Bortoletto-FragrânciaAdvance100ml'));

-- Al-Asad (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/62b1d4a2-5980-4f1e-a40a-a12e4eff1c29.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-Asad(15ml)', 'Al-Asad-15ml', 'Al-Asad15ml', 'FragrânciaAl-Asad(15ml)', 'FragrânciaAl-Asad15ml', 'PerfumeAl-Asad(15ml)', 'PerfumeAl-Asad15ml', 'PerfumeAl-Asad(15ml)—Bortoletto', 'Bortoletto-FragrânciaAl-Asad15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/62b1d4a2-5980-4f1e-a40a-a12e4eff1c29.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Al-Asad (15 ml)', 'Al-Asad é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/62b1d4a2-5980-4f1e-a40a-a12e4eff1c29.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-Asad(15ml)', 'Al-Asad-15ml', 'Al-Asad15ml', 'FragrânciaAl-Asad(15ml)', 'FragrânciaAl-Asad15ml', 'PerfumeAl-Asad(15ml)', 'PerfumeAl-Asad15ml', 'PerfumeAl-Asad(15ml)—Bortoletto', 'Bortoletto-FragrânciaAl-Asad15ml'));

-- Al-Asad (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/487524d7-6edd-4d33-a9f6-9c30db6e7e3e.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-Asad(100ml)', 'Al-Asad-100ml', 'Al-Asad100ml', 'FragrânciaAl-Asad(100ml)', 'FragrânciaAl-Asad100ml', 'PerfumeAl-Asad(100ml)', 'PerfumeAl-Asad100ml', 'PerfumeAl-Asad(100ml)—Bortoletto', 'Bortoletto-FragrânciaAl-Asad100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/487524d7-6edd-4d33-a9f6-9c30db6e7e3e.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Al-Asad (100 ml)', 'Al-Asad é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/487524d7-6edd-4d33-a9f6-9c30db6e7e3e.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-Asad(100ml)', 'Al-Asad-100ml', 'Al-Asad100ml', 'FragrânciaAl-Asad(100ml)', 'FragrânciaAl-Asad100ml', 'PerfumeAl-Asad(100ml)', 'PerfumeAl-Asad100ml', 'PerfumeAl-Asad(100ml)—Bortoletto', 'Bortoletto-FragrânciaAl-Asad100ml'));

-- Alpha Intense (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/049e5720-9650-47a4-b299-56343b603cde.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AlphaIntense(15ml)', 'AlphaIntense-15ml', 'AlphaIntense15ml', 'FragrânciaAlphaIntense(15ml)', 'FragrânciaAlphaIntense15ml', 'PerfumeAlphaIntense(15ml)', 'PerfumeAlphaIntense15ml', 'PerfumeAlphaIntense(15ml)—Bortoletto', 'Bortoletto-FragrânciaAlphaIntense15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/049e5720-9650-47a4-b299-56343b603cde.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Alpha Intense (15 ml)', 'Alpha Intense é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/049e5720-9650-47a4-b299-56343b603cde.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AlphaIntense(15ml)', 'AlphaIntense-15ml', 'AlphaIntense15ml', 'FragrânciaAlphaIntense(15ml)', 'FragrânciaAlphaIntense15ml', 'PerfumeAlphaIntense(15ml)', 'PerfumeAlphaIntense15ml', 'PerfumeAlphaIntense(15ml)—Bortoletto', 'Bortoletto-FragrânciaAlphaIntense15ml'));

-- Alpha Intense (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/70165800-38bb-4baf-87c0-3637d848b8cd.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AlphaIntense(100ml)', 'AlphaIntense-100ml', 'AlphaIntense100ml', 'FragrânciaAlphaIntense(100ml)', 'FragrânciaAlphaIntense100ml', 'PerfumeAlphaIntense(100ml)', 'PerfumeAlphaIntense100ml', 'PerfumeAlphaIntense(100ml)—Bortoletto', 'Bortoletto-FragrânciaAlphaIntense100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/70165800-38bb-4baf-87c0-3637d848b8cd.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Alpha Intense (100 ml)', 'Alpha Intense é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/70165800-38bb-4baf-87c0-3637d848b8cd.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AlphaIntense(100ml)', 'AlphaIntense-100ml', 'AlphaIntense100ml', 'FragrânciaAlphaIntense(100ml)', 'FragrânciaAlphaIntense100ml', 'PerfumeAlphaIntense(100ml)', 'PerfumeAlphaIntense100ml', 'PerfumeAlphaIntense(100ml)—Bortoletto', 'Bortoletto-FragrânciaAlphaIntense100ml'));

-- Ametista (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/c5507c91-fd6c-481f-8967-48f9c260ebda.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ametista(15ml)', 'Ametista-15ml', 'Ametista15ml', 'FragrânciaAmetista(15ml)', 'FragrânciaAmetista15ml', 'PerfumeAmetista(15ml)', 'PerfumeAmetista15ml', 'PerfumeAmetista(15ml)—Bortoletto', 'Bortoletto-FragrânciaAmetista15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/c5507c91-fd6c-481f-8967-48f9c260ebda.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Ametista (15 ml)', 'Ametista é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/c5507c91-fd6c-481f-8967-48f9c260ebda.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ametista(15ml)', 'Ametista-15ml', 'Ametista15ml', 'FragrânciaAmetista(15ml)', 'FragrânciaAmetista15ml', 'PerfumeAmetista(15ml)', 'PerfumeAmetista15ml', 'PerfumeAmetista(15ml)—Bortoletto', 'Bortoletto-FragrânciaAmetista15ml'));

-- Ametista (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/4197e70a-61a9-4b6e-8cfb-25ac0e289460.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ametista(100ml)', 'Ametista-100ml', 'Ametista100ml', 'FragrânciaAmetista(100ml)', 'FragrânciaAmetista100ml', 'PerfumeAmetista(100ml)', 'PerfumeAmetista100ml', 'PerfumeAmetista(100ml)—Bortoletto', 'Bortoletto-FragrânciaAmetista100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/4197e70a-61a9-4b6e-8cfb-25ac0e289460.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Ametista (100 ml)', 'Ametista é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/4197e70a-61a9-4b6e-8cfb-25ac0e289460.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ametista(100ml)', 'Ametista-100ml', 'Ametista100ml', 'FragrânciaAmetista(100ml)', 'FragrânciaAmetista100ml', 'PerfumeAmetista(100ml)', 'PerfumeAmetista100ml', 'PerfumeAmetista(100ml)—Bortoletto', 'Bortoletto-FragrânciaAmetista100ml'));

-- Amore Mio (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/e1e0ce2a-a0ef-4614-8ebb-bd9d430d4a97.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AmoreMio(15ml)', 'AmoreMio-15ml', 'AmoreMio15ml', 'FragrânciaAmoreMio(15ml)', 'FragrânciaAmoreMio15ml', 'PerfumeAmoreMio(15ml)', 'PerfumeAmoreMio15ml', 'PerfumeAmoreMio(15ml)—Bortoletto', 'Bortoletto-FragrânciaAmoreMio15ml', 'Amore(InspiradoemJ''adore)-15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/e1e0ce2a-a0ef-4614-8ebb-bd9d430d4a97.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Amore Mio (15 ml)', 'Amore Mio é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/e1e0ce2a-a0ef-4614-8ebb-bd9d430d4a97.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AmoreMio(15ml)', 'AmoreMio-15ml', 'AmoreMio15ml', 'FragrânciaAmoreMio(15ml)', 'FragrânciaAmoreMio15ml', 'PerfumeAmoreMio(15ml)', 'PerfumeAmoreMio15ml', 'PerfumeAmoreMio(15ml)—Bortoletto', 'Bortoletto-FragrânciaAmoreMio15ml', 'Amore(InspiradoemJ''adore)-15ml'));

-- Amore Mio (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ef7022b3-8abf-467b-a0b0-20ec2c63e9c8.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AmoreMio(100ml)', 'AmoreMio-100ml', 'AmoreMio100ml', 'FragrânciaAmoreMio(100ml)', 'FragrânciaAmoreMio100ml', 'PerfumeAmoreMio(100ml)', 'PerfumeAmoreMio100ml', 'PerfumeAmoreMio(100ml)—Bortoletto', 'Bortoletto-FragrânciaAmoreMio100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ef7022b3-8abf-467b-a0b0-20ec2c63e9c8.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Amore Mio (100 ml)', 'Amore Mio é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ef7022b3-8abf-467b-a0b0-20ec2c63e9c8.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AmoreMio(100ml)', 'AmoreMio-100ml', 'AmoreMio100ml', 'FragrânciaAmoreMio(100ml)', 'FragrânciaAmoreMio100ml', 'PerfumeAmoreMio(100ml)', 'PerfumeAmoreMio100ml', 'PerfumeAmoreMio(100ml)—Bortoletto', 'Bortoletto-FragrânciaAmoreMio100ml'));

-- Angeli Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/cd53d8ef-380a-47ba-a8fb-2e9e3f2c41ad.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AngeliElixir(15ml)', 'AngeliElixir-15ml', 'AngeliElixir15ml', 'FragrânciaAngeliElixir(15ml)', 'FragrânciaAngeliElixir15ml', 'PerfumeAngeliElixir(15ml)', 'PerfumeAngeliElixir15ml', 'PerfumeAngeliElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaAngeliElixir15ml', 'AngelElixir(15ml)')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/cd53d8ef-380a-47ba-a8fb-2e9e3f2c41ad.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Angeli Elixir (15 ml)', 'Angeli Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/cd53d8ef-380a-47ba-a8fb-2e9e3f2c41ad.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AngeliElixir(15ml)', 'AngeliElixir-15ml', 'AngeliElixir15ml', 'FragrânciaAngeliElixir(15ml)', 'FragrânciaAngeliElixir15ml', 'PerfumeAngeliElixir(15ml)', 'PerfumeAngeliElixir15ml', 'PerfumeAngeliElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaAngeliElixir15ml', 'AngelElixir(15ml)'));

-- Angeli Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/5533b742-1be0-4efe-85b1-8352cf47c7a7.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AngeliElixir(100ml)', 'AngeliElixir-100ml', 'AngeliElixir100ml', 'FragrânciaAngeliElixir(100ml)', 'FragrânciaAngeliElixir100ml', 'PerfumeAngeliElixir(100ml)', 'PerfumeAngeliElixir100ml', 'PerfumeAngeliElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaAngeliElixir100ml', 'AngelElixir(100ml)')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/5533b742-1be0-4efe-85b1-8352cf47c7a7.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Angeli Elixir (100 ml)', 'Angeli Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/5533b742-1be0-4efe-85b1-8352cf47c7a7.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AngeliElixir(100ml)', 'AngeliElixir-100ml', 'AngeliElixir100ml', 'FragrânciaAngeliElixir(100ml)', 'FragrânciaAngeliElixir100ml', 'PerfumeAngeliElixir(100ml)', 'PerfumeAngeliElixir100ml', 'PerfumeAngeliElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaAngeliElixir100ml', 'AngelElixir(100ml)'));

-- Angeli (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/322844e4-cc1a-490f-86ae-70fb4ded39e9.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Angeli(15ml)', 'Angeli-15ml', 'Angeli15ml', 'FragrânciaAngeli(15ml)', 'FragrânciaAngeli15ml', 'PerfumeAngeli(15ml)', 'PerfumeAngeli15ml', 'PerfumeAngeli(15ml)—Bortoletto', 'Bortoletto-FragrânciaAngeli15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/322844e4-cc1a-490f-86ae-70fb4ded39e9.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Angeli (15 ml)', 'Angeli é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/322844e4-cc1a-490f-86ae-70fb4ded39e9.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Angeli(15ml)', 'Angeli-15ml', 'Angeli15ml', 'FragrânciaAngeli(15ml)', 'FragrânciaAngeli15ml', 'PerfumeAngeli(15ml)', 'PerfumeAngeli15ml', 'PerfumeAngeli(15ml)—Bortoletto', 'Bortoletto-FragrânciaAngeli15ml'));

-- Angeli (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/f0914291-8454-4774-a58f-b0d255f0b065.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Angeli(100ml)', 'Angeli-100ml', 'Angeli100ml', 'FragrânciaAngeli(100ml)', 'FragrânciaAngeli100ml', 'PerfumeAngeli(100ml)', 'PerfumeAngeli100ml', 'PerfumeAngeli(100ml)—Bortoletto', 'Bortoletto-FragrânciaAngeli100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/f0914291-8454-4774-a58f-b0d255f0b065.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Angeli (100 ml)', 'Angeli é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/f0914291-8454-4774-a58f-b0d255f0b065.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Angeli(100ml)', 'Angeli-100ml', 'Angeli100ml', 'FragrânciaAngeli(100ml)', 'FragrânciaAngeli100ml', 'PerfumeAngeli(100ml)', 'PerfumeAngeli100ml', 'PerfumeAngeli(100ml)—Bortoletto', 'Bortoletto-FragrânciaAngeli100ml'));

-- Aqua For Men (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/23d99814-1b05-43c2-bffc-b980580d3004.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AquaForMen(15ml)', 'AquaForMen-15ml', 'AquaForMen15ml', 'FragrânciaAquaForMen(15ml)', 'FragrânciaAquaForMen15ml', 'PerfumeAquaForMen(15ml)', 'PerfumeAquaForMen15ml', 'PerfumeAquaForMen(15ml)—Bortoletto', 'Bortoletto-FragrânciaAquaForMen15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/23d99814-1b05-43c2-bffc-b980580d3004.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Aqua For Men (15 ml)', 'Aqua For Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/23d99814-1b05-43c2-bffc-b980580d3004.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AquaForMen(15ml)', 'AquaForMen-15ml', 'AquaForMen15ml', 'FragrânciaAquaForMen(15ml)', 'FragrânciaAquaForMen15ml', 'PerfumeAquaForMen(15ml)', 'PerfumeAquaForMen15ml', 'PerfumeAquaForMen(15ml)—Bortoletto', 'Bortoletto-FragrânciaAquaForMen15ml'));

-- Aqua For Men (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/961d96f3-8131-47ca-b534-8993fa484990.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AquaForMen(100ml)', 'AquaForMen-100ml', 'AquaForMen100ml', 'FragrânciaAquaForMen(100ml)', 'FragrânciaAquaForMen100ml', 'PerfumeAquaForMen(100ml)', 'PerfumeAquaForMen100ml', 'PerfumeAquaForMen(100ml)—Bortoletto', 'Bortoletto-FragrânciaAquaForMen100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/961d96f3-8131-47ca-b534-8993fa484990.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Aqua For Men (100 ml)', 'Aqua For Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/961d96f3-8131-47ca-b534-8993fa484990.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('AquaForMen(100ml)', 'AquaForMen-100ml', 'AquaForMen100ml', 'FragrânciaAquaForMen(100ml)', 'FragrânciaAquaForMen100ml', 'PerfumeAquaForMen(100ml)', 'PerfumeAquaForMen100ml', 'PerfumeAquaForMen(100ml)—Bortoletto', 'Bortoletto-FragrânciaAquaForMen100ml'));

-- Al-Asad Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/56a93e46-ceb0-4102-a39c-ac5c663755ec.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-AsadElixir(15ml)', 'Al-AsadElixir-15ml', 'Al-AsadElixir15ml', 'FragrânciaAl-AsadElixir(15ml)', 'FragrânciaAl-AsadElixir15ml', 'PerfumeAl-AsadElixir(15ml)', 'PerfumeAl-AsadElixir15ml', 'PerfumeAl-AsadElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaAl-AsadElixir15ml', 'AsadElixir(15ml)')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/56a93e46-ceb0-4102-a39c-ac5c663755ec.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Al-Asad Elixir (15 ml)', 'Al-Asad Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/56a93e46-ceb0-4102-a39c-ac5c663755ec.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-AsadElixir(15ml)', 'Al-AsadElixir-15ml', 'Al-AsadElixir15ml', 'FragrânciaAl-AsadElixir(15ml)', 'FragrânciaAl-AsadElixir15ml', 'PerfumeAl-AsadElixir(15ml)', 'PerfumeAl-AsadElixir15ml', 'PerfumeAl-AsadElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaAl-AsadElixir15ml', 'AsadElixir(15ml)'));

-- Al-Asad Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/229523ac-04ce-4150-b481-9a45a172e1fb.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-AsadElixir(100ml)', 'Al-AsadElixir-100ml', 'Al-AsadElixir100ml', 'FragrânciaAl-AsadElixir(100ml)', 'FragrânciaAl-AsadElixir100ml', 'PerfumeAl-AsadElixir(100ml)', 'PerfumeAl-AsadElixir100ml', 'PerfumeAl-AsadElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaAl-AsadElixir100ml', 'AsadElixir(100ml)')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/229523ac-04ce-4150-b481-9a45a172e1fb.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Al-Asad Elixir (100 ml)', 'Al-Asad Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/229523ac-04ce-4150-b481-9a45a172e1fb.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Al-AsadElixir(100ml)', 'Al-AsadElixir-100ml', 'Al-AsadElixir100ml', 'FragrânciaAl-AsadElixir(100ml)', 'FragrânciaAl-AsadElixir100ml', 'PerfumeAl-AsadElixir(100ml)', 'PerfumeAl-AsadElixir100ml', 'PerfumeAl-AsadElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaAl-AsadElixir100ml', 'AsadElixir(100ml)'));

-- Athenna (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a9e372ec-d10c-4ccc-877a-c9248ff32a00.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Athenna(15ml)', 'Athenna-15ml', 'Athenna15ml', 'FragrânciaAthenna(15ml)', 'FragrânciaAthenna15ml', 'PerfumeAthenna(15ml)', 'PerfumeAthenna15ml', 'PerfumeAthenna(15ml)—Bortoletto', 'Bortoletto-FragrânciaAthenna15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a9e372ec-d10c-4ccc-877a-c9248ff32a00.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Athenna (15 ml)', 'Athenna é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a9e372ec-d10c-4ccc-877a-c9248ff32a00.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Athenna(15ml)', 'Athenna-15ml', 'Athenna15ml', 'FragrânciaAthenna(15ml)', 'FragrânciaAthenna15ml', 'PerfumeAthenna(15ml)', 'PerfumeAthenna15ml', 'PerfumeAthenna(15ml)—Bortoletto', 'Bortoletto-FragrânciaAthenna15ml'));

-- Athenna (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/44cc1ddb-8367-469c-a87e-eb7686edca48.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Athenna(100ml)', 'Athenna-100ml', 'Athenna100ml', 'FragrânciaAthenna(100ml)', 'FragrânciaAthenna100ml', 'PerfumeAthenna(100ml)', 'PerfumeAthenna100ml', 'PerfumeAthenna(100ml)—Bortoletto', 'Bortoletto-FragrânciaAthenna100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/44cc1ddb-8367-469c-a87e-eb7686edca48.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Athenna (100 ml)', 'Athenna é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/44cc1ddb-8367-469c-a87e-eb7686edca48.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Athenna(100ml)', 'Athenna-100ml', 'Athenna100ml', 'FragrânciaAthenna(100ml)', 'FragrânciaAthenna100ml', 'PerfumeAthenna(100ml)', 'PerfumeAthenna100ml', 'PerfumeAthenna(100ml)—Bortoletto', 'Bortoletto-FragrânciaAthenna100ml'));

-- Bali (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/cbfc21fb-a8fc-4944-98f0-53054b950a39.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bali(15ml)', 'Bali-15ml', 'Bali15ml', 'FragrânciaBali(15ml)', 'FragrânciaBali15ml', 'PerfumeBali(15ml)', 'PerfumeBali15ml', 'PerfumeBali(15ml)—Bortoletto', 'Bortoletto-FragrânciaBali15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/cbfc21fb-a8fc-4944-98f0-53054b950a39.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Bali (15 ml)', 'Bali é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/cbfc21fb-a8fc-4944-98f0-53054b950a39.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bali(15ml)', 'Bali-15ml', 'Bali15ml', 'FragrânciaBali(15ml)', 'FragrânciaBali15ml', 'PerfumeBali(15ml)', 'PerfumeBali15ml', 'PerfumeBali(15ml)—Bortoletto', 'Bortoletto-FragrânciaBali15ml'));

-- Bali (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/5b38fa45-5bb5-4eb4-bd0d-90ce1d45e639.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bali(100ml)', 'Bali-100ml', 'Bali100ml', 'FragrânciaBali(100ml)', 'FragrânciaBali100ml', 'PerfumeBali(100ml)', 'PerfumeBali100ml', 'PerfumeBali(100ml)—Bortoletto', 'Bortoletto-FragrânciaBali100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/5b38fa45-5bb5-4eb4-bd0d-90ce1d45e639.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Bali (100 ml)', 'Bali é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/5b38fa45-5bb5-4eb4-bd0d-90ce1d45e639.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bali(100ml)', 'Bali-100ml', 'Bali100ml', 'FragrânciaBali(100ml)', 'FragrânciaBali100ml', 'PerfumeBali(100ml)', 'PerfumeBali100ml', 'PerfumeBali(100ml)—Bortoletto', 'Bortoletto-FragrânciaBali100ml'));

-- Bee (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/35317ad3-52bf-469b-af3f-2600b36f61a6.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bee(15ml)', 'Bee-15ml', 'Bee15ml', 'FragrânciaBee(15ml)', 'FragrânciaBee15ml', 'PerfumeBee(15ml)', 'PerfumeBee15ml', 'PerfumeBee(15ml)—Bortoletto', 'Bortoletto-FragrânciaBee15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/35317ad3-52bf-469b-af3f-2600b36f61a6.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Bee (15 ml)', 'Bee é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/35317ad3-52bf-469b-af3f-2600b36f61a6.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bee(15ml)', 'Bee-15ml', 'Bee15ml', 'FragrânciaBee(15ml)', 'FragrânciaBee15ml', 'PerfumeBee(15ml)', 'PerfumeBee15ml', 'PerfumeBee(15ml)—Bortoletto', 'Bortoletto-FragrânciaBee15ml'));

-- Bee (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/de4c5d85-694e-41fb-ba17-1cbf8792dc0a.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bee(100ml)', 'Bee-100ml', 'Bee100ml', 'FragrânciaBee(100ml)', 'FragrânciaBee100ml', 'PerfumeBee(100ml)', 'PerfumeBee100ml', 'PerfumeBee(100ml)—Bortoletto', 'Bortoletto-FragrânciaBee100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/de4c5d85-694e-41fb-ba17-1cbf8792dc0a.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Bee (100 ml)', 'Bee é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/de4c5d85-694e-41fb-ba17-1cbf8792dc0a.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Bee(100ml)', 'Bee-100ml', 'Bee100ml', 'FragrânciaBee(100ml)', 'FragrânciaBee100ml', 'PerfumeBee(100ml)', 'PerfumeBee100ml', 'PerfumeBee(100ml)—Bortoletto', 'Bortoletto-FragrânciaBee100ml'));

-- Black Privat (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/4a43ff72-9bbb-460f-912c-ccdeaed6b32a.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackPrivat(15ml)', 'BlackPrivat-15ml', 'BlackPrivat15ml', 'FragrânciaBlackPrivat(15ml)', 'FragrânciaBlackPrivat15ml', 'PerfumeBlackPrivat(15ml)', 'PerfumeBlackPrivat15ml', 'PerfumeBlackPrivat(15ml)—Bortoletto', 'Bortoletto-FragrânciaBlackPrivat15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/4a43ff72-9bbb-460f-912c-ccdeaed6b32a.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Black Privat (15 ml)', 'Black Privat é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/4a43ff72-9bbb-460f-912c-ccdeaed6b32a.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackPrivat(15ml)', 'BlackPrivat-15ml', 'BlackPrivat15ml', 'FragrânciaBlackPrivat(15ml)', 'FragrânciaBlackPrivat15ml', 'PerfumeBlackPrivat(15ml)', 'PerfumeBlackPrivat15ml', 'PerfumeBlackPrivat(15ml)—Bortoletto', 'Bortoletto-FragrânciaBlackPrivat15ml'));

-- Black Privat (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/96e45eec-7fc5-4ca4-860b-8625f23eb58c.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackPrivat(100ml)', 'BlackPrivat-100ml', 'BlackPrivat100ml', 'FragrânciaBlackPrivat(100ml)', 'FragrânciaBlackPrivat100ml', 'PerfumeBlackPrivat(100ml)', 'PerfumeBlackPrivat100ml', 'PerfumeBlackPrivat(100ml)—Bortoletto', 'Bortoletto-FragrânciaBlackPrivat100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/96e45eec-7fc5-4ca4-860b-8625f23eb58c.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Black Privat (100 ml)', 'Black Privat é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/96e45eec-7fc5-4ca4-860b-8625f23eb58c.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackPrivat(100ml)', 'BlackPrivat-100ml', 'BlackPrivat100ml', 'FragrânciaBlackPrivat(100ml)', 'FragrânciaBlackPrivat100ml', 'PerfumeBlackPrivat(100ml)', 'PerfumeBlackPrivat100ml', 'PerfumeBlackPrivat(100ml)—Bortoletto', 'Bortoletto-FragrânciaBlackPrivat100ml'));

-- Blackout Silver (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/183b44f2-f0ca-4415-8999-b476e5c8242f.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackoutSilver(15ml)', 'BlackoutSilver-15ml', 'BlackoutSilver15ml', 'FragrânciaBlackoutSilver(15ml)', 'FragrânciaBlackoutSilver15ml', 'PerfumeBlackoutSilver(15ml)', 'PerfumeBlackoutSilver15ml', 'PerfumeBlackoutSilver(15ml)—Bortoletto', 'Bortoletto-FragrânciaBlackoutSilver15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/183b44f2-f0ca-4415-8999-b476e5c8242f.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Blackout Silver (15 ml)', 'Blackout Silver é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/183b44f2-f0ca-4415-8999-b476e5c8242f.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackoutSilver(15ml)', 'BlackoutSilver-15ml', 'BlackoutSilver15ml', 'FragrânciaBlackoutSilver(15ml)', 'FragrânciaBlackoutSilver15ml', 'PerfumeBlackoutSilver(15ml)', 'PerfumeBlackoutSilver15ml', 'PerfumeBlackoutSilver(15ml)—Bortoletto', 'Bortoletto-FragrânciaBlackoutSilver15ml'));

-- Blackout Silver (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/314d3a1d-a39f-4be6-92e8-ad8f99dd9d5d.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackoutSilver(100ml)', 'BlackoutSilver-100ml', 'BlackoutSilver100ml', 'FragrânciaBlackoutSilver(100ml)', 'FragrânciaBlackoutSilver100ml', 'PerfumeBlackoutSilver(100ml)', 'PerfumeBlackoutSilver100ml', 'PerfumeBlackoutSilver(100ml)—Bortoletto', 'Bortoletto-FragrânciaBlackoutSilver100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/314d3a1d-a39f-4be6-92e8-ad8f99dd9d5d.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Blackout Silver (100 ml)', 'Blackout Silver é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/314d3a1d-a39f-4be6-92e8-ad8f99dd9d5d.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('BlackoutSilver(100ml)', 'BlackoutSilver-100ml', 'BlackoutSilver100ml', 'FragrânciaBlackoutSilver(100ml)', 'FragrânciaBlackoutSilver100ml', 'PerfumeBlackoutSilver(100ml)', 'PerfumeBlackoutSilver100ml', 'PerfumeBlackoutSilver(100ml)—Bortoletto', 'Bortoletto-FragrânciaBlackoutSilver100ml'));

-- Champion (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a1db29f7-7026-4f27-aab1-59f1594ad390.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Champion(15ml)', 'Champion-15ml', 'Champion15ml', 'FragrânciaChampion(15ml)', 'FragrânciaChampion15ml', 'PerfumeChampion(15ml)', 'PerfumeChampion15ml', 'PerfumeChampion(15ml)—Bortoletto', 'Bortoletto-FragrânciaChampion15ml', 'ChampionMen''s-15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a1db29f7-7026-4f27-aab1-59f1594ad390.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Champion (15 ml)', 'Champion é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a1db29f7-7026-4f27-aab1-59f1594ad390.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Champion(15ml)', 'Champion-15ml', 'Champion15ml', 'FragrânciaChampion(15ml)', 'FragrânciaChampion15ml', 'PerfumeChampion(15ml)', 'PerfumeChampion15ml', 'PerfumeChampion(15ml)—Bortoletto', 'Bortoletto-FragrânciaChampion15ml', 'ChampionMen''s-15ml'));

-- Champion (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/b00f5923-e8d8-469e-ba87-d4f40a109953.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Champion(100ml)', 'Champion-100ml', 'Champion100ml', 'FragrânciaChampion(100ml)', 'FragrânciaChampion100ml', 'PerfumeChampion(100ml)', 'PerfumeChampion100ml', 'PerfumeChampion(100ml)—Bortoletto', 'Bortoletto-FragrânciaChampion100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/b00f5923-e8d8-469e-ba87-d4f40a109953.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Champion (100 ml)', 'Champion é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/b00f5923-e8d8-469e-ba87-d4f40a109953.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Champion(100ml)', 'Champion-100ml', 'Champion100ml', 'FragrânciaChampion(100ml)', 'FragrânciaChampion100ml', 'PerfumeChampion(100ml)', 'PerfumeChampion100ml', 'PerfumeChampion(100ml)—Bortoletto', 'Bortoletto-FragrânciaChampion100ml'));

-- Cloes (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/15e49b3c-8688-4d90-b9c1-48c117fd7e93.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Cloes(15ml)', 'Cloes-15ml', 'Cloes15ml', 'FragrânciaCloes(15ml)', 'FragrânciaCloes15ml', 'PerfumeCloes(15ml)', 'PerfumeCloes15ml', 'PerfumeCloes(15ml)—Bortoletto', 'Bortoletto-FragrânciaCloes15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/15e49b3c-8688-4d90-b9c1-48c117fd7e93.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Cloes (15 ml)', 'Cloes é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/15e49b3c-8688-4d90-b9c1-48c117fd7e93.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Cloes(15ml)', 'Cloes-15ml', 'Cloes15ml', 'FragrânciaCloes(15ml)', 'FragrânciaCloes15ml', 'PerfumeCloes(15ml)', 'PerfumeCloes15ml', 'PerfumeCloes(15ml)—Bortoletto', 'Bortoletto-FragrânciaCloes15ml'));

-- Cloes (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/d4067733-e026-4507-ad6e-94b3646848ed.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Cloes(100ml)', 'Cloes-100ml', 'Cloes100ml', 'FragrânciaCloes(100ml)', 'FragrânciaCloes100ml', 'PerfumeCloes(100ml)', 'PerfumeCloes100ml', 'PerfumeCloes(100ml)—Bortoletto', 'Bortoletto-FragrânciaCloes100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/d4067733-e026-4507-ad6e-94b3646848ed.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Cloes (100 ml)', 'Cloes é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/d4067733-e026-4507-ad6e-94b3646848ed.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Cloes(100ml)', 'Cloes-100ml', 'Cloes100ml', 'FragrânciaCloes(100ml)', 'FragrânciaCloes100ml', 'PerfumeCloes(100ml)', 'PerfumeCloes100ml', 'PerfumeCloes(100ml)—Bortoletto', 'Bortoletto-FragrânciaCloes100ml'));

-- Club For Men (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/b52f3c27-bf57-4477-a8ff-899aa85e5018.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ClubForMen(15ml)', 'ClubForMen-15ml', 'ClubForMen15ml', 'FragrânciaClubForMen(15ml)', 'FragrânciaClubForMen15ml', 'PerfumeClubForMen(15ml)', 'PerfumeClubForMen15ml', 'PerfumeClubForMen(15ml)—Bortoletto', 'Bortoletto-FragrânciaClubForMen15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/b52f3c27-bf57-4477-a8ff-899aa85e5018.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Club For Men (15 ml)', 'Club For Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/b52f3c27-bf57-4477-a8ff-899aa85e5018.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ClubForMen(15ml)', 'ClubForMen-15ml', 'ClubForMen15ml', 'FragrânciaClubForMen(15ml)', 'FragrânciaClubForMen15ml', 'PerfumeClubForMen(15ml)', 'PerfumeClubForMen15ml', 'PerfumeClubForMen(15ml)—Bortoletto', 'Bortoletto-FragrânciaClubForMen15ml'));

-- Club For Men (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/4f79d13b-41a3-48d4-adaa-bc091a256c5d.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ClubForMen(100ml)', 'ClubForMen-100ml', 'ClubForMen100ml', 'FragrânciaClubForMen(100ml)', 'FragrânciaClubForMen100ml', 'PerfumeClubForMen(100ml)', 'PerfumeClubForMen100ml', 'PerfumeClubForMen(100ml)—Bortoletto', 'Bortoletto-FragrânciaClubForMen100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/4f79d13b-41a3-48d4-adaa-bc091a256c5d.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Club For Men (100 ml)', 'Club For Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/4f79d13b-41a3-48d4-adaa-bc091a256c5d.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ClubForMen(100ml)', 'ClubForMen-100ml', 'ClubForMen100ml', 'FragrânciaClubForMen(100ml)', 'FragrânciaClubForMen100ml', 'PerfumeClubForMen(100ml)', 'PerfumeClubForMen100ml', 'PerfumeClubForMen(100ml)—Bortoletto', 'Bortoletto-FragrânciaClubForMen100ml'));

-- Crazy Love (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/8fa4bc85-2ee1-457e-a958-3c0b35f89137.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('CrazyLove(15ml)', 'CrazyLove-15ml', 'CrazyLove15ml', 'FragrânciaCrazyLove(15ml)', 'FragrânciaCrazyLove15ml', 'PerfumeCrazyLove(15ml)', 'PerfumeCrazyLove15ml', 'PerfumeCrazyLove(15ml)—Bortoletto', 'Bortoletto-FragrânciaCrazyLove15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/8fa4bc85-2ee1-457e-a958-3c0b35f89137.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Crazy Love (15 ml)', 'Crazy Love é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/8fa4bc85-2ee1-457e-a958-3c0b35f89137.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('CrazyLove(15ml)', 'CrazyLove-15ml', 'CrazyLove15ml', 'FragrânciaCrazyLove(15ml)', 'FragrânciaCrazyLove15ml', 'PerfumeCrazyLove(15ml)', 'PerfumeCrazyLove15ml', 'PerfumeCrazyLove(15ml)—Bortoletto', 'Bortoletto-FragrânciaCrazyLove15ml'));

-- Crazy Love (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/358cb54f-14a5-48b0-9d74-2d3d0811e6e2.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('CrazyLove(100ml)', 'CrazyLove-100ml', 'CrazyLove100ml', 'FragrânciaCrazyLove(100ml)', 'FragrânciaCrazyLove100ml', 'PerfumeCrazyLove(100ml)', 'PerfumeCrazyLove100ml', 'PerfumeCrazyLove(100ml)—Bortoletto', 'Bortoletto-FragrânciaCrazyLove100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/358cb54f-14a5-48b0-9d74-2d3d0811e6e2.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Crazy Love (100 ml)', 'Crazy Love é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/358cb54f-14a5-48b0-9d74-2d3d0811e6e2.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('CrazyLove(100ml)', 'CrazyLove-100ml', 'CrazyLove100ml', 'FragrânciaCrazyLove(100ml)', 'FragrânciaCrazyLove100ml', 'PerfumeCrazyLove(100ml)', 'PerfumeCrazyLove100ml', 'PerfumeCrazyLove(100ml)—Bortoletto', 'Bortoletto-FragrânciaCrazyLove100ml'));

-- Dark Bloom (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/89d8d819-998f-4a8c-b0b2-6c933abd60a3.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('DarkBloom(15ml)', 'DarkBloom-15ml', 'DarkBloom15ml', 'FragrânciaDarkBloom(15ml)', 'FragrânciaDarkBloom15ml', 'PerfumeDarkBloom(15ml)', 'PerfumeDarkBloom15ml', 'PerfumeDarkBloom(15ml)—Bortoletto', 'Bortoletto-FragrânciaDarkBloom15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/89d8d819-998f-4a8c-b0b2-6c933abd60a3.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Dark Bloom (15 ml)', 'Dark Bloom é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/89d8d819-998f-4a8c-b0b2-6c933abd60a3.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('DarkBloom(15ml)', 'DarkBloom-15ml', 'DarkBloom15ml', 'FragrânciaDarkBloom(15ml)', 'FragrânciaDarkBloom15ml', 'PerfumeDarkBloom(15ml)', 'PerfumeDarkBloom15ml', 'PerfumeDarkBloom(15ml)—Bortoletto', 'Bortoletto-FragrânciaDarkBloom15ml'));

-- Dark Bloom (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/cca09596-bac8-43d7-bd6e-3c4bd195e8cb.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('DarkBloom(100ml)', 'DarkBloom-100ml', 'DarkBloom100ml', 'FragrânciaDarkBloom(100ml)', 'FragrânciaDarkBloom100ml', 'PerfumeDarkBloom(100ml)', 'PerfumeDarkBloom100ml', 'PerfumeDarkBloom(100ml)—Bortoletto', 'Bortoletto-FragrânciaDarkBloom100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/cca09596-bac8-43d7-bd6e-3c4bd195e8cb.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Dark Bloom (100 ml)', 'Dark Bloom é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/cca09596-bac8-43d7-bd6e-3c4bd195e8cb.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('DarkBloom(100ml)', 'DarkBloom-100ml', 'DarkBloom100ml', 'FragrânciaDarkBloom(100ml)', 'FragrânciaDarkBloom100ml', 'PerfumeDarkBloom(100ml)', 'PerfumeDarkBloom100ml', 'PerfumeDarkBloom(100ml)—Bortoletto', 'Bortoletto-FragrânciaDarkBloom100ml'));

-- Esplêndida (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/fec9eacb-2762-420f-beb1-df8506354094.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Esplêndida(15ml)', 'Esplêndida-15ml', 'Esplêndida15ml', 'FragrânciaEsplêndida(15ml)', 'FragrânciaEsplêndida15ml', 'PerfumeEsplêndida(15ml)', 'PerfumeEsplêndida15ml', 'PerfumeEsplêndida(15ml)—Bortoletto', 'Bortoletto-FragrânciaEsplêndida15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/fec9eacb-2762-420f-beb1-df8506354094.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Esplêndida (15 ml)', 'Esplêndida é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/fec9eacb-2762-420f-beb1-df8506354094.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Esplêndida(15ml)', 'Esplêndida-15ml', 'Esplêndida15ml', 'FragrânciaEsplêndida(15ml)', 'FragrânciaEsplêndida15ml', 'PerfumeEsplêndida(15ml)', 'PerfumeEsplêndida15ml', 'PerfumeEsplêndida(15ml)—Bortoletto', 'Bortoletto-FragrânciaEsplêndida15ml'));

-- Esplêndida (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/34de1ea7-ebf2-4089-8954-18f7bffd1fc5.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Esplêndida(100ml)', 'Esplêndida-100ml', 'Esplêndida100ml', 'FragrânciaEsplêndida(100ml)', 'FragrânciaEsplêndida100ml', 'PerfumeEsplêndida(100ml)', 'PerfumeEsplêndida100ml', 'PerfumeEsplêndida(100ml)—Bortoletto', 'Bortoletto-FragrânciaEsplêndida100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/34de1ea7-ebf2-4089-8954-18f7bffd1fc5.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Esplêndida (100 ml)', 'Esplêndida é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/34de1ea7-ebf2-4089-8954-18f7bffd1fc5.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Esplêndida(100ml)', 'Esplêndida-100ml', 'Esplêndida100ml', 'FragrânciaEsplêndida(100ml)', 'FragrânciaEsplêndida100ml', 'PerfumeEsplêndida(100ml)', 'PerfumeEsplêndida100ml', 'PerfumeEsplêndida(100ml)—Bortoletto', 'Bortoletto-FragrânciaEsplêndida100ml'));

-- Euphorica (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/4ebc54cb-9826-4c23-83e8-2e457b6d9068.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Euphorica(15ml)', 'Euphorica-15ml', 'Euphorica15ml', 'FragrânciaEuphorica(15ml)', 'FragrânciaEuphorica15ml', 'PerfumeEuphorica(15ml)', 'PerfumeEuphorica15ml', 'PerfumeEuphorica(15ml)—Bortoletto', 'Bortoletto-FragrânciaEuphorica15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/4ebc54cb-9826-4c23-83e8-2e457b6d9068.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Euphorica (15 ml)', 'Euphorica é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/4ebc54cb-9826-4c23-83e8-2e457b6d9068.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Euphorica(15ml)', 'Euphorica-15ml', 'Euphorica15ml', 'FragrânciaEuphorica(15ml)', 'FragrânciaEuphorica15ml', 'PerfumeEuphorica(15ml)', 'PerfumeEuphorica15ml', 'PerfumeEuphorica(15ml)—Bortoletto', 'Bortoletto-FragrânciaEuphorica15ml'));

-- Euphorica (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/16466576-70e8-448c-ad01-d032872c19b9.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Euphorica(100ml)', 'Euphorica-100ml', 'Euphorica100ml', 'FragrânciaEuphorica(100ml)', 'FragrânciaEuphorica100ml', 'PerfumeEuphorica(100ml)', 'PerfumeEuphorica100ml', 'PerfumeEuphorica(100ml)—Bortoletto', 'Bortoletto-FragrânciaEuphorica100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/16466576-70e8-448c-ad01-d032872c19b9.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Euphorica (100 ml)', 'Euphorica é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/16466576-70e8-448c-ad01-d032872c19b9.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Euphorica(100ml)', 'Euphorica-100ml', 'Euphorica100ml', 'FragrânciaEuphorica(100ml)', 'FragrânciaEuphorica100ml', 'PerfumeEuphorica(100ml)', 'PerfumeEuphorica100ml', 'PerfumeEuphorica(100ml)—Bortoletto', 'Bortoletto-FragrânciaEuphorica100ml'));

-- F. Lavina (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/2a845839-edaa-40eb-b5d8-c68c9e39d602.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.Lavina(15ml)', 'F.Lavina-15ml', 'F.Lavina15ml', 'FragrânciaF.Lavina(15ml)', 'FragrânciaF.Lavina15ml', 'PerfumeF.Lavina(15ml)', 'PerfumeF.Lavina15ml', 'PerfumeF.Lavina(15ml)—Bortoletto', 'Bortoletto-FragrânciaF.Lavina15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/2a845839-edaa-40eb-b5d8-c68c9e39d602.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'F. Lavina (15 ml)', 'F. Lavina é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/2a845839-edaa-40eb-b5d8-c68c9e39d602.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.Lavina(15ml)', 'F.Lavina-15ml', 'F.Lavina15ml', 'FragrânciaF.Lavina(15ml)', 'FragrânciaF.Lavina15ml', 'PerfumeF.Lavina(15ml)', 'PerfumeF.Lavina15ml', 'PerfumeF.Lavina(15ml)—Bortoletto', 'Bortoletto-FragrânciaF.Lavina15ml'));

-- F. Lavina (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/52cb678b-8e74-406a-862b-f9a590f55422.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.Lavina(100ml)', 'F.Lavina-100ml', 'F.Lavina100ml', 'FragrânciaF.Lavina(100ml)', 'FragrânciaF.Lavina100ml', 'PerfumeF.Lavina(100ml)', 'PerfumeF.Lavina100ml', 'PerfumeF.Lavina(100ml)—Bortoletto', 'Bortoletto-FragrânciaF.Lavina100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/52cb678b-8e74-406a-862b-f9a590f55422.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'F. Lavina (100 ml)', 'F. Lavina é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/52cb678b-8e74-406a-862b-f9a590f55422.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.Lavina(100ml)', 'F.Lavina-100ml', 'F.Lavina100ml', 'FragrânciaF.Lavina(100ml)', 'FragrânciaF.Lavina100ml', 'PerfumeF.Lavina(100ml)', 'PerfumeF.Lavina100ml', 'PerfumeF.Lavina(100ml)—Bortoletto', 'Bortoletto-FragrânciaF.Lavina100ml'));

-- F. Lavina Divine Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/62e743f5-fd1a-4ad6-80f6-2f0157e35293.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.LavinaDivineElixir(15ml)', 'F.LavinaDivineElixir-15ml', 'F.LavinaDivineElixir15ml', 'FragrânciaF.LavinaDivineElixir(15ml)', 'FragrânciaF.LavinaDivineElixir15ml', 'PerfumeF.LavinaDivineElixir(15ml)', 'PerfumeF.LavinaDivineElixir15ml', 'PerfumeF.LavinaDivineElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaF.LavinaDivineElixir15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/62e743f5-fd1a-4ad6-80f6-2f0157e35293.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'F. Lavina Divine Elixir (15 ml)', 'F. Lavina Divine Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/62e743f5-fd1a-4ad6-80f6-2f0157e35293.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.LavinaDivineElixir(15ml)', 'F.LavinaDivineElixir-15ml', 'F.LavinaDivineElixir15ml', 'FragrânciaF.LavinaDivineElixir(15ml)', 'FragrânciaF.LavinaDivineElixir15ml', 'PerfumeF.LavinaDivineElixir(15ml)', 'PerfumeF.LavinaDivineElixir15ml', 'PerfumeF.LavinaDivineElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaF.LavinaDivineElixir15ml'));

-- F. Lavina Divine Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/27884dae-e57d-4c95-a39a-977ec4ecebbc.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.LavinaDivineElixir(100ml)', 'F.LavinaDivineElixir-100ml', 'F.LavinaDivineElixir100ml', 'FragrânciaF.LavinaDivineElixir(100ml)', 'FragrânciaF.LavinaDivineElixir100ml', 'PerfumeF.LavinaDivineElixir(100ml)', 'PerfumeF.LavinaDivineElixir100ml', 'PerfumeF.LavinaDivineElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaF.LavinaDivineElixir100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/27884dae-e57d-4c95-a39a-977ec4ecebbc.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'F. Lavina Divine Elixir (100 ml)', 'F. Lavina Divine Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/27884dae-e57d-4c95-a39a-977ec4ecebbc.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('F.LavinaDivineElixir(100ml)', 'F.LavinaDivineElixir-100ml', 'F.LavinaDivineElixir100ml', 'FragrânciaF.LavinaDivineElixir(100ml)', 'FragrânciaF.LavinaDivineElixir100ml', 'PerfumeF.LavinaDivineElixir(100ml)', 'PerfumeF.LavinaDivineElixir100ml', 'PerfumeF.LavinaDivineElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaF.LavinaDivineElixir100ml'));

-- Fama (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/eb198f5a-b0c8-4e2e-8218-f55fea86913b.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fama(15ml)', 'Fama-15ml', 'Fama15ml', 'FragrânciaFama(15ml)', 'FragrânciaFama15ml', 'PerfumeFama(15ml)', 'PerfumeFama15ml', 'PerfumeFama(15ml)—Bortoletto', 'Bortoletto-FragrânciaFama15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/eb198f5a-b0c8-4e2e-8218-f55fea86913b.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fama (15 ml)', 'Fama é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/eb198f5a-b0c8-4e2e-8218-f55fea86913b.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fama(15ml)', 'Fama-15ml', 'Fama15ml', 'FragrânciaFama(15ml)', 'FragrânciaFama15ml', 'PerfumeFama(15ml)', 'PerfumeFama15ml', 'PerfumeFama(15ml)—Bortoletto', 'Bortoletto-FragrânciaFama15ml'));

-- Fama (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ad586592-d8e0-44c0-9e76-7d27ca538078.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fama(100ml)', 'Fama-100ml', 'Fama100ml', 'FragrânciaFama(100ml)', 'FragrânciaFama100ml', 'PerfumeFama(100ml)', 'PerfumeFama100ml', 'PerfumeFama(100ml)—Bortoletto', 'Bortoletto-FragrânciaFama100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ad586592-d8e0-44c0-9e76-7d27ca538078.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fama (100 ml)', 'Fama é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ad586592-d8e0-44c0-9e76-7d27ca538078.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fama(100ml)', 'Fama-100ml', 'Fama100ml', 'FragrânciaFama(100ml)', 'FragrânciaFama100ml', 'PerfumeFama(100ml)', 'PerfumeFama100ml', 'PerfumeFama(100ml)—Bortoletto', 'Bortoletto-FragrânciaFama100ml'));

-- Fantastic (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/40f9d18e-aeaf-4d22-8aac-585ebed6be67.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fantastic(15ml)', 'Fantastic-15ml', 'Fantastic15ml', 'FragrânciaFantastic(15ml)', 'FragrânciaFantastic15ml', 'PerfumeFantastic(15ml)', 'PerfumeFantastic15ml', 'PerfumeFantastic(15ml)—Bortoletto', 'Bortoletto-FragrânciaFantastic15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/40f9d18e-aeaf-4d22-8aac-585ebed6be67.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fantastic (15 ml)', 'Fantastic é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/40f9d18e-aeaf-4d22-8aac-585ebed6be67.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fantastic(15ml)', 'Fantastic-15ml', 'Fantastic15ml', 'FragrânciaFantastic(15ml)', 'FragrânciaFantastic15ml', 'PerfumeFantastic(15ml)', 'PerfumeFantastic15ml', 'PerfumeFantastic(15ml)—Bortoletto', 'Bortoletto-FragrânciaFantastic15ml'));

-- Fantastic (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/88f80b98-7fb3-4417-bed1-cde869689ba4.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fantastic(100ml)', 'Fantastic-100ml', 'Fantastic100ml', 'FragrânciaFantastic(100ml)', 'FragrânciaFantastic100ml', 'PerfumeFantastic(100ml)', 'PerfumeFantastic100ml', 'PerfumeFantastic(100ml)—Bortoletto', 'Bortoletto-FragrânciaFantastic100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/88f80b98-7fb3-4417-bed1-cde869689ba4.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fantastic (100 ml)', 'Fantastic é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/88f80b98-7fb3-4417-bed1-cde869689ba4.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fantastic(100ml)', 'Fantastic-100ml', 'Fantastic100ml', 'FragrânciaFantastic(100ml)', 'FragrânciaFantastic100ml', 'PerfumeFantastic(100ml)', 'PerfumeFantastic100ml', 'PerfumeFantastic(100ml)—Bortoletto', 'Bortoletto-FragrânciaFantastic100ml'));

-- For You (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/066c25ee-ca20-42ee-b4f3-505169ff1de4.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ForYou(15ml)', 'ForYou-15ml', 'ForYou15ml', 'FragrânciaForYou(15ml)', 'FragrânciaForYou15ml', 'PerfumeForYou(15ml)', 'PerfumeForYou15ml', 'PerfumeForYou(15ml)—Bortoletto', 'Bortoletto-FragrânciaForYou15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/066c25ee-ca20-42ee-b4f3-505169ff1de4.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'For You (15 ml)', 'For You é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/066c25ee-ca20-42ee-b4f3-505169ff1de4.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ForYou(15ml)', 'ForYou-15ml', 'ForYou15ml', 'FragrânciaForYou(15ml)', 'FragrânciaForYou15ml', 'PerfumeForYou(15ml)', 'PerfumeForYou15ml', 'PerfumeForYou(15ml)—Bortoletto', 'Bortoletto-FragrânciaForYou15ml'));

-- For You (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/c3d67e5d-6959-43e9-a5be-82a230caf9d8.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ForYou(100ml)', 'ForYou-100ml', 'ForYou100ml', 'FragrânciaForYou(100ml)', 'FragrânciaForYou100ml', 'PerfumeForYou(100ml)', 'PerfumeForYou100ml', 'PerfumeForYou(100ml)—Bortoletto', 'Bortoletto-FragrânciaForYou100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/c3d67e5d-6959-43e9-a5be-82a230caf9d8.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'For You (100 ml)', 'For You é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/c3d67e5d-6959-43e9-a5be-82a230caf9d8.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ForYou(100ml)', 'ForYou-100ml', 'ForYou100ml', 'FragrânciaForYou(100ml)', 'FragrânciaForYou100ml', 'PerfumeForYou(100ml)', 'PerfumeForYou100ml', 'PerfumeForYou(100ml)—Bortoletto', 'Bortoletto-FragrânciaForYou100ml'));

-- Fortune (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/cf649d86-7a35-4c70-9892-35c57bd0f53a.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fortune(15ml)', 'Fortune-15ml', 'Fortune15ml', 'FragrânciaFortune(15ml)', 'FragrânciaFortune15ml', 'PerfumeFortune(15ml)', 'PerfumeFortune15ml', 'PerfumeFortune(15ml)—Bortoletto', 'Bortoletto-FragrânciaFortune15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/cf649d86-7a35-4c70-9892-35c57bd0f53a.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fortune (15 ml)', 'Fortune é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/cf649d86-7a35-4c70-9892-35c57bd0f53a.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fortune(15ml)', 'Fortune-15ml', 'Fortune15ml', 'FragrânciaFortune(15ml)', 'FragrânciaFortune15ml', 'PerfumeFortune(15ml)', 'PerfumeFortune15ml', 'PerfumeFortune(15ml)—Bortoletto', 'Bortoletto-FragrânciaFortune15ml'));

-- Fortune (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/0ec0c360-a834-432a-9e31-ba11b6ac1eef.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fortune(100ml)', 'Fortune-100ml', 'Fortune100ml', 'FragrânciaFortune(100ml)', 'FragrânciaFortune100ml', 'PerfumeFortune(100ml)', 'PerfumeFortune100ml', 'PerfumeFortune(100ml)—Bortoletto', 'Bortoletto-FragrânciaFortune100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/0ec0c360-a834-432a-9e31-ba11b6ac1eef.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fortune (100 ml)', 'Fortune é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/0ec0c360-a834-432a-9e31-ba11b6ac1eef.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Fortune(100ml)', 'Fortune-100ml', 'Fortune100ml', 'FragrânciaFortune(100ml)', 'FragrânciaFortune100ml', 'PerfumeFortune(100ml)', 'PerfumeFortune100ml', 'PerfumeFortune(100ml)—Bortoletto', 'Bortoletto-FragrânciaFortune100ml'));

-- Fortune Gold Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/817804c2-f3c7-446f-9916-7125eb1d5deb.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('FortuneGoldElixir(15ml)', 'FortuneGoldElixir-15ml', 'FortuneGoldElixir15ml', 'FragrânciaFortuneGoldElixir(15ml)', 'FragrânciaFortuneGoldElixir15ml', 'PerfumeFortuneGoldElixir(15ml)', 'PerfumeFortuneGoldElixir15ml', 'PerfumeFortuneGoldElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaFortuneGoldElixir15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/817804c2-f3c7-446f-9916-7125eb1d5deb.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fortune Gold Elixir (15 ml)', 'Fortune Gold Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/817804c2-f3c7-446f-9916-7125eb1d5deb.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('FortuneGoldElixir(15ml)', 'FortuneGoldElixir-15ml', 'FortuneGoldElixir15ml', 'FragrânciaFortuneGoldElixir(15ml)', 'FragrânciaFortuneGoldElixir15ml', 'PerfumeFortuneGoldElixir(15ml)', 'PerfumeFortuneGoldElixir15ml', 'PerfumeFortuneGoldElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaFortuneGoldElixir15ml'));

-- Fortune Gold Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/b58cd423-5ecd-4ddc-8bc4-f25cb9b0009c.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('FortuneGoldElixir(100ml)', 'FortuneGoldElixir-100ml', 'FortuneGoldElixir100ml', 'FragrânciaFortuneGoldElixir(100ml)', 'FragrânciaFortuneGoldElixir100ml', 'PerfumeFortuneGoldElixir(100ml)', 'PerfumeFortuneGoldElixir100ml', 'PerfumeFortuneGoldElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaFortuneGoldElixir100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/b58cd423-5ecd-4ddc-8bc4-f25cb9b0009c.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Fortune Gold Elixir (100 ml)', 'Fortune Gold Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/b58cd423-5ecd-4ddc-8bc4-f25cb9b0009c.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('FortuneGoldElixir(100ml)', 'FortuneGoldElixir-100ml', 'FortuneGoldElixir100ml', 'FragrânciaFortuneGoldElixir(100ml)', 'FragrânciaFortuneGoldElixir100ml', 'PerfumeFortuneGoldElixir(100ml)', 'PerfumeFortuneGoldElixir100ml', 'PerfumeFortuneGoldElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaFortuneGoldElixir100ml'));

-- Gabby (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/9430fa91-8054-4285-bfbd-e1ae9857cacf.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Gabby(15ml)', 'Gabby-15ml', 'Gabby15ml', 'FragrânciaGabby(15ml)', 'FragrânciaGabby15ml', 'PerfumeGabby(15ml)', 'PerfumeGabby15ml', 'PerfumeGabby(15ml)—Bortoletto', 'Bortoletto-FragrânciaGabby15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/9430fa91-8054-4285-bfbd-e1ae9857cacf.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Gabby (15 ml)', 'Gabby é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/9430fa91-8054-4285-bfbd-e1ae9857cacf.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Gabby(15ml)', 'Gabby-15ml', 'Gabby15ml', 'FragrânciaGabby(15ml)', 'FragrânciaGabby15ml', 'PerfumeGabby(15ml)', 'PerfumeGabby15ml', 'PerfumeGabby(15ml)—Bortoletto', 'Bortoletto-FragrânciaGabby15ml'));

-- Gabby (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/17d1dbaa-2ce3-4b28-9aec-da2d725ad141.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Gabby(100ml)', 'Gabby-100ml', 'Gabby100ml', 'FragrânciaGabby(100ml)', 'FragrânciaGabby100ml', 'PerfumeGabby(100ml)', 'PerfumeGabby100ml', 'PerfumeGabby(100ml)—Bortoletto', 'Bortoletto-FragrânciaGabby100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/17d1dbaa-2ce3-4b28-9aec-da2d725ad141.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Gabby (100 ml)', 'Gabby é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/17d1dbaa-2ce3-4b28-9aec-da2d725ad141.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Gabby(100ml)', 'Gabby-100ml', 'Gabby100ml', 'FragrânciaGabby(100ml)', 'FragrânciaGabby100ml', 'PerfumeGabby(100ml)', 'PerfumeGabby100ml', 'PerfumeGabby(100ml)—Bortoletto', 'Bortoletto-FragrânciaGabby100ml'));

-- Good Woman (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ed9e05f5-617e-4445-8c9b-71e8572c21e9.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('GoodWoman(15ml)', 'GoodWoman-15ml', 'GoodWoman15ml', 'FragrânciaGoodWoman(15ml)', 'FragrânciaGoodWoman15ml', 'PerfumeGoodWoman(15ml)', 'PerfumeGoodWoman15ml', 'PerfumeGoodWoman(15ml)—Bortoletto', 'Bortoletto-FragrânciaGoodWoman15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ed9e05f5-617e-4445-8c9b-71e8572c21e9.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Good Woman (15 ml)', 'Good Woman é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ed9e05f5-617e-4445-8c9b-71e8572c21e9.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('GoodWoman(15ml)', 'GoodWoman-15ml', 'GoodWoman15ml', 'FragrânciaGoodWoman(15ml)', 'FragrânciaGoodWoman15ml', 'PerfumeGoodWoman(15ml)', 'PerfumeGoodWoman15ml', 'PerfumeGoodWoman(15ml)—Bortoletto', 'Bortoletto-FragrânciaGoodWoman15ml'));

-- Good Woman (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/3d9e8cdd-47cc-40f4-b61c-22338a70ba2e.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('GoodWoman(100ml)', 'GoodWoman-100ml', 'GoodWoman100ml', 'FragrânciaGoodWoman(100ml)', 'FragrânciaGoodWoman100ml', 'PerfumeGoodWoman(100ml)', 'PerfumeGoodWoman100ml', 'PerfumeGoodWoman(100ml)—Bortoletto', 'Bortoletto-FragrânciaGoodWoman100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/3d9e8cdd-47cc-40f4-b61c-22338a70ba2e.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Good Woman (100 ml)', 'Good Woman é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/3d9e8cdd-47cc-40f4-b61c-22338a70ba2e.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('GoodWoman(100ml)', 'GoodWoman-100ml', 'GoodWoman100ml', 'FragrânciaGoodWoman(100ml)', 'FragrânciaGoodWoman100ml', 'PerfumeGoodWoman(100ml)', 'PerfumeGoodWoman100ml', 'PerfumeGoodWoman(100ml)—Bortoletto', 'Bortoletto-FragrânciaGoodWoman100ml'));

-- Idoll (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/8a171b3e-8b1c-43b6-bbd1-db1d7b053d40.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Idoll(15ml)', 'Idoll-15ml', 'Idoll15ml', 'FragrânciaIdoll(15ml)', 'FragrânciaIdoll15ml', 'PerfumeIdoll(15ml)', 'PerfumeIdoll15ml', 'PerfumeIdoll(15ml)—Bortoletto', 'Bortoletto-FragrânciaIdoll15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/8a171b3e-8b1c-43b6-bbd1-db1d7b053d40.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Idoll (15 ml)', 'Idoll é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/8a171b3e-8b1c-43b6-bbd1-db1d7b053d40.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Idoll(15ml)', 'Idoll-15ml', 'Idoll15ml', 'FragrânciaIdoll(15ml)', 'FragrânciaIdoll15ml', 'PerfumeIdoll(15ml)', 'PerfumeIdoll15ml', 'PerfumeIdoll(15ml)—Bortoletto', 'Bortoletto-FragrânciaIdoll15ml'));

-- Idoll (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/19523038-f853-40b7-804a-fa21439b9daa.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Idoll(100ml)', 'Idoll-100ml', 'Idoll100ml', 'FragrânciaIdoll(100ml)', 'FragrânciaIdoll100ml', 'PerfumeIdoll(100ml)', 'PerfumeIdoll100ml', 'PerfumeIdoll(100ml)—Bortoletto', 'Bortoletto-FragrânciaIdoll100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/19523038-f853-40b7-804a-fa21439b9daa.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Idoll (100 ml)', 'Idoll é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/19523038-f853-40b7-804a-fa21439b9daa.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Idoll(100ml)', 'Idoll-100ml', 'Idoll100ml', 'FragrânciaIdoll(100ml)', 'FragrânciaIdoll100ml', 'PerfumeIdoll(100ml)', 'PerfumeIdoll100ml', 'PerfumeIdoll(100ml)—Bortoletto', 'Bortoletto-FragrânciaIdoll100ml'));

-- Imortal (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/39bf9755-8129-4e3b-ac2a-ea8b99011c14.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Imortal(15ml)', 'Imortal-15ml', 'Imortal15ml', 'FragrânciaImortal(15ml)', 'FragrânciaImortal15ml', 'PerfumeImortal(15ml)', 'PerfumeImortal15ml', 'PerfumeImortal(15ml)—Bortoletto', 'Bortoletto-FragrânciaImortal15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/39bf9755-8129-4e3b-ac2a-ea8b99011c14.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Imortal (15 ml)', 'Imortal é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/39bf9755-8129-4e3b-ac2a-ea8b99011c14.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Imortal(15ml)', 'Imortal-15ml', 'Imortal15ml', 'FragrânciaImortal(15ml)', 'FragrânciaImortal15ml', 'PerfumeImortal(15ml)', 'PerfumeImortal15ml', 'PerfumeImortal(15ml)—Bortoletto', 'Bortoletto-FragrânciaImortal15ml'));

-- Imortal (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/07845ddc-87a7-4d06-bc86-47b7d30350a0.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Imortal(100ml)', 'Imortal-100ml', 'Imortal100ml', 'FragrânciaImortal(100ml)', 'FragrânciaImortal100ml', 'PerfumeImortal(100ml)', 'PerfumeImortal100ml', 'PerfumeImortal(100ml)—Bortoletto', 'Bortoletto-FragrânciaImortal100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/07845ddc-87a7-4d06-bc86-47b7d30350a0.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Imortal (100 ml)', 'Imortal é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/07845ddc-87a7-4d06-bc86-47b7d30350a0.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Imortal(100ml)', 'Imortal-100ml', 'Imortal100ml', 'FragrânciaImortal(100ml)', 'FragrânciaImortal100ml', 'PerfumeImortal(100ml)', 'PerfumeImortal100ml', 'PerfumeImortal(100ml)—Bortoletto', 'Bortoletto-FragrânciaImortal100ml'));

-- Imortal Black (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/276fcb20-7462-423d-86f3-5d1951c65061.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ImortalBlack(15ml)', 'ImortalBlack-15ml', 'ImortalBlack15ml', 'FragrânciaImortalBlack(15ml)', 'FragrânciaImortalBlack15ml', 'PerfumeImortalBlack(15ml)', 'PerfumeImortalBlack15ml', 'PerfumeImortalBlack(15ml)—Bortoletto', 'Bortoletto-FragrânciaImortalBlack15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/276fcb20-7462-423d-86f3-5d1951c65061.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Imortal Black (15 ml)', 'Imortal Black é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/276fcb20-7462-423d-86f3-5d1951c65061.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ImortalBlack(15ml)', 'ImortalBlack-15ml', 'ImortalBlack15ml', 'FragrânciaImortalBlack(15ml)', 'FragrânciaImortalBlack15ml', 'PerfumeImortalBlack(15ml)', 'PerfumeImortalBlack15ml', 'PerfumeImortalBlack(15ml)—Bortoletto', 'Bortoletto-FragrânciaImortalBlack15ml'));

-- Imortal Black (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/d79e810d-631f-47a0-8685-9ddb4045f9ee.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ImortalBlack(100ml)', 'ImortalBlack-100ml', 'ImortalBlack100ml', 'FragrânciaImortalBlack(100ml)', 'FragrânciaImortalBlack100ml', 'PerfumeImortalBlack(100ml)', 'PerfumeImortalBlack100ml', 'PerfumeImortalBlack(100ml)—Bortoletto', 'Bortoletto-FragrânciaImortalBlack100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/d79e810d-631f-47a0-8685-9ddb4045f9ee.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Imortal Black (100 ml)', 'Imortal Black é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/d79e810d-631f-47a0-8685-9ddb4045f9ee.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('ImortalBlack(100ml)', 'ImortalBlack-100ml', 'ImortalBlack100ml', 'FragrânciaImortalBlack(100ml)', 'FragrânciaImortalBlack100ml', 'PerfumeImortalBlack(100ml)', 'PerfumeImortalBlack100ml', 'PerfumeImortalBlack(100ml)—Bortoletto', 'Bortoletto-FragrânciaImortalBlack100ml'));

-- Indomável (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ef0e207d-0581-454c-b18e-92ec93fd2b4b.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Indomável(15ml)', 'Indomável-15ml', 'Indomável15ml', 'FragrânciaIndomável(15ml)', 'FragrânciaIndomável15ml', 'PerfumeIndomável(15ml)', 'PerfumeIndomável15ml', 'PerfumeIndomável(15ml)—Bortoletto', 'Bortoletto-FragrânciaIndomável15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ef0e207d-0581-454c-b18e-92ec93fd2b4b.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Indomável (15 ml)', 'Indomável é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ef0e207d-0581-454c-b18e-92ec93fd2b4b.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Indomável(15ml)', 'Indomável-15ml', 'Indomável15ml', 'FragrânciaIndomável(15ml)', 'FragrânciaIndomável15ml', 'PerfumeIndomável(15ml)', 'PerfumeIndomável15ml', 'PerfumeIndomável(15ml)—Bortoletto', 'Bortoletto-FragrânciaIndomável15ml'));

-- Indomável (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/7d321bf7-a804-4112-b76b-5fa354d5a3a2.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Indomável(100ml)', 'Indomável-100ml', 'Indomável100ml', 'FragrânciaIndomável(100ml)', 'FragrânciaIndomável100ml', 'PerfumeIndomável(100ml)', 'PerfumeIndomável100ml', 'PerfumeIndomável(100ml)—Bortoletto', 'Bortoletto-FragrânciaIndomável100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/7d321bf7-a804-4112-b76b-5fa354d5a3a2.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Indomável (100 ml)', 'Indomável é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/7d321bf7-a804-4112-b76b-5fa354d5a3a2.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Indomável(100ml)', 'Indomável-100ml', 'Indomável100ml', 'FragrânciaIndomável(100ml)', 'FragrânciaIndomável100ml', 'PerfumeIndomável(100ml)', 'PerfumeIndomável100ml', 'PerfumeIndomável(100ml)—Bortoletto', 'Bortoletto-FragrânciaIndomável100ml'));

-- Indomável Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/02fbaeb2-35c8-467f-bcad-dcf827b885aa.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('IndomávelElixir(15ml)', 'IndomávelElixir-15ml', 'IndomávelElixir15ml', 'FragrânciaIndomávelElixir(15ml)', 'FragrânciaIndomávelElixir15ml', 'PerfumeIndomávelElixir(15ml)', 'PerfumeIndomávelElixir15ml', 'PerfumeIndomávelElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaIndomávelElixir15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/02fbaeb2-35c8-467f-bcad-dcf827b885aa.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Indomável Elixir (15 ml)', 'Indomável Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/02fbaeb2-35c8-467f-bcad-dcf827b885aa.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('IndomávelElixir(15ml)', 'IndomávelElixir-15ml', 'IndomávelElixir15ml', 'FragrânciaIndomávelElixir(15ml)', 'FragrânciaIndomávelElixir15ml', 'PerfumeIndomávelElixir(15ml)', 'PerfumeIndomávelElixir15ml', 'PerfumeIndomávelElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaIndomávelElixir15ml'));

-- Indomável Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/3577b0ce-6a56-44e9-8b2f-9fd074543acc.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('IndomávelElixir(100ml)', 'IndomávelElixir-100ml', 'IndomávelElixir100ml', 'FragrânciaIndomávelElixir(100ml)', 'FragrânciaIndomávelElixir100ml', 'PerfumeIndomávelElixir(100ml)', 'PerfumeIndomávelElixir100ml', 'PerfumeIndomávelElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaIndomávelElixir100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/3577b0ce-6a56-44e9-8b2f-9fd074543acc.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Indomável Elixir (100 ml)', 'Indomável Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/3577b0ce-6a56-44e9-8b2f-9fd074543acc.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('IndomávelElixir(100ml)', 'IndomávelElixir-100ml', 'IndomávelElixir100ml', 'FragrânciaIndomávelElixir(100ml)', 'FragrânciaIndomávelElixir100ml', 'PerfumeIndomávelElixir(100ml)', 'PerfumeIndomávelElixir100ml', 'PerfumeIndomávelElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaIndomávelElixir100ml'));

-- J Alphaa (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/316263f3-9c78-4833-ac1d-872b98ef866a.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('JAlphaa(15ml)', 'JAlphaa-15ml', 'JAlphaa15ml', 'FragrânciaJAlphaa(15ml)', 'FragrânciaJAlphaa15ml', 'PerfumeJAlphaa(15ml)', 'PerfumeJAlphaa15ml', 'PerfumeJAlphaa(15ml)—Bortoletto', 'Bortoletto-FragrânciaJAlphaa15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/316263f3-9c78-4833-ac1d-872b98ef866a.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'J Alphaa (15 ml)', 'J Alphaa é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/316263f3-9c78-4833-ac1d-872b98ef866a.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('JAlphaa(15ml)', 'JAlphaa-15ml', 'JAlphaa15ml', 'FragrânciaJAlphaa(15ml)', 'FragrânciaJAlphaa15ml', 'PerfumeJAlphaa(15ml)', 'PerfumeJAlphaa15ml', 'PerfumeJAlphaa(15ml)—Bortoletto', 'Bortoletto-FragrânciaJAlphaa15ml'));

-- J Alphaa (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/9e9a4ce2-9d6e-4798-803a-8ab2d3b1a275.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('JAlphaa(100ml)', 'JAlphaa-100ml', 'JAlphaa100ml', 'FragrânciaJAlphaa(100ml)', 'FragrânciaJAlphaa100ml', 'PerfumeJAlphaa(100ml)', 'PerfumeJAlphaa100ml', 'PerfumeJAlphaa(100ml)—Bortoletto', 'Bortoletto-FragrânciaJAlphaa100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/9e9a4ce2-9d6e-4798-803a-8ab2d3b1a275.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'J Alphaa (100 ml)', 'J Alphaa é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/9e9a4ce2-9d6e-4798-803a-8ab2d3b1a275.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('JAlphaa(100ml)', 'JAlphaa-100ml', 'JAlphaa100ml', 'FragrânciaJAlphaa(100ml)', 'FragrânciaJAlphaa100ml', 'PerfumeJAlphaa(100ml)', 'PerfumeJAlphaa100ml', 'PerfumeJAlphaa(100ml)—Bortoletto', 'Bortoletto-FragrânciaJAlphaa100ml'));

-- Khalifa (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/0a148796-79bc-4694-9d70-1afce9509cbf.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Khalifa(15ml)', 'Khalifa-15ml', 'Khalifa15ml', 'FragrânciaKhalifa(15ml)', 'FragrânciaKhalifa15ml', 'PerfumeKhalifa(15ml)', 'PerfumeKhalifa15ml', 'PerfumeKhalifa(15ml)—Bortoletto', 'Bortoletto-FragrânciaKhalifa15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/0a148796-79bc-4694-9d70-1afce9509cbf.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Khalifa (15 ml)', 'Khalifa é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/0a148796-79bc-4694-9d70-1afce9509cbf.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Khalifa(15ml)', 'Khalifa-15ml', 'Khalifa15ml', 'FragrânciaKhalifa(15ml)', 'FragrânciaKhalifa15ml', 'PerfumeKhalifa(15ml)', 'PerfumeKhalifa15ml', 'PerfumeKhalifa(15ml)—Bortoletto', 'Bortoletto-FragrânciaKhalifa15ml'));

-- Khalifa (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/37e0964f-6b65-40c4-bbdf-51bead7f7f24.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Khalifa(100ml)', 'Khalifa-100ml', 'Khalifa100ml', 'FragrânciaKhalifa(100ml)', 'FragrânciaKhalifa100ml', 'PerfumeKhalifa(100ml)', 'PerfumeKhalifa100ml', 'PerfumeKhalifa(100ml)—Bortoletto', 'Bortoletto-FragrânciaKhalifa100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/37e0964f-6b65-40c4-bbdf-51bead7f7f24.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Khalifa (100 ml)', 'Khalifa é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/37e0964f-6b65-40c4-bbdf-51bead7f7f24.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Khalifa(100ml)', 'Khalifa-100ml', 'Khalifa100ml', 'FragrânciaKhalifa(100ml)', 'FragrânciaKhalifa100ml', 'PerfumeKhalifa(100ml)', 'PerfumeKhalifa100ml', 'PerfumeKhalifa(100ml)—Bortoletto', 'Bortoletto-FragrânciaKhalifa100ml'));

-- La Bella (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/80b4db8a-2136-424a-9038-d96883706ab8.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('LaBella(15ml)', 'LaBella-15ml', 'LaBella15ml', 'FragrânciaLaBella(15ml)', 'FragrânciaLaBella15ml', 'PerfumeLaBella(15ml)', 'PerfumeLaBella15ml', 'PerfumeLaBella(15ml)—Bortoletto', 'Bortoletto-FragrânciaLaBella15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/80b4db8a-2136-424a-9038-d96883706ab8.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'La Bella (15 ml)', 'La Bella é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/80b4db8a-2136-424a-9038-d96883706ab8.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('LaBella(15ml)', 'LaBella-15ml', 'LaBella15ml', 'FragrânciaLaBella(15ml)', 'FragrânciaLaBella15ml', 'PerfumeLaBella(15ml)', 'PerfumeLaBella15ml', 'PerfumeLaBella(15ml)—Bortoletto', 'Bortoletto-FragrânciaLaBella15ml'));

-- La Bella (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/bfd433cf-14fb-4fe6-92c8-4407b4ed86a6.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('LaBella(100ml)', 'LaBella-100ml', 'LaBella100ml', 'FragrânciaLaBella(100ml)', 'FragrânciaLaBella100ml', 'PerfumeLaBella(100ml)', 'PerfumeLaBella100ml', 'PerfumeLaBella(100ml)—Bortoletto', 'Bortoletto-FragrânciaLaBella100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/bfd433cf-14fb-4fe6-92c8-4407b4ed86a6.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'La Bella (100 ml)', 'La Bella é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/bfd433cf-14fb-4fe6-92c8-4407b4ed86a6.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('LaBella(100ml)', 'LaBella-100ml', 'LaBella100ml', 'FragrânciaLaBella(100ml)', 'FragrânciaLaBella100ml', 'PerfumeLaBella(100ml)', 'PerfumeLaBella100ml', 'PerfumeLaBella(100ml)—Bortoletto', 'Bortoletto-FragrânciaLaBella100ml'));

-- Libert (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ee9195d6-7727-4d42-9a9b-5d40ff42ae53.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Libert(15ml)', 'Libert-15ml', 'Libert15ml', 'FragrânciaLibert(15ml)', 'FragrânciaLibert15ml', 'PerfumeLibert(15ml)', 'PerfumeLibert15ml', 'PerfumeLibert(15ml)—Bortoletto', 'Bortoletto-FragrânciaLibert15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ee9195d6-7727-4d42-9a9b-5d40ff42ae53.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Libert (15 ml)', 'Libert é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ee9195d6-7727-4d42-9a9b-5d40ff42ae53.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Libert(15ml)', 'Libert-15ml', 'Libert15ml', 'FragrânciaLibert(15ml)', 'FragrânciaLibert15ml', 'PerfumeLibert(15ml)', 'PerfumeLibert15ml', 'PerfumeLibert(15ml)—Bortoletto', 'Bortoletto-FragrânciaLibert15ml'));

-- Libert (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/18938bde-ddf7-4584-8eef-ece734e18fc4.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Libert(100ml)', 'Libert-100ml', 'Libert100ml', 'FragrânciaLibert(100ml)', 'FragrânciaLibert100ml', 'PerfumeLibert(100ml)', 'PerfumeLibert100ml', 'PerfumeLibert(100ml)—Bortoletto', 'Bortoletto-FragrânciaLibert100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/18938bde-ddf7-4584-8eef-ece734e18fc4.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Libert (100 ml)', 'Libert é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/18938bde-ddf7-4584-8eef-ece734e18fc4.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Libert(100ml)', 'Libert-100ml', 'Libert100ml', 'FragrânciaLibert(100ml)', 'FragrânciaLibert100ml', 'PerfumeLibert(100ml)', 'PerfumeLibert100ml', 'PerfumeLibert(100ml)—Bortoletto', 'Bortoletto-FragrânciaLibert100ml'));

-- Lind (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/aeb1d3ec-34d3-46fa-bd02-ae1b413b8bc8.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Lind(15ml)', 'Lind-15ml', 'Lind15ml', 'FragrânciaLind(15ml)', 'FragrânciaLind15ml', 'PerfumeLind(15ml)', 'PerfumeLind15ml', 'PerfumeLind(15ml)—Bortoletto', 'Bortoletto-FragrânciaLind15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/aeb1d3ec-34d3-46fa-bd02-ae1b413b8bc8.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Lind (15 ml)', 'Lind é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/aeb1d3ec-34d3-46fa-bd02-ae1b413b8bc8.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Lind(15ml)', 'Lind-15ml', 'Lind15ml', 'FragrânciaLind(15ml)', 'FragrânciaLind15ml', 'PerfumeLind(15ml)', 'PerfumeLind15ml', 'PerfumeLind(15ml)—Bortoletto', 'Bortoletto-FragrânciaLind15ml'));

-- Lind (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/c688baa6-8921-4093-8dd4-103b64fa8a32.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Lind(100ml)', 'Lind-100ml', 'Lind100ml', 'FragrânciaLind(100ml)', 'FragrânciaLind100ml', 'PerfumeLind(100ml)', 'PerfumeLind100ml', 'PerfumeLind(100ml)—Bortoletto', 'Bortoletto-FragrânciaLind100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/c688baa6-8921-4093-8dd4-103b64fa8a32.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Lind (100 ml)', 'Lind é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/c688baa6-8921-4093-8dd4-103b64fa8a32.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Lind(100ml)', 'Lind-100ml', 'Lind100ml', 'FragrânciaLind(100ml)', 'FragrânciaLind100ml', 'PerfumeLind(100ml)', 'PerfumeLind100ml', 'PerfumeLind(100ml)—Bortoletto', 'Bortoletto-FragrânciaLind100ml'));

-- Loved (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/92cf9293-3a7f-4911-8ae4-31f75a7d5bf5.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Loved(15ml)', 'Loved-15ml', 'Loved15ml', 'FragrânciaLoved(15ml)', 'FragrânciaLoved15ml', 'PerfumeLoved(15ml)', 'PerfumeLoved15ml', 'PerfumeLoved(15ml)—Bortoletto', 'Bortoletto-FragrânciaLoved15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/92cf9293-3a7f-4911-8ae4-31f75a7d5bf5.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Loved (15 ml)', 'Loved é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/92cf9293-3a7f-4911-8ae4-31f75a7d5bf5.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Loved(15ml)', 'Loved-15ml', 'Loved15ml', 'FragrânciaLoved(15ml)', 'FragrânciaLoved15ml', 'PerfumeLoved(15ml)', 'PerfumeLoved15ml', 'PerfumeLoved(15ml)—Bortoletto', 'Bortoletto-FragrânciaLoved15ml'));

-- Loved (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a62f8d57-0749-4244-aec5-c31b9e1cca45.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Loved(100ml)', 'Loved-100ml', 'Loved100ml', 'FragrânciaLoved(100ml)', 'FragrânciaLoved100ml', 'PerfumeLoved(100ml)', 'PerfumeLoved100ml', 'PerfumeLoved(100ml)—Bortoletto', 'Bortoletto-FragrânciaLoved100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a62f8d57-0749-4244-aec5-c31b9e1cca45.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Loved (100 ml)', 'Loved é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a62f8d57-0749-4244-aec5-c31b9e1cca45.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Loved(100ml)', 'Loved-100ml', 'Loved100ml', 'FragrânciaLoved(100ml)', 'FragrânciaLoved100ml', 'PerfumeLoved(100ml)', 'PerfumeLoved100ml', 'PerfumeLoved(100ml)—Bortoletto', 'Bortoletto-FragrânciaLoved100ml'));

-- Luxuria (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/b557a6a4-126e-4d3a-9a6e-68b6f3cb5381.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Luxuria(15ml)', 'Luxuria-15ml', 'Luxuria15ml', 'FragrânciaLuxuria(15ml)', 'FragrânciaLuxuria15ml', 'PerfumeLuxuria(15ml)', 'PerfumeLuxuria15ml', 'PerfumeLuxuria(15ml)—Bortoletto', 'Bortoletto-FragrânciaLuxuria15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/b557a6a4-126e-4d3a-9a6e-68b6f3cb5381.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Luxuria (15 ml)', 'Luxuria é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/b557a6a4-126e-4d3a-9a6e-68b6f3cb5381.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Luxuria(15ml)', 'Luxuria-15ml', 'Luxuria15ml', 'FragrânciaLuxuria(15ml)', 'FragrânciaLuxuria15ml', 'PerfumeLuxuria(15ml)', 'PerfumeLuxuria15ml', 'PerfumeLuxuria(15ml)—Bortoletto', 'Bortoletto-FragrânciaLuxuria15ml'));

-- Luxuria (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/430eacdd-e09b-46a5-a989-0e1e1563ce72.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Luxuria(100ml)', 'Luxuria-100ml', 'Luxuria100ml', 'FragrânciaLuxuria(100ml)', 'FragrânciaLuxuria100ml', 'PerfumeLuxuria(100ml)', 'PerfumeLuxuria100ml', 'PerfumeLuxuria(100ml)—Bortoletto', 'Bortoletto-FragrânciaLuxuria100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/430eacdd-e09b-46a5-a989-0e1e1563ce72.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Luxuria (100 ml)', 'Luxuria é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/430eacdd-e09b-46a5-a989-0e1e1563ce72.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Luxuria(100ml)', 'Luxuria-100ml', 'Luxuria100ml', 'FragrânciaLuxuria(100ml)', 'FragrânciaLuxuria100ml', 'PerfumeLuxuria(100ml)', 'PerfumeLuxuria100ml', 'PerfumeLuxuria(100ml)—Bortoletto', 'Bortoletto-FragrânciaLuxuria100ml'));

-- Madeleine (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/d94597e2-6af6-4f42-97bc-1777b0d7910a.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Madeleine(15ml)', 'Madeleine-15ml', 'Madeleine15ml', 'FragrânciaMadeleine(15ml)', 'FragrânciaMadeleine15ml', 'PerfumeMadeleine(15ml)', 'PerfumeMadeleine15ml', 'PerfumeMadeleine(15ml)—Bortoletto', 'Bortoletto-FragrânciaMadeleine15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/d94597e2-6af6-4f42-97bc-1777b0d7910a.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Madeleine (15 ml)', 'Madeleine é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/d94597e2-6af6-4f42-97bc-1777b0d7910a.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Madeleine(15ml)', 'Madeleine-15ml', 'Madeleine15ml', 'FragrânciaMadeleine(15ml)', 'FragrânciaMadeleine15ml', 'PerfumeMadeleine(15ml)', 'PerfumeMadeleine15ml', 'PerfumeMadeleine(15ml)—Bortoletto', 'Bortoletto-FragrânciaMadeleine15ml'));

-- Madeleine (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a1360614-0cb7-4099-834c-b2c281816c92.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Madeleine(100ml)', 'Madeleine-100ml', 'Madeleine100ml', 'FragrânciaMadeleine(100ml)', 'FragrânciaMadeleine100ml', 'PerfumeMadeleine(100ml)', 'PerfumeMadeleine100ml', 'PerfumeMadeleine(100ml)—Bortoletto', 'Bortoletto-FragrânciaMadeleine100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a1360614-0cb7-4099-834c-b2c281816c92.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Madeleine (100 ml)', 'Madeleine é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a1360614-0cb7-4099-834c-b2c281816c92.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Madeleine(100ml)', 'Madeleine-100ml', 'Madeleine100ml', 'FragrânciaMadeleine(100ml)', 'FragrânciaMadeleine100ml', 'PerfumeMadeleine(100ml)', 'PerfumeMadeleine100ml', 'PerfumeMadeleine(100ml)—Bortoletto', 'Bortoletto-FragrânciaMadeleine100ml'));

-- Many (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/61f18fb5-d4fc-4235-803e-2f6cbd155434.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Many(15ml)', 'Many-15ml', 'Many15ml', 'FragrânciaMany(15ml)', 'FragrânciaMany15ml', 'PerfumeMany(15ml)', 'PerfumeMany15ml', 'PerfumeMany(15ml)—Bortoletto', 'Bortoletto-FragrânciaMany15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/61f18fb5-d4fc-4235-803e-2f6cbd155434.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Many (15 ml)', 'Many é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/61f18fb5-d4fc-4235-803e-2f6cbd155434.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Many(15ml)', 'Many-15ml', 'Many15ml', 'FragrânciaMany(15ml)', 'FragrânciaMany15ml', 'PerfumeMany(15ml)', 'PerfumeMany15ml', 'PerfumeMany(15ml)—Bortoletto', 'Bortoletto-FragrânciaMany15ml'));

-- Many (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/47f91fba-cb16-4ddc-a500-b24477335b23.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Many(100ml)', 'Many-100ml', 'Many100ml', 'FragrânciaMany(100ml)', 'FragrânciaMany100ml', 'PerfumeMany(100ml)', 'PerfumeMany100ml', 'PerfumeMany(100ml)—Bortoletto', 'Bortoletto-FragrânciaMany100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/47f91fba-cb16-4ddc-a500-b24477335b23.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Many (100 ml)', 'Many é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/47f91fba-cb16-4ddc-a500-b24477335b23.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Many(100ml)', 'Many-100ml', 'Many100ml', 'FragrânciaMany(100ml)', 'FragrânciaMany100ml', 'PerfumeMany(100ml)', 'PerfumeMany100ml', 'PerfumeMany(100ml)—Bortoletto', 'Bortoletto-FragrânciaMany100ml'));

-- Match (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a7074cde-312d-403a-809a-d96700d69dd8.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Match(15ml)', 'Match-15ml', 'Match15ml', 'FragrânciaMatch(15ml)', 'FragrânciaMatch15ml', 'PerfumeMatch(15ml)', 'PerfumeMatch15ml', 'PerfumeMatch(15ml)—Bortoletto', 'Bortoletto-FragrânciaMatch15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a7074cde-312d-403a-809a-d96700d69dd8.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Match (15 ml)', 'Match é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a7074cde-312d-403a-809a-d96700d69dd8.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Match(15ml)', 'Match-15ml', 'Match15ml', 'FragrânciaMatch(15ml)', 'FragrânciaMatch15ml', 'PerfumeMatch(15ml)', 'PerfumeMatch15ml', 'PerfumeMatch(15ml)—Bortoletto', 'Bortoletto-FragrânciaMatch15ml'));

-- Match (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/f4a58fc8-b422-4182-96be-a4b373cb300b.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Match(100ml)', 'Match-100ml', 'Match100ml', 'FragrânciaMatch(100ml)', 'FragrânciaMatch100ml', 'PerfumeMatch(100ml)', 'PerfumeMatch100ml', 'PerfumeMatch(100ml)—Bortoletto', 'Bortoletto-FragrânciaMatch100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/f4a58fc8-b422-4182-96be-a4b373cb300b.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Match (100 ml)', 'Match é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/f4a58fc8-b422-4182-96be-a4b373cb300b.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Match(100ml)', 'Match-100ml', 'Match100ml', 'FragrânciaMatch(100ml)', 'FragrânciaMatch100ml', 'PerfumeMatch(100ml)', 'PerfumeMatch100ml', 'PerfumeMatch(100ml)—Bortoletto', 'Bortoletto-FragrânciaMatch100ml'));

-- Miss Charm (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a9ccc62c-a650-4c8a-a6d4-ef41755587e8.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('MissCharm(15ml)', 'MissCharm-15ml', 'MissCharm15ml', 'FragrânciaMissCharm(15ml)', 'FragrânciaMissCharm15ml', 'PerfumeMissCharm(15ml)', 'PerfumeMissCharm15ml', 'PerfumeMissCharm(15ml)—Bortoletto', 'Bortoletto-FragrânciaMissCharm15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a9ccc62c-a650-4c8a-a6d4-ef41755587e8.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Miss Charm (15 ml)', 'Miss Charm é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a9ccc62c-a650-4c8a-a6d4-ef41755587e8.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('MissCharm(15ml)', 'MissCharm-15ml', 'MissCharm15ml', 'FragrânciaMissCharm(15ml)', 'FragrânciaMissCharm15ml', 'PerfumeMissCharm(15ml)', 'PerfumeMissCharm15ml', 'PerfumeMissCharm(15ml)—Bortoletto', 'Bortoletto-FragrânciaMissCharm15ml'));

-- Miss Charm (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ca8190e0-65d6-4967-9557-50be683bbfe4.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('MissCharm(100ml)', 'MissCharm-100ml', 'MissCharm100ml', 'FragrânciaMissCharm(100ml)', 'FragrânciaMissCharm100ml', 'PerfumeMissCharm(100ml)', 'PerfumeMissCharm100ml', 'PerfumeMissCharm(100ml)—Bortoletto', 'Bortoletto-FragrânciaMissCharm100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ca8190e0-65d6-4967-9557-50be683bbfe4.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Miss Charm (100 ml)', 'Miss Charm é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ca8190e0-65d6-4967-9557-50be683bbfe4.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('MissCharm(100ml)', 'MissCharm-100ml', 'MissCharm100ml', 'FragrânciaMissCharm(100ml)', 'FragrânciaMissCharm100ml', 'PerfumeMissCharm(100ml)', 'PerfumeMissCharm100ml', 'PerfumeMissCharm(100ml)—Bortoletto', 'Bortoletto-FragrânciaMissCharm100ml'));

-- Ocean Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/00ee98db-69e4-4458-87b3-eccec41bd4c8.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('OceanElixir(15ml)', 'OceanElixir-15ml', 'OceanElixir15ml', 'FragrânciaOceanElixir(15ml)', 'FragrânciaOceanElixir15ml', 'PerfumeOceanElixir(15ml)', 'PerfumeOceanElixir15ml', 'PerfumeOceanElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaOceanElixir15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/00ee98db-69e4-4458-87b3-eccec41bd4c8.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Ocean Elixir (15 ml)', 'Ocean Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/00ee98db-69e4-4458-87b3-eccec41bd4c8.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('OceanElixir(15ml)', 'OceanElixir-15ml', 'OceanElixir15ml', 'FragrânciaOceanElixir(15ml)', 'FragrânciaOceanElixir15ml', 'PerfumeOceanElixir(15ml)', 'PerfumeOceanElixir15ml', 'PerfumeOceanElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaOceanElixir15ml'));

-- Ocean Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/3765ec19-a166-4c83-9d70-fde5dc533940.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('OceanElixir(100ml)', 'OceanElixir-100ml', 'OceanElixir100ml', 'FragrânciaOceanElixir(100ml)', 'FragrânciaOceanElixir100ml', 'PerfumeOceanElixir(100ml)', 'PerfumeOceanElixir100ml', 'PerfumeOceanElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaOceanElixir100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/3765ec19-a166-4c83-9d70-fde5dc533940.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Ocean Elixir (100 ml)', 'Ocean Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/3765ec19-a166-4c83-9d70-fde5dc533940.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('OceanElixir(100ml)', 'OceanElixir-100ml', 'OceanElixir100ml', 'FragrânciaOceanElixir(100ml)', 'FragrânciaOceanElixir100ml', 'PerfumeOceanElixir(100ml)', 'PerfumeOceanElixir100ml', 'PerfumeOceanElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaOceanElixir100ml'));

-- Onyx (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/12b38027-114d-4e93-8cdd-2abd7eab6bb0.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Onyx(15ml)', 'Onyx-15ml', 'Onyx15ml', 'FragrânciaOnyx(15ml)', 'FragrânciaOnyx15ml', 'PerfumeOnyx(15ml)', 'PerfumeOnyx15ml', 'PerfumeOnyx(15ml)—Bortoletto', 'Bortoletto-FragrânciaOnyx15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/12b38027-114d-4e93-8cdd-2abd7eab6bb0.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Onyx (15 ml)', 'Onyx é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/12b38027-114d-4e93-8cdd-2abd7eab6bb0.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Onyx(15ml)', 'Onyx-15ml', 'Onyx15ml', 'FragrânciaOnyx(15ml)', 'FragrânciaOnyx15ml', 'PerfumeOnyx(15ml)', 'PerfumeOnyx15ml', 'PerfumeOnyx(15ml)—Bortoletto', 'Bortoletto-FragrânciaOnyx15ml'));

-- Onyx (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/9d9f5a9b-5689-4faf-94be-83728192e0db.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Onyx(100ml)', 'Onyx-100ml', 'Onyx100ml', 'FragrânciaOnyx(100ml)', 'FragrânciaOnyx100ml', 'PerfumeOnyx(100ml)', 'PerfumeOnyx100ml', 'PerfumeOnyx(100ml)—Bortoletto', 'Bortoletto-FragrânciaOnyx100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/9d9f5a9b-5689-4faf-94be-83728192e0db.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Onyx (100 ml)', 'Onyx é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/9d9f5a9b-5689-4faf-94be-83728192e0db.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Onyx(100ml)', 'Onyx-100ml', 'Onyx100ml', 'FragrânciaOnyx(100ml)', 'FragrânciaOnyx100ml', 'PerfumeOnyx(100ml)', 'PerfumeOnyx100ml', 'PerfumeOnyx(100ml)—Bortoletto', 'Bortoletto-FragrânciaOnyx100ml'));

-- Phakar Black (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/7b36791f-8976-4c19-81d6-031753416390.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarBlack(15ml)', 'PhakarBlack-15ml', 'PhakarBlack15ml', 'FragrânciaPhakarBlack(15ml)', 'FragrânciaPhakarBlack15ml', 'PerfumePhakarBlack(15ml)', 'PerfumePhakarBlack15ml', 'PerfumePhakarBlack(15ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarBlack15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/7b36791f-8976-4c19-81d6-031753416390.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Phakar Black (15 ml)', 'Phakar Black é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/7b36791f-8976-4c19-81d6-031753416390.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarBlack(15ml)', 'PhakarBlack-15ml', 'PhakarBlack15ml', 'FragrânciaPhakarBlack(15ml)', 'FragrânciaPhakarBlack15ml', 'PerfumePhakarBlack(15ml)', 'PerfumePhakarBlack15ml', 'PerfumePhakarBlack(15ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarBlack15ml'));

-- Phakar Black (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a92d5e87-6440-4494-ab09-67e7a6399c7a.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarBlack(100ml)', 'PhakarBlack-100ml', 'PhakarBlack100ml', 'FragrânciaPhakarBlack(100ml)', 'FragrânciaPhakarBlack100ml', 'PerfumePhakarBlack(100ml)', 'PerfumePhakarBlack100ml', 'PerfumePhakarBlack(100ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarBlack100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a92d5e87-6440-4494-ab09-67e7a6399c7a.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Phakar Black (100 ml)', 'Phakar Black é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a92d5e87-6440-4494-ab09-67e7a6399c7a.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarBlack(100ml)', 'PhakarBlack-100ml', 'PhakarBlack100ml', 'FragrânciaPhakarBlack(100ml)', 'FragrânciaPhakarBlack100ml', 'PerfumePhakarBlack(100ml)', 'PerfumePhakarBlack100ml', 'PerfumePhakarBlack(100ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarBlack100ml'));

-- Phakar Rose (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/1367bec2-e009-43d0-92dc-394950a07f84.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarRose(15ml)', 'PhakarRose-15ml', 'PhakarRose15ml', 'FragrânciaPhakarRose(15ml)', 'FragrânciaPhakarRose15ml', 'PerfumePhakarRose(15ml)', 'PerfumePhakarRose15ml', 'PerfumePhakarRose(15ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarRose15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/1367bec2-e009-43d0-92dc-394950a07f84.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Phakar Rose (15 ml)', 'Phakar Rose é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/1367bec2-e009-43d0-92dc-394950a07f84.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarRose(15ml)', 'PhakarRose-15ml', 'PhakarRose15ml', 'FragrânciaPhakarRose(15ml)', 'FragrânciaPhakarRose15ml', 'PerfumePhakarRose(15ml)', 'PerfumePhakarRose15ml', 'PerfumePhakarRose(15ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarRose15ml'));

-- Phakar Rose (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/64e57add-1e58-4570-94c6-145ef54cb883.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarRose(100ml)', 'PhakarRose-100ml', 'PhakarRose100ml', 'FragrânciaPhakarRose(100ml)', 'FragrânciaPhakarRose100ml', 'PerfumePhakarRose(100ml)', 'PerfumePhakarRose100ml', 'PerfumePhakarRose(100ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarRose100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/64e57add-1e58-4570-94c6-145ef54cb883.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Phakar Rose (100 ml)', 'Phakar Rose é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/64e57add-1e58-4570-94c6-145ef54cb883.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PhakarRose(100ml)', 'PhakarRose-100ml', 'PhakarRose100ml', 'FragrânciaPhakarRose(100ml)', 'FragrânciaPhakarRose100ml', 'PerfumePhakarRose(100ml)', 'PerfumePhakarRose100ml', 'PerfumePhakarRose(100ml)—Bortoletto', 'Bortoletto-FragrânciaPhakarRose100ml'));

-- Phamous (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ac387c76-b653-4afe-9878-75cdc1fe375c.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Phamous(15ml)', 'Phamous-15ml', 'Phamous15ml', 'FragrânciaPhamous(15ml)', 'FragrânciaPhamous15ml', 'PerfumePhamous(15ml)', 'PerfumePhamous15ml', 'PerfumePhamous(15ml)—Bortoletto', 'Bortoletto-FragrânciaPhamous15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ac387c76-b653-4afe-9878-75cdc1fe375c.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Phamous (15 ml)', 'Phamous é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ac387c76-b653-4afe-9878-75cdc1fe375c.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Phamous(15ml)', 'Phamous-15ml', 'Phamous15ml', 'FragrânciaPhamous(15ml)', 'FragrânciaPhamous15ml', 'PerfumePhamous(15ml)', 'PerfumePhamous15ml', 'PerfumePhamous(15ml)—Bortoletto', 'Bortoletto-FragrânciaPhamous15ml'));

-- Phamous (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/6e82bae3-4837-46ca-8a6a-3ef7307fe013.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Phamous(100ml)', 'Phamous-100ml', 'Phamous100ml', 'FragrânciaPhamous(100ml)', 'FragrânciaPhamous100ml', 'PerfumePhamous(100ml)', 'PerfumePhamous100ml', 'PerfumePhamous(100ml)—Bortoletto', 'Bortoletto-FragrânciaPhamous100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/6e82bae3-4837-46ca-8a6a-3ef7307fe013.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Phamous (100 ml)', 'Phamous é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/6e82bae3-4837-46ca-8a6a-3ef7307fe013.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Phamous(100ml)', 'Phamous-100ml', 'Phamous100ml', 'FragrânciaPhamous(100ml)', 'FragrânciaPhamous100ml', 'PerfumePhamous(100ml)', 'PerfumePhamous100ml', 'PerfumePhamous(100ml)—Bortoletto', 'Bortoletto-FragrânciaPhamous100ml'));

-- Play Men (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/c65629f7-5283-4bf4-a8c0-e8832086f71b.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PlayMen(15ml)', 'PlayMen-15ml', 'PlayMen15ml', 'FragrânciaPlayMen(15ml)', 'FragrânciaPlayMen15ml', 'PerfumePlayMen(15ml)', 'PerfumePlayMen15ml', 'PerfumePlayMen(15ml)—Bortoletto', 'Bortoletto-FragrânciaPlayMen15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/c65629f7-5283-4bf4-a8c0-e8832086f71b.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Play Men (15 ml)', 'Play Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/c65629f7-5283-4bf4-a8c0-e8832086f71b.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PlayMen(15ml)', 'PlayMen-15ml', 'PlayMen15ml', 'FragrânciaPlayMen(15ml)', 'FragrânciaPlayMen15ml', 'PerfumePlayMen(15ml)', 'PerfumePlayMen15ml', 'PerfumePlayMen(15ml)—Bortoletto', 'Bortoletto-FragrânciaPlayMen15ml'));

-- Play Men (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/7542ae18-fdb6-4ba9-b5ce-a65379f2a86e.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PlayMen(100ml)', 'PlayMen-100ml', 'PlayMen100ml', 'FragrânciaPlayMen(100ml)', 'FragrânciaPlayMen100ml', 'PerfumePlayMen(100ml)', 'PerfumePlayMen100ml', 'PerfumePlayMen(100ml)—Bortoletto', 'Bortoletto-FragrânciaPlayMen100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/7542ae18-fdb6-4ba9-b5ce-a65379f2a86e.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Play Men (100 ml)', 'Play Men é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/7542ae18-fdb6-4ba9-b5ce-a65379f2a86e.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PlayMen(100ml)', 'PlayMen-100ml', 'PlayMen100ml', 'FragrânciaPlayMen(100ml)', 'FragrânciaPlayMen100ml', 'PerfumePlayMen(100ml)', 'PerfumePlayMen100ml', 'PerfumePlayMen(100ml)—Bortoletto', 'Bortoletto-FragrânciaPlayMen100ml'));

-- Polo Club (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/1b7398c4-a30f-4c23-94c9-0db226efdba1.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PoloClub(15ml)', 'PoloClub-15ml', 'PoloClub15ml', 'FragrânciaPoloClub(15ml)', 'FragrânciaPoloClub15ml', 'PerfumePoloClub(15ml)', 'PerfumePoloClub15ml', 'PerfumePoloClub(15ml)—Bortoletto', 'Bortoletto-FragrânciaPoloClub15ml', 'PoloClubMen''s-15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/1b7398c4-a30f-4c23-94c9-0db226efdba1.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Polo Club (15 ml)', 'Polo Club é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/1b7398c4-a30f-4c23-94c9-0db226efdba1.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PoloClub(15ml)', 'PoloClub-15ml', 'PoloClub15ml', 'FragrânciaPoloClub(15ml)', 'FragrânciaPoloClub15ml', 'PerfumePoloClub(15ml)', 'PerfumePoloClub15ml', 'PerfumePoloClub(15ml)—Bortoletto', 'Bortoletto-FragrânciaPoloClub15ml', 'PoloClubMen''s-15ml'));

-- Polo Club (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/2cca359c-ed68-440f-a009-8dfaea43c64f.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PoloClub(100ml)', 'PoloClub-100ml', 'PoloClub100ml', 'FragrânciaPoloClub(100ml)', 'FragrânciaPoloClub100ml', 'PerfumePoloClub(100ml)', 'PerfumePoloClub100ml', 'PerfumePoloClub(100ml)—Bortoletto', 'Bortoletto-FragrânciaPoloClub100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/2cca359c-ed68-440f-a009-8dfaea43c64f.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Polo Club (100 ml)', 'Polo Club é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/2cca359c-ed68-440f-a009-8dfaea43c64f.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('PoloClub(100ml)', 'PoloClub-100ml', 'PoloClub100ml', 'FragrânciaPoloClub(100ml)', 'FragrânciaPoloClub100ml', 'PerfumePoloClub(100ml)', 'PerfumePoloClub100ml', 'PerfumePoloClub(100ml)—Bortoletto', 'Bortoletto-FragrânciaPoloClub100ml'));

-- Racing Car (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/a7986451-53a1-409a-bd66-b2bdf52c6457.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('RacingCar(15ml)', 'RacingCar-15ml', 'RacingCar15ml', 'FragrânciaRacingCar(15ml)', 'FragrânciaRacingCar15ml', 'PerfumeRacingCar(15ml)', 'PerfumeRacingCar15ml', 'PerfumeRacingCar(15ml)—Bortoletto', 'Bortoletto-FragrânciaRacingCar15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/a7986451-53a1-409a-bd66-b2bdf52c6457.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Racing Car (15 ml)', 'Racing Car é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/a7986451-53a1-409a-bd66-b2bdf52c6457.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('RacingCar(15ml)', 'RacingCar-15ml', 'RacingCar15ml', 'FragrânciaRacingCar(15ml)', 'FragrânciaRacingCar15ml', 'PerfumeRacingCar(15ml)', 'PerfumeRacingCar15ml', 'PerfumeRacingCar(15ml)—Bortoletto', 'Bortoletto-FragrânciaRacingCar15ml'));

-- Racing Car (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/8465cfcf-4a6b-4693-b9ab-80fd1b52cacb.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('RacingCar(100ml)', 'RacingCar-100ml', 'RacingCar100ml', 'FragrânciaRacingCar(100ml)', 'FragrânciaRacingCar100ml', 'PerfumeRacingCar(100ml)', 'PerfumeRacingCar100ml', 'PerfumeRacingCar(100ml)—Bortoletto', 'Bortoletto-FragrânciaRacingCar100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/8465cfcf-4a6b-4693-b9ab-80fd1b52cacb.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Racing Car (100 ml)', 'Racing Car é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/8465cfcf-4a6b-4693-b9ab-80fd1b52cacb.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('RacingCar(100ml)', 'RacingCar-100ml', 'RacingCar100ml', 'FragrânciaRacingCar(100ml)', 'FragrânciaRacingCar100ml', 'PerfumeRacingCar(100ml)', 'PerfumeRacingCar100ml', 'PerfumeRacingCar(100ml)—Bortoletto', 'Bortoletto-FragrânciaRacingCar100ml'));

-- Rouge (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/85f8f95a-c99b-4cde-b46a-9d2f63318f8d.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Rouge(15ml)', 'Rouge-15ml', 'Rouge15ml', 'FragrânciaRouge(15ml)', 'FragrânciaRouge15ml', 'PerfumeRouge(15ml)', 'PerfumeRouge15ml', 'PerfumeRouge(15ml)—Bortoletto', 'Bortoletto-FragrânciaRouge15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/85f8f95a-c99b-4cde-b46a-9d2f63318f8d.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Rouge (15 ml)', 'Rouge é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/85f8f95a-c99b-4cde-b46a-9d2f63318f8d.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Rouge(15ml)', 'Rouge-15ml', 'Rouge15ml', 'FragrânciaRouge(15ml)', 'FragrânciaRouge15ml', 'PerfumeRouge(15ml)', 'PerfumeRouge15ml', 'PerfumeRouge(15ml)—Bortoletto', 'Bortoletto-FragrânciaRouge15ml'));

-- Rouge (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/1d86e208-d512-4376-8c31-ac9c1ae04f79.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Rouge(100ml)', 'Rouge-100ml', 'Rouge100ml', 'FragrânciaRouge(100ml)', 'FragrânciaRouge100ml', 'PerfumeRouge(100ml)', 'PerfumeRouge100ml', 'PerfumeRouge(100ml)—Bortoletto', 'Bortoletto-FragrânciaRouge100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/1d86e208-d512-4376-8c31-ac9c1ae04f79.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Rouge (100 ml)', 'Rouge é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/1d86e208-d512-4376-8c31-ac9c1ae04f79.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Rouge(100ml)', 'Rouge-100ml', 'Rouge100ml', 'FragrânciaRouge(100ml)', 'FragrânciaRouge100ml', 'PerfumeRouge(100ml)', 'PerfumeRouge100ml', 'PerfumeRouge(100ml)—Bortoletto', 'Bortoletto-FragrânciaRouge100ml'));

-- Royale (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/73bf168b-db1e-4061-94de-7316065f78b7.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Royale(15ml)', 'Royale-15ml', 'Royale15ml', 'FragrânciaRoyale(15ml)', 'FragrânciaRoyale15ml', 'PerfumeRoyale(15ml)', 'PerfumeRoyale15ml', 'PerfumeRoyale(15ml)—Bortoletto', 'Bortoletto-FragrânciaRoyale15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/73bf168b-db1e-4061-94de-7316065f78b7.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Royale (15 ml)', 'Royale é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/73bf168b-db1e-4061-94de-7316065f78b7.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Royale(15ml)', 'Royale-15ml', 'Royale15ml', 'FragrânciaRoyale(15ml)', 'FragrânciaRoyale15ml', 'PerfumeRoyale(15ml)', 'PerfumeRoyale15ml', 'PerfumeRoyale(15ml)—Bortoletto', 'Bortoletto-FragrânciaRoyale15ml'));

-- Royale (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/7d173f82-a4b2-43a8-8182-9b3237780ed2.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Royale(100ml)', 'Royale-100ml', 'Royale100ml', 'FragrânciaRoyale(100ml)', 'FragrânciaRoyale100ml', 'PerfumeRoyale(100ml)', 'PerfumeRoyale100ml', 'PerfumeRoyale(100ml)—Bortoletto', 'Bortoletto-FragrânciaRoyale100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/7d173f82-a4b2-43a8-8182-9b3237780ed2.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Royale (100 ml)', 'Royale é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/7d173f82-a4b2-43a8-8182-9b3237780ed2.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Royale(100ml)', 'Royale-100ml', 'Royale100ml', 'FragrânciaRoyale(100ml)', 'FragrânciaRoyale100ml', 'PerfumeRoyale(100ml)', 'PerfumeRoyale100ml', 'PerfumeRoyale(100ml)—Bortoletto', 'Bortoletto-FragrânciaRoyale100ml'));

-- Scent (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/d110d733-f4dc-483c-91ff-8ed96312d363.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Scent(15ml)', 'Scent-15ml', 'Scent15ml', 'FragrânciaScent(15ml)', 'FragrânciaScent15ml', 'PerfumeScent(15ml)', 'PerfumeScent15ml', 'PerfumeScent(15ml)—Bortoletto', 'Bortoletto-FragrânciaScent15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/d110d733-f4dc-483c-91ff-8ed96312d363.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Scent (15 ml)', 'Scent é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/d110d733-f4dc-483c-91ff-8ed96312d363.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Scent(15ml)', 'Scent-15ml', 'Scent15ml', 'FragrânciaScent(15ml)', 'FragrânciaScent15ml', 'PerfumeScent(15ml)', 'PerfumeScent15ml', 'PerfumeScent(15ml)—Bortoletto', 'Bortoletto-FragrânciaScent15ml'));

-- Scent (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/43be4180-2cc0-4a5a-ad9e-5b232ab82c18.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Scent(100ml)', 'Scent-100ml', 'Scent100ml', 'FragrânciaScent(100ml)', 'FragrânciaScent100ml', 'PerfumeScent(100ml)', 'PerfumeScent100ml', 'PerfumeScent(100ml)—Bortoletto', 'Bortoletto-FragrânciaScent100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/43be4180-2cc0-4a5a-ad9e-5b232ab82c18.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Scent (100 ml)', 'Scent é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/43be4180-2cc0-4a5a-ad9e-5b232ab82c18.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Scent(100ml)', 'Scent-100ml', 'Scent100ml', 'FragrânciaScent(100ml)', 'FragrânciaScent100ml', 'PerfumeScent(100ml)', 'PerfumeScent100ml', 'PerfumeScent(100ml)—Bortoletto', 'Bortoletto-FragrânciaScent100ml'));

-- Ser (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/5892fad6-93e8-4450-8fec-af14e307c0a8.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ser(15ml)', 'Ser-15ml', 'Ser15ml', 'FragrânciaSer(15ml)', 'FragrânciaSer15ml', 'PerfumeSer(15ml)', 'PerfumeSer15ml', 'PerfumeSer(15ml)—Bortoletto', 'Bortoletto-FragrânciaSer15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/5892fad6-93e8-4450-8fec-af14e307c0a8.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Ser (15 ml)', 'Ser é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/5892fad6-93e8-4450-8fec-af14e307c0a8.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ser(15ml)', 'Ser-15ml', 'Ser15ml', 'FragrânciaSer(15ml)', 'FragrânciaSer15ml', 'PerfumeSer(15ml)', 'PerfumeSer15ml', 'PerfumeSer(15ml)—Bortoletto', 'Bortoletto-FragrânciaSer15ml'));

-- Ser (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/0cfb56db-176f-4198-9a0f-fdaa73fadb6f.png'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ser(100ml)', 'Ser-100ml', 'Ser100ml', 'FragrânciaSer(100ml)', 'FragrânciaSer100ml', 'PerfumeSer(100ml)', 'PerfumeSer100ml', 'PerfumeSer(100ml)—Bortoletto', 'Bortoletto-FragrânciaSer100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/0cfb56db-176f-4198-9a0f-fdaa73fadb6f.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Ser (100 ml)', 'Ser é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/0cfb56db-176f-4198-9a0f-fdaa73fadb6f.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Ser(100ml)', 'Ser-100ml', 'Ser100ml', 'FragrânciaSer(100ml)', 'FragrânciaSer100ml', 'PerfumeSer(100ml)', 'PerfumeSer100ml', 'PerfumeSer(100ml)—Bortoletto', 'Bortoletto-FragrânciaSer100ml'));

-- The Boss (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/e51efcee-2b67-4de4-a31f-b641c11761f2.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBoss(15ml)', 'TheBoss-15ml', 'TheBoss15ml', 'FragrânciaTheBoss(15ml)', 'FragrânciaTheBoss15ml', 'PerfumeTheBoss(15ml)', 'PerfumeTheBoss15ml', 'PerfumeTheBoss(15ml)—Bortoletto', 'Bortoletto-FragrânciaTheBoss15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/e51efcee-2b67-4de4-a31f-b641c11761f2.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'The Boss (15 ml)', 'The Boss é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/e51efcee-2b67-4de4-a31f-b641c11761f2.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBoss(15ml)', 'TheBoss-15ml', 'TheBoss15ml', 'FragrânciaTheBoss(15ml)', 'FragrânciaTheBoss15ml', 'PerfumeTheBoss(15ml)', 'PerfumeTheBoss15ml', 'PerfumeTheBoss(15ml)—Bortoletto', 'Bortoletto-FragrânciaTheBoss15ml'));

-- The Boss (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/08f25bdd-7c25-4bd3-b473-eda8e0bd75e2.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBoss(100ml)', 'TheBoss-100ml', 'TheBoss100ml', 'FragrânciaTheBoss(100ml)', 'FragrânciaTheBoss100ml', 'PerfumeTheBoss(100ml)', 'PerfumeTheBoss100ml', 'PerfumeTheBoss(100ml)—Bortoletto', 'Bortoletto-FragrânciaTheBoss100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/08f25bdd-7c25-4bd3-b473-eda8e0bd75e2.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'The Boss (100 ml)', 'The Boss é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/08f25bdd-7c25-4bd3-b473-eda8e0bd75e2.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBoss(100ml)', 'TheBoss-100ml', 'TheBoss100ml', 'FragrânciaTheBoss(100ml)', 'FragrânciaTheBoss100ml', 'PerfumeTheBoss(100ml)', 'PerfumeTheBoss100ml', 'PerfumeTheBoss(100ml)—Bortoletto', 'Bortoletto-FragrânciaTheBoss100ml'));

-- The Boss Elixir (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/c123a0a6-a0ee-4d44-a71d-b2f5ca7f114f.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBossElixir(15ml)', 'TheBossElixir-15ml', 'TheBossElixir15ml', 'FragrânciaTheBossElixir(15ml)', 'FragrânciaTheBossElixir15ml', 'PerfumeTheBossElixir(15ml)', 'PerfumeTheBossElixir15ml', 'PerfumeTheBossElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaTheBossElixir15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/c123a0a6-a0ee-4d44-a71d-b2f5ca7f114f.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'The Boss Elixir (15 ml)', 'The Boss Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/c123a0a6-a0ee-4d44-a71d-b2f5ca7f114f.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBossElixir(15ml)', 'TheBossElixir-15ml', 'TheBossElixir15ml', 'FragrânciaTheBossElixir(15ml)', 'FragrânciaTheBossElixir15ml', 'PerfumeTheBossElixir(15ml)', 'PerfumeTheBossElixir15ml', 'PerfumeTheBossElixir(15ml)—Bortoletto', 'Bortoletto-FragrânciaTheBossElixir15ml'));

-- The Boss Elixir (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/ac663317-d374-41d1-a092-4f3e65d27c57.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBossElixir(100ml)', 'TheBossElixir-100ml', 'TheBossElixir100ml', 'FragrânciaTheBossElixir(100ml)', 'FragrânciaTheBossElixir100ml', 'PerfumeTheBossElixir(100ml)', 'PerfumeTheBossElixir100ml', 'PerfumeTheBossElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaTheBossElixir100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/ac663317-d374-41d1-a092-4f3e65d27c57.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'The Boss Elixir (100 ml)', 'The Boss Elixir é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/ac663317-d374-41d1-a092-4f3e65d27c57.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('TheBossElixir(100ml)', 'TheBossElixir-100ml', 'TheBossElixir100ml', 'FragrânciaTheBossElixir(100ml)', 'FragrânciaTheBossElixir100ml', 'PerfumeTheBossElixir(100ml)', 'PerfumeTheBossElixir100ml', 'PerfumeTheBossElixir(100ml)—Bortoletto', 'Bortoletto-FragrânciaTheBossElixir100ml'));

-- Velor (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/55d7310e-cf7b-40d0-b801-e80240508b31.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Velor(15ml)', 'Velor-15ml', 'Velor15ml', 'FragrânciaVelor(15ml)', 'FragrânciaVelor15ml', 'PerfumeVelor(15ml)', 'PerfumeVelor15ml', 'PerfumeVelor(15ml)—Bortoletto', 'Bortoletto-FragrânciaVelor15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/55d7310e-cf7b-40d0-b801-e80240508b31.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Velor (15 ml)', 'Velor é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/55d7310e-cf7b-40d0-b801-e80240508b31.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Velor(15ml)', 'Velor-15ml', 'Velor15ml', 'FragrânciaVelor(15ml)', 'FragrânciaVelor15ml', 'PerfumeVelor(15ml)', 'PerfumeVelor15ml', 'PerfumeVelor(15ml)—Bortoletto', 'Bortoletto-FragrânciaVelor15ml'));

-- Velor (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/446fc518-991e-4fdc-bf59-c4a26c49b5e0.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Velor(100ml)', 'Velor-100ml', 'Velor100ml', 'FragrânciaVelor(100ml)', 'FragrânciaVelor100ml', 'PerfumeVelor(100ml)', 'PerfumeVelor100ml', 'PerfumeVelor(100ml)—Bortoletto', 'Bortoletto-FragrânciaVelor100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/446fc518-991e-4fdc-bf59-c4a26c49b5e0.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Velor (100 ml)', 'Velor é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/446fc518-991e-4fdc-bf59-c4a26c49b5e0.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Velor(100ml)', 'Velor-100ml', 'Velor100ml', 'FragrânciaVelor(100ml)', 'FragrânciaVelor100ml', 'PerfumeVelor(100ml)', 'PerfumeVelor100ml', 'PerfumeVelor(100ml)—Bortoletto', 'Bortoletto-FragrânciaVelor100ml'));

-- Vênus (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/3dcc60ab-cca0-41e3-abb0-193294778c69.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Vênus(15ml)', 'Vênus-15ml', 'Vênus15ml', 'FragrânciaVênus(15ml)', 'FragrânciaVênus15ml', 'PerfumeVênus(15ml)', 'PerfumeVênus15ml', 'PerfumeVênus(15ml)—Bortoletto', 'Bortoletto-FragrânciaVênus15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/3dcc60ab-cca0-41e3-abb0-193294778c69.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Vênus (15 ml)', 'Vênus é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/3dcc60ab-cca0-41e3-abb0-193294778c69.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Vênus(15ml)', 'Vênus-15ml', 'Vênus15ml', 'FragrânciaVênus(15ml)', 'FragrânciaVênus15ml', 'PerfumeVênus(15ml)', 'PerfumeVênus15ml', 'PerfumeVênus(15ml)—Bortoletto', 'Bortoletto-FragrânciaVênus15ml'));

-- Vênus (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/1ece3ba6-cd73-466d-9e96-7fbd598f78d6.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Vênus(100ml)', 'Vênus-100ml', 'Vênus100ml', 'FragrânciaVênus(100ml)', 'FragrânciaVênus100ml', 'PerfumeVênus(100ml)', 'PerfumeVênus100ml', 'PerfumeVênus(100ml)—Bortoletto', 'Bortoletto-FragrânciaVênus100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/1ece3ba6-cd73-466d-9e96-7fbd598f78d6.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Vênus (100 ml)', 'Vênus é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/1ece3ba6-cd73-466d-9e96-7fbd598f78d6.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Vênus(100ml)', 'Vênus-100ml', 'Vênus100ml', 'FragrânciaVênus(100ml)', 'FragrânciaVênus100ml', 'PerfumeVênus(100ml)', 'PerfumeVênus100ml', 'PerfumeVênus(100ml)—Bortoletto', 'Bortoletto-FragrânciaVênus100ml'));

-- Very Summer (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/2f41841d-5d69-4424-ac2d-86f2f408eb2d.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('VerySummer(15ml)', 'VerySummer-15ml', 'VerySummer15ml', 'FragrânciaVerySummer(15ml)', 'FragrânciaVerySummer15ml', 'PerfumeVerySummer(15ml)', 'PerfumeVerySummer15ml', 'PerfumeVerySummer(15ml)—Bortoletto', 'Bortoletto-FragrânciaVerySummer15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/2f41841d-5d69-4424-ac2d-86f2f408eb2d.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Very Summer (15 ml)', 'Very Summer é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/2f41841d-5d69-4424-ac2d-86f2f408eb2d.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('VerySummer(15ml)', 'VerySummer-15ml', 'VerySummer15ml', 'FragrânciaVerySummer(15ml)', 'FragrânciaVerySummer15ml', 'PerfumeVerySummer(15ml)', 'PerfumeVerySummer15ml', 'PerfumeVerySummer(15ml)—Bortoletto', 'Bortoletto-FragrânciaVerySummer15ml'));

-- Very Summer (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/74dcc301-4841-47cc-a198-24483880cb2e.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('VerySummer(100ml)', 'VerySummer-100ml', 'VerySummer100ml', 'FragrânciaVerySummer(100ml)', 'FragrânciaVerySummer100ml', 'PerfumeVerySummer(100ml)', 'PerfumeVerySummer100ml', 'PerfumeVerySummer(100ml)—Bortoletto', 'Bortoletto-FragrânciaVerySummer100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/74dcc301-4841-47cc-a198-24483880cb2e.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Very Summer (100 ml)', 'Very Summer é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/74dcc301-4841-47cc-a198-24483880cb2e.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('VerySummer(100ml)', 'VerySummer-100ml', 'VerySummer100ml', 'FragrânciaVerySummer(100ml)', 'FragrânciaVerySummer100ml', 'PerfumeVerySummer(100ml)', 'PerfumeVerySummer100ml', 'PerfumeVerySummer(100ml)—Bortoletto', 'Bortoletto-FragrânciaVerySummer100ml'));

-- Wolf (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/500f68ed-e47b-4240-8d4f-6452057b8872.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Wolf(15ml)', 'Wolf-15ml', 'Wolf15ml', 'FragrânciaWolf(15ml)', 'FragrânciaWolf15ml', 'PerfumeWolf(15ml)', 'PerfumeWolf15ml', 'PerfumeWolf(15ml)—Bortoletto', 'Bortoletto-FragrânciaWolf15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/500f68ed-e47b-4240-8d4f-6452057b8872.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Wolf (15 ml)', 'Wolf é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/500f68ed-e47b-4240-8d4f-6452057b8872.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Wolf(15ml)', 'Wolf-15ml', 'Wolf15ml', 'FragrânciaWolf(15ml)', 'FragrânciaWolf15ml', 'PerfumeWolf(15ml)', 'PerfumeWolf15ml', 'PerfumeWolf(15ml)—Bortoletto', 'Bortoletto-FragrânciaWolf15ml'));

-- Wolf (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/0e32857b-788c-4be2-ac16-2dfd51eb5828.png'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Wolf(100ml)', 'Wolf-100ml', 'Wolf100ml', 'FragrânciaWolf(100ml)', 'FragrânciaWolf100ml', 'PerfumeWolf(100ml)', 'PerfumeWolf100ml', 'PerfumeWolf(100ml)—Bortoletto', 'Bortoletto-FragrânciaWolf100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/0e32857b-788c-4be2-ac16-2dfd51eb5828.png'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Wolf (100 ml)', 'Wolf é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/0e32857b-788c-4be2-ac16-2dfd51eb5828.png', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Wolf(100ml)', 'Wolf-100ml', 'Wolf100ml', 'FragrânciaWolf(100ml)', 'FragrânciaWolf100ml', 'PerfumeWolf(100ml)', 'PerfumeWolf100ml', 'PerfumeWolf(100ml)—Bortoletto', 'Bortoletto-FragrânciaWolf100ml'));

-- Yaha (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/363a8c6e-6e87-4894-88cb-524db9a7dc25.jpg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yaha(15ml)', 'Yaha-15ml', 'Yaha15ml', 'FragrânciaYaha(15ml)', 'FragrânciaYaha15ml', 'PerfumeYaha(15ml)', 'PerfumeYaha15ml', 'PerfumeYaha(15ml)—Bortoletto', 'Bortoletto-FragrânciaYaha15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/363a8c6e-6e87-4894-88cb-524db9a7dc25.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Yaha (15 ml)', 'Yaha é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/363a8c6e-6e87-4894-88cb-524db9a7dc25.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yaha(15ml)', 'Yaha-15ml', 'Yaha15ml', 'FragrânciaYaha(15ml)', 'FragrânciaYaha15ml', 'PerfumeYaha(15ml)', 'PerfumeYaha15ml', 'PerfumeYaha(15ml)—Bortoletto', 'Bortoletto-FragrânciaYaha15ml'));

-- Yaha (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/eef4fcae-292f-4898-b56e-f9d84f49f946.jpeg'
WHERE c.slug = 'perfumes-femininos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yaha(100ml)', 'Yaha-100ml', 'Yaha100ml', 'FragrânciaYaha(100ml)', 'FragrânciaYaha100ml', 'PerfumeYaha(100ml)', 'PerfumeYaha100ml', 'PerfumeYaha(100ml)—Bortoletto', 'Bortoletto-FragrânciaYaha100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/eef4fcae-292f-4898-b56e-f9d84f49f946.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Yaha (100 ml)', 'Yaha é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/eef4fcae-292f-4898-b56e-f9d84f49f946.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-femininos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yaha(100ml)', 'Yaha-100ml', 'Yaha100ml', 'FragrânciaYaha(100ml)', 'FragrânciaYaha100ml', 'PerfumeYaha(100ml)', 'PerfumeYaha100ml', 'PerfumeYaha(100ml)—Bortoletto', 'Bortoletto-FragrânciaYaha100ml'));

-- Yes (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/30d48958-3b32-43b2-8269-e17dc6bfb39c.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yes(15ml)', 'Yes-15ml', 'Yes15ml', 'FragrânciaYes(15ml)', 'FragrânciaYes15ml', 'PerfumeYes(15ml)', 'PerfumeYes15ml', 'PerfumeYes(15ml)—Bortoletto', 'Bortoletto-FragrânciaYes15ml', 'YesY(15ml)')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/30d48958-3b32-43b2-8269-e17dc6bfb39c.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Yes (15 ml)', 'Yes é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/30d48958-3b32-43b2-8269-e17dc6bfb39c.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yes(15ml)', 'Yes-15ml', 'Yes15ml', 'FragrânciaYes(15ml)', 'FragrânciaYes15ml', 'PerfumeYes(15ml)', 'PerfumeYes15ml', 'PerfumeYes(15ml)—Bortoletto', 'Bortoletto-FragrânciaYes15ml', 'YesY(15ml)'));

-- Yes (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/e447984c-cba9-4860-9fdc-a323b2454859.jpeg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yes(100ml)', 'Yes-100ml', 'Yes100ml', 'FragrânciaYes(100ml)', 'FragrânciaYes100ml', 'PerfumeYes(100ml)', 'PerfumeYes100ml', 'PerfumeYes(100ml)—Bortoletto', 'Bortoletto-FragrânciaYes100ml', 'YesY(100ml)')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/e447984c-cba9-4860-9fdc-a323b2454859.jpeg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Yes (100 ml)', 'Yes é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/e447984c-cba9-4860-9fdc-a323b2454859.jpeg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Yes(100ml)', 'Yes-100ml', 'Yes100ml', 'FragrânciaYes(100ml)', 'FragrânciaYes100ml', 'PerfumeYes(100ml)', 'PerfumeYes100ml', 'PerfumeYes(100ml)—Bortoletto', 'Bortoletto-FragrânciaYes100ml', 'YesY(100ml)'));

-- Zeus (15 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 50.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/dadd1172-cafb-4217-a68c-0c057eecadd0.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Zeus(15ml)', 'Zeus-15ml', 'Zeus15ml', 'FragrânciaZeus(15ml)', 'FragrânciaZeus15ml', 'PerfumeZeus(15ml)', 'PerfumeZeus15ml', 'PerfumeZeus(15ml)—Bortoletto', 'Bortoletto-FragrânciaZeus15ml')
  AND (p.price <> 50.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/dadd1172-cafb-4217-a68c-0c057eecadd0.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Zeus (15 ml)', 'Zeus é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 15 ml.', 50.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/dadd1172-cafb-4217-a68c-0c057eecadd0.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Zeus(15ml)', 'Zeus-15ml', 'Zeus15ml', 'FragrânciaZeus(15ml)', 'FragrânciaZeus15ml', 'PerfumeZeus(15ml)', 'PerfumeZeus15ml', 'PerfumeZeus(15ml)—Bortoletto', 'Bortoletto-FragrânciaZeus15ml'));

-- Zeus (100 ml)
UPDATE products AS p JOIN categories AS c ON c.id = p.category_id
SET p.price = 240.00, p.image_url = 'https://s3.amazonaws.com/atlanticafiles/produtos/586b301c-c729-496a-a283-a06dab6b9f6b.jpg'
WHERE c.slug = 'perfumes-masculinos' AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Zeus(100ml)', 'Zeus-100ml', 'Zeus100ml', 'FragrânciaZeus(100ml)', 'FragrânciaZeus100ml', 'PerfumeZeus(100ml)', 'PerfumeZeus100ml', 'PerfumeZeus(100ml)—Bortoletto', 'Bortoletto-FragrânciaZeus100ml')
  AND (p.price <> 240.00 OR NOT (p.image_url <=> 'https://s3.amazonaws.com/atlanticafiles/produtos/586b301c-c729-496a-a283-a06dab6b9f6b.jpg'));
INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)
SELECT c.id, 'Zeus (100 ml)', 'Zeus é uma fragrância da linha Bortoletto, da Atlântica Natural, em frasco de 100 ml.', 240.00, 'https://s3.amazonaws.com/atlanticafiles/produtos/586b301c-c729-496a-a283-a06dab6b9f6b.jpg', FALSE, TRUE
FROM categories AS c WHERE c.slug = 'perfumes-masculinos'
  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN ('Zeus(100ml)', 'Zeus-100ml', 'Zeus100ml', 'FragrânciaZeus(100ml)', 'FragrânciaZeus100ml', 'PerfumeZeus(100ml)', 'PerfumeZeus100ml', 'PerfumeZeus(100ml)—Bortoletto', 'Bortoletto-FragrânciaZeus100ml'));

COMMIT;
