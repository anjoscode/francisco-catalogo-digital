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
  if (!/^\d{10,15}$/.test(phone)) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

/**
 * Resolve o número efetivamente usado: o que veio das configurações da loja
 * tem prioridade sobre o valor padrão do ambiente.
 */
export const resolveWhatsappNumber = (storeSettings) =>
  [storeSettings?.whatsapp_number, DEFAULT_WHATSAPP_NUMBER].map(normalizeWhatsapp).find(phone => /^\d{10,15}$/.test(phone)) || '';

/** Remove acentos e normaliza para comparação segura de nomes. */
const normalizeName = (name) =>
  String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

/** Usa o preço vigente da API quando o produto ainda corresponde ao item salvo. */
export const resolvePrice = (product, currentProduct) => {
  if (currentProduct && normalizeName(product?.name) === normalizeName(currentProduct.name)) {
    const livePrice = parseFloat(currentProduct.price);
    if (Number.isFinite(livePrice)) return livePrice;
  }
  const parsed = parseFloat(product?.price);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const formatPrice = (value) =>
  parseFloat(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
