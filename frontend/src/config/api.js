// Em desenvolvimento, o proxy Vite permite usar a API também pelo celular.
// Em produção, configure VITE_API_BASE_URL ou encaminhe /api ao backend.
export const API_BASE_URL = __VISUAL_CATALOG_PREVIEW__
  ? '/catalogo-previa'
  : (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
