// src/components/ProductQuickView.jsx
// Detalhes Rápidos e Apresentação Editorial — Francisco Perfumes & Bem-Estar
import React, { useState, useEffect, useRef } from 'react';

function ProductQuickView({
  product,
  isOpen,
  onClose,
  onAddToCart
}) {
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    return () => previousFocus?.focus({ preventScroll: true });
  }, [isOpen]);

  const handleDialogKey = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
    if (event.key !== 'Tab') return;

    const buttons = dialogRef.current.querySelectorAll('button:not([disabled])');
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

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

  // Detecta se há menção real de volume/tamanho (ex: 15ml, 120g)
  let volumeInfo = null;
  const volMatch = (product.name + ' ' + desc).match(/(\d+\s*(ml|g))/i);
  if (volMatch) {
    volumeInfo = volMatch[0].trim();
  }

  return (
    <div className="quickview-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Detalhes de ${product.name}`}>
      <div className="quickview-modal" ref={dialogRef} onClick={(e) => e.stopPropagation()} onKeyDown={handleDialogKey}>
        
        <button
          className="btn-quickview-close"
          ref={closeRef}
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
        >
          ✕
        </button>

        <div className="quickview-grid">
          
          {/* Imagem do Produto */}
          <div className="quickview-image-col">
            <div className="quickview-image-frame">
              {product.image_url && !imgError ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="quickview-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="quickview-img-fallback">
                  Foto indisponível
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
