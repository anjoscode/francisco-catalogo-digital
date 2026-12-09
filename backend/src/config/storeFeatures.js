// A operação comercial depende de autorização explícita no ambiente da API.
const commercialOrdersEnabled = () => process.env.ENABLE_COMMERCIAL_ORDERS === 'true';
const customerAccountsEnabled = () => commercialOrdersEnabled() && process.env.ENABLE_CUSTOMER_ACCOUNTS === 'true';
function requireCommercialOrders(req, res, next) {
  if (!commercialOrdersEnabled()) return res.status(403).json({ code: 'ACADEMIC_MODE', erro: 'Demonstração acadêmica: pedidos reais estão desativados.' });
  next();
}
module.exports = { commercialOrdersEnabled, customerAccountsEnabled, requireCommercialOrders };
