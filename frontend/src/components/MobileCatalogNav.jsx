import { useEffect, useState } from 'react';
import { StorefrontIcon } from './StorefrontIcon';

export default function MobileCatalogNav({ onHome, onCatalog, onFavorites, onOrder, onSearch, onFilters, catalogActive, favoritesOnly, favoriteCount, cartCount, hidden }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 480);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  if (hidden) return null;
  return <>
    {scrolled && <div className="mobile-catalog-tools">
      {catalogActive && <button type="button" onClick={onFilters}>Filtros</button>}
      <button type="button" aria-label="Voltar ao topo" onClick={() => window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}>↑</button>
    </div>}
    <nav className="mobile-catalog-nav" aria-label="Atalhos da loja">
      <button type="button" onClick={onHome} aria-current={!catalogActive && !favoritesOnly ? 'page':undefined}><StorefrontIcon name="home"/>Início</button>
      <button type="button" onClick={onCatalog} aria-current={catalogActive&&!favoritesOnly?'page':undefined}><StorefrontIcon name="grid"/>Catálogo</button>
      <button type="button" onClick={onSearch}><StorefrontIcon name="search"/>Buscar</button>
      <button type="button" onClick={onFavorites} aria-current={favoritesOnly?'page':undefined} aria-label={'Favoritos ('+favoriteCount+')'}><StorefrontIcon name="heart"/>Favoritos</button>
      <button type="button" data-order-motion-target="" onClick={onOrder} aria-label={'Pedido ('+cartCount+')'}><StorefrontIcon name="bag"/>Pedido{cartCount>0&&<small aria-hidden="true">{cartCount > 99 ? '99+' : cartCount}</small>}</button>
    </nav>
  </>;
}
