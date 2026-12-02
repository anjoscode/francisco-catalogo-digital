const variants = require('./bortolettoCatalog.json');

const pricesByVolume = { 15: 50, 100: 240 };
const categorySlugs = {
  'Perfumes Femininos': 'perfumes-femininos',
  'Perfumes Masculinos': 'perfumes-masculinos',
};

const normalizeName = (name) => name.toLowerCase()
  .normalize('NFD')
  .replace(/\p{M}|\s/gu, '')
  .replace(/[’´]/g, "'");

function variantNames(variant) {
  const label = variant.name.replace(/ \(\d+ ml\)$/, '');
  const volume = variant.volume;
  return [
    variant.name,
    label + ' - ' + volume + ' ml',
    label + ' ' + volume + ' ml',
    'Fragrância ' + variant.name,
    'Fragrância ' + label + ' ' + volume + ' ml',
    'Perfume ' + variant.name,
    'Perfume ' + label + ' ' + volume + ' ml',
    'Perfume ' + variant.name + ' — Bortoletto',
    'Bortoletto - Fragrância ' + label + ' ' + volume + ' ml',
    ...(variant.aliases || []),
  ];
}

const byName = new Map();
for (const variant of variants) {
  for (const name of variantNames(variant)) {
    byName.set(variant.categorySlug + ':' + normalizeName(name), variant);
  }
}

function matchVariant(product) {
  return byName.get(categorySlugs[product.category_name] + ':' + normalizeName(product.name));
}

function withOlfactoryProfile(product) {
  const profile = matchVariant(product)?.olfactory;
  if (!profile) return product;
  return { ...product, olfactory_family: profile.family, olfactory_notes: profile.notes, olfactory_character: profile.character, olfactory_description: profile.description, olfactory_source: profile.source };
}

function loadBortolettoCatalog(data) {
  const registered = new Set();
  for (const product of data.products) {
    const variant = matchVariant(product);
    if (!variant) continue;
    registered.add(variant.key);
    product.price = pricesByVolume[variant.volume];
    product.image_url = variant.image;
  }

  for (const variant of variants) {
    const category = data.categories.find(({ slug }) => slug === variant.categorySlug);
    if (!category || registered.has(variant.key)) continue;
    data.products.push({
      id: variant.fallbackId,
      category_id: category.id,
      category_name: category.name,
      name: variant.name,
      description: variant.description,
      price: pricesByVolume[variant.volume],
      image_url: variant.image,
      is_featured: 0,
      is_active: 1,
      created_at: new Date(),
    });
  }
}

module.exports = { loadBortolettoCatalog, variants, variantNames, normalizeName, pricesByVolume, withOlfactoryProfile };
