import { useEffect, useState } from 'react';

const labels = { pending: 'Pendentes', approved: 'Aprovadas', rejected: 'Rejeitadas' };

export default function AdminReviews({ apiBase, adminFetch }) {
  const [status, setStatus] = useState('pending');
  const [result, setResult] = useState(null);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [revision, setRevision] = useState(0);
  const endpoint = apiBase + '/reviews/moderation';

  const requestKey = `${endpoint}:${status}:${revision}`;
  const loading = result?.key !== requestKey || result?.fetcher !== adminFetch;
  const reviews = loading ? [] : result.rows;
  const error = actionError || (!loading ? result.error : '');
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await adminFetch(endpoint + '?status=' + status, { signal: controller.signal });
        if (!res.ok) throw new Error('Não foi possível carregar avaliações. Verifique a conexão e a migração do MySQL.');
        const rows = await res.json();
        if (!Array.isArray(rows)) throw new Error('Resposta inválida da API.');
        if (!controller.signal.aborted) setResult({key:requestKey,fetcher:adminFetch,rows,error:''});
      } catch (err) {
        if (!controller.signal.aborted) setResult({key:requestKey,fetcher:adminFetch,rows:[],error:err.message});
      }
    }
    load();
    return () => controller.abort();
  }, [endpoint, status, requestKey, adminFetch]);

  async function moderate(id, nextStatus) {
    if (saving) return;
    setSaving(true);
    setNotice('');
    setActionError('');
    try {
      const res = await adminFetch(endpoint + '/' + encodeURIComponent(id), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (!res.ok) throw new Error('Não foi possível atualizar a avaliação.');
      setNotice(nextStatus === 'approved' ? 'Avaliação aprovada.' : 'Avaliação rejeitada.');
      setRevision(n => n + 1);
    } catch (err) {
      setActionError(err.message);
    } finally { setSaving(false); }
  }

  return <section className="admin-review-panel" aria-label="Moderação de avaliações">
    <h1>Avaliações dos clientes</h1>
    <p>Analise comentários e notas antes de publicá-los no catálogo.</p>
    <div className="admin-review-toolbar">
      <label>Filtrar por situação <select value={status} disabled={saving} onChange={event => { setStatus(event.target.value); setNotice(''); setActionError(''); }}>
        {Object.entries(labels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select></label>
      <button type="button" disabled={loading || saving} onClick={() => { setActionError(''); setRevision(n => n + 1); }}>Atualizar</button>
    </div>
    {error && <p className="admin-error-box" role="alert">{error}</p>}
    {notice && <p role="status">{notice}</p>}
    {loading ? <p role="status">Carregando avaliações…</p> : !error && reviews.length === 0 ? <p>Nenhuma avaliação nesta situação.</p> : <div className="admin-review-list">
      {reviews.map(review => <article className="admin-review-card" key={review.id}>
        <h3>{review.product_name}</h3>
        <p className="admin-review-stars" aria-label={review.rating + ' de 5 estrelas'}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)} <span>{review.rating}/5</span></p>
        <p>{review.comment || 'Sem comentário.'}</p>
        <small>{new Date(review.updated_at).toLocaleString('pt-BR')}</small>
        <div className="admin-review-actions">
          {status !== 'approved' && <button type="button" disabled={saving} onClick={() => moderate(review.id, 'approved')}>Aprovar</button>}
          {status !== 'rejected' && <button type="button" disabled={saving} onClick={() => moderate(review.id, 'rejected')}>Rejeitar</button>}
        </div>
      </article>)}
    </div>}
    {!loading && reviews.length === 100 && <small>Exibindo as 100 avaliações mais recentes desta situação.</small>}
  </section>;
}
