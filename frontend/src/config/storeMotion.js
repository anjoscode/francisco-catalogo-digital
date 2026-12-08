// Efeito decorativo. O pedido e seu feedback são independentes desta animação.
let activeFlight;
function visibleRect(element) {
  if (!element || !element.getClientRects().length) return null;
  const r = element.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && r.left >= 0 && r.top >= 0 &&
    r.right <= window.innerWidth && r.bottom <= window.innerHeight ? r : null;
}
export function flyProductToOrder(image) {
  if (!image?.complete || !image.naturalWidth || window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof Element.prototype.animate !== 'function') return;
  const source = visibleRect(image);
  if (!source) return;
  const target = [...document.querySelectorAll('.mobile-catalog-nav [data-order-motion-target], header [data-order-motion-target]')].find(el => visibleRect(el));
  const destination = visibleRect(target);
  if (!destination) return;
  activeFlight?.cancel();
  const clone = document.createElement('img');
  clone.className = 'francisco-cart-flight';
  clone.alt = '';
  clone.setAttribute('aria-hidden', 'true');
  clone.src = image.currentSrc || image.src;
  const size = Math.min(64, source.width, source.height);
  const left = source.left + (source.width - size) / 2;
  const top = source.top + (source.height - size) / 2;
  Object.assign(clone.style, { left: left + 'px', top: top + 'px', width: size + 'px', height: size + 'px' });
  const dx = destination.left + destination.width / 2 - left - size / 2;
  const dy = destination.top + destination.height / 2 - top - size / 2;
  document.body.append(clone);
  try {
    const motion = clone.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx * .5 + 'px,' + (dy * .45 - 28) + 'px) scale(.75)', opacity: 1, offset: .52 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.2)', opacity: 0 }
    ], { duration: 480, easing: 'cubic-bezier(.2,.65,.3,1)' });
    activeFlight = motion;
    const cleanup = () => { clone.remove(); if (activeFlight === motion) activeFlight = undefined; };
    motion.finished.then(cleanup, cleanup);
  } catch { clone.remove(); }
}
