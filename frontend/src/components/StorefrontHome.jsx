import { useState, useEffect, useRef, useMemo } from 'react';
import CategoryFilter from './CategoryFilter';
import CatalogPhoto from './CatalogPhoto';
import { useScrollReveal } from '../config/scrollReveal';
import HeroSection from './HeroSection';
import { useShelfArc } from '../config/useShelfArc';
import ProductCard from './ProductCard';
import { productMainPhoto } from '../config/productMedia';
import { StorefrontIcon, StorefrontMark } from './StorefrontIcon';

const categoryDesign = {
  'cuidados-pessoais': { label: 'Cuidados Pessoais', icon: 'care', order: 2 },
  'perfumes-masculinos': { label: 'Perfumes Masculinos', icon: 'perfume', order: 0 },
  'perfumes-femininos': { label: 'Perfumes Femininos', icon: 'leaf', order: 1 },
  'oleos-e-hidratantes': { label: 'Óleos e Hidratantes', icon: 'drop', order: 2 },
  'massagem-alivio': { label: 'Massagem e Alívio', icon: 'wellness', order: 3 },
  'saude-cafes': { label: 'Saúde & Cafés', icon: 'coffee', order: 4 },
};

function categoryDetails(category) {
  return categoryDesign[category.slug] || { label: category.name, icon: 'leaf', order: 5 };
}

export function StorefrontWordmark({ storeName }) {
  const [brand, tagline] = (storeName || 'FRANCISCO').split(/\s+[-–—]\s+/, 2);

  return (
    <span className="francisco-wordmark">
      <StorefrontMark />
      <span className="francisco-wordmark-name">{brand}</span>
      {tagline && <span className="francisco-wordmark-tagline">{tagline}</span>}
    </span>
  );
}

export function StorefrontNavigation({ categories, isLoading, catalogActive, onCategory, onHome, onExplore }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOutside = event => {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuRef.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);
  const sorted = [...categories].sort((a, b) => categoryDetails(a).order - categoryDetails(b).order);
  const groups = [
    { title: 'Perfumaria', items: sorted.filter(c => c.slug?.startsWith('perfumes-')) },
    { title: 'Cuidados e bem-estar', items: sorted.filter(c => !c.slug?.startsWith('perfumes-') && c.slug !== 'saude-cafes') },
    { title: 'Saúde e cafés', items: sorted.filter(c => c.slug === 'saude-cafes') },
  ].filter(group => group.items.length);
  const select = id => { setMenuOpen(false); onCategory(id); };
  const explore = () => { setMenuOpen(false); onExplore(); };
  return (
    <>
      <button type="button" aria-current={catalogActive ? undefined : 'page'} onClick={() => { setMenuOpen(false); onHome(); }}>Início</button>
      <div className="francisco-mega" ref={menuRef}>
        <button type="button" className="francisco-mega-trigger" aria-expanded={menuOpen} aria-controls="francisco-category-menu" onClick={() => setMenuOpen(value => !value)}>Categorias <span className="category-chevron" aria-hidden="true" /></button>
        {menuOpen && <div id="francisco-category-menu" className="francisco-mega-panel">
          {groups.map(group => <section key={group.title}>
            <h3>{group.title}</h3>
            {group.items.map(category => <button type="button" key={category.id} onClick={() => select(category.id)}>{categoryDetails(category).label}</button>)}
          </section>)}
          {!groups.length && <p>{isLoading ? 'Carregando categorias…' : 'Categorias indisponíveis no momento.'}</p>}
          <button className="francisco-mega-all" type="button" onClick={explore}>Ver todos os produtos →</button>
        </div>}
      </div>
      <button type="button" aria-current={catalogActive ? 'page' : undefined} onClick={explore}>Catálogo completo</button>
    </>
  );
}

// Para as vitrines, basta encontrar quatro fotos distintas; evita percorrer todo o catálogo.
function firstDistinctPhotos(products) {
  const photos = new Set();
  for (const product of products) {
    const url = productMainPhoto(product);
    if (typeof url === 'string' && url.trim()) photos.add(url);
    if (photos.size === 4) break;
  }
  return [...photos];
}

function CategoryArtwork({ images, icon }) {
  const [failed, setFailed] = useState([]);
  const photo = images.find(url => !failed.includes(url));
  return (
    <span className="francisco-category-artwork" aria-hidden="true">
      {photo ? <CatalogPhoto key={photo} src={photo} onError={() => setFailed(previous => [...previous, photo])} /> : <StorefrontIcon name={icon} />}
    </span>
  );
}

function InstitutionalBand() {
  return (
      <section className="francisco-institutional" data-scroll-reveal="editorial" aria-label="Sobre a loja">
        <div className="francisco-shell">
          <div><StorefrontMark /><h2>Revenda Oficial<br />Atlântica Natural</h2></div>
          <div><StorefrontIcon name="shield" /><p>Produtos da<br />Atlântica Natural</p></div>
          <div><StorefrontIcon name="leaf" /><p>Bem-Estar e<br />Cuidado Pessoal</p></div>
          <div><StorefrontIcon name="support" /><p>Atendimento<br />Personalizado</p></div>
        </div>
      </section>
  );
}

function StorefrontFooter({ categories, storeName, onHome, onExplore, onOpenAssistant, onOpenAdmin, onCategory, whatsappHref }) {
  return (
    <>
      <footer className="francisco-footer">
        <div className="francisco-shell francisco-footer-grid">
          <div className="francisco-footer-brand">
            <StorefrontWordmark storeName={storeName} />
            <p>Fragrâncias, bem-estar e cuidados pessoais com produtos selecionados da Atlântica Natural.</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <h2>Navegação</h2>
            <button type="button" onClick={onHome}>Início</button>
            <button type="button" onClick={onExplore}>Catálogo</button>
            <button type="button" onClick={onOpenAssistant}>Assistente</button>
          </nav>
          {categories.length > 0 && (
            <nav aria-label="Categorias do rodapé">
              <h2>Categorias</h2>
              {categories.map((category) => (
                <button type="button" key={category.id} onClick={() => onCategory(category.id)}>
                  {categoryDetails(category).label}
                </button>
              ))}
            </nav>
          )}
          <div>
            <h2>Atendimento</h2>
            {whatsappHref ? (
              <a className="francisco-contact" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <StorefrontIcon name="message" /> WhatsApp do Revendedor
              </a>
            ) : <p>WhatsApp do revendedor ainda não configurado.</p>}
            <button type="button" onClick={onOpenAdmin}>Área administrativa</button>
          </div>
          <div className="francisco-footer-partner">
            <p>Revenda Oficial</p>
            <StorefrontIcon name="care" />
            <span>Atlântica<br />Natural</span>
          </div>
        </div>
        <nav className="francisco-shell francisco-privacy-footer" aria-label="Privacidade e condições de uso">
          <a href="/privacidade">Política de Privacidade</a>
          <a href="/termos">Termos de Uso</a>
          <a href="/meus-dados">Meus dados pessoais</a>
        </nav>
      </footer>
    </>
  );
}

const PAGE_SIZE = 16;
const nameOrder = new Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true });

function perfumeVolume(product) {
  if (!/^Perfumes (Femininos|Masculinos)$/i.test(product.category_name || '')) return '';
  return /(?:^|[^\d.,])(15|100)\s*ml\b/i.exec(product.name)?.[1] || '';
}

function perfumeName(product) {
  return product.name.toLocaleLowerCase('pt-BR')
    .replace(/^(?:fragrância|perfume)\s+/, '')
    .replace(/\s*\(?\d+\s*ml\)?\s*$/, '')
    .trim();
}

function withStorefrontPhoto(products) {
  return products.filter(product => Number(product.is_active ?? 1) === 1 && productMainPhoto(product)?.trim());
}

function CatalogGrid({ products, onAddToCart, onOpenQuickView, progressively, favoriteIds, onToggleFavorite }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  return (
    <>
      <div className="store-grid">
        {(progressively ? products.slice(0, limit) : products).map((product) => (
          <ProductCard editorial isFavorite={favoriteIds?.includes(String(product.id))} onToggleFavorite={onToggleFavorite} key={product.id} product={product} onAddToCart={onAddToCart} onOpenQuickView={onOpenQuickView} />
        ))}
      </div>
      {progressively && <p className="catalog-loaded-count" role="status">Exibindo {Math.min(limit, products.length)} de {products.length} produtos</p>}
      {progressively && products.length > limit && (
        <button type="button" className="francisco-text-action catalog-more" onClick={() => setLimit((value) => value + PAGE_SIZE)}>
          Mostrar mais produtos ({Math.min(PAGE_SIZE, products.length - limit)})
        </button>
      )}
    </>
  );
}

function EditorialCampaign({ variant, kicker, title, description, products, action, onExplore }) {
  const [failed, setFailed] = useState([]);
  const visible = products.filter(product => !failed.includes(String(product.id))).slice(0, 3);
  if (!visible.length) return null;
  return <section className={`francisco-campaign campaign-${variant}`} aria-label={title}>
    <div className="francisco-campaign-copy" data-scroll-reveal="editorial">
      <p className="francisco-shelf-kicker">{kicker}</p>
      <h2>{title}</h2>
      <p>{description}</p>
      <button type="button" className="francisco-campaign-action" onClick={onExplore}>{action} <span aria-hidden="true">→</span></button>
    </div>
    <div className="francisco-campaign-scene" data-scroll-reveal="scene" aria-hidden="true">
      {visible.map(product => <div className="francisco-campaign-product" key={product.id}>
        <CatalogPhoto src={productMainPhoto(product)} onError={() => setFailed(previous => [...previous, String(product.id)])} />
      </div>)}
    </div>
  </section>;
}

function ProductShelf({ title, subtitle, products, favoriteIds, onToggleFavorite, onAddToCart, onOpenQuickView }) {
  const track = useRef(null);
  useShelfArc(track, products);
  const move = direction => {
    const element = track.current;
    const first = element?.firstElementChild;
    const next = first?.nextElementSibling;
    if (!next) return;
    element.scrollBy({
      left: direction * (next.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  if (!products.length) return null;
  return (
    <section className="francisco-shelf" aria-label={title}>
      <div className="francisco-shelf-heading" data-scroll-reveal="editorial">
        <div><h2>{title}</h2><p>{subtitle}</p></div>
      </div>
      <div className="francisco-shelf-controls">
        <button type="button" disabled={products.length < 2} aria-label={`Produtos anteriores: ${title}`} onClick={() => move(-1)}>‹</button>
        <button type="button" disabled={products.length < 2} aria-label={`Próximos produtos: ${title}`} onClick={() => move(1)}>›</button>
      </div>
      <div className="francisco-shelf-track francisco-shelf-arc" ref={track} tabIndex={0} aria-label={`Vitrine: ${title}`}>
        {products.slice(0, 12).map(product => <div className="francisco-shelf-slot" key={product.id}>
          <ProductCard editorial product={product} isFavorite={favoriteIds.includes(String(product.id))} onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart} onOpenQuickView={onOpenQuickView} />
        </div>)}
      </div>
    </section>
  );
}

function StorefrontHome({
  categories, allProducts, products, selectedFilterKey, onSelectFilterKey, onCategory,
  showFullCatalog, onExplore, onShowHighlights, onHome, catalogSectionRef, isLoading, error,
  onRetry, onResetFilters, onAddToCart, onOpenQuickView, onOpenAssistant, onOpenAdmin,
  storeName, whatsappHref, favoriteIds = [], onToggleFavorite, favoritesOnly = false,
}) {
  useScrollReveal(catalogSectionRef);
  const [volume, setVolume] = useState('');
  const [family, setFamily] = useState('');
  const [aroma, setAroma] = useState('');
  const aromaOptions = useMemo(() => [...new Set(products.flatMap(product => [product.olfactory_character, ...(Array.isArray(product.olfactory_notes) ? product.olfactory_notes : [])]).filter(Boolean))].sort(nameOrder.compare), [products]);
  const [minimum, setMinimum] = useState('');
  const [maximum, setMaximum] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const perfumeFamilies = useMemo(() => [...new Set(products.map(product => (product.catalog_family || product.olfactory_family)).filter(Boolean))].sort(nameOrder.compare), [products]);
  const [sort, setSort] = useState('name');
  const sortedCategories = useMemo(() => [...categories].sort((a, b) => categoryDetails(a).order - categoryDetails(b).order), [categories]);
  const featured = useMemo(() => products.filter(product => Number(product.is_featured) === 1), [products]);
  const showingHighlights = !showFullCatalog;
  const [previousHighlights, setPreviousHighlights] = useState(showingHighlights);
  if (previousHighlights !== showingHighlights) {
    setPreviousHighlights(showingHighlights);
    if (showingHighlights) {
      setVolume(''); setFamily(''); setAroma(''); setMinimum(''); setMaximum(''); setSort('name');
    }
  }
  const highlights = useMemo(() => {
    const highlightPool = featured.length ? featured : products;
    const mensPerfume = highlightPool.find((product) => product.name === 'Zeus (15ml)');
    const byCategory = new Map();
    for (const product of [mensPerfume, ...highlightPool].filter(Boolean)) {
      if (!byCategory.has(String(product.category_id))) byCategory.set(String(product.category_id), product);
    }
    return [...new Map([...byCategory.values(), ...highlightPool].map((product) => [product.id, product])).values()].slice(0, 4);
  }, [featured, products]);
  const productsByCategory = useMemo(() => {
    const groups = new Map();
    for (const product of allProducts) {
      const key = String(product.category_id);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(product);
    }
    return groups;
  }, [allProducts]);
  const categoryProducts = id => productsByCategory.get(String(id)) || [];
  const perfumeVitrines = useMemo(() => {
    if (!showingHighlights) return null;
    const categories = sortedCategories.filter(category => category.slug?.startsWith('perfumes-'));
    const usedNames = new Set(['rouge', ...highlights.map(perfumeName)]);
    const usedPhotos = new Set(highlights.map(productMainPhoto));
    const collections = categories.map(category => withStorefrontPhoto(productsByCategory.get(String(category.id)) || []));
    const take = (candidates, distinctPhoto = true) => {
      const product = candidates.find(item => !usedNames.has(perfumeName(item)) && (!distinctPhoto || !usedPhotos.has(productMainPhoto(item))));
      if (product) {
        usedNames.add(perfumeName(product));
        usedPhotos.add(productMainPhoto(product));
      }
      return product;
    };
    const thumbnails = categories.map((category, index) => {
      const candidates = collections[index];
      const rose = candidates.find(product => productMainPhoto(product) === '/images/521-vip-rose-15ml.webp');
      return take(category.slug === 'perfumes-femininos' && rose ? [rose, ...candidates] : candidates);
    });
    const fullSize = collections.map(collection => collection.filter(product => perfumeVolume(product) === '100'));
    const covers = collections.map((collection, index) => take([...fullSize[index], ...collection]));
    const alternate = (groups, limit, distinctPhoto = true) => {
      const selection = [];
      while (selection.length < limit) {
        const previousCount = selection.length;
        for (const group of groups) {
          const product = take(group, distinctPhoto);
          if (product) selection.push(product);
          if (selection.length === limit) break;
        }
        if (previousCount === selection.length) break;
      }
      return selection;
    };
    const campaign = alternate(fullSize, 3);
    const shelf = alternate(collections, 12);
    // Em catálogos pequenos, uma foto compartilhada ainda pode representar perfumes diferentes.
    if (shelf.length < 2) shelf.push(...alternate(collections, 12 - shelf.length, false));
    return {
      thumbnails: new Map(categories.map((category, index) => [category.id, thumbnails[index]])),
      covers: new Map(categories.map((category, index) => [category.id, covers[index]])),
      campaign,
      shelf,
    };
  }, [showingHighlights, sortedCategories, productsByCategory, highlights]);
  const shelfSelection = () => {
    const highlighted = new Set(highlights.map(product => String(product.id)));
    const groups = sortedCategories.filter(category => !category.slug?.startsWith('perfumes-'))
      .map(category => categoryProducts(category.id).filter(product => !highlighted.has(String(product.id))));
    const selection = [];
    for (let index = 0; selection.length < 12 && groups.some(group => index < group.length); index++) {
      for (const group of groups) if (group[index] && selection.length < 12) selection.push(group[index]);
    }
    return selection;
  };
  const campaignProducts = () => {
    const groups = sortedCategories.filter(category => !category.slug?.startsWith('perfumes-'))
      .map(category => withStorefrontPhoto(categoryProducts(category.id)));
    const chosen = [];
    const photos = new Set();
    for (let i = 0; chosen.length < 6 && groups.some(group => i < group.length); i++) {
      for (const group of groups) {
        const product = group[i];
        if (!product || chosen.length >= 6 || photos.has(productMainPhoto(product))) continue;
        photos.add(productMainPhoto(product));
        chosen.push(product);
      }
    }
    return chosen;
  };
  const visibleProducts = useMemo(() => showingHighlights ? highlights : products
    .filter((product) => (!volume || perfumeVolume(product) === volume) && (!family || (product.catalog_family || product.olfactory_family) === family)
      && (!aroma || product.olfactory_character === aroma || (Array.isArray(product.olfactory_notes) && product.olfactory_notes.includes(aroma)))
      && (minimum === '' || Number(product.price) >= Number(minimum))
      && (maximum === '' || Number(product.price) <= Number(maximum)))
    .sort((a, b) => {
      const byName = nameOrder.compare(a.name, b.name);
      if (sort === 'lowest') return Number(a.price) - Number(b.price) || byName;
      if (sort === 'highest') return Number(b.price) - Number(a.price) || byName;
      return byName;
    }), [showingHighlights, highlights, products, volume, family, aroma, minimum, maximum, sort]);
  const clearLocalFilters = () => {
    setVolume('');
    setFamily('');
    setAroma('');
    setMinimum('');
    setMaximum('');
    setSort('name');
  };
  const openEditorialCategory = id => {
    clearLocalFilters();
    onCategory(id);
  };
  const openEditorialCatalog = () => {
    clearLocalFilters();
    onExplore();
  };
  const clear = () => {
    setVolume('');
    setFamily('');
    setAroma('');
    setSort('name');
    setMinimum('');
    setMaximum('');
    onResetFilters();
  };

  return (
    <>
      {showingHighlights && <HeroSection onExploreClick={onExplore} onOpenAssistant={onOpenAssistant} />}
      <main className="francisco-catalog francisco-shell" ref={catalogSectionRef} tabIndex={-1} aria-labelledby="store-catalog-title">
        {showingHighlights && !sortedCategories.length && isLoading && (
          <div className="francisco-category-tiles" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => <span className="francisco-category-placeholder" key={index} />)}
          </div>
        )}
        {showingHighlights && sortedCategories.length > 0 && (
          <nav className="francisco-category-tiles" aria-label="Explore por categoria">
            {sortedCategories.map((category) => {
              const { label, icon } = categoryDetails(category);
              const thumbnail = perfumeVitrines?.thumbnails.get(category.id);
              const images = category.slug?.startsWith('perfumes-')
                ? (thumbnail ? [productMainPhoto(thumbnail)] : [])
                : firstDistinctPhotos(categoryProducts(category.id));
              return (
                <button
                  key={category.id}
                  data-scroll-reveal="card"
                  type="button"
                  aria-pressed={selectedFilterKey === `cat-${category.id}`}
                  onClick={() => onCategory(category.id)}
                >
                  <CategoryArtwork images={images} icon={icon} />
                  <span className="francisco-category-label">{label}</span>
                </button>
              );
            })}
          </nav>
        )}
        {showingHighlights && <InstitutionalBand />}
        <div className={showingHighlights ? "store-highlights" : undefined}>
        <div className={showFullCatalog ? `catalog-masthead${favoritesOnly ? ' catalog-favorites' : ''}` : "francisco-catalog-heading"}>
          <h2 id="store-catalog-title">{showingHighlights ? 'Destaques do catálogo' : favoritesOnly ? 'Meus favoritos' : 'Nossos Produtos'}</h2>
          {showFullCatalog && <p>{favoritesOnly ? 'Reúna aqui os produtos que você deseja conhecer melhor ou comprar depois.' : 'Explore nossas fragrâncias, cuidados pessoais e produtos de bem-estar.'}</p>}
          <button type="button" className="francisco-text-action" onClick={showFullCatalog ? onShowHighlights : onExplore}>
            {showFullCatalog ? 'Voltar aos destaques' : 'Ver catálogo completo'} <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className={showFullCatalog ? "catalog-layout" : undefined}>
        {showFullCatalog && (
          <aside className="catalog-sidebar" aria-label="Filtros do catálogo">
            <button type="button" className="catalog-filter-toggle" aria-controls="catalog-filters" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(!filtersOpen)}>Filtros</button>
            <div id="catalog-filters" className={filtersOpen ? "is-open" : undefined}>
            <h3>Categorias</h3>
            <CategoryFilter categories={sortedCategories} selectedFilterKey={selectedFilterKey} onSelectFilterKey={onSelectFilterKey} />
            <div className="catalog-tools">
              <label>Volume do perfume
                <select value={volume} onChange={(event) => setVolume(event.target.value)}>
                  <option value="">Todos</option><option value="15">15 ml</option><option value="100">100 ml</option>
                </select>
              </label>
              {(perfumeFamilies.length > 0 || family) && (
                <label>Família olfativa
                  <select value={family} onChange={(event) => setFamily(event.target.value)}>
                    <option value="">Todas</option>
                    {[...new Set([family, ...perfumeFamilies].filter(Boolean))].map((name) => <option key={name}>{name}</option>)}
                  </select>
                </label>
              )}
              {(aromaOptions.length > 0 || aroma) && (
                <label>Perfil aromático ou nota
                  <select value={aroma} onChange={(event) => setAroma(event.target.value)}>
                    <option value="">Todos</option>
                    {[...new Set([aroma, ...aromaOptions].filter(Boolean))].map(value => <option key={value}>{value}</option>)}
                  </select>
                </label>
              )}
              <fieldset className="catalog-price-range">
                <legend>Faixa de preço</legend>
                <label>Mínimo (R$)<input type="number" min="0" step="0.01" value={minimum} onChange={(event) => setMinimum(event.target.value)} /></label>
                <label>Máximo (R$)<input type="number" min="0" step="0.01" value={maximum} onChange={(event) => setMaximum(event.target.value)} /></label>
              </fieldset>
              <button className="francisco-text-action" type="button" onClick={clear}>Limpar filtros</button>
            </div>
            </div>
          </aside>
        )}
        <section aria-label="Produtos" aria-busy={isLoading}>
          {showFullCatalog && <div className="catalog-results-bar">
              {!isLoading && !error && <p className="francisco-count" role="status">{visibleProducts.length} {visibleProducts.length === 1 ? "produto encontrado" : "produtos encontrados"}</p>}
              <label>Ordenar por
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="name">Nome (A–Z)</option><option value="lowest">Menor preço</option><option value="highest">Maior preço</option>
                </select>
              </label>
            </div>}
          {isLoading && (
            <>
              <p className="store-sr-only" role="status">Carregando produtos…</p>
              <div className="store-grid" aria-hidden="true">
                {Array.from({ length: 4 }, (_, index) => (
                  <div className="store-card" key={index}>
                    <div className="store-loading-photo" />
                    <div className="store-loading-line" />
                    <div className="store-loading-line" />
                  </div>
                ))}
              </div>
            </>
          )}
          {!isLoading && error && (
            <div className="store-state">
              <h3 role="alert">Não foi possível carregar o catálogo</h3>
              <p>{error}</p>
              <button type="button" className="store-primary" onClick={onRetry}>Tentar novamente</button>
            </div>
          )}
          {!isLoading && !error && (visibleProducts.length > 0 ? (
            <CatalogGrid
              key={JSON.stringify([showFullCatalog, sort, volume, family, aroma, selectedFilterKey, minimum, maximum, favoritesOnly])}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
              products={visibleProducts}
              progressively={showFullCatalog}
              onAddToCart={onAddToCart}
              onOpenQuickView={onOpenQuickView}
            />
          ) : (
            <div className="store-state">
              <h3>{favoritesOnly ? 'Nenhum favorito encontrado' : 'Nenhum produto encontrado'}</h3>
              <p>Experimente outro termo ou categoria.</p>
              {showFullCatalog && <button type="button" className="store-primary" onClick={clear}>Limpar busca e filtros</button>}
            </div>
          ))}
        </section>
        </div>
        </div>
        {showingHighlights && !isLoading && !error && (
          <>
            <section className="francisco-editorial" aria-label="Universo das fragrâncias">
              <div className="francisco-shelf-heading" data-scroll-reveal="editorial"><div><p className="francisco-shelf-kicker">Perfumaria</p><h2>Universo das fragrâncias</h2><p>Descubra a fragrância que combina com você.</p></div></div>
              <div className="francisco-editorial-grid">
                {sortedCategories.filter(category => category.slug?.startsWith('perfumes-')).map(category => {
                  const cover = perfumeVitrines.covers.get(category.id);
                  const photos = cover ? [productMainPhoto(cover)] : [];
                  const feminine = category.slug === 'perfumes-femininos';
                  return <button type="button" data-scroll-reveal="tile" className={`francisco-editorial-tile ${feminine ? 'collection-feminine' : 'collection-masculine'}`} key={category.id} onClick={() => openEditorialCategory(category.id)}>
                    <span className="collection-copy"><em>Linha Bortoletto</em><strong>{categoryDetails(category).label}</strong><small>Explorar coleção →</small></span>
                    <CategoryArtwork images={photos} icon="perfume" />
                  </button>;
                })}
              </div>
            </section>
            <EditorialCampaign variant="perfumery" kicker="Coleção de 100 ml" title="Fragrâncias que deixam sua assinatura." description="Descubra a perfumaria Bortoletto e encontre a fragrância que expressa sua personalidade." products={perfumeVitrines.campaign} action="Explorar perfumes de 100 ml" onExplore={() => { clearLocalFilters(); setVolume('100'); onExplore(); }} />
            <ProductShelf title="Descubra novas fragrâncias" subtitle="Uma seleção de perfumes femininos e masculinos."
              products={perfumeVitrines.shelf}
              favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart} onOpenQuickView={onOpenQuickView} />
            <EditorialCampaign variant="wellness" kicker="Cuidado no cotidiano" title="Seu momento de bem-estar." description="Conheça os produtos de cuidados pessoais e bem-estar disponíveis no nosso catálogo." products={campaignProducts()} action="Explorar cuidados pessoais" onExplore={() => { const category = sortedCategories.find(item => item.slug === 'cuidados-pessoais'); if (category) openEditorialCategory(category.id); else openEditorialCatalog(); }} />
            <ProductShelf title="Bem-estar e cuidados pessoais" subtitle="Produtos para diferentes momentos do seu dia."
              products={shelfSelection()}
              favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart} onOpenQuickView={onOpenQuickView} />
            <section className="francisco-discovery" data-scroll-reveal="editorial">
              <div><p className="francisco-shelf-kicker">Atendimento personalizado</p><h2>Encontre sua próxima fragrância</h2><p>Explore o catálogo de acordo com suas preferências e descubra produtos que combinam com você.</p></div>
              <button type="button" className="store-primary" onClick={onOpenAssistant}>Abrir assistente de produtos</button>
            </section>
          </>
        )}
      </main>
      <StorefrontFooter
        categories={sortedCategories}
        storeName={storeName}
        onHome={onHome}
        onExplore={onExplore}
        onOpenAssistant={onOpenAssistant}
        onOpenAdmin={onOpenAdmin}
        onCategory={onCategory}
        whatsappHref={whatsappHref}
      />
    </>
  );
}

export default StorefrontHome;
