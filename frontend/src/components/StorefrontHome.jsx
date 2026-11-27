import CategoryFilter from './CategoryFilter';
import HeroSection from './HeroSection';
import ProductCard from './ProductCard';
import { StorefrontIcon, StorefrontMark } from './StorefrontIcon';

const categoryDesign = {
  'perfumes-masculinos': { label: 'Perfumes Masculinos', icon: 'perfume', order: 0 },
  'perfumes-femininos': { label: 'Perfumes Femininos', icon: 'leaf', order: 1 },
  'oleos-e-hidratantes': { label: 'Bem-Estar e Cuidados', icon: 'care', order: 2 },
  'massagem-alivio': { label: 'Massagem e Alívio', icon: 'wellness', order: 3 },
  'saude-cafes': { label: 'Saúde & Cafés', icon: 'coffee', order: 4 },
};

function categoryDetails(category) {
  return categoryDesign[category.slug] || { label: category.name, icon: 'leaf', order: 5 };
}

export function StorefrontWordmark({ storeName }) {
  const [brand, tagline] = (storeName || 'FRANCISCO').split(/\s+[–—]\s+/, 2);

  return (
    <span className="francisco-wordmark">
      <StorefrontMark />
      <span className="francisco-wordmark-name">{brand}</span>
      {tagline && <span className="francisco-wordmark-tagline">{tagline}</span>}
    </span>
  );
}

export function StorefrontNavigation({ categories, onCategory, onHome, onExplore }) {
  const perfumes = categories.filter((category) => category.slug?.startsWith('perfumes-'));
  const wellness = categories.find((category) => category.slug === 'massagem-alivio');
  const care = categories.find((category) => category.slug === 'oleos-e-hidratantes');
  const coffee = categories.find((category) => category.slug === 'saude-cafes');

  return (
    <>
      <button type="button" className="francisco-nav-home" onClick={onHome}>Início</button>
      {perfumes.length > 0 && (
        <details className="francisco-nav-menu">
          <summary>Perfumes</summary>
          <div>
            {perfumes.map((category) => (
              <button type="button" key={category.id} onClick={(event) => {
                event.currentTarget.closest('details').open = false;
                onCategory(category.id);
              }}>{category.name}</button>
            ))}
          </div>
        </details>
      )}
      {wellness && <button type="button" onClick={() => onCategory(wellness.id)}>Bem-Estar</button>}
      {care && <button type="button" onClick={() => onCategory(care.id)}>Cuidados Pessoais</button>}
      {coffee && <button type="button" onClick={() => onCategory(coffee.id)}>Saúde & Cafés</button>}
      <button type="button" onClick={onExplore}>Catálogo</button>
    </>
  );
}

function StorefrontFooter({ categories, storeName, onHome, onExplore, onOpenAssistant, onOpenAdmin, onCategory, whatsappHref }) {
  return (
    <>
      <section className="francisco-institutional" aria-label="Sobre a loja">
        <div className="francisco-shell">
          <div><StorefrontMark /><h2>Revenda Oficial<br />Atlântica Natural</h2></div>
          <div><StorefrontIcon name="shield" /><p>Produtos da<br />Atlântica Natural</p></div>
          <div><StorefrontIcon name="leaf" /><p>Bem-Estar e<br />Cuidado Pessoal</p></div>
          <div><StorefrontIcon name="support" /><p>Atendimento<br />Personalizado</p></div>
        </div>
      </section>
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
                <StorefrontIcon name="message" /> Fale pelo WhatsApp
              </a>
            ) : <p>WhatsApp da loja ainda não configurado.</p>}
            <button type="button" onClick={onOpenAdmin}>Área administrativa</button>
          </div>
          <div className="francisco-footer-partner">
            <p>Revenda Oficial</p>
            <StorefrontIcon name="care" />
            <span>Atlântica<br />Natural</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function StorefrontHome({
  categories, allProducts, products, selectedFilterKey, onSelectFilterKey, onCategory,
  showFullCatalog, onExplore, onShowHighlights, onHome, catalogSectionRef, isLoading, error,
  onRetry, onResetFilters, onAddToCart, onOpenQuickView, onOpenAssistant, onOpenAdmin,
  storeName, whatsappHref,
}) {
  const sortedCategories = [...categories].sort((a, b) => categoryDetails(a).order - categoryDetails(b).order);
  const featured = products.filter((product) => Number(product.is_featured) === 1);
  const showingHighlights = !showFullCatalog && featured.length > 0;
  const referencePerfumes = ['Zeus (15ml)', 'Fortune (15ml)', 'Phakar Black (15ml)'];
  const preferred = referencePerfumes.map((name) => featured.find((product) => product.name === name));
  const women = categories.find((category) => category.slug === 'perfumes-femininos');
  const feminineHighlight = featured.find((product) => String(product.category_id) === String(women?.id));
  const highlights = Array.from(new Map(
    [...preferred, feminineHighlight, ...featured].filter(Boolean).map((product) => [product.id, product])
  ).values()).slice(0, 4);
  const visibleProducts = showingHighlights ? highlights : products;

  return (
    <>
      <HeroSection onExploreClick={onExplore} onOpenAssistant={onOpenAssistant} />
      <main className="francisco-catalog francisco-shell" ref={catalogSectionRef} tabIndex={-1} aria-labelledby="store-catalog-title">
        {sortedCategories.length > 0 && (
          <nav className="francisco-category-tiles" aria-label="Explore por categoria">
            {sortedCategories.map((category) => {
              const { label, icon } = categoryDetails(category);
              const image = allProducts.find((product) => String(product.category_id) === String(category.id) && product.image_url);
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selectedFilterKey === `cat-${category.id}`}
                  onClick={() => onCategory(category.id)}
                >
                  {image && <img src={image.image_url} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} />}
                  <span className="francisco-category-label"><StorefrontIcon name={icon} /><span>{label}</span></span>
                </button>
              );
            })}
          </nav>
        )}
        <div className="francisco-catalog-heading">
          <h2 id="store-catalog-title">{showingHighlights ? 'Destaques do Catálogo' : 'Catálogo'}</h2>
          <button type="button" className="francisco-text-action" onClick={showFullCatalog ? onShowHighlights : onExplore}>
            {showFullCatalog ? 'Voltar aos destaques' : 'Ver catálogo completo'} <span aria-hidden="true">→</span>
          </button>
        </div>
        {showFullCatalog && (
          <>
            <CategoryFilter categories={sortedCategories} selectedFilterKey={selectedFilterKey} onSelectFilterKey={onSelectFilterKey} />
            {!isLoading && !error && <p className="francisco-count" role="status">{products.length} {products.length === 1 ? 'produto' : 'produtos'}</p>}
          </>
        )}
        <section aria-label="Produtos" aria-busy={isLoading}>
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
            <div className="store-grid">
              {visibleProducts.map((product) => (
                <ProductCard editorial key={product.id} product={product} onAddToCart={onAddToCart} onOpenQuickView={onOpenQuickView} />
              ))}
            </div>
          ) : (
            <div className="store-state">
              <h3>Nenhum produto encontrado</h3>
              <p>Experimente outro termo ou categoria.</p>
              {showFullCatalog && <button type="button" className="store-primary" onClick={onResetFilters}>Limpar busca e filtros</button>}
            </div>
          ))}
        </section>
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
