import { useState } from 'react';
import { productMainPhoto } from '../config/productMedia';
import { formatPrice } from '../config/storeConfig';
import { StorefrontIcon } from './StorefrontIcon';

function ProductCard({ product, onAddToCart, onOpenQuickView, editorial = false, isFavorite = false, onToggleFavorite }) {
  const [failedImage, setFailedImage] = useState(null);
  const { name, category_name: category, price } = product;
  const imageUrl = productMainPhoto(product);
  const size = !editorial && name?.match(/\d+(?:[.,]\d+)?\s*(ml|g)\b/i)?.[0];

  return (
    <article className="store-card">
      {onToggleFavorite && <button type="button" className="store-favorite-toggle" aria-pressed={isFavorite} aria-label={`${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}: ${name}`} onClick={() => onToggleFavorite(product.id)}><StorefrontIcon name="heart" /></button>}
      <button
        className="store-card-photo"
        type="button"
        aria-label={`Ver detalhes de ${name}`}
        onClick={() => onOpenQuickView(product)}
      >
        {imageUrl && imageUrl !== failedImage ? (
          <img src={imageUrl} alt="" loading="lazy" decoding="async" onError={() => setFailedImage(imageUrl)} />
        ) : (
          <span>Foto indisponível</span>
        )}
      </button>
      <div className="store-card-content">
        {(category || size) && (
          <p className="store-card-meta">
            {[category, size && size.replace(/\s*(ml|g)$/i, ' $1')].filter(Boolean).join(' · ')}
          </p>
        )}
        <h3>{name}</h3>
        <div className="store-card-actions">
          <p className="store-card-price">{price != null ? formatPrice(price) : 'Preço indisponível'}</p>
          <button
            type="button"
            className="store-primary"
            aria-label={`Adicionar ${name} ao pedido`}
            onClick={() => onAddToCart(product)}
          >
            {editorial && <StorefrontIcon name="cart" />}
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
