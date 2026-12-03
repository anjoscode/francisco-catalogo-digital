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

// Revisões editoriais preservam a descrição original e não alteram registros do gestor.
const wellnessDescriptions = new Map(Object.entries({
  "Café Marita 3.0 Plus (100g)": {
    "original": "Blend gourmet enriquecido com Psyllium, Erva-Mate e Garcinia Mangostana na versão plus. Saciedade prolongada e equilíbrio digestivo.",
    "description": "Mistura solúvel de café com psyllium, erva-mate e garcínia mangostana, em embalagem de 100 g. Pode ser preparada quente ou gelada. Confira os ingredientes e a porção recomendada no rótulo; contém cafeína.",
    "source": "https://cafemarita.com.br/products/cafe-3-0-plus-leveza-saciedade"
  },
  "Café Marita Verde (100g)": {
    "original": "Café enriquecido com Café Verde e Erva-Mate. Ação termogênica potente que estimula a queima de gordura e fornece disposição diária.",
    "description": "Café solúvel combinado com café verde e erva-mate, em embalagem de 100 g. Uma opção de bebida para preparar conforme a preferência, quente ou gelada. Contém cafeína; siga as orientações do rótulo.",
    "source": "https://cafemarita.com.br/products/cafe-verde-pre-treino"
  },
  "Café Marita Moro (135g)": {
    "original": "Café solúvel funcional enriquecido com Laranja Moro, Psyllium e Colágeno. Auxilia no metabolismo lipídico, queima de gordura e redução de medidas.",
    "description": "Bebida solúvel da linha Marita com laranja moro e psyllium, em embalagem de 135 g. O fabricante também informa garcínia cambogia na apresentação atual. Confira a composição da embalagem disponível antes de consumir. Contém cafeína.",
    "source": "https://cafemarita.com.br/products/cafe-moro-definicao-corporal"
  },
  "Sabonete Antiacne (100 ml) — Atlântica Natural": {
    "original": "Sabonete facial com enxofre e ácido salicílico para a limpeza da pele oleosa e com tendência à acne. Auxilia no controle da oleosidade.",
    "description": "Sabonete da Atlântica Natural para a rotina de limpeza facial, apresentado em frasco de 100 ml. Consulte o rótulo para verificar os ingredientes, a indicação para seu tipo de pele e as orientações de aplicação.",
    "source": "https://loja.atlanticanatural.com.br/produtos/sabonete-antiacne"
  },
  "Geoflex Massageador Pós-Treino (120g)": {
    "original": "Gel massageador com ação refrescante e revigorante. Alivia tensões musculares, cansaço físico e auxilia na recuperação pós-treino.",
    "description": "Gel massageador corporal Geoflex, na apresentação de 120 g, voltado à massagem após a atividade física. Produto de uso externo. Consulte as instruções de aplicação, composição e advertências na embalagem."
  }
}));

function withOlfactoryProfile(product) {
  const variant = matchVariant(product);
  if (!variant) {
    const wellness = wellnessDescriptions.get(product.name);
    return wellness && (!product.description?.trim() || product.description === wellness.original)
      ? { ...product, catalog_description: wellness.description, catalog_product_source: wellness.source }
      : product;
  }
  const fragranceName = variant.name.replace(/ \(\d+ ml\)$/, '');
  const presentation = variant.volume === 15 ? 'O frasco compacto de 15 ml é uma opção prática para transportar e conhecer a fragrância.' : 'A apresentação de 100 ml é uma opção para quem deseja um frasco maior para uso pessoal.';
  const editorial = `${fragranceName} integra a linha de perfumaria Bortoletto, da Atlântica Natural. ${presentation}`;
  const identified = {
    ...product,
    fragrance_key: variant.key.split(':')[0],
    fragrance_name: fragranceName,
    fragrance_volume_ml: variant.volume,
    catalog_description: !product.description?.trim() || product.description.trim() === variant.description ? editorial : product.description,
    catalog_product_source: variant.source,
  };
  const profile = variant.olfactory || {};
  const table = variant.referenceTable || {};
  const retail = variant.retailReference || {};
  return {
    ...identified,
    olfactory_family: profile.family,
    olfactory_notes: profile.notes,
    olfactory_character: profile.character,
    olfactory_description: profile.description,
    olfactory_source: profile.source,
    catalog_family: table.family,
    olfactory_reference: table.reference || retail.reference,
    olfactory_reference_source: table.source || retail.source,
    olfactory_reference_edition: table.edition,
    olfactory_reference_kind: table.reference ? 'table' : retail.reference ? 'retail' : undefined,
  };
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
