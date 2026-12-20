import { useEffect } from 'react';

export function useShelfArc(track, products, enabled) {
  useEffect(() => {
    const shelf = track.current;
    if (!enabled || !shelf || products.length < 2 || !window.CSS?.supports('perspective', '580px')) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slots = [...shelf.children];
    let frame = 0;
    let geometry;
    const draw = () => {
      frame = 0;
      // Posições dos slots são fixas. Só os cartões internos recebem a perspectiva.
      if (!geometry) {
        const shelfWidth = shelf.clientWidth;
        const width = slots[0].offsetWidth || 1;
        geometry = { shelfWidth, width, centers:slots.map(slot => slot.offsetLeft + width / 2) };
      }
      const { shelfWidth, width, centers } = geometry;
      const center = shelf.scrollLeft + shelfWidth / 2;
      const compact = shelfWidth < 600;
      centers.forEach((slotCenter, index) => {
        const offset = (slotCenter - center) / width;
        const bounded = Math.max(-1.9, Math.min(1.9, offset));
        const depth = Math.abs(bounded);
        const prominence = Math.max(0, 1 - depth);
        slots[index].style.setProperty('--arc-tilt', (bounded * (compact ? -18 : -24)).toFixed(1) + 'deg');
        slots[index].style.setProperty('--arc-depth', (-depth * (compact ? 38 : 57)).toFixed(1) + 'px');
        slots[index].style.setProperty('--arc-lower', (depth * 9).toFixed(1) + 'px');
        slots[index].style.setProperty('--arc-prominence', prominence.toFixed(3));
      });
    };
    const queue = () => {
      if (!frame && !motion.matches) frame = window.requestAnimationFrame(draw);
    };
    const resize = () => { geometry = undefined; queue(); };
    const size = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    size?.observe(shelf);
    shelf.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', resize);
    motion.addEventListener?.('change', queue);
    queue();
    return () => {
      window.cancelAnimationFrame(frame);
      size?.disconnect();
      shelf.removeEventListener('scroll', queue);
      window.removeEventListener('resize', resize);
      motion.removeEventListener?.('change', queue);
    };
  }, [track, products, enabled]);
}
