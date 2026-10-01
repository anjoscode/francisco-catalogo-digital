// src/components/OrderDrawer.jsx
// Slide-over Drawer lateral: "Meu Pedido" + Envio direto para o WhatsApp
import React, { useState, useEffect } from 'react';
import {
  buildWhatsappLink,
  resolvePrice,
  resolveWhatsappNumber,
  formatPrice,
} from '../config/storeConfig';

function OrderDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  storeSettings
}) {
  const [customerName, setCustomerName] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  // Fecha o drawer com a tecla ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Bloqueia scroll do body quando o drawer estiver aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Preço oficial de cada item (tabela local) — garante consistência no carrinho e no pedido
  const pricedItems = cartItems.map((item) => ({
    ...item,
    unitPrice: resolvePrice(item),
  }));

  const total = pricedItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const whatsappNumber = resolveWhatsappNumber(storeSettings);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!customerName.trim()) {
      alert('Por favor, informe seu nome para que possamos identificá-lo no atendimento.');
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Tenta registrar o pedido na API existente
      let whatsappTargetUrl = null;
      let orderIdCreated = null;

      try {
        const response = await fetch('http://localhost:5000/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer_name: customerName.trim(),
            customer_phone: 'A confirmar no WhatsApp',
            delivery_address: orderNotes.trim() || 'A combinar no WhatsApp',
            items: pricedItems.map((item) => ({
              product_id: item.id,
              name: item.name,
              price: item.unitPrice,
              quantity: item.quantity
            }))
          })
        });

        if (response.ok) {
          const data = await response.json();
          orderIdCreated = data.order_id;
          whatsappTargetUrl = data.whatsapp_url;
        }
      } catch (apiErr) {
        console.warn('API de pedidos indisponível no momento, usando contingência frontend:', apiErr);
      }

      // 2. Fallback de formatação direta do WhatsApp se a API não estiver conectada
      if (!whatsappTargetUrl) {
        if (!whatsappNumber) {
          alert('O WhatsApp de atendimento ainda não foi configurado. Entre em contato com a loja.');
          return;
        }

        let msg = `🌿 *PEDIDO — FRANCISCO PRODUTOS & BEM-ESTAR*\n\n`;
        msg += `Olá, Francisco! Gostaria de fazer o seguinte pedido:\n\n`;

        pricedItems.forEach((item) => {
          const subtotal = item.unitPrice * item.quantity;
          msg += `• ${item.name} (${item.quantity}x ${formatPrice(item.unitPrice)}) = *${formatPrice(subtotal)}*\n`;
        });

        msg += `\n💰 *Total do Pedido: ${formatPrice(total)}*\n\n`;
        msg += `👤 *Nome:* ${customerName.trim()}\n`;
        if (orderNotes.trim()) {
          msg += `📝 *Observação / Entrega:* ${orderNotes.trim()}\n`;
        }
        msg += `\nGostaria de confirmar a disponibilidade e prazo de entrega. ✨`;

        whatsappTargetUrl = buildWhatsappLink(whatsappNumber, msg);
      }

      // 3. Abre a janela do WhatsApp
      window.open(whatsappTargetUrl, '_blank');

      const fallbackId = 'WA-' + cartItems.length;
      setOrderSuccess({
        id: orderIdCreated || fallbackId,
        whatsappUrl: whatsappTargetUrl
      });

      onClearCart();
    } catch (err) {
      console.error('Erro ao finalizar pedido:', err);
      alert('Não foi possível iniciar o atendimento. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="drawer-overlay" onClick={onClose} aria-label="Fundo do drawer de pedidos">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Meu Pedido">
        
        {/* Topo do Drawer */}
        <div className="drawer-header">
          <div className="drawer-header-title">
            <span className="drawer-icon" aria-hidden="true">🛍️</span>
            <div>
              <h2>Meu Pedido</h2>
              <span className="drawer-subtitle">
                {cartItems.length} {cartItems.length === 1 ? 'item selecionado' : 'itens selecionados'}
              </span>
            </div>
          </div>
          <button
            className="btn-drawer-close"
            onClick={onClose}
            aria-label="Fechar painel do pedido"
          >
            ✕
          </button>
        </div>

        {/* Conteúdo do Drawer */}
        {orderSuccess ? (
          <div className="drawer-success-view">
            <div className="success-badge-circle" aria-hidden="true">✓</div>
            <h3>Pedido Pronto para Envio!</h3>
            <p>
              Preparamos sua mensagem com todos os itens do pedido e abrimos o WhatsApp de atendimento.
            </p>

            <a
              href={orderSuccess.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-drawer-reopen-whatsapp"
            >
              Reabrir conversa no WhatsApp 📲
            </a>

            <button
              className="btn-drawer-back-catalog"
              onClick={() => {
                setOrderSuccess(null);
                onClose();
              }}
            >
              Voltar ao Catálogo
            </button>
          </div>
        ) : (
          <div className="drawer-body">
            {cartItems.length === 0 ? (
              <div className="drawer-empty-state">
                <span className="empty-cart-icon" aria-hidden="true">🌿</span>
                <h3>Seu pedido está vazio</h3>
                <p>Navegue pelo catálogo e escolha seus perfumes e itens de bem-estar favoritos.</p>
                <button className="btn-drawer-explore" onClick={onClose}>
                  Explorar Fragrâncias
                </button>
              </div>
            ) : (
              <>
                {/* Lista de Itens do Pedido */}
                <div className="drawer-items-list" role="list">
                  {pricedItems.map((item) => (
                    <div key={item.id} className="drawer-item" role="listitem">
                      <img
                        src={item.image_url || '/images/atlantica-1.jpg'}
                        alt={item.name}
                        className="drawer-item-img"
                      />
                      <div className="drawer-item-info">
                        <h4 className="drawer-item-title">{item.name}</h4>
                        <span className="drawer-item-unit-price">
                          {formatPrice(item.unitPrice)} cada
                        </span>

                        <div className="drawer-item-controls">
                          <div className="drawer-qty-pill">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              aria-label={`Diminuir quantidade de ${item.name}`}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              aria-label={`Aumentar quantidade de ${item.name}`}
                            >
                              +
                            </button>
                          </div>

                          <span className="drawer-item-subtotal">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>

                          <button
                            type="button"
                            className="btn-drawer-item-remove"
                            onClick={() => onRemoveItem(item.id)}
                            title="Remover do pedido"
                            aria-label={`Remover ${item.name}`}
                          >
                            Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Resumo de Valores */}
                <div className="drawer-summary">
                  <div className="drawer-summary-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="drawer-summary-row total-row">
                    <span>Total Estimado</span>
                    <span className="drawer-total-price">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Formulário de Identificação e Checkout */}
                <form className="drawer-form" onSubmit={handleCheckout}>
                  <div className="drawer-form-field">
                    <label htmlFor="drawer-name">Seu Nome *</label>
                    <input
                      id="drawer-name"
                      type="text"
                      required
                      placeholder="Como podemos te chamar?"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>

                  <div className="drawer-form-field">
                    <label htmlFor="drawer-notes">
                      Observação / Endereço para entrega <span className="label-optional">(opcional)</span>
                    </label>
                    <input
                      id="drawer-notes"
                      type="text"
                      placeholder="Ex: Bairro, entrega a combinar, presente..."
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-drawer-whatsapp-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'Preparando pedido...'
                    ) : (
                      <>
                        <span>Finalizar Pedido pelo WhatsApp</span>
                        <span className="btn-arrow" aria-hidden="true">→</span>
                      </>
                    )}
                  </button>
                  <p className="drawer-disclaimer">
                    🔒 Você será direcionado para o WhatsApp oficial da Francisco para confirmar disponibilidade e pagamento.
                  </p>
                </form>
              </>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default OrderDrawer;
