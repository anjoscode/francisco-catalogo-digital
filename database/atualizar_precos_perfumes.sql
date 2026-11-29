-- Atualiza somente precos de perfumes masculinos e femininos ja cadastrados.
-- Pode ser reaplicado sem alterar outros produtos ou os valores dos pedidos.
UPDATE products AS p
INNER JOIN categories AS c ON c.id = p.category_id
SET p.price = CASE
  WHEN LOWER(p.name) REGEXP '(^|[^[:alnum:].,])15[[:space:]]*ml([^[:alnum:]]|$)' THEN 50.00
  ELSE 240.00
END
WHERE c.slug IN ('perfumes-masculinos', 'perfumes-femininos')
  AND (
    LOWER(p.name) REGEXP '(^|[^[:alnum:].,])15[[:space:]]*ml([^[:alnum:]]|$)'
    OR LOWER(p.name) REGEXP '(^|[^[:alnum:].,])100[[:space:]]*ml([^[:alnum:]]|$)'
  );
