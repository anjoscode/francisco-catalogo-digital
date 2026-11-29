-- Adiciona somente a categoria e os dois produtos quando ainda ausentes.
START TRANSACTION;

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

COMMIT;
