// Compatibilidade com importações antigas. A única área de gestão é a rota /admin.
// O painel legado não deve efetuar requisições sem as verificações de sessão atuais.
export default function AdminModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return <div className="modal-overlay" onClick={onClose}>
    <section role="dialog" aria-modal="true" aria-label="Área administrativa" className="modal-content" onClick={event=>event.stopPropagation()}>
      <h2>Área administrativa</h2>
      <p>Utilize a página de gestão com autenticação administrativa.</p>
      <a href="/admin">Abrir painel administrativo</a>
      <button type="button" onClick={onClose}>Fechar</button>
    </section>
  </div>;
}
