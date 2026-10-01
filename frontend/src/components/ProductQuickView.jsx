// src/components/ProductQuickView.jsx
// Detalhes Rápidos e Apresentação Editorial — Francisco Perfumes & Bem-Estar
import React, { useState, useEffect } from 'react';

function ProductQuickView({
  product,
  isOpen,
  onClose,
  onAddToCart
}) {
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  // Fecha com ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const formatPrice = (price) =>
    parseFloat(price).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const handleAdd = () => {
    // Adiciona o produto com a quantidade selecionada
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    onClose();
  };

  // Extrai informações reais disponíveis na descrição (sem inventar nada)
  const desc = product.description || '';
  const descLower = desc.toLowerCase();

  // Detecta se há menção real de volume/tamanho (ex: 15ml, 120g)
  let volumeInfo = null;
  const volMatch = (product.name + ' ' + desc).match(/(\d+\s*(ml|g))/i);
  if (volMatch) {
    volumeInfo = volMatch[0].trim();
  }

  // Detecta família/estilo olfativo real citado na descrição
  let olfactoryStyle = null;
  if (descLower.includes('floral')) olfactoryStyle = 'Floral Refinado';
  else if (descLower.includes('amadeirado')) olfactoryStyle = 'Amadeirado Elegante';
  else if (descLower.includes('aromáticas e especiarias')) olfactoryStyle = 'Aromático & Especiarias';
  else if (descLower.includes('sedutora') || descLower.includes('sensual')) olfactoryStyle = 'Marcante & Sedutor';
  else if (descLower.includes('refrescante') || descLower.includes('revigorante')) olfactoryStyle = 'Refrescante & Revigorante';

  return (
    <div className="quickview-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Detalhes de ${product.name}`}>
      <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
        
        <button
          className="btn-quickview-close"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
        >
          ✕
        </button>

        <div className="quickview-grid">
          
          {/* Imagem do Produto */}
          <div className="quickview-image-col">
            <div className="quickview-image-frame">
              {!imgError ? (
                <img
                  src={product.image_url || '/images/atlantica-1.jpg'}
                  alt={product.name}
                  className="quickview-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="quickview-img-fallback" aria-hidden="true">
                  🌿
                </div>
              )}

              {product.is_featured === 1 && (
                <span className="quickview-badge-featured">
                  ★ Seleção Especial
                </span>
              )}
            </div>
          </div>

          {/* Informações do Produto */}
          <div className="quickview-info-col">
            {product.category_name && (
              <span className="quickview-category">{product.category_name}</span>
            )}

            <h2 className="quickview-title">{product.name}</h2>

            <div className="quickview-price-tag">
              <span className="quickview-price">{formatPrice(product.price)}</span>
              <span className="quickview-installments">à vista ou via WhatsApp</span>
            </div>

            {/* Tags e Especificações Reais */}
            <div className="quickview-tags-row">
              {volumeInfo && (
                <span className="quickview-tag">
                  📦 <strong>Volume:</strong> {volumeInfo}
                </span>
              )}
              {olfactoryStyle && (
                <span className="quickview-tag">
                  ✨ <strong>Perfil:</strong> {olfactoryStyle}
                </span>
              )}
              <span className="quickview-tag stock-tag">
                ✓ Pronta entrega
              </span>
            </div>

            {/* Descrição Detalhada Real */}
            <div className="quickview-desc-section">
              <h3>Sobre esta escolha:</h3>
              <p>{desc || 'Item selecionado da curadoria FRANCISCO — Produtos & Bem-Estar.'}</p>
            </div>

            {/* Garantia de Revenda e Autenticidade */}
            <div className="quickview-guarantee">
              <span className="guarantee-icon" aria-hidden="true">🛡️</span>
              <p>
                <strong>Revenda Confiável:</strong> Produto original e lacrado.
                Atendimento direto pelo WhatsApp para tirar dúvidas e combinar entrega.
              </p>
            </div>

            {/* Ações: Quantidade e Botão de Adicionar */}
            <div className="quickview-actions">
              <div className="quickview-qty-selector" aria-label="Seletor de quantidade">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Diminuir quantidade"
                >
                  −
                </button>
                <span className="qty-number" aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar quantidade"
                >
                  +
                </button>
              </div>

              <button
                className="btn-quickview-add"
                onClick={handleAdd}
                aria-label={`Adicionar ${quantity} ${quantity === 1 ? 'unidade' : 'unidades'} ao pedido`}
              >
                Adicionar ao Pedido · {formatPrice(product.price * quantity)}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductQuickView;
