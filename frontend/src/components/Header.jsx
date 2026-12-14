import { StorefrontWordmark } from './StorefrontHome';
import { StorefrontIcon } from './StorefrontIcon';

function Header({
  searchTerm,
  searchSuggestions = [],
  setSearchTerm,
  cartCount,
  favoriteCount = 0,
  onOpenFavorites,
  onOpenOrderDrawer,
  onOpenAssistant,
  onOpenAdmin,
  storeName,
  currentUser,
  customerAccountsEnabled = false,
  canOpenAdmin = false,
  onOpenAuth,
  onLogout,
  theme,
  onToggleTheme,
  onNavigateHome,
  onExploreCatalog,
  storefrontNavigation,
}) {
  return (
    <header className="store-header">
      <div className="store-header-inner">
        <button className="store-brand" type="button" onClick={onNavigateHome}>
          {storefrontNavigation ? <StorefrontWordmark storeName={storeName} /> : storeName}
          <span className="store-sr-only">, início</span>
        </button>
        <nav className="store-nav" aria-label="Navegação da loja">
          {storefrontNavigation || (
            <>
              <button type="button" onClick={onExploreCatalog}>Catálogo</button>
              <button type="button" onClick={onOpenAssistant}>Assistente</button>
            </>
          )}
        </nav>
        <form className="store-search" role="search" onSubmit={(event) => {
          event.preventDefault();
          onExploreCatalog();
        }}>
          {storefrontNavigation && <StorefrontIcon name="search" />}
          <label className="store-sr-only" htmlFor="store-search-input">Buscar produtos</label>
          <input
            id="store-search-input"
            type="search"
            list={searchSuggestions.length > 0 ? "store-search-suggestions" : undefined}
            placeholder={storefrontNavigation ? "Buscar produtos, categorias…" : "Buscar produtos"}
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          {searchSuggestions.length > 0 && (
            <datalist id="store-search-suggestions">
              {searchSuggestions.map((name) => <option key={name} value={name} />)}
            </datalist>
          )}
          {searchTerm && (
            <button type="button" onClick={() => setSearchTerm('')} aria-label="Limpar busca">×</button>
          )}
        </form>
        <div className="store-header-actions">
          <button
            type="button"
            className="store-theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            <StorefrontIcon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          {(customerAccountsEnabled || currentUser?.role === 'admin') && (currentUser ? (
            <details className="store-account">
              <summary>
                {storefrontNavigation && <StorefrontIcon name="user" />}
                Conta
              </summary>
              <div className="store-account-menu">
                {canOpenAdmin && <button type="button" onClick={onOpenAdmin}>Painel administrativo</button>}
                <button type="button" onClick={onLogout}>Sair</button>
              </div>
            </details>
          ) : (
            <button type="button" onClick={onOpenAuth}>
              {storefrontNavigation && <StorefrontIcon name="user" />}
              Conta
            </button>
          ))}
          {onOpenFavorites && <button type="button" onClick={onOpenFavorites} aria-label={`Meus favoritos (${favoriteCount})`}><StorefrontIcon name="heart" /><span>Favoritos ({favoriteCount})</span></button>}
          <button
            type="button"
            className="store-primary"
            data-order-motion-target=""
            onClick={onOpenOrderDrawer}
            aria-label={`Abrir pedido com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
          >
            {storefrontNavigation ? (
              <><StorefrontIcon name="bag" /><span>Pedido ({cartCount})</span></>
            ) : <>Pedido <span aria-hidden="true">({cartCount})</span></>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
