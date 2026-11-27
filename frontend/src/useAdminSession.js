import { useEffect, useState } from 'react';

function getExpiration(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const { exp } = JSON.parse(atob(payload));
    return Number.isFinite(exp) ? exp * 1000 : null;
  } catch {
    return null;
  }
}

export default function useAdminSession(apiBaseUrl, user, token, onRejected) {
  const [verification, setVerification] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const expectsAdmin = user?.role === 'admin' && Boolean(token);
  const status = !expectsAdmin ? 'signed-out'
    : verification?.token === token && verification.attempt === attempt ? verification.status : 'checking';

  useEffect(() => {
    if (!expectsAdmin) return;
    const controller = new AbortController();
    const expiration = getExpiration(token);
    let timer;

    const reject = () => {
      if (!controller.signal.aborted) {
        controller.abort();
        onRejected(token);
      }
    };

    function checkExpiration() {
      if (expiration === null || controller.signal.aborted) return;
      const remaining = expiration - Date.now();
      if (remaining <= 0) reject();
      else timer = window.setTimeout(checkExpiration, Math.min(remaining, 2147483647));
    }

    async function verify() {
      try {
        const response = await fetch(`${apiBaseUrl}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (response.status === 401 || response.status === 403) {
          reject();
          return;
        }
        if (!response.ok) throw new Error('Falha ao verificar sessão.');
        const profile = await response.json();
        if (controller.signal.aborted) return;
        if (profile.user?.role !== 'admin') reject();
        else setVerification({ token, attempt, status: 'verified' });
      } catch {
        if (!controller.signal.aborted) setVerification({ token, attempt, status: 'unavailable' });
      }
    }

    checkExpiration();
    if (!controller.signal.aborted) verify();

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [apiBaseUrl, attempt, expectsAdmin, onRejected, token]);

  return { status, retry: () => setAttempt((value) => value + 1) };
}
