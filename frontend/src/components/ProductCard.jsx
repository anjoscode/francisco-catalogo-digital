// src/components/ProductCard.jsx
// Card de Produto Multicategoria Estilo Quiet Luxury — FRANCISCO — Produtos & Bem-Estar
import React, { useState } from 'react';

function ProductCard({ product, onAddToCart, onOpenQuickView }) {
  const [imgError, setImgError] = useState(false);

  const formatPrice = (price) =>
    parseFloat(price).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const name = product.name || '';
  const desc = product.description || '';
  const fullText = `${name} ${desc}`.toLowerCase();
  const categoryName = (product.category_name || '').toLowerCase();

  // 1. Detecção de Referência Olfativa (apenas se constar explicitamente nos dados)
  let olfactoryRef = null;
  const matchInspiracao = name.match(/inspirad[oa]\s+(?:em|no|na)\s+([^)-]+)/i) ||
                          desc.match(/inspirad[oa]\s+(?:em|no|na)\s+([^,.]+)/i);
  if (matchInspiracao && matchInspiracao[1]) {
    olfactoryRef = `Ref. ${matchInspiracao[1].trim()}`;
  } else if (/ref\.\s*([\w\s]+)/i.test(name) || /ref\.\s*([\w\s]+)/i.test(desc)) {
    const matchRef = name.match(/ref\.\s*([^,.\n]+)/i) || desc.match(/ref\.\s*([^,.\n]+)/i);
    if (matchRef && matchRef[1]) {
      olfactoryRef = `Ref. ${matchRef[1].trim()}`;
    }
  }

  // 2. Detecção de Família Olfativa para Perfumes
  let olfactoryFamily = null;
  const isPerfume = categoryName.includes('perfume') ||
                    fullText.includes('colônia') ||
                    fullText.includes('fragrância') ||
                    fullText.includes('eau de parfum') ||
                    fullText.includes('deo');

  if (isPerfume) {
    if (fullText.includes('floral')) olfactoryFamily = 'Floral';
    else if (fullText.includes('amadeirado')) olfactoryFamily = 'Amadeirado';
    else if (fullText.includes('especiarias') || fullText.includes('aromáticas')) olfactoryFamily = 'Aromático';
    else if (fullText.includes('cítrico')) olfactoryFamily = 'Cítrico';
    else if (fullText.includes('sedutora') || fullText.includes('oriental')) olfactoryFamily = 'Marcante';
    else if (fullText.includes('refrescante')) olfactoryFamily = 'Refrescante';
  }

  // 3. Detecção de Tag de Benefício (Massagem, Alívio Muscular, Saúde & Cafés)
  let benefitTag = null;
  const isWellness = categoryName.includes('bem-estar') ||
                     categoryName.includes('massagem') ||
                     categoryName.includes('café') ||
                     categoryName.includes('saúde') ||
                     fullText.includes('geoflex') ||
                     fullText.includes('marita') ||
                     fullText.includes('massageador');

  if (isWellness) {
    if (fullText.includes('tensões musculares') || fullText.includes('alivia tensões') || fullText.includes('alívio')) {
      benefitTag = 'Alívio Muscular';
    } else if (fullText.includes('termogênico')) {
      benefitTag = 'Efeito Termogênico';
    } else if (fullText.includes('antioxidante')) {
      benefitTag = 'Ação Antioxidante';
    } else if (fullText.includes('saciedade') || fullText.includes('bloqueador')) {
      benefitTag = 'Controle da Saciedade';
    } else if (fullText.includes('laranja moro') || fullText.includes('metabolismo lipídico')) {
      benefitTag = 'Queima & Redução';
    } else if (fullText.includes('6 ativos') || fullText.includes('imunidade')) {
      benefitTag = 'Energia & Imunidade';
    } else if (fullText.includes('recuperação pós-treino') || fullText.includes('pós-treino')) {
      benefitTag = 'Recuperação Pós-Treino';
    } else if (fullText.includes('revigorante') || fullText.includes('refrescante')) {
      benefitTag = 'Ação Revigorante';
    } else if (fullText.includes('energia') || fullText.includes('disposição')) {
      benefitTag = 'Energia & Disposição';
    }
  }

  // 4. Badges discretos de tamanho/formato
  let sizeBadge = null;
  if (fullText.includes('100ml') || fullText.includes('frasco grande')) {
    sizeBadge = '100ml • Premium';
  } else if (fullText.includes('15ml') || fullText.includes('pocket')) {
    sizeBadge = '15ml • Pocket';
  } else if (fullText.includes('50ml') || fullText.includes('frasco médio')) {
    sizeBadge = '50ml • Médio';
  } else if (fullText.includes('135g')) {
    sizeBadge = '135g • Premium';
  } else if (fullText.includes('120g')) {
    sizeBadge = '120g';
  } else if (fullText.includes('100g')) {
    sizeBadge = '100g';
  }

  const isFeatured = product.is_featured === 1 || product.is_featured === true;

  // Estilo de imagem específico para as latas de Café Marita:
  // reduz a escala e garante respiro nas bordas do card.
  const isCoffee = fullText.includes('marita');
  const imageBoxClass = isCoffee ? 'card-image-box card-image-box--coffee' : 'card-image-box';
  const imageClass = isCoffee ? 'card-product-img card-product-img--coffee' : 'card-product-img';

  const handleCardClick = (e) => {
    // Evita abrir modal se clicou no botão de adicionar direto
    if (!e.target.closest('.btn-card-add-fast')) {
      onOpenQuickView(product);
    }
  };

  return (
    <article
      className="boutique-card"
      onClick={handleCardClick}
      aria-label={`Produto: ${product.name}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onOpenQuickView(product);
      }}
    >
      {/* Contêiner de Imagem com proporção editorial */}
      <div className={imageBoxClass}>
        {!imgError ? (
          <img
            src={product.image_url || '/images/atlantica-1.jpg'}
            alt={product.name}
            className={imageClass}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="card-image-fallback" aria-hidden="true">
            🌿
          </div>
        )}

        {/* Badges Discretos */}
        <div className="card-badges-wrapper">
          {isFeatured && (
            <span className="badge-champagne">
              ★ Destaque
            </span>
          )}
          {sizeBadge && (
            <span className="badge-pocket">
              {sizeBadge}
            </span>
          )}
        </div>

        {/* Overlay sutil ao passar o mouse */}
        <div className="card-hover-overlay">
          <span className="card-quick-text">Ver Detalhes</span>
        </div>
      </div>

      {/* Conteúdo Informativo */}
      <div className="card-details-box">
        
        {/* Metadados: Categoria e Tags Inteligentes */}
        <div className="card-meta-row">
          {product.category_name && (
            <span className="card-category-name">{product.category_name}</span>
          )}

          {/* Tag de Referência Olfativa (ex: Ref. J'adore) */}
          {olfactoryRef && (
            <span className="card-ref-badge" title="Referência de inspiração olfativa">
              {olfactoryRef}
            </span>
          )}

          {/* Família Olfativa */}
          {!olfactoryRef && olfactoryFamily && (
            <span className="card-olfactory-pill">{olfactoryFamily}</span>
          )}

          {/* Tag de Benefício para Massagem/Saúde/Cafés */}
          {benefitTag && (
            <span className="card-benefit-pill">
              {benefitTag}
            </span>
          )}
        </div>

        {/* Nome do Produto */}
        <h3 className="card-product-title">{product.name}</h3>

        {/* Snippet da Descrição Real */}
        {desc && (
          <p className="card-product-snippet">
            {desc.length > 76 ? `${desc.slice(0, 76)}...` : desc}
          </p>
        )}

        {/* Rodapé com Preço Formatado e Botão de Pedido */}
        <div className="card-footer-row">
          <div className="card-price-block">
            <span className="card-price-value">{formatPrice(product.price)}</span>
          </div>

          <button
            type="button"
            className="btn-card-add-fast"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            aria-label={`Adicionar ${product.name} ao pedido`}
            title="Adicionar ao Meu Pedido"
          >
            + Adicionar ao Pedido
          </button>
        </div>

      </div>
    </article>
  );
}

export default ProductCard;
