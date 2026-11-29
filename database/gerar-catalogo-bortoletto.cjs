const { writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { pricesByVolume, variants, variantNames } = require('../backend/src/config/bortolettoCatalog');

const quote = (value) => "'" + value.replace(/'/g, "''") + "'";

function variantSql(variant) {
  const names = variantNames(variant).map((name) => quote(name.replace(/\s/gu, '').replace(/[’´]/g, "'"))).join(', ');
  const category = quote(variant.categorySlug);
  const matches = "REPLACE(REPLACE(REPLACE(TRIM(p.name), ' ', ''), '’', ''''), '´', '''') COLLATE utf8mb4_unicode_ci IN (" + names + ")";
  const price = pricesByVolume[variant.volume].toFixed(2);
  const image = quote(variant.image);
  return [
    '-- ' + variant.name,
    'UPDATE products AS p JOIN categories AS c ON c.id = p.category_id',
    'SET p.price = ' + price + ', p.image_url = ' + image,
    'WHERE c.slug = ' + category + ' AND ' + matches,
    '  AND (p.price <> ' + price + ' OR NOT (p.image_url <=> ' + image + '));',
    'INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active)',
    'SELECT c.id, ' + quote(variant.name) + ', ' + quote(variant.description) + ', ' + price + ', ' + image + ', FALSE, TRUE',
    'FROM categories AS c WHERE c.slug = ' + category,
    '  AND NOT EXISTS (SELECT 1 FROM products AS p WHERE p.category_id = c.id AND ' + matches + ');',
  ].join('\n');
}

const sql = [
  '-- Gerado por database/gerar-catalogo-bortoletto.cjs a partir do inventário verificado.',
  '-- Migração incremental para MySQL. Execute com a conexão em utf8mb4.',
  '-- Mantém IDs, nomes, descrições, visibilidade e destaque dos cadastros existentes.',
  '-- Executar após atualizar_precos_perfumes.sql e adicionar_sabonete_e_521_vip_rose.sql.',
  'SET NAMES utf8mb4;',
  'START TRANSACTION;',
  variants.map(variantSql).join('\n\n'),
  'COMMIT;',
].join('\n\n') + '\n';

if (require.main === module) writeFileSync(join(__dirname, 'expandir_catalogo_bortoletto.sql'), sql);
module.exports = sql;
