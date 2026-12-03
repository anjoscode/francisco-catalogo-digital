const test = require('node:test');
const assert = require('node:assert/strict');
const { variants, withOlfactoryProfile } = require('../src/config/bortolettoCatalog');

const productFor = v => ({
  name: v.name,
  category_name: v.categorySlug === 'perfumes-femininos' ? 'Perfumes Femininos' : 'Perfumes Masculinos',
  description: v.description,
  price: 123.45,
  image_url: '/images/original.webp',
});
test('preserva preço, fotografia e identidade de todas as variantes', () => {
  for (const variant of variants) {
    const product = productFor(variant);
    const enriched = withOlfactoryProfile(product);
    assert.equal(enriched.fragrance_volume_ml, variant.volume);
    assert.equal(enriched.price, product.price);
    assert.equal(enriched.image_url, product.image_url);
    assert.equal(enriched.description, product.description);
    assert.ok(enriched.catalog_description.includes(variant.volume + ' ml'));
    if (variant.referenceTable) {
      assert.equal(enriched.olfactory_reference, variant.referenceTable.reference);
      assert.equal(enriched.catalog_family, variant.referenceTable.family);
      assert.equal(enriched.olfactory_reference_source, variant.referenceTable.source);
    }
    if (variant.retailReference) {
      assert.equal(enriched.olfactory_reference, variant.retailReference.reference);
      assert.equal(enriched.olfactory_reference_kind, 'retail');
      assert.equal(enriched.olfactory_reference_source, variant.retailReference.source);
    }
    if (!variant.olfactory) assert.equal(enriched.olfactory_notes, undefined);
  }
});
test('preserva descrição comercial personalizada', () => {
  const product = { ...productFor(variants[0]), description: 'Descrição revisada pelo revendedor.' };
  assert.equal(withOlfactoryProfile(product).catalog_description, product.description);
});
test('não atribui informações olfativas a produtos desconhecidos', () => {
  const product = { name: 'Produto desconhecido', category_name: 'Cuidados Pessoais', price: 25 };
  assert.deepEqual(withOlfactoryProfile(product), product);
});
