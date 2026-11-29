// src/config/storeConfig.js
// Configuração centralizada da loja: número do WhatsApp e preço oficial por produto.
// O WhatsApp é um PARÂMETRO CONFIGURÁVEL — nunca use um número fixo no código.
// Prioridade: dado salvo em `store_settings` (API/painel) > variável de ambiente > vazio.

export const STORE_NAME = 'FRANCISCO — Produtos & Bem-Estar';

/**
 * Lê o número do WhatsApp a partir da variável de ambiente do Vite.
 * Crie um arquivo `frontend/.env` com: VITE_WHATSAPP_NUMBER=551199999
 */
export const DEFAULT_WHATSAPP_NUMBER =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WHATSAPP_NUMBER) || '';

/**
 * Normaliza o número (somente dígitos) para uso no link wa.me / api.whatsapp.com.
 * Retorna string vazia quando o número não foi configurado.
 */
export const normalizeWhatsapp = (number) => (number ? String(number).replace(/\D/g, '') : '');

/**
 * Monta o link de atendimento. Sem número configurado, retorna `null`
 * para que a interface possa exibir um aviso em vez de um link inválido.
 */
export const buildWhatsappLink = (number, message = '') => {
  const phone = normalizeWhatsapp(number);
  if (!phone) return null;
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
};

/**
 * Resolve o número efetivamente usado: o que veio das configurações da loja
 * tem prioridade sobre o valor padrão do ambiente.
 */
export const resolveWhatsappNumber = (storeSettings) =>
  normalizeWhatsapp(storeSettings?.whatsapp_number) || normalizeWhatsapp(DEFAULT_WHATSAPP_NUMBER);

/* ── Tabela de preços oficiais (contingência local) ──────────────────────────
 * Mantida para itens antigos quando o catálogo não está acessível.
 */
export const OFFICIAL_PRICES = {
  "Perfume 521 VIP Rose (15 ml) — Bortoletto": 50.00,
  "Sabonete Antiacne (100 ml) — Atlântica Natural": 59.90,
  // Perfumaria Masculina — Pocket 15ml
  'Imortal Black (15ml)': 50.00,
  'Zeus (15ml)': 50.00,
  'Fortune (15ml)': 50.00,
  'Phakar Black (15ml)': 50.00,
  'Polo Club (15ml)': 50.00,

  // Perfumaria Masculina — Frasco Grande 100ml
  'Fortune (100ml)': 240.00,
  '521 VIP Men (100ml)': 240.00,
  'Imortal (100ml)': 240.00,
  'Racing Car (100ml)': 240.00,
  'Club For Men (100ml)': 240.00,

  // Perfumaria Feminina — Pocket 15ml
  "Fragrância 521 Sexy's (15ml)": 50.00,
  'Fragrância Royale (15ml)': 50.00,
  'Fragrância Madeleine (15ml)': 50.00,

  // Perfumaria Feminina — Frasco Grande 100ml
  "Fragrância 521 Sexy's (100ml)": 240.00,
  'Fragrância Royale (100ml)': 240.00,
  'Fragrância Madeleine (100ml)': 240.00,

  // Nomes usados nas cargas SQL
  "Deo Colônia 521 Sexy's - 15ml": 50.00,
  "Polo Club Men's - 15ml": 50.00,
  "Amore (Inspirado em J'adore) - 15ml": 50.00,
  "Champion Men's - 15ml": 50.00,
  "Eau de Parfum Sublime Velvet - Frasco Grande 100ml": 240.00,
  "Eau de Parfum Sauvage Noir - Frasco Grande 100ml": 240.00,

  // Massagem & Alívio
  'Geoflex Massageador Pós-Treino (120g)': 35.0,

  // Linha Café Marita — faixa oficial R$ 119,98 a R$ 159,98
  'Café Marita Moro (135g)': 159.98,
  'Café Marita Verde (100g)': 139.98,
  'Café Marita 3.0 Plus (100g)': 119.98,
};

/** Remove acentos e normaliza para comparação segura de nomes. */
const normalizeName = (name) =>
  String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

const OFFICIAL_PRICES_NORMALIZED = Object.entries(OFFICIAL_PRICES).reduce((acc, [name, price]) => {
  acc[normalizeName(name)] = price;
  return acc;
}, {});

/**
 * Retorna o preço oficial do produto a partir do nome, ou `null` se o produto
 * não constar na tabela (mantendo o preço vindo do catálogo).
 */
export const getOfficialPrice = (productName) => {
  if (!productName) return null;
  return OFFICIAL_PRICES_NORMALIZED[normalizeName(productName)] ?? null;
};

/** Usa o preço vigente da API quando o produto ainda corresponde ao item salvo. */
export const resolvePrice = (product, currentProduct) => {
  if (currentProduct && normalizeName(product?.name) === normalizeName(currentProduct.name)) {
    const livePrice = parseFloat(currentProduct.price);
    if (Number.isFinite(livePrice)) return livePrice;
  }
  const official = getOfficialPrice(product?.name);
  if (official !== null) return official;
  const parsed = parseFloat(product?.price);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const formatPrice = (value) =>
  parseFloat(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
