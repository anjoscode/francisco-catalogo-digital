// Efeito decorativo. O pedido e seu feedback são independentes desta animação.
let activeFlight;
let activeOrderPulse;

function pulseOrder(target) {
  const icon = target?.querySelector('svg');
  if (!icon || !visibleRect(icon) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  activeOrderPulse?.cancel();
  activeOrderPulse = icon.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(1.24)', offset: .4 },
    { transform: 'scale(1)' },
  ], { duration: 340, easing: 'ease-out' });
}

function visibleRect(element) {
  if (!element || !element.getClientRects().length) return null;
  const r = element.getBoundingClientRect();
  const left = Math.max(0, r.left), top = Math.max(0, r.top);
  const right = Math.min(window.innerWidth, r.right), bottom = Math.min(window.innerHeight, r.bottom);
  return right > left && bottom > top ? {left, top, width:right-left, height:bottom-top} : null;
}
export function flyProductToOrder(image, button) {
  if (button?.closest('[data-motion="light"]')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof Element.prototype.animate !== 'function') return;
  // Mesmo se a foto não estiver carregada, o clique bem-sucedido tem feedback.
  button?.animate([{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],
    {duration:320,easing:'ease-out'});
  const targets = [...document.querySelectorAll('.mobile-catalog-nav [data-order-motion-target], header [data-order-motion-target]')];
  const target = targets.find(el => visibleRect(el));
  activeFlight?.cancel();
  if (!image?.complete || !image.naturalWidth) { pulseOrder(target); return; }
  const source = visibleRect(image) || visibleRect(button);
  if (!source) { pulseOrder(target); return; }
  let temporaryTarget;
  // No desktop, o cabeçalho sai da área visível ao rolar. Use um indicador
  // decorativo temporário, sem criar outro botão nem alterar o carrinho.
  if (!target) {
    temporaryTarget = document.createElement('span');
    temporaryTarget.className = 'francisco-flight-destination';
    temporaryTarget.setAttribute('aria-hidden', 'true');
    const icon = targets.find(el=>el.querySelector('svg'))?.querySelector('svg');
    if (icon) temporaryTarget.append(icon.cloneNode(true));
    temporaryTarget.append(document.createTextNode('Pedido'));
    document.body.append(temporaryTarget);
  }
  const destination = visibleRect(target || temporaryTarget);
  if (!destination) { temporaryTarget?.remove(); return; }
  const clone = document.createElement('img');
  clone.className = 'francisco-cart-flight';
  clone.alt = '';
  clone.setAttribute('aria-hidden','true');
  clone.src = image.currentSrc || image.src;
  const size = Math.min(88, Math.max(44, Math.min(source.width,source.height)));
  const left = Math.max(0, Math.min(window.innerWidth-size, source.left+(source.width-size)/2));
  const top = Math.max(0, Math.min(window.innerHeight-size, source.top+(source.height-size)/2));
  Object.assign(clone.style,{left:left+'px',top:top+'px',width:size+'px',height:size+'px'});
  const dx = destination.left + destination.width/2 - left - size/2;
  const dy = destination.top + destination.height/2 - top - size/2;
  document.body.append(clone);
  try {
    const motion = clone.animate([
      {transform:'translate(0,0) scale(1)',opacity:1},
      {transform:'translate('+dx*.52+'px,'+(dy*.42-32)+'px) scale(.78)',opacity:1,offset:.52},
      {transform:'translate('+dx+'px,'+dy+'px) scale(.25)',opacity:0}
    ],{duration:680,easing:'cubic-bezier(.2,.65,.3,1)'});
    activeFlight = motion;
    const cleanup = () => {
      clone.remove();
      temporaryTarget?.remove();
      if(activeFlight===motion) activeFlight=undefined;
    };
    motion.finished.then(() => {
      cleanup();
      pulseOrder(target);
    }, cleanup);
  } catch {clone.remove();temporaryTarget?.remove();pulseOrder(target);}
}
