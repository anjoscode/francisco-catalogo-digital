// Proteção local contra abuso das rotas de autenticação.
// Compartilha o limite entre os dois endpoints de login.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_BUCKETS = 10000;

function createLimiter(maxAttempts, now = Date.now) {
  const buckets = new Map();
  let nextCleanup = 0;

  return function limit(req, res, next) {
    const time = now();
    if (time >= nextCleanup) {
      for (const [key, entry] of buckets) {
        if (entry.expires <= time) buckets.delete(key);
      }
      nextCleanup = time + 60000;
    }
    const key = req.ip || req.socket?.remoteAddress || 'unknown';
    let entry = buckets.get(key);
    if (!entry || entry.expires <= time) {
      if (!entry && buckets.size >= MAX_BUCKETS) {
        res.set('Retry-After', '60');
        return res.status(429).json({ erro: 'Muitas solicitações. Tente novamente mais tarde.' });
      }
      entry = { count: 0, expires: time + WINDOW_MS };
      buckets.set(key, entry);
    }
    if (entry.count >= maxAttempts) {
      res.set('Retry-After', String(Math.max(1, Math.ceil((entry.expires - time) / 1000))));
      return res.status(429).json({ erro: 'Muitas tentativas. Tente novamente mais tarde.' });
    }
    entry.count++;
    return next();
  };
}

function validateCredentials(req, res, next) {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || email.trim().length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== 'string' || !password ||
      Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({ erro: 'Informe e-mail e senha válidos.' });
  }
  return next();
}

function validateRegistration(req, res, next) {
  const { name, password, phone, address } = req.body || {};
  const optionalText = (value, max) =>
    value == null || (typeof value === 'string' && value.length <= max);
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 100 ||
      typeof password !== 'string' || password.length < 8 ||
      !optionalText(phone, 20) || !optionalText(address, 255)) {
    return res.status(400).json({ erro: 'Confira os dados do cadastro. A senha deve ter no mínimo 8 caracteres.' });
  }
  return next();
}

module.exports = {
  createLimiter,
  limitLogin: createLimiter(15),
  limitRegistration: createLimiter(5),
  validateCredentials,
  validateRegistration
};
