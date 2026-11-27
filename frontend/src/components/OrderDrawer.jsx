import { useEffect, useRef, useState } from 'react';
import { buildWhatsappLink, resolvePrice, resolveWhatsappNumber, formatPrice } from '../config/storeConfig';
import { StorefrontIcon, StorefrontMark } from './StorefrontIcon';
import './OrderDrawer.css';

const paymentOptions = [
  { value: 'pix', icon: 'pix', title: 'PIX', description: 'Pagamento na entrega ou chave direta' },
  { value: 'card', icon: 'card', title: 'Cartão na entrega', description: 'Entregador levará a maquininha' },
  { value: 'cash', icon: 'cash', title: 'Dinheiro na entrega', description: 'Pagamento presencial em espécie' },
];

function errorAttributes(id, error) {
  return {
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  };
}

function OrderField({ id, label, icon, error, optional, children }) {
  return (
    <div className="order-field">
      <label htmlFor={id}>
        {label} {optional
          ? <span className="order-optional">(opcional)</span>
          : <span className="order-required" aria-hidden="true">*</span>}
      </label>
      <div className="order-input"><StorefrontIcon name={icon} />{children}</div>
      {error && <p className="order-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function OrderDrawer({
  isOpen, onClose, onExplore, cartItems, onUpdateQuantity, onRemoveItem, onClearCart,
  storeSettings, currentUser = null, onShowToast,
}) {
  const [draftName, setCustomerName] = useState(null);
  const [draftAddress, setDeliveryAddress] = useState(null);
  const customerName = draftName ?? currentUser?.name ?? '';
  const deliveryAddress = draftAddress ?? currentUser?.address ?? '';
  const [paymentMethod, setPaymentMethod] = useState('pix');
  const [changeFor, setChangeFor] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const submitting = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const priorOverflow = document.body.style.overflow;
    const viewport = window.visualViewport;
    const updateViewport = () => {
      if (viewport && viewport.scale === 1) {
        dialog.style.setProperty('--order-height', `${Math.round(viewport.height)}px`);
      } else {
        dialog.style.removeProperty('--order-height');
      }
    };

    document.body.style.overflow = 'hidden';
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    updateViewport();
    viewport?.addEventListener('resize', updateViewport);

    return () => {
      viewport?.removeEventListener('resize', updateViewport);
      dialog.close();
      document.body.style.overflow = priorOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && !dialogRef.current.contains(document.activeElement)) {
      const action = dialogRef.current.querySelector('.order-empty .order-primary');
      (action || closeRef.current)?.focus({ preventScroll: true });
    }
  }, [isOpen, cartItems.length, preparedMessage]);

  const updateField = (setter, field, value) => {
    setter(value);
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: null }));
  };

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
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      const field = document.getElementById(`drawer-${firstError === 'payment' ? 'pix' : firstError}`);
      field?.focus();
      field?.scrollIntoView({ block: 'nearest' });
    }
    return !firstError;
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!cartItems.length || submitting.current || !whatsappNumber) return;
    setSubmitError('');

    if (!validateForm()) {
      if (onShowToast) {
        onShowToast('Preencha os campos obrigatórios destacados para entrega e pagamento.', 'error');
      }
      return;
    }

    submitting.current = true;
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
          whatsappTargetUrl = data.whatsapp_url;
        }
      } catch (apiErr) {
        console.warn('API de pedidos indisponível no momento, usando contingência frontend:', apiErr);
      }

      // 2. Fallback de formatação direta do WhatsApp se a API não devolver URL
      if (!whatsappTargetUrl) {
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

      setPreparedMessage({ whatsappUrl: whatsappTargetUrl });
      onShowToast?.('Mensagem preparada para o WhatsApp. Confira a conversa antes de enviar.', 'info');

      onClearCart();
    } catch (err) {
      console.error('Erro ao finalizar pedido:', err);
      setSubmitError('Não foi possível preparar a mensagem. Tente novamente.');
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  const selectedCount = pricedItems.reduce((count, item) => count + item.quantity, 0);
  const messageReady = !selectedCount && preparedMessage;
  const totalLabel = formatPrice(total);
  const explore = () => {
    setPreparedMessage(null);
    onClose();
    requestAnimationFrame(() => onExplore?.());
  };

  return (
    <dialog
      ref={dialogRef}
      className="order-drawer"
      aria-labelledby="order-drawer-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="order-panel">
        <header className="order-header">
          <div className="order-brand" aria-label={storeSettings?.store_name || 'FRANCISCO'}>
            <StorefrontMark />
            <span>FRANCISCO</span>
            <small>Produtos & Bem-Estar</small>
          </div>
          <div className="order-heading">
            <StorefrontIcon name="bag" />
            <div>
              <h2 id="order-drawer-title">Meu Pedido</h2>
              <p aria-live="polite">{selectedCount} {selectedCount === 1 ? 'item selecionado' : 'itens selecionados'}</p>
            </div>
          </div>
          <button ref={closeRef} type="button" className="order-icon-button order-close" onClick={onClose} aria-label="Fechar painel do pedido">
            <StorefrontIcon name="close" />
          </button>
        </header>

        <div className="order-scroll">
          {messageReady ? (
            <div className="order-empty">
              <div className="order-illustration"><StorefrontIcon name="message" /><StorefrontMark /></div>
              <h3 role="status">Mensagem pronta para o WhatsApp</h3>
              <p>Confira a conversa e envie a mensagem para combinar a entrega com a loja.</p>
              <a className="order-primary" href={preparedMessage.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <StorefrontIcon name="message" /> Abrir WhatsApp
              </a>
              <button type="button" className="order-text-button" onClick={explore}>Voltar ao catálogo</button>
            </div>
          ) : !selectedCount ? (
            <div className="order-empty">
              <div className="order-illustration"><StorefrontIcon name="bag" /><StorefrontMark /></div>
              <h3>Seu pedido está vazio</h3>
              <p>Adicione perfumes e produtos de bem-estar ao seu pedido e finalize pelo WhatsApp.</p>
              <button className="order-primary" type="button" onClick={explore}>
                <StorefrontIcon name="bag" /> Explorar catálogo <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : (
            <>
              <section aria-labelledby="order-items-title">
                <h3 className="order-section-title" id="order-items-title"><StorefrontIcon name="bag" /> Itens do pedido</h3>
                <ul className="order-items">
                  {pricedItems.map((item) => (
                    <li className="order-item" key={item.id}>
                      <div className="order-photo">
                        <StorefrontIcon name="perfume" />
                        {item.image_url && <img src={item.image_url} alt="" onError={(event) => { event.currentTarget.hidden = true; }} />}
                      </div>
                      <div className="order-item-info">
                        <h4>{item.name}</h4>
                        {item.category_name && <p>{item.category_name}</p>}
                        <p>{formatPrice(item.unitPrice)} cada</p>
                        <div className="order-qty">
                          <button type="button" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} aria-label={`Diminuir quantidade de ${item.name}`}>−</button>
                          <output aria-label={`Quantidade de ${item.name}`}>{item.quantity}</output>
                          <button type="button" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} aria-label={`Aumentar quantidade de ${item.name}`}>+</button>
                        </div>
                      </div>
                      <strong className="order-line-total">{formatPrice(item.unitPrice * item.quantity)}</strong>
                      <button type="button" className="order-icon-button order-remove" onClick={() => onRemoveItem(item.id)} aria-label={`Remover ${item.name}`} title="Remover do pedido">
                        <StorefrontIcon name="trash" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="order-summary" aria-labelledby="order-summary-title">
                <h3 className="order-section-title" id="order-summary-title"><StorefrontIcon name="tag" /> Resumo do pedido</h3>
                <dl>
                  <div><dt>Subtotal</dt><dd>{totalLabel}</dd></div>
                  <div><dt>Total estimado</dt><dd>{totalLabel}</dd></div>
                </dl>
              </section>

              <form id="order-delivery-form" className="order-form" onSubmit={handleCheckout} noValidate>
                <div className="order-form-heading">
                  <h3 className="order-section-title"><StorefrontIcon name="pin" /> Dados para entrega presencial</h3>
                  <p>Campos obrigatórios marcados com *</p>
                </div>
                <OrderField id="drawer-name" label="Seu nome" icon="user" error={errors.name}>
                  <input id="drawer-name" name="name" autoComplete="name" required value={customerName} placeholder="Nome e sobrenome"
                    {...errorAttributes('drawer-name', errors.name)} onChange={(event) => updateField(setCustomerName, 'name', event.target.value)} />
                </OrderField>
                <OrderField id="drawer-address" label="Endereço completo para entrega" icon="pin" error={errors.address}>
                  <textarea id="drawer-address" name="street-address" autoComplete="street-address" required rows={2}
                    value={deliveryAddress} placeholder="Rua, número, bairro, complemento e referência"
                    {...errorAttributes('drawer-address', errors.address)} onChange={(event) => updateField(setDeliveryAddress, 'address', event.target.value)} />
                </OrderField>
                <fieldset className="order-payments" aria-describedby={errors.payment ? 'order-payment-error' : undefined}>
                  <legend><StorefrontIcon name="card" /> Forma de pagamento <span className="order-required" aria-hidden="true">*</span></legend>
                  {paymentOptions.map(({ value, icon, title, description }) => (
                    <label className="order-payment" key={value}>
                      <input type="radio" id={`drawer-${value}`} name="paymentMethod" value={value} required
                        checked={paymentMethod === value} onChange={() => updateField(setPaymentMethod, 'payment', value)} />
                      <StorefrontIcon name={icon} />
                      <span><strong>{title}</strong><small>{description}</small></span>
                    </label>
                  ))}
                  {errors.payment && <p className="order-error" id="order-payment-error">{errors.payment}</p>}
                </fieldset>
                {paymentMethod === 'cash' && (
                  <OrderField id="drawer-change" label="Precisa de troco para quanto?" icon="cash" error={errors.change}>
                    <input id="drawer-change" name="change" required value={changeFor}
                      placeholder="Ex.: R$ 100,00 ou Não preciso de troco" {...errorAttributes('drawer-change', errors.change)}
                      onChange={(event) => updateField(setChangeFor, 'change', event.target.value)} />
                  </OrderField>
                )}
                <OrderField id="drawer-notes" label="Observações do pedido" icon="message" optional>
                  <textarea id="drawer-notes" name="notes" rows={2} value={orderNotes}
                    placeholder="Ex.: horário de preferência ou embrulho para presente"
                    onChange={(event) => setOrderNotes(event.target.value)} />
                </OrderField>
              </form>
            </>
          )}
        </div>

        {selectedCount > 0 && (
          <footer className="order-footer">
            {!whatsappNumber && <p className="order-error">O WhatsApp da loja ainda não está configurado.</p>}
            {submitError && <p className="order-error" role="alert">{submitError}</p>}
            {isSubmitting && <p className="order-sr-only" role="status">Preparando o pedido.</p>}
            <div className="order-footer-row">
              <div className="order-total"><span>Total estimado</span><strong>{totalLabel}</strong></div>
              <button className="order-primary" type="submit" form="order-delivery-form" disabled={isSubmitting || !whatsappNumber}>
                <StorefrontIcon name="message" />
                <span>{isSubmitting ? 'Preparando pedido…' : 'Finalizar pedido pelo WhatsApp'}</span>
              </button>
            </div>
          </footer>
        )}
      </div>
    </dialog>
  );
}

export default OrderDrawer;
