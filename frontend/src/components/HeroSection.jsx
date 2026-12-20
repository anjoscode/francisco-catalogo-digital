import { useEffect, useRef } from 'react';
import { StorefrontIcon } from './StorefrontIcon';

function HeroSection({ onOpenAssistant, onExploreClick }) {
  const artwork = useRef(null);

  useEffect(() => {
    const scene = artwork.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let nearby = true;
    let start = scene.getBoundingClientRect().top + window.scrollY;
    let travel = Math.max(1, scene.offsetHeight);
    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, (window.scrollY - Math.max(0, start - window.innerHeight * .55)) / travel));
      scene.style.setProperty('--rouge-offset', (progress * -0.9).toFixed(2) + '%');
      scene.style.setProperty('--rouge-scale', (1.015 + progress * 0.045).toFixed(3));
    };
    const queue = () => {
      if (nearby && !motion.matches && !frame) frame = window.requestAnimationFrame(update);
    };
    const visibility = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => { nearby = entry.isIntersecting; queue(); })
      : null;
    visibility?.observe(scene);
    const resize = () => {
      start = scene.getBoundingClientRect().top + window.scrollY;
      travel = Math.max(1, scene.offsetHeight);
      queue();
    };
    const size = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    size?.observe(scene);
    const syncPreference = () => {
      if (motion.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      queue();
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', resize);
    motion.addEventListener?.('change', syncPreference);
    queue();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', resize);
      motion.removeEventListener?.('change', syncPreference);
      visibility?.disconnect();
      size?.disconnect();
    };
  }, []);

  return (
    <section className="francisco-hero francisco-hero-motion" aria-labelledby="store-hero-title">
      <div className="francisco-hero-inner">
        <div className="francisco-hero-copy">
          <p className="francisco-eyebrow">Atlântica Natural</p>
          <h1 id="store-hero-title">Fragrâncias e <span>bem-estar</span> para o seu dia.</h1>
          <p className="francisco-hero-description">Produtos selecionados da Atlântica Natural com qualidade, cuidado e sofisticação.</p>
          <div className="francisco-hero-actions">
            <button type="button" className="store-primary" onClick={onExploreClick}>
              <StorefrontIcon name="bag" /> Explorar catálogo <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="francisco-outline" onClick={onOpenAssistant}>
              <StorefrontIcon name="leaf" /> Encontrar produto ideal
            </button>
          </div>
        </div>
      </div>
      <figure className="francisco-rouge-art" ref={artwork}>
        <div className="francisco-rouge-image">
          <img
            className="francisco-rouge-still"
            src="/images/francisco-rouge-estudio-642.webp"
            srcSet="/images/francisco-rouge-estudio-642.webp 642w, /images/francisco-rouge-estudio-1200.webp 1200w"
            sizes="(max-width: 699px) calc(100vw - 2rem), (max-width: 1152px) 50vw, 576px"
            alt="Frasco e caixa do perfume Rouge, da linha Bortoletto, em uma composição de estúdio"
            width="1200"
            height="800"
            fetchPriority="high"
          />
        </div>
        <figcaption>
          <span><strong>Rouge</strong><small>Linha Bortoletto</small></span>
        </figcaption>
      </figure>
    </section>
  );
}

export default HeroSection;
