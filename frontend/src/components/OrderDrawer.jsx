// src/components/OrderDrawer.jsx
// Slide-over Drawer lateral: "Meu Pedido" + Logística de Entrega + Formas de Pagamento + WhatsApp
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
  storeSettings,
  currentUser = null,
  onShowToast = null,
}) {
  // Estados do formulário de logística presencial
  const [customerName, setCustomerName] = useState(() => currentUser?.name || '');
  const [deliveryAddress, setDeliveryAddress] = useState(() => currentUser?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('pix'); // 'pix', 'card', 'cash'
  const [changeFor, setChangeFor] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Estados de controle e validação visual
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  // Sincroniza dados se currentUser mudar
  useEffect(() => {
    if (currentUser?.name && !customerName) {
      setCustomerName(currentUser.name);
    }
    if (currentUser?.address && !deliveryAddress) {
      setDeliveryAddress(currentUser.address);
    }
  }, [currentUser, customerName, deliveryAddress]);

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

  // Validação estrita dos campos obrigatórios
  const validateForm = () => {
    const newErrors = {};

    if (!customerName.trim()) {
      newErrors.name = 'Informe seu nome completo para identificação.';
    }

    if (!deliveryAddress.trim()) {
      newErrors.address = 'Informe o endereço completo (Rua, Número, Bairro e Ponto de Referência).';
    } else if (deliveryAddress.trim().length < 10) {
      newErrors.address = 'Por favor, detalhe melhor o endereço de entrega presencial.';
    }

    if (!paymentMethod) {
      newErrors.payment = 'Selecione uma forma de pagamento obrigatória.';
    }

    if (paymentMethod === 'cash') {
      if (!changeFor.trim()) {
        newErrors.change = 'Indique se precisa de troco e para quanto (ex: R$ 100 ou Não preciso).';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!validateForm()) {
      if (onShowToast) {
        onShowToast('Preencha os campos obrigatórios destacados para entrega e pagamento.', 'error');
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Descrição formatada da forma de pagamento
      let paymentDesc = '🟢 PIX (Pagamento na entrega ou chave direta)';
      if (paymentMethod === 'card') {
        paymentDesc = '💳 Cartão de Crédito / Débito na Entrega (Levar maquininha)';
      } else if (paymentMethod === 'cash') {
        paymentDesc = `💵 Dinheiro na Entrega (Troco para: ${changeFor.trim()})`;
      }

      // 1. Tenta registrar o pedido na API Node.js/Express
      let whatsappTargetUrl = null;
      let orderIdCreated = null;

      try {
        const response = await fetch('http://localhost:5000/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer_name: customerName.trim(),
            customer_phone: currentUser?.phone || 'A confirmar no WhatsApp',
            delivery_address: deliveryAddress.trim(),
            payment_method: paymentMethod,
            change_for: paymentMethod === 'cash' ? changeFor.trim() : '',
            notes: orderNotes.trim(),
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

      // 2. Fallback de formatação direta do WhatsApp se a API não devolver URL
      if (!whatsappTargetUrl) {
        if (!whatsappNumber) {
          alert('O WhatsApp de atendimento ainda não foi configurado. Entre em contato com a loja.');
          setIsSubmitting(false);
          return;
        }

        let msg = `🌿 *PEDIDO — FRANCISCO PRODUTOS & BEM-ESTAR* 🌿\n\n`;
        msg += `Olá, Francisco! Gostaria de confirmar o seguinte pedido para entrega presencial:\n\n`;

        msg += `🛍️ *ITENS DO PEDIDO:*\n`;
        pricedItems.forEach((item, idx) => {
          const subtotal = item.unitPrice * item.quantity;
          msg += `${idx + 1}. ${item.name} (${item.quantity}x ${formatPrice(item.unitPrice)}) = *${formatPrice(subtotal)}*\n`;
        });

        msg += `\n💰 *VALOR TOTAL: ${formatPrice(total)}*\n\n`;
        msg += `👤 *Nome do Cliente:* ${customerName.trim()}\n`;
        msg += `📍 *Endereço de Entrega:* ${deliveryAddress.trim()}\n`;
        msg += `💳 *Forma de Pagamento:* ${paymentDesc}\n`;

        if (orderNotes.trim()) {
          msg += `📝 *Observações do Pedido:* ${orderNotes.trim()}\n`;
        }

        msg += `\nAguardando confirmação para envio presencial! ✨`;

        whatsappTargetUrl = buildWhatsappLink(whatsappNumber, msg);
      }

      // 3. Abre a conversa no WhatsApp
      window.open(whatsappTargetUrl, '_blank');

      const fallbackId = 'WA-' + Date.now().toString().slice(-4);
      setOrderSuccess({
        id: orderIdCreated || fallbackId,
        whatsappUrl: whatsappTargetUrl,
        customerName: customerName.trim(),
        total: formatPrice(total),
        payment: paymentDesc
      });

      if (onShowToast) {
        onShowToast('Pedido gerado com sucesso! Abrindo WhatsApp de atendimento...', 'success');
      }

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
      <div
        className="drawer-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Meu Pedido"
      >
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
            <h3>Pedido Encaminhado com Sucesso!</h3>
            <p className="success-meta-desc">
              Pedido <strong>#{orderSuccess.id}</strong> para <strong>{orderSuccess.customerName}</strong>.
              Valor: <strong>{orderSuccess.total}</strong> ({orderSuccess.payment}).
            </p>
            <p>
              Sua mensagem formatada foi enviada ao WhatsApp de atendimento para confirmação de entrega e agendamento.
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
                        onError={(e) => {
                          e.target.src = '/images/atlantica-1.jpg';
                        }}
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

                {/* Formulário de Logística de Entrega e Checkout */}
                <form className="drawer-form" onSubmit={handleCheckout} noValidate>
                  <div className="drawer-form-section-header">
                    <h4>📦 Dados para Entrega Presencial</h4>
                    <span className="section-help-text">Campos obrigatórios marcados com *</span>
                  </div>

                  {/* 1. Nome Obrigatório */}
                  <div className={`drawer-form-field ${errors.name ? 'field-has-error' : ''}`}>
                    <label htmlFor="drawer-name">
                      Seu Nome <span className="label-required">*</span>
                    </label>
                    <input
                      id="drawer-name"
                      type="text"
                      required
                      placeholder="Nome e Sobrenome para identificação"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: null }));
                      }}
                    />
                    {errors.name && <span className="field-error-msg">{errors.name}</span>}
                  </div>

                  {/* 2. Endereço Completo para Entrega Obrigatório */}
                  <div className={`drawer-form-field ${errors.address ? 'field-has-error' : ''}`}>
                    <label htmlFor="drawer-address">
                      Endereço Completo para Entrega <span className="label-required">*</span>
                    </label>
                    <textarea
                      id="drawer-address"
                      rows="2"
                      required
                      placeholder="Rua, Número, Bairro, Complemento e Ponto de Referência"
                      value={deliveryAddress}
                      onChange={(e) => {
                        setDeliveryAddress(e.target.value);
                        if (errors.address) setErrors((prev) => ({ ...prev, address: null }));
                      }}
                    />
                    {errors.address && <span className="field-error-msg">{errors.address}</span>}
                  </div>

                  {/* 3. Nova Seção: Forma de Pagamento Obrigatória */}
                  <div className={`drawer-form-field payment-section ${errors.payment ? 'field-has-error' : ''}`}>
                    <label>
                      Forma de Pagamento <span className="label-required">*</span>
                    </label>
                    
                    <div className="payment-options-grid" role="radiogroup" aria-label="Selecione a forma de pagamento">
                      {/* Opção PIX */}
                      <label className={`payment-card ${paymentMethod === 'pix' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="pix"
                          checked={paymentMethod === 'pix'}
                          onChange={() => {
                            setPaymentMethod('pix');
                            if (errors.payment) setErrors((prev) => ({ ...prev, payment: null }));
                          }}
                        />
                        <div className="payment-card-body">
                          <span className="payment-icon">🟢</span>
                          <div className="payment-text">
                            <strong>PIX</strong>
                            <small>Pagamento na entrega ou chave direta</small>
                          </div>
                        </div>
                      </label>

                      {/* Opção Cartão */}
                      <label className={`payment-card ${paymentMethod === 'card' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={paymentMethod === 'card'}
                          onChange={() => {
                            setPaymentMethod('card');
                            if (errors.payment) setErrors((prev) => ({ ...prev, payment: null }));
                          }}
                        />
                        <div className="payment-card-body">
                          <span className="payment-icon">💳</span>
                          <div className="payment-text">
                            <strong>Cartão na Entrega</strong>
                            <small>Entregador levará a maquininha</small>
                          </div>
                        </div>
                      </label>

                      {/* Opção Dinheiro */}
                      <label className={`payment-card ${paymentMethod === 'cash' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cash"
                          checked={paymentMethod === 'cash'}
                          onChange={() => {
                            setPaymentMethod('cash');
                            if (errors.payment) setErrors((prev) => ({ ...prev, payment: null }));
                          }}
                        />
                        <div className="payment-card-body">
                          <span className="payment-icon">💵</span>
                          <div className="payment-text">
                            <strong>Dinheiro na Entrega</strong>
                            <small>Pagamento presencial em espécie</small>
                          </div>
                        </div>
                      </label>
                    </div>

                    {errors.payment && <span className="field-error-msg">{errors.payment}</span>}

                    {/* Sub-campo dinâmico de troco se selecionado Dinheiro */}
                    {paymentMethod === 'cash' && (
                      <div className={`dynamic-cash-field ${errors.change ? 'field-has-error' : ''}`}>
                        <label htmlFor="drawer-change">
                          Precisa de troco para quanto? <span className="label-required">*</span>
                        </label>
                        <input
                          id="drawer-change"
                          type="text"
                          required
                          placeholder="Ex: Troco para R$ 100,00 ou 'Não preciso de troco'"
                          value={changeFor}
                          onChange={(e) => {
                            setChangeFor(e.target.value);
                            if (errors.change) setErrors((prev) => ({ ...prev, change: null }));
                          }}
                        />
                        {errors.change && <span className="field-error-msg">{errors.change}</span>}
                      </div>
                    )}
                  </div>

                  {/* 4. Campo Opcional de Observações */}
                  <div className="drawer-form-field">
                    <label htmlFor="drawer-notes">
                      Observações do Pedido <span className="label-optional">(opcional)</span>
                    </label>
                    <input
                      id="drawer-notes"
                      type="text"
                      placeholder="Ex: Horário de preferência, embrulho para presente..."
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                    />
                  </div>

                  {/* Botão de Envio com Validação Visual */}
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
                    🔒 Você será direcionado para o WhatsApp oficial com a lista completa para confirmação imediata da entrega.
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
