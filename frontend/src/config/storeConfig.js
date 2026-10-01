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
 * Usada para validar/corrigir o preço exibido no carrinho e no pedido de
 * WhatsApp quando o produto chega sem preço ou com valor divergente da tabela.
 */
export const OFFICIAL_PRICES = {
  // Perfumaria Masculina — Pocket 15ml
  'Imortal Black (15ml)': 100.0,
  'Zeus (15ml)': 100.0,
  'Fortune (15ml)': 100.0,
  'Phakar Black (15ml)': 100.0,
  'Polo Club (15ml)': 100.0,

  // Perfumaria Masculina — Frasco Grande 100ml
  'Fortune (100ml)': 180.0,
  '521 VIP Men (100ml)': 180.0,
  'Imortal (100ml)': 180.0,
  'Racing Car (100ml)': 180.0,
  'Club For Men (100ml)': 180.0,

  // Perfumaria Feminina — Pocket 15ml
  "Fragrância 521 Sexy's (15ml)": 100.0,
  'Fragrância Royale (15ml)': 100.0,
  'Fragrância Madeleine (15ml)': 100.0,

  // Perfumaria Feminina — Frasco Grande 100ml
  "Fragrância 521 Sexy's (100ml)": 180.0,
  'Fragrância Royale (100ml)': 180.0,
  'Fragrância Madeleine (100ml)': 180.0,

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

/**
 * Garante que o preço usado no carrinho e na mensagem do WhatsApp seja o
 * oficial. Prefere a tabela oficial e usa o preço do catálogo como reserva.
 */
export const resolvePrice = (product) => {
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
