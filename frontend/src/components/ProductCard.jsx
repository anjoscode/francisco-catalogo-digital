import { useState } from 'react';
import CatalogPhoto from './CatalogPhoto';
import { flyProductToOrder } from '../config/storeMotion';
import { productMainPhoto } from '../config/productMedia';
import { formatPrice } from '../config/storeConfig';
import { StorefrontIcon } from './StorefrontIcon';

function ProductCard({ product, onAddToCart, onOpenQuickView, editorial = false, isFavorite = false, onToggleFavorite }) {
  const [failedImage, setFailedImage] = useState(null);
  const { name, category_name: category, price } = product;
  const imageUrl = productMainPhoto(product);
  const hasPhoto = Boolean(imageUrl && imageUrl !== failedImage);
  const canOrder = price != null && String(price).trim() !== '' && Number.isFinite(Number(price)) && Number(price) > 0 && Number(product.is_active ?? 1) === 1;

  return (
    <article className="store-card" data-scroll-reveal={editorial ? "card" : undefined}>
      {onToggleFavorite && <button type="button" className="store-favorite-toggle" aria-pressed={isFavorite} aria-label={`${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}: ${name}`} onClick={() => onToggleFavorite(product.id)}><StorefrontIcon name="heart" /></button>}
      <button
        className="store-card-photo"
        type="button"
        aria-label={hasPhoto ? `Ver detalhes de ${name}` : `Foto indisponível. Ver detalhes de ${name}`}
        onClick={(event) => onOpenQuickView(product, event.currentTarget.querySelector("img"))}
      >
        {hasPhoto ? (
          <CatalogPhoto src={imageUrl} onError={() => setFailedImage(imageUrl)} />
        ) : (
          <span>Foto indisponível</span>
        )}
      </button>
      <div className="store-card-content">
        {category && (
          <p className="store-card-meta">
            {category}
          </p>
        )}
        <h3>{name}</h3>
        <div className="store-card-actions">
          <p className="store-card-price">{canOrder ? formatPrice(price) : 'Indisponível'}</p>
          <button
            type="button"
            className="store-primary"
            aria-label={`Adicionar ${name} ao pedido`}
            disabled={!canOrder}
            onClick={(event) => {
              if (!canOrder) return;
              const image = event.currentTarget.closest('.store-card')?.querySelector('.store-card-photo img');
              if (onAddToCart(product) === true) flyProductToOrder(image, event.currentTarget);
            }}
          >
            {editorial && <StorefrontIcon name="cart" />}
            {canOrder ? 'Adicionar' : 'Indisponível'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
