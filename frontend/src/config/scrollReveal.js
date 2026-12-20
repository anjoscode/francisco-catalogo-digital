import { useEffect } from 'react';

const selector = '[data-scroll-reveal]';

// Um observador para todo o catálogo. Nenhum conteúdo é ocultado à espera do JS.
export function useScrollReveal(rootRef, enabled = true) {
  useEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new WeakSet();
    const observed = new Set();
    const offscreen = new WeakSet();
    const stop = element => {
      observer.unobserve(element);
      observed.delete(element);
      offscreen.delete(element);
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const element = entry.target;
        if (!observed.has(element)) continue;
        if (!entry.isIntersecting || entry.intersectionRatio === 0) {
          offscreen.add(element);
          continue;
        }
        // Conteúdo já visível na primeira medição fica estático.
        const shouldReveal = offscreen.has(element);
        stop(element);
        seen.add(element);
        if (shouldReveal && !preference.matches && !element.contains(document.activeElement)) {
          element.dataset.revealState = 'entered';
        }
      }
    }, {threshold: .02});
    const register = element => {
      if (seen.has(element) || observed.has(element) || preference.matches) return;
      observed.add(element);
      observer.observe(element);
    };
    const visit = (node, callback) => {
      if (node.nodeType !== 1) return;
      if (node.matches(selector)) callback(node);
      node.querySelectorAll(selector).forEach(callback);
    };
    const scan = () => root.querySelectorAll(selector).forEach(register);
    const mutations = new MutationObserver(records => {
      for (const record of records) {
        record.removedNodes.forEach(node => visit(node, element => {
          if (!root.contains(element) && observed.has(element)) stop(element);
        }));
        record.addedNodes.forEach(node => visit(node, register));
      }
    });
    const focus = event => {
      const element = event.target.closest?.(selector);
      if (!element) return;
      if (observed.has(element)) stop(element);
      seen.add(element);
      element.removeAttribute('data-reveal-state');
    };
    const motionChange = () => {
      if (preference.matches) {
        observer.disconnect();
        observed.forEach(element => offscreen.delete(element));
        observed.clear();
        root.querySelectorAll('[data-reveal-state]').forEach(el => el.removeAttribute('data-reveal-state'));
      } else scan();
    };
    scan();
    mutations.observe(root, {childList:true, subtree:true});
    root.addEventListener('focusin', focus);
    preference.addEventListener?.('change', motionChange);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      root.removeEventListener('focusin', focus);
      preference.removeEventListener?.('change', motionChange);
    };
  }, [rootRef, enabled]);
}

// Transição compartilhada decorativa: a abertura do diálogo nunca depende dela.
export function animateProductDetails(origin, image) {
  if (image?.closest('[data-motion="light"]')) return;
  if (!origin || !image || performance.now()-origin.time > 1500 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  const rect = image.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const copy = document.createElement('img');
  copy.className = 'francisco-detail-flight';
  copy.alt = '';
  copy.setAttribute('aria-hidden','true');
  copy.src = origin.src;
  Object.assign(copy.style, {left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
  const scale = Math.min(origin.width/rect.width,origin.height/rect.height);
  const dx = origin.left+origin.width/2-rect.left-rect.width/2;
  const dy = origin.top+origin.height/2-rect.top-rect.height/2;
  document.body.append(copy);
  let motion, fade;
  const cleanup = () => {copy.remove();fade?.cancel();};
  try {
    motion = copy.animate([
      {transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')',opacity:1},
      {transform:'translate(0,0) scale(1)',opacity:1,offset:.85},
      {transform:'translate(0,0) scale(1)',opacity:0}
    ],{duration:520,easing:'cubic-bezier(.22,.72,.2,1)'});
    fade = image.animate([{opacity:0},{opacity:0,offset:.72},{opacity:1}],{duration:520});
    motion.finished.then(cleanup,cleanup);
    return () => {motion.cancel();cleanup();};
  } catch {motion?.cancel();cleanup();}
}
