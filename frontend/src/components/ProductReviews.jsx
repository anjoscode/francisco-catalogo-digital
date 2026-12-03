import { useEffect, useState } from 'react';

export default function ProductReviews({ productId, apiBase, token, currentUser, customerAccountsEnabled = false, onLogin }) {
  const [result, setResult] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');
  const [revision, setRevision] = useState(0);
  const url = apiBase + '/reviews/products/' + encodeURIComponent(productId);
  const requestKey = `${url}:${revision}`;
  const data = result?.key === requestKey ? result.data : null;
  const error = result?.key === requestKey ? result.error : '';
  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error('Avaliações temporariamente indisponíveis.');
      const result = await response.json();
      if (!Array.isArray(result.reviews)) throw new Error('Resposta inválida da API.');
      if (!controller.signal.aborted) setResult({key:requestKey,data:result,error:''});
    }).catch(err => {
      if (!controller.signal.aborted) setResult({key:requestKey,data:null,error:err.message === 'Failed to fetch' ? 'Avaliações temporariamente indisponíveis.' : err.message});
    });
    return () => controller.abort();
  }, [url, requestKey]);

  async function submit(event) {
    event.preventDefault();
    if (!customerAccountsEnabled || sending || !token || !rating || comment.length > 500) return;
    setSending(true);
    setNotice('');
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.erro || 'Não foi possível enviar a avaliação.');
      setNotice('Avaliação recebida. Ela será publicada após aprovação.');
      setRevision(value => value + 1);
    } catch (err) {
      setNotice(err.message === 'Failed to fetch' ? 'Não foi possível conectar à loja.' : err.message);
    } finally { setSending(false); }
  }

  return (
    <section className="product-reviews" aria-label="Avaliações dos clientes">
      <h3>Avaliações dos clientes</h3>
      {error ? <p role="status">{error} <button type="button" onClick={() => setRevision(n => n + 1)}>Tentar novamente</button></p> : !data ? <p role="status">Carregando avaliações…</p> : <>
        {data.total > 0 ? <p className="review-summary"><strong>{Number(data.average).toLocaleString('pt-BR', {maximumFractionDigits: 1, minimumFractionDigits: 1})} de 5</strong> · {data.total} {data.total === 1 ? 'avaliação' : 'avaliações'}</p> : <p>Este produto ainda não possui avaliações publicadas.</p>}
        {data.reviews.map(review => <article className="review-entry" key={review.id}>
          <span className="review-stars" aria-label={review.rating + ' de 5 estrelas'}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
          {review.comment && <p>{review.comment}</p>}
          <small>Cliente cadastrado · {new Date(review.updated_at).toLocaleDateString('pt-BR')}</small>
        </article>)}
        {data.total > data.reviews.length && <p>Exibindo as {data.reviews.length} avaliações mais recentes.</p>}
        {customerAccountsEnabled && (currentUser?.role === 'client' && token ? <form onSubmit={submit} className="review-form">
          <h4>Deixe sua avaliação</h4>
          <fieldset disabled={sending}><legend>Nota de 1 a 5 estrelas</legend>
            <div className="review-rating">{[1,2,3,4,5].map(n => <label key={n} title={n + ' estrelas'}>
              <input type="radio" name="product-rating" value={n} checked={rating === n} onChange={() => setRating(n)} required />
              <span aria-hidden="true">{n <= rating ? '★' : '☆'}</span><span className="store-sr-only">{n} {n === 1 ? 'estrela' : 'estrelas'}</span>
            </label>)}</div>
          </fieldset>
          <label htmlFor="product-review-comment">Comentário (opcional)</label>
          <textarea id="product-review-comment" value={comment} onChange={event => setComment(event.target.value)} maxLength={500} rows={3} disabled={sending} />
          <small>{comment.length}/500 · Não inclua dados pessoais. Um novo envio substitui sua avaliação anterior e passa por moderação.</small>
          <button type="submit" className="review-submit" disabled={sending || !rating}>{sending ? 'Enviando…' : 'Enviar avaliação'}</button>
        </form> : !currentUser && <button type="button" className="review-submit" onClick={onLogin}>Entre na sua conta para avaliar</button>)}
      </>}
      {notice && <p role="status">{notice}</p>}
    </section>
  );
}
