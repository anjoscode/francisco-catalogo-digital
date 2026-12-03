import './StorefrontPreview.css';
import CategoryFilter from './CategoryFilter';
import ProductCard from './ProductCard';

function StorefrontPreview({
  catalogSectionRef,
  onExplore,
  onExit,
  onRetry,
  categories,
  selectedFilterKey,
  onSelectFilterKey,
  products,
  isLoading,
  error,
  onAddToCart,
  onOpenQuickView,
}) {
  const product = products[0];
  const countLabel = products.length === 1 ? '1 produto' : `${products.length} produtos`;

  return (
    <>
      <section className="preview-editorial" aria-labelledby="preview-editorial-title">
        <h1 id="preview-editorial-title">Fragrâncias e<br /><em>cuidado pessoal.</em></h1>
        <div className="preview-editorial-action">
          <button type="button" onClick={onExplore}>
            Explorar catálogo <span aria-hidden="true">↓</span>
          </button>
        </div>
      </section>

      <main className="preview-selection" ref={catalogSectionRef} tabIndex={-1} aria-labelledby="preview-selection-title">
        <div className="preview-selection-heading">
          <h2 id="preview-selection-title">Catálogo</h2>
          <button type="button" onClick={onExit}>Ver catálogo completo <span aria-hidden="true">↗</span></button>
        </div>
        <CategoryFilter
          categories={categories}
          selectedFilterKey={selectedFilterKey}
          onSelectFilterKey={onSelectFilterKey}
        />

        <div className="preview-results" aria-busy={isLoading}>
          <p className="preview-result-count" role="status">
            {isLoading ? 'Carregando produtos…' : !error && (
              <>{countLabel}{product && ' · 1 cartão em prévia'}</>
            )}
          </p>
          {error && !isLoading && (
            <div>
              <p role="alert">Não foi possível carregar o catálogo.</p>
              <button className="preview-retry" type="button" onClick={onRetry}>Tentar novamente</button>
            </div>
          )}
          {!isLoading && !error && product && (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onOpenQuickView={onOpenQuickView}
            />
          )}
          {!isLoading && !error && !product && <p>Experimente outro termo ou categoria.</p>}
        </div>
      </main>
    </>
  );
}

export default StorefrontPreview;
