const roseMain = '/images/521-vip-rose-15ml.webp';
const complements = {
  [roseMain]: '/images/521-vip-rose-15ml-detalhes.webp',
  '/images/sabonete-antiacne-100ml.webp': '/images/sabonete-antiacne-100ml-detalhes.webp',
};

export function productMainPhoto(product) {
  if (/521\s+vip\s+rose\b/i.test(product.name) && /\b15\s*ml\b/i.test(product.name) &&
      !/elixir/i.test(product.name)) return roseMain;
  if (/sabonete antiacne/i.test(product.name) && /\b100\s*ml\b/i.test(product.name)) return "/images/sabonete-antiacne-100ml.webp";
  return product.image_url;
}

export function productPhotos(product) {
  const primary = productMainPhoto(product);
  const additional = Array.isArray(product.images) ? product.images : [];
  return [...new Set([primary, complements[primary], ...additional].filter((url) => typeof url === 'string' && Boolean(url)))];
}
