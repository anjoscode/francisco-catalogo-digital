// src/components/ProductQuickView.jsx
// Detalhes Rápidos e Apresentação Editorial — Francisco Perfumes & Bem-Estar
import React, { useState, useEffect, useRef } from 'react';

import { productPhotos } from '../config/productMedia';
import { animateProductDetails } from '../config/scrollReveal';
import { StorefrontIcon } from './StorefrontIcon';
import ProductReviews from './ProductReviews';

function ProductQuickView({
  product,
  motionOrigin,
  isOpen,
  onClose,
  onAddToCart,
  remainingQuantity = 100,
  isFavorite = false,
  onToggleFavorite,
  apiBase,
  token,
  currentUser,
  customerAccountsEnabled = false,
  onLogin
}) {
  const [quantity, setQuantity] = useState(1);
  const [failedPhoto, setFailedPhoto] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [zoom, setZoom] = useState(false);

  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    return () => previousFocus?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !motionOrigin || motionOrigin.id !== product?.id) return;
    let cancel;
    const frame = requestAnimationFrame(() => {
      const image = dialogRef.current?.querySelector('.quickview-img');
      cancel = animateProductDetails(motionOrigin, image);
    });
    return () => { cancelAnimationFrame(frame); cancel?.(); };
  }, [isOpen, motionOrigin, product?.id]);

  const handleDialogKey = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
    if (event.key !== 'Tab') return;

    const buttons = dialogRef.current.querySelectorAll('button:not([disabled]), textarea:not([disabled]), input:not([disabled]):checked, input:not([disabled]):first-child');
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

  const photos = productPhotos(product);
  const photo = photos[photoIndex] || photos[0];
  const selectPhoto = (index) => {
    setPhotoIndex(index);
    setZoom(false);
  };

  const formatPrice = (price) =>
    parseFloat(price).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const handleAdd = () => {
    if (quantity <= remainingQuantity && onAddToCart(product, quantity) === true) onClose();
  };

  // Extrai informações reais disponíveis na descrição (sem inventar nada)
  const desc = product.catalog_description || product.description || '';
  const hasOlfactory = Boolean(product.catalog_family || product.olfactory_family || product.olfactory_character || product.olfactory_description || product.olfactory_reference || product.olfactory_notes?.length);

  // Detecta se há menção real de volume/tamanho (ex: 15ml, 120g)
  let volumeInfo = null;
  const volMatch = product.name.match(/(\d+(?:[.,]\d+)?\s*(ml|g|kg|l))\b/i);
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
            <div className={`quickview-image-frame${zoom ? ' quickview-image-zoom' : ''}`}>
              {photo && photo !== failedPhoto ? (
                <img
                  key={photo}
                  src={photo}
                  alt={`${product.name} — foto ${photoIndex + 1}`}
                  className="quickview-img"
                  onError={() => setFailedPhoto(photo)}
                />
              ) : (
                <div className="quickview-img-fallback">
                  Foto indisponível
                </div>
              )}

            </div>
            {(photos.length > 1 || (photo && photo !== failedPhoto)) && (
              <div className="quickview-gallery" role="group" aria-label="Fotos do produto">
                {photos.length > 1 && (
                  <button type="button" aria-label="Foto anterior" onClick={() => selectPhoto((photoIndex + photos.length - 1) % photos.length)}>‹</button>
                )}
                {photos.length > 1 && photos.map((src, i) => (
                  <button type="button" key={src} aria-label={`Ver foto ${i + 1}`} aria-pressed={photoIndex === i} onClick={() => selectPhoto(i)}>
                    <img src={src} alt="" width="36" height="36" />
                  </button>
                ))}
                {photos.length > 1 && (
                  <button type="button" aria-label="Próxima foto" onClick={() => selectPhoto((photoIndex + 1) % photos.length)}>›</button>
                )}
                {photo !== failedPhoto && <button type="button" aria-pressed={zoom} onClick={() => setZoom((value) => !value)}>{zoom ? 'Reduzir' : 'Ampliar'}</button>}
              </div>
            )}
          </div>

          {/* Informações do Produto */}
          <div className="quickview-info-col">
            {product.category_name && (
              <span className="quickview-category">{product.category_name}</span>
            )}

            <div className="quickview-title-row"><h2 className="quickview-title">{product.name}</h2>
              {onToggleFavorite && <button className="quickview-favorite" type="button" aria-pressed={isFavorite} aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'} onClick={() => onToggleFavorite(product.id)}><StorefrontIcon name="heart" /></button>}
            </div>

            <div className="quickview-price-tag">
              <span className="quickview-price">{formatPrice(product.price)}</span>
              <span className="quickview-installments">à vista ou via WhatsApp</span>
            </div>

            {/* Tags e Especificações Reais */}
            <div className="quickview-tags-row">
              {volumeInfo && (
                <span className="quickview-tag">
                  <strong>Volume / peso:</strong> {volumeInfo}
                </span>
              )}
            </div>

            <section className="quickview-desc-section" aria-label="Descrição do produto">
              <h3>{product.fragrance_key ? 'Sobre a fragrância' : 'Sobre o produto'}</h3>
              <p>{desc || 'Descrição detalhada ainda não cadastrada. Consulte nosso atendimento para saber mais.'}</p>
            </section>
            {hasOlfactory && (
              <section className="quickview-olfactory" aria-label="Características olfativas">
                <h3>Características olfativas</h3>
                {product.olfactory_character && <p><strong>Perfil aromático:</strong> {product.olfactory_character}</p>}
                {(product.catalog_family || product.olfactory_family) && <p><strong>Família olfativa{product.catalog_family ? ' (tabela Bortoletto)' : ''}:</strong> {product.catalog_family || product.olfactory_family}</p>}
                {product.olfactory_reference && <p><strong>Referência olfativa:</strong> {product.olfactory_reference}. Produto da linha Bortoletto, não da marca de referência.</p>}
                {product.olfactory_description && <p>{product.olfactory_description}</p>}
                {Array.isArray(product.olfactory_notes) && product.olfactory_notes.length > 0 && (
                  <div><h4>Notas olfativas de referência</h4><ul className="quickview-note-list">{product.olfactory_notes.map((note, index) => <li key={index}>{note}</li>)}</ul></div>
                )}
                {product.olfactory_reference_kind === 'retail' && <small>Referência divulgada em catálogo comercial; não constitui confirmação da fórmula ou classificação olfativa do fabricante.</small>}
                {product.olfactory_reference_edition && <small>Classificação e referência: tabela Bortoletto ({product.olfactory_reference_edition}).</small>}
                {product.olfactory_source && <small> Perfil e notas conforme material comercial de referência; não representam uma fórmula completa.</small>}
              </section>
            )}
            {product.fragrance_key && !hasOlfactory && <p className="quickview-category">Consulte o revendedor para informações adicionais sobre o aroma.</p>}

            {/* Garantia de Revenda e Autenticidade */}
            <div className="quickview-guarantee">
              <span className="guarantee-icon" aria-hidden="true">🛡️</span>
              <p>
                <strong>Atendimento do revendedor:</strong>
                Atendimento direto pelo WhatsApp para tirar dúvidas e confirmar o horário de retirada.
              </p>
            </div>

            {quantity >= remainingQuantity && <p role="status" className="quickview-category">{remainingQuantity === 0 ? 'Quantidade máxima do pedido atingida.' : `Você pode adicionar até ${remainingQuantity} unidade(s) neste pedido.`}</p>}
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
                  onClick={() => setQuantity((q) => Math.min(remainingQuantity, q + 1))}
                  disabled={quantity >= remainingQuantity}
                  aria-label="Aumentar quantidade"
                >
                  +
                </button>
              </div>

              <button
                className="btn-quickview-add"
                onClick={handleAdd}
                disabled={quantity > remainingQuantity || !Number.isFinite(Number(product.price)) || Number(product.price) <= 0 || Number(product.is_active ?? 1) !== 1}
                aria-label={`Adicionar ${quantity} ${quantity === 1 ? 'unidade' : 'unidades'} ao pedido`}
              >
                Adicionar ao Pedido · {formatPrice(product.price * quantity)}
              </button>
            </div>

          </div>

        </div>

        {apiBase && <ProductReviews productId={product.id} apiBase={apiBase} token={token} currentUser={currentUser} customerAccountsEnabled={customerAccountsEnabled} onLogin={onLogin} />}

      </div>
    </div>
  );
}

export default ProductQuickView;
