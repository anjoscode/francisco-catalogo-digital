import { API_BASE_URL } from '../config/api';
import { useEffect, useRef, useState } from 'react';
import { resolvePrice, resolveWhatsappNumber, formatPrice } from '../config/storeConfig';
import { productMainPhoto } from '../config/productMedia';
import { StorefrontIcon, StorefrontMark } from './StorefrontIcon';
import './OrderDrawer.css';

const PICKUP_ADDRESS = 'Av. Papa João Paulo, 5444, Vila Aeroporto, Condomínio Ipês — retirada na portaria';
const DELIVERY_NOTICE = 'Disponibilidade, valor e prazo da entrega serão combinados com o revendedor pelo WhatsApp.';
const REQUEST_STORAGE = 'francisco_order_request';
const fulfillmentOptions = [
  { value: 'pickup', icon: 'pin', title: 'Retirada no local' },
  { value: 'delivery', icon: 'truck', title: 'Entrega em domicílio' },
];
const addressFields = [
  { name: 'postal_code', label: 'CEP', autoComplete: 'postal-code', maxLength: 9 },
  { name: 'street', label: 'Rua ou avenida', autoComplete: 'address-line1', maxLength: 160 },
  { name: 'number', label: 'Número', maxLength: 20 },
  { name: 'district', label: 'Bairro', autoComplete: 'address-level3', maxLength: 100 },
  { name: 'city', label: 'Cidade', autoComplete: 'address-level2', maxLength: 100 },
  { name: 'state', label: 'Estado (UF)', autoComplete: 'address-level1', maxLength: 2 },
  { name: 'complement', label: 'Complemento', autoComplete: 'address-line2', maxLength: 120, optional: true },
  { name: 'reference', label: 'Ponto de referência', maxLength: 160, optional: true },
];
const states = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');

function storedRequest() {
  try { return sessionStorage.getItem(REQUEST_STORAGE); } catch { return null; }
}

function saveRequest(key) {
  try {
    if (key) sessionStorage.setItem(REQUEST_STORAGE, key);
    else sessionStorage.removeItem(REQUEST_STORAGE);
  } catch { /* A tentativa continua disponível enquanto a página estiver aberta. */ }
}

function newRequestKey() {
  const bytes = window.crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
}

function readWhatsAppUrl(value) {
  try {
    const url = new URL(value);
    const phone = url.origin === 'https://wa.me' ? url.pathname.slice(1)
      : url.origin === 'https://api.whatsapp.com' && url.pathname === '/send' ? url.searchParams.get('phone') : null;
    const text = url.searchParams.get('text');
    return /^\d{10,15}$/.test(phone || '') && text ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text) : null;
  } catch {
    return null;
  }
}

const paymentOptions = [
  { value: 'pix', icon: 'pix', title: 'PIX', description: 'Pagamento na retirada ou chave direta' },
  { value: 'card', icon: 'card', title: 'Cartão na retirada', description: 'Pagamento presencial com cartão' },
  { value: 'cash', icon: 'cash', title: 'Dinheiro na retirada', description: 'Pagamento presencial em espécie' },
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
  storeSettings, currentUser = null, onShowToast, catalogProducts = [], academicMode = true,
}) {
  const [draftName, setCustomerName] = useState(null);
  const customerName = draftName ?? currentUser?.name ?? '';
  const [method, setMethod] = useState('pickup');
  const [address, setAddress] = useState({});
  const [postalStatus, setPostalStatus] = useState('');
  const [lookingUpPostal, setLookingUpPostal] = useState(false);
  const [requestKey, setRequestKey] = useState(storedRequest);
  const postalLookup = useRef(null);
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
      const height = viewport?.height || window.innerHeight;
      dialog.toggleAttribute('data-compact', height <= 400);
      if (viewport && viewport.scale === 1) {
        dialog.style.setProperty('--order-top', Math.round(viewport.offsetTop) + 'px');
        dialog.style.setProperty('--order-height', `${Math.round(viewport.height)}px`);
      } else {
        dialog.style.removeProperty('--order-top');
        dialog.style.removeProperty('--order-height');
      }
    };

    document.body.style.overflow = 'hidden';
    const nativeDialog = typeof dialog.showModal === 'function';
    if (nativeDialog) dialog.showModal();
    else { dialog.setAttribute('open', ''); dialog.classList.add('order-dialog-fallback'); }
    closeRef.current?.focus({ preventScroll: true });
    updateViewport();
    viewport?.addEventListener('resize', updateViewport);
    viewport?.addEventListener('scroll', updateViewport);

    return () => {
      viewport?.removeEventListener('resize', updateViewport);
      viewport?.removeEventListener('scroll', updateViewport);
      if (nativeDialog) dialog.close();
      else { dialog.removeAttribute('open'); dialog.classList.remove('order-dialog-fallback'); }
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

  useEffect(() => () => postalLookup.current?.abort(), []);

  if (!isOpen) return null;

  const delivery = method === 'delivery';
  const updateAddress = (field, value) => {
    if (field === 'postal_code') {
      postalLookup.current?.abort();
      postalLookup.current = null;
      setLookingUpPostal(false);
      setPostalStatus('');
    }
    updateField((next) => setAddress(previous => ({ ...previous, [field]: next })), field, value);
  };

  const searchPostalCode = async () => {
    const postalCode = (address.postal_code || '').trim();
    if (!/^\d{5}-?\d{3}$/.test(postalCode)) {
      setPostalStatus('Informe um CEP com oito dígitos ou preencha o endereço manualmente.');
      return;
    }
    postalLookup.current?.abort();
    const controller = new AbortController();
    postalLookup.current = controller;
    const timer = setTimeout(() => controller.abort(), 5000);
    setLookingUpPostal(true);
    setPostalStatus('Buscando endereço…');
    try {
      const response = await fetch('https://viacep.com.br/ws/' + postalCode.replace('-', '') + '/json/', { signal: controller.signal, referrerPolicy: 'no-referrer' });
      if (!response.ok) throw new Error('CEP indisponível');
      const data = await response.json();
      if (data.erro) throw new Error('CEP não encontrado');
      if (postalLookup.current !== controller) return;
      const found = { street: data.logradouro, district: data.bairro, city: data.localidade, state: data.uf };
      setAddress(previous => {
        const updated = { ...previous };
        for (const [field, value] of Object.entries(found)) {
          if (typeof value === 'string' && value && previous[field] === address[field]) updated[field] = value;
        }
        return updated;
      });
      setErrors(previous => ({ ...previous, street: null, district: null, city: null, state: null }));
      setPostalStatus('Confira o endereço e complete os campos pendentes.');
    } catch {
      if (postalLookup.current === controller) setPostalStatus('Não foi possível localizar o CEP. Preencha o endereço manualmente.');
    } finally {
      clearTimeout(timer);
      if (postalLookup.current === controller) {
        postalLookup.current = null;
        setLookingUpPostal(false);
      }
    }
  };

  const catalogById = new Map(catalogProducts.map((product) => [String(product.id), product]));
  const pricedItems = cartItems.map((item) => {
    const current = catalogById.get(String(item.id));
    return {
      ...item,
      image_url: productMainPhoto(current?.name === item.name ? current : item),
      unitPrice: resolvePrice(item, current),
    };
  });

  const total = pricedItems.reduce(
    (sum, item) => sum + Math.round(item.unitPrice * 100) * item.quantity,
    0
  ) / 100;

  const whatsappNumber = resolveWhatsappNumber(storeSettings);

  const validateForm = () => {
    const newErrors = {};

    if (!customerName.trim() || customerName.trim().length > 100) {
      newErrors.name = 'Informe seu nome completo (até 100 caracteres).';
    }


    if (delivery) {
      for (const field of addressFields) {
        if (!field.optional && !address[field.name]?.trim()) newErrors[field.name] = 'Preencha este campo.';
      }
      if (address.postal_code && !/^\d{5}-?\d{3}$/.test(address.postal_code.trim())) newErrors.postal_code = 'Informe um CEP válido com oito dígitos.';
      if (address.state && !states.includes(address.state.trim().toUpperCase())) newErrors.state = 'Informe uma UF brasileira válida.';
    }
    if (!paymentOptions.some(option => option.value === paymentMethod)) {
      newErrors.payment = 'Selecione uma forma de pagamento obrigatória.';
    }

    if (paymentMethod === 'cash') {
      if (!changeFor.trim() || changeFor.trim().length > 30) {
        newErrors.change = 'Indique se precisa de troco e para quanto (ex: R$ 100 ou Não preciso).';
      }
    }

    if (orderNotes.trim().length > 1000) newErrors.notes = 'Limite de 1000 caracteres.';
    setErrors(newErrors);
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      const field = document.getElementById(`drawer-${firstError === 'payment' ? 'pix' : firstError}`);
      field?.focus();
      field?.scrollIntoView({ block: 'nearest' });
    }
    return !firstError;
  };

  const storeRequest = (key) => {
    saveRequest(key);
    setRequestKey(key);
  };

  const showReceipt = (data) => {
    const id = Number(data.order_id);
    if (!Number.isSafeInteger(id) || id < 1) return false;
    const whatsappUrl = readWhatsAppUrl(data.whatsapp_url);
    setPreparedMessage({ id, whatsappUrl, method: data.fulfillment_method || method });
    onClearCart();
    onShowToast?.(whatsappUrl ? 'Mensagem preparada para o WhatsApp do Revendedor.' : 'Pedido registrado. Consulte o link do WhatsApp.', whatsappUrl ? 'info' : 'error');
    return true;
  };

  const performRequest = async (path, payload) => {
    if (submitting.current) return;
    submitting.current = true;
    setIsSubmitting(true);
    setSubmitError('');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(API_BASE_URL + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && showReceipt(data)) return;
      setSubmitError(data.erro || 'Não foi possível confirmar o registro. Consulte se o pedido foi registrado antes de reenviar.');
    } catch {
      setSubmitError('A conexão falhou. Consulte se o pedido foi registrado antes de reenviar.');
    } finally {
      clearTimeout(timer);
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  const handleCheckout = (event) => {
    event.preventDefault();
    if (!cartItems.length || submitting.current) return;
    if (academicMode) {
      setPreparedMessage({ demo: true, method, payment: paymentMethod, total: formatPrice(total), items: cartItems.reduce((count,item)=>count+item.quantity,0) });
      onClearCart();
      return;
    }
    if (!whatsappNumber) return;
    setSubmitError('');
    if (!validateForm()) return;

    const key = requestKey || newRequestKey();
    storeRequest(key);
    void performRequest('/orders', {
      request_key: key,
      customer_name: customerName.trim(),
      customer_phone: String(currentUser?.phone || '').replace(/\D/g, '').slice(0, 20) || 'Direto no WhatsApp',
      fulfillment_method: method,
      ...(delivery ? { address } : {}),
      payment_method: paymentMethod,
      change_for: paymentMethod === 'cash' ? changeFor.trim() : '',
      notes: orderNotes.trim(),
      items: pricedItems.map((item) => ({
        product_id: item.id,
        name: item.name,
        price: item.unitPrice,
        quantity: item.quantity,
      })),
    });
  };

  const recover = () => { if (!academicMode) void performRequest('/orders/recover', { request_key: requestKey }); };

  const selectedCount = pricedItems.reduce((count, item) => count + item.quantity, 0);
  const messageReady = preparedMessage && (preparedMessage.demo || !academicMode);
  const totalLabel = formatPrice(total);
  const explore = () => {
    setPreparedMessage(null);
    if (messageReady) {
      if (!academicMode) storeRequest(null);
      postalLookup.current?.abort();
      postalLookup.current = null;
      setLookingUpPostal(false);
      setPostalStatus('');
      setMethod('pickup');
      setAddress({});
      setPaymentMethod('pix');
      setChangeFor('');
      setCustomerName(null);
      setOrderNotes('');
      setErrors({});
      setSubmitError('');
    }
    onClose();
    requestAnimationFrame(() => onExplore?.());
  };

  return (
    <dialog
      ref={dialogRef}
      className="order-drawer"
      aria-labelledby="order-drawer-title"
      aria-modal="true"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          if (!submitting.current) onClose();
        }
        if (event.key === 'Tab' && dialogRef.current.classList.contains('order-dialog-fallback')) {
          const controls = [...dialogRef.current.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled])')].filter(el => el.getClientRects().length);
          const first = controls[0], last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        }
      }}
      onCancel={(event) => { event.preventDefault(); if (!submitting.current) onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget && !submitting.current) onClose(); }}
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
          <button ref={closeRef} type="button" className="order-icon-button order-close" disabled={isSubmitting} onClick={onClose} aria-label="Fechar painel do pedido">
            <StorefrontIcon name="close" />
          </button>
        </header>

        <div className="order-scroll">
          {messageReady ? (
            <div className="order-empty">
              <div className="order-illustration"><StorefrontIcon name="message" /><StorefrontMark /></div>
              {preparedMessage.demo ? <>
                <h3 aria-live="polite">Simulação concluída</h3>
                <p>Nenhum pedido foi registrado ou enviado ao WhatsApp. Esta é uma demonstração educacional.</p>
                <dl><div><dt>Itens</dt><dd>{preparedMessage.items}</dd></div><div><dt>Recebimento</dt><dd>{preparedMessage.method === 'delivery' ? 'Entrega em domicílio' : 'Retirada no local'}</dd></div><div><dt>Pagamento simulado</dt><dd>{{pix:'PIX',card:'Cartão',cash:'Dinheiro'}[preparedMessage.payment]}</dd></div><div><dt>Total dos produtos</dt><dd>{preparedMessage.total}</dd></div></dl>
              </> : preparedMessage.whatsappUrl ? <>
                <h3 aria-live="polite">Mensagem pronta para o WhatsApp</h3>
                <p>Pedido #{preparedMessage.id} registrado. Abra o WhatsApp do Revendedor, confira os dados e envie a mensagem para {preparedMessage.method === 'delivery' ? 'combinar a entrega' : 'confirmar o horário de retirada'}.</p>
                <a className="order-primary" href={preparedMessage.whatsappUrl}><StorefrontIcon name="message" /> Abrir WhatsApp do Revendedor</a>
              </> : <>
                <h3 aria-live="polite">Pedido registrado</h3>
                <p>Informe o número #{preparedMessage.id} ao revendedor para recuperar seu pedido.</p>
                {whatsappNumber && <a className="order-primary" href={'https://wa.me/' + whatsappNumber}>WhatsApp do Revendedor</a>}
                <button type="button" className="order-text-button" disabled={isSubmitting || !requestKey} onClick={recover}>Consultar link novamente</button>
                {submitError && <p className="order-error" role="alert">{submitError}</p>}
              </>}
              <button type="button" className="order-text-button" onClick={explore}>Voltar ao catálogo</button>
            </div>
          ) : !selectedCount ? (
            <div className="order-empty">
              <div className="order-illustration"><StorefrontIcon name="bag" /><StorefrontMark /></div>
              <h3>Seu pedido está vazio</h3>
              <p>{academicMode ? 'Adicione produtos para experimentar o fluxo de pedido.' : 'Adicione perfumes e produtos de bem-estar ao seu pedido e finalize pelo WhatsApp.'}</p>
              {!academicMode && requestKey && <button type="button" className="order-text-button" disabled={isSubmitting} onClick={recover}>Consultar pedido anterior</button>}
              {submitError && <p className="order-error" role="alert">{submitError}</p>}
              <button className="order-primary" type="button" onClick={explore}>
                <StorefrontIcon name="bag" /> Explorar catálogo <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : (
            <>
              <section aria-labelledby="order-items-title">
                <h3 className="order-section-title" id="order-items-title"><StorefrontIcon name="bag" /> Itens do pedido</h3>
                {selectedCount >= 100 && <p role="status">Quantidade máxima atingida: 100 unidades por pedido.</p>}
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
                          <button type="button" disabled={isSubmitting} onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} aria-label={`Diminuir quantidade de ${item.name}`}>−</button>
                          <output aria-label={`Quantidade de ${item.name}`}>{item.quantity}</output>
                          <button type="button" disabled={isSubmitting || selectedCount >= 100} onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} aria-label={`Aumentar quantidade de ${item.name}`}>+</button>
                        </div>
                      </div>
                      <strong className="order-line-total">{formatPrice(item.unitPrice * item.quantity)}</strong>
                      <button type="button" className="order-icon-button order-remove" disabled={isSubmitting} onClick={() => onRemoveItem(item.id)} aria-label={`Remover ${item.name}`} title="Remover do pedido">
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
                  <div><dt>Taxa de entrega</dt><dd>{delivery ? 'A combinar' : 'Sem cobrança'}</dd></div>
                  <div><dt>{delivery ? 'Total dos produtos' : 'Total do pedido'}</dt><dd>{totalLabel}</dd></div>
                </dl>
                {delivery && <p>{academicMode ? 'Frete apenas ilustrativo; nenhum valor será cobrado.' : 'O valor final será confirmado pelo revendedor.'}</p>}
              </section>

              <form id="order-delivery-form" className="order-form" onSubmit={handleCheckout} noValidate>
                <div className="order-form-heading">
                  <h3 className="order-section-title"><StorefrontIcon name="pin" /> Dados do pedido</h3>
                  <p>{academicMode ? 'Simule o recebimento e o pagamento, sem informar dados pessoais.' : 'Campos obrigatórios marcados com *'}</p>
                </div>
                {academicMode ? <p className="order-privacy-notice">Cliente de demonstração · Nenhuma compra real.</p> : <OrderField id="drawer-name" label="Seu nome" icon="user" error={errors.name}>
                  <input id="drawer-name" name="name" autoComplete="name" maxLength={100} required value={customerName} placeholder="Nome e sobrenome"
                    {...errorAttributes('drawer-name', errors.name)} onChange={(event) => updateField(setCustomerName, 'name', event.target.value)} />
                </OrderField>}
                <fieldset className="order-payments">
                  <legend><StorefrontIcon name="pin" /> Forma de recebimento</legend>
                  {fulfillmentOptions.map(({ value, icon, title }) => (
                    <label className={'order-payment' + (method === value ? ' is-selected' : '')} key={value}>
                      <input type="radio" name="fulfillment" value={value} checked={method === value} disabled={isSubmitting}
                        onChange={() => setMethod(value)} />
                      <StorefrontIcon name={icon} />
                      <strong>{title}</strong>
                    </label>
                  ))}
                </fieldset>
                {academicMode ? <section className="order-summary" aria-label="Recebimento simulado"><p>{delivery ? 'Endereço fictício de demonstração. Nenhum CEP ou endereço pessoal é necessário.' : 'Retirada na portaria — demonstração, sem agendamento real.'}</p></section> : delivery ? (
                  <section className="order-delivery" aria-label="Endereço de entrega">
                    <p>{DELIVERY_NOTICE}</p>
                    {addressFields.map(({ name, label, autoComplete, maxLength, optional }) => (
                      <OrderField key={name} id={'drawer-' + name} label={label} icon="pin" error={errors[name]} optional={optional}>
                        <input id={'drawer-' + name} name={name} autoComplete={autoComplete} maxLength={maxLength}
                          required={!optional} inputMode={name === 'postal_code' ? 'numeric' : undefined}
                          placeholder={name === 'postal_code' ? '00000-000' : undefined}
                          value={address[name] || ''} disabled={isSubmitting}
                          {...errorAttributes('drawer-' + name, errors[name])}
                          onChange={(event) => updateAddress(name, event.target.value)} />
                        {name === 'postal_code' && <button type="button" className="order-cep" disabled={lookingUpPostal || isSubmitting} onClick={searchPostalCode}>Buscar CEP</button>}
                      </OrderField>
                    ))}
                    {postalStatus && <p className="order-cep-status" role="status">{postalStatus}</p>}
                  </section>
                ) : (
                  <section className="order-summary" aria-label="Local de retirada na portaria">
                    <h3 className="order-section-title"><StorefrontIcon name="pin" /> Retirada na portaria</h3>
                    <p><strong>{PICKUP_ADDRESS}</strong></p>
                    <p>Confirme o horário de retirada pelo WhatsApp.</p>
                  </section>
                )}
                <fieldset className="order-payments" aria-describedby={errors.payment ? 'order-payment-error' : undefined}>
                  <legend><StorefrontIcon name="card" /> Forma de pagamento <span className="order-required" aria-hidden="true">*</span></legend>
                  {paymentOptions.map(({ value, icon, title, description }) => (
                    <label className={`order-payment${paymentMethod === value ? " is-selected" : ""}`} key={value}>
                      <input type="radio" id={`drawer-${value}`} name="paymentMethod" value={value} required
                        checked={paymentMethod === value} disabled={isSubmitting} onChange={() => updateField(setPaymentMethod, 'payment', value)} />
                      <StorefrontIcon name={icon} />
                      <span><strong>{delivery ? { pix: 'PIX', card: 'Cartão', cash: 'Dinheiro' }[value] : title}</strong><small>{academicMode ? 'Forma de pagamento simulada' : delivery ? 'Confirme com o revendedor pelo WhatsApp' : description}</small></span>
                    </label>
                  ))}
                  {errors.payment && <p className="order-error" id="order-payment-error">{errors.payment}</p>}
                </fieldset>
                {!academicMode && paymentMethod === 'cash' && (
                  <OrderField id="drawer-change" label="Precisa de troco para quanto?" icon="cash" error={errors.change}>
                    <input id="drawer-change" name="change" maxLength={30} required value={changeFor}
                      placeholder="Ex.: R$ 100,00 ou Não preciso de troco" {...errorAttributes('drawer-change', errors.change)}
                      onChange={(event) => updateField(setChangeFor, 'change', event.target.value)} />
                  </OrderField>
                )}
                {!academicMode && <><OrderField id="drawer-notes" label="Observações do pedido" icon="message" error={errors.notes} optional>
                  <textarea id="drawer-notes" name="notes" maxLength={1000} rows={2} value={orderNotes}
                    placeholder="Ex.: horário de preferência ou embrulho para presente"
                    {...errorAttributes('drawer-notes', errors.notes)} onChange={(event) => updateField(setOrderNotes, 'notes', event.target.value)} />
                </OrderField>
                <p className="order-privacy-notice">Os dados informados serão utilizados para atender seu pedido. Não informe senhas, documentos, dados de cartão ou informações sensíveis nas observações. Leia a <a href="/privacidade" target="_blank" rel="noopener noreferrer">Política de Privacidade</a> e os <a href="/termos" target="_blank" rel="noopener noreferrer">Termos de Uso</a> (abrem em nova aba).</p>
                <details>
                  <summary>Privacidade do pedido</summary>
                  <p>Ao finalizar, a loja registra seu nome, os itens, a modalidade, a forma de pagamento e os dados adicionais informados para atender o pedido. O endereço só é solicitado para entrega. A equipe autorizada consulta o pedido pelo painel.</p>
                  <p>Se você usar a busca de endereço, o CEP é consultado no ViaCEP. Ao abrir o WhatsApp, os dados do pedido compõem a mensagem. Você pode conferir a mensagem antes de enviá-la ao revendedor. Para solicitações de acesso, correção ou exclusão de dados, consulte <a href="/meus-dados" target="_blank" rel="noopener noreferrer">Meus dados pessoais</a> (nova aba).</p>
                </details></>}
                {academicMode && <p className="order-privacy-notice">A simulação não envia dados nem gera pedidos reais. <a href="/privacidade" target="_blank" rel="noopener noreferrer">Política de Privacidade</a> (nova aba).</p>}
              </form>
            </>
          )}
        </div>

        {selectedCount > 0 && !messageReady && (
          <footer className="order-footer">
            {!academicMode && !whatsappNumber && <p className="order-error">O WhatsApp do Revendedor ainda não está configurado.</p>}
            {submitError && <p className="order-error" role="alert">{submitError}</p>}
            {!academicMode && requestKey && <button className="order-text-button" type="button" disabled={isSubmitting} onClick={recover}>Consultar se o pedido foi registrado</button>}
            {isSubmitting && <p className="order-sr-only" role="status">Preparando o pedido.</p>}
            <div className="order-footer-row">
              <div className="order-total"><span>{delivery ? 'Total dos produtos' : 'Total do pedido'}</span><strong>{totalLabel}</strong></div>
              <button className="order-primary" type="submit" form="order-delivery-form" disabled={isSubmitting || (!academicMode && !whatsappNumber)}>
                <StorefrontIcon name="message" />
                <span>{isSubmitting ? 'Preparando pedido…' : academicMode ? 'Concluir simulação' : 'Finalizar pedido pelo WhatsApp'}</span>
              </button>
            </div>
          </footer>
        )}
      </div>
    </dialog>
  );
}

export default OrderDrawer;
