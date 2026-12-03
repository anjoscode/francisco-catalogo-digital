import { StorefrontIcon } from './StorefrontIcon';

function HeroSection({ onOpenAssistant, onExploreClick }) {
  return (
    <section className="francisco-hero" aria-labelledby="store-hero-title">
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
        </div>
      </div>
      <div className="francisco-hero-stage">
        <img
          src="/images/atlantica-1.webp"
          alt="Frasco e caixa do perfume Rouge da linha Bortoletto"
          width="1080"
          height="1080"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}

export default HeroSection;
