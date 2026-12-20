import { useEffect, useRef } from 'react';
import { StorefrontIcon } from './StorefrontIcon';

function easeProgress(value) {
  const step = Math.max(0, Math.min(1, value));
  return step * step * (3 - 2 * step);
}

function HeroSection({ onOpenAssistant, onExploreClick, lightMotion, onToggleLightMotion }) {
  const runway = useRef(null);
  const artwork = useRef(null);

  useEffect(() => {
    if (lightMotion || !window.CSS?.supports('clip-path', 'polygon(0 0, 100% 0, 0 100%)') ||
        !window.CSS.supports('transform-style', 'preserve-3d') || !window.CSS.supports('aspect-ratio', '1')) return;
    const rail = runway.current;
    const scene = artwork.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let nearby = true;
    const update = () => {
      frame = 0;
      const { top, height } = rail.getBoundingClientRect();
      const travel = Math.max(72, height - scene.offsetHeight);
      const progress = Math.min(1, Math.max(0, (24 - top) / travel));
      const envelope = easeProgress((progress - .04) / .39) * (1 - easeProgress((progress - .57) / .43));
      scene.style.setProperty('--rouge-open', envelope.toFixed(3));
      scene.style.setProperty('--rouge-turn', ((progress - .2) * 25).toFixed(2) + 'deg');
      scene.style.setProperty('--rouge-angle', (progress * 80).toFixed(2) + 'deg');
    };
    const queue = () => {
      if (nearby && !motion.matches && !frame) frame = window.requestAnimationFrame(update);
    };
    const visibility = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => { nearby = entry.isIntersecting; queue(); })
      : null;
    visibility?.observe(rail);
    const syncPreference = () => {
      if (motion.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      queue();
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    motion.addEventListener?.('change', syncPreference);
    queue();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      motion.removeEventListener?.('change', syncPreference);
      visibility?.disconnect();
    };
  }, [lightMotion]);

  return (
    <section className="francisco-hero francisco-hero-motion" aria-labelledby="store-hero-title">
      <div className="francisco-hero-inner">
        <div className="francisco-hero-copy">
          <p className="francisco-eyebrow">Atlântica Natural</p>
          <h1 id="store-hero-title">Fragrâncias e<br />bem-estar<br />para o seu dia.</h1>
          <p className="francisco-hero-description">Produtos selecionados da Atlântica Natural com qualidade, cuidado e sofisticação.</p>
          <div className="francisco-hero-actions">
            <button type="button" className="store-primary" onClick={onExploreClick}>
              <StorefrontIcon name="bag" /> Explorar catálogo <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="francisco-outline" onClick={onOpenAssistant}>
              <StorefrontIcon name="leaf" /> Encontrar produto ideal
            </button>
          </div>
          <button className="francisco-motion-toggle" type="button" aria-pressed={lightMotion} onClick={onToggleLightMotion}>
            Modo leve
          </button>
        </div>
      </div>
      <div className="francisco-rouge-runway" ref={runway}>
        <figure className="francisco-rouge-art" ref={artwork}>
          <div className="francisco-rouge-image" role="img" aria-label="Frasco e caixa do perfume Rouge da linha Bortoletto">
            <div className="francisco-rouge-orbit" aria-hidden="true" />
            <div className="francisco-rouge-object" aria-hidden="true">
              <div className="francisco-rouge-box" />
              <div className="francisco-rouge-bottle" />
              <div className="francisco-rouge-sprayer" />
              <div className="francisco-rouge-cap" />
            </div>
            <img className="francisco-rouge-still" src="/images/atlantica-1.webp" alt="" width="1080" height="1080" fetchPriority="high" />
          </div>
          <figcaption>Rouge · Linha Bortoletto</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default HeroSection;
