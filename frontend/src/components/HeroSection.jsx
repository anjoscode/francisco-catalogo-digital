// src/components/HeroSection.jsx
// Apresentação Editorial e Boutique — FRANCISCO — Produtos & Bem-Estar
import React from 'react';

function HeroSection({ onOpenAssistant, onExploreClick }) {
  return (
    <section className="hero-editorial" aria-label="Apresentação Francisco">
      <div className="hero-editorial-inner">
        
        {/* Lado Esquerdo: Conteúdo Editorial */}
        <div className="hero-editorial-content">
          <div className="hero-editorial-tag">
            <span className="hero-tag-dot" aria-hidden="true" />
            <span>Revendedor Oficial · Linha Atlântica Natural &amp; Bortoletto</span>
          </div>

          <h1 className="hero-editorial-title">
            Fragrâncias, Saúde e Bem-Estar <br className="hero-br-desktop" />
            <em>para o seu dia.</em>
          </h1>

          <p className="hero-editorial-desc">
            Produtos selecionados da linha Atlântica Natural. Escolha os seus favoritos e peça direto pelo WhatsApp.
          </p>

          <div className="hero-editorial-actions">
            <button
              type="button"
              className="btn-hero-primary"
              onClick={onExploreClick}
              aria-label="Explorar Catálogo de Produtos"
            >
              Explorar Catálogo
            </button>

            <button
              type="button"
              className="btn-hero-quiz"
              onClick={onOpenAssistant}
              aria-label="Encontre o Produto Ideal através do Assistente Inteligente"
            >
              <span className="quiz-sparkle" aria-hidden="true">✨</span>
              Encontre o Produto Ideal
            </button>
          </div>

          {/* Micro-diferenciais da Boutique */}
          <div className="hero-trust-row" aria-label="Diferenciais">
            <div className="trust-item">
              <span className="trust-icon" aria-hidden="true">✦</span>
              <span>100% Originais Atlântica</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon" aria-hidden="true">✦</span>
              <span>Pronta Entrega</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon" aria-hidden="true">✦</span>
              <span>Pedido Direto no WhatsApp</span>
            </div>
          </div>
        </div>

        {/* Lado Direito: Imagem Editorial com Composição de Luxo Discreto */}
        <div className="hero-editorial-visual" aria-hidden="true">
          <div className="hero-visual-frame">
            <img
              src="/images/atlantica-1.jpg"
              alt="Fragrâncias e Bem-Estar selecionados Francisco"
              className="hero-visual-img"
              loading="eager"
            />
            <div className="hero-visual-card-accent">
              <span className="accent-quote">“</span>
              <p>O cuidado diário que une sofisticação, saúde e bem-estar.</p>
              <span className="accent-signature">Francisco Curadoria</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HeroSection;
