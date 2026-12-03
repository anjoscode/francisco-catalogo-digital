// Configuração compartilhada da API. O padrão mantém a execução local.
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL?.trim() || 'http://localhost:5000/api').replace(/\/+$/, '');
