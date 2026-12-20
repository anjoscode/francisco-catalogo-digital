// src/App.jsx
// Aplicação Principal: FRANCISCO - Produtos & Bem-Estar (Catálogo Digital & Painel Administrativo)
import React, { useState, useEffect, useRef, useMemo, useCallback, lazy, Suspense } from 'react';
import Header from './components/Header';
import useAdminSession from './useAdminSession';
import StorefrontHome, { StorefrontNavigation } from './components/StorefrontHome';
const StorefrontPreview = lazy(() => import('./components/StorefrontPreview'));
const ProductQuickView = lazy(() => import('./components/ProductQuickView'));
import MobileCatalogNav from './components/MobileCatalogNav';
const ProductAssistantModal = lazy(() => import('./components/ProductAssistantModal'));
const PrivacyPage = lazy(() => import('./components/PrivacyPage'));
const OrderDrawer = lazy(() => import('./components/OrderDrawer'));
const AuthModal = lazy(() => import('./components/AuthModal'));
import {
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsappLink,
  resolveWhatsappNumber,
} from './config/storeConfig';
import './App.css';
import './Storefront.css';
import './FranciscoHome.css';

const AdminPage = lazy(() => import('./components/AdminPage'));

import { API_BASE_URL } from './config/api';

/* ── ErrorBoundary para prevenção de telas em branco ─────────────────────── */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Capturado pelo ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-screen">
          <div className="error-boundary-card">
            <span className="error-boundary-icon">⚠️</span>
            <h2>Ocorreu uma instabilidade visual</h2>
            <p>
              O sistema detectou um erro inesperado na interface. Clique abaixo para restabelecer a navegação.
            </p>
            <div className="error-boundary-actions">
              <button
                type="button"
                className="btn-boundary-reset"
                onClick={() => {
                  window.location.href = '/';
                }}
              >
                Voltar ao Catálogo Principal
              </button>
              <button
                type="button"
                className="btn-boundary-reload"
                onClick={() => window.location.reload()}
              >
                Recarregar Página
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function readStoreRoute() {
  const { pathname } = window.location;
  if (pathname === '/admin' || pathname === '/admin/') return '/admin';
  const legal = pathname.replace(/\/$/, '');
  if (['/privacidade', '/termos', '/meus-dados'].includes(legal)) return legal;
  return pathname === '/previa' ? '/previa' : '/';
}

function normalizeSearch(value) {
  return String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function App() {
  const [lightMotion, setLightMotion] = useState(() => {
    try { return localStorage.getItem('francisco_light_motion') === 'true'; }
    catch { return false; }
  });

  useEffect(() => {
    try { localStorage.setItem('francisco_light_motion', String(lightMotion)); }
    catch { /* mantém a preferência durante a sessão */ }
  }, [lightMotion]);

  // ── Suporte a Dark / Light Mode (Tema Claro e Escuro) ───────────────────
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('francisco_theme');
      if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
      return 'light';
    } catch {
      return 'light';
    }
  });

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : 'only light';
    try { localStorage.setItem('francisco_theme', theme); } catch { /* preferência válida durante a sessão */ }
  }, [theme]);

  const [currentRoute, setCurrentRoute] = useState(readStoreRoute);
  const isPreview = currentRoute === '/previa';

  const navigateTo = useCallback((route) => {
    window.history.pushState({}, '', route);
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(readStoreRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [customerAccountsEnabled, setCustomerAccountsEnabled] = useState(null);
  const [commercialOrders, setCommercialOrders] = useState(null);
  // ── Estados de Autenticação ────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('francisco_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authToken, setAuthToken] = useState(() => {
    return localStorage.getItem('francisco_auth_token') || '';
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [adminSessionNotice, setAdminSessionNotice] = useState('');

  const clearAuthSession = useCallback(() => {
    localStorage.removeItem('francisco_auth_user');
    localStorage.removeItem('francisco_auth_token');
    setCurrentUser(null);
    setAuthToken('');
  }, []);

  const rejectAdminSession = useCallback((rejectedToken) => {
    if (localStorage.getItem('francisco_auth_token') !== rejectedToken) return;
    clearAuthSession();
    setAdminSessionNotice('Sua sessão administrativa expirou ou perdeu o acesso. Entre novamente.');
  }, [clearAuthSession]);

  useEffect(() => {
    const controller = new AbortController();
    const apply = data => {
      if (controller.signal.aborted) return;
      const commercial = data?.commercialOrders === true;
      const enabled = commercial && data?.customerAccounts === true;
      setCommercialOrders(commercial);
      setCustomerAccountsEnabled(enabled);
      if (!enabled) {
        try {
          const saved = JSON.parse(localStorage.getItem('francisco_auth_user') || 'null');
          if (saved?.role === 'client') clearAuthSession();
        } catch { /* dados locais inválidos não autorizam uma sessão */ }
      }
    };
    fetch(`${API_BASE_URL}/features`, {signal:controller.signal})
      .then(response => response.ok ? response.json() : null)
      .then(apply)
      .catch(() => apply(null));
    return () => controller.abort();
  }, [clearAuthSession]);

  const adminSession = useAdminSession(API_BASE_URL, currentUser, authToken, rejectAdminSession);

  // ── Feedback Toast Global ──────────────────────────────────────────────
  const [toast, setToast] = useState(null); // { message: string, type: 'success' | 'error' | 'info' }

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // ── Estados do Catálogo ────────────────────────────────────────────────
  const [allProducts, setAllProducts]             = useState([]);
  const [categories, setCategories]               = useState([]);
  const [selectedFilterKey, setSelectedFilterKey] = useState('all');
  const [showFullCatalog, setShowFullCatalog] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('francisco_favorites') || '[]');
      return Array.isArray(saved) ? [...new Set(saved.filter(id => typeof id === 'string' || typeof id === 'number').map(String))] : [];
    } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem('francisco_favorites', JSON.stringify(favoriteIds)); } catch {}
  }, [favoriteIds]);
  const toggleFavorite = (id) => {
    const key = String(id);
    setFavoriteIds(previous => previous.includes(key) ? previous.filter(value => value !== key) : [...previous, key]);
  };
  const [searchTerm, setSearchTerm]               = useState('');
  const [isLoading, setIsLoading]                 = useState(true);
  const [reloadCatalog, setReloadCatalog]        = useState(0);
  const [error, setError]                         = useState(null);

  // ── Estados de Interação e Modais ──────────────────────────────────────
  const [cartItems, setCartItems]                 = useState(() => {
    try {
      const saved = localStorage.getItem('francisco_cart');
      const parsed = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) return [];
      const items = [];
      let remaining = 100;
      const seen = new Set();
      for (const item of parsed) {
        if (!item || !Number.isSafeInteger(Number(item.id)) || Number(item.id) <= 0 ||
            typeof item.name !== 'string' || !item.name.trim() ||
            !Number.isSafeInteger(item.quantity) || item.quantity <= 0 ||
            seen.has(String(item.id)) || remaining <= 0) continue;
        const quantity = Math.min(item.quantity, remaining);
        items.push({ ...item, quantity });
        seen.add(String(item.id));
        remaining -= quantity;
      }
      return items;
    } catch {
      return [];
    }
  });
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState(false);
  const [hasOpenedOrder, setHasOpenedOrder] = useState(false);
  const openOrder = () => { setHasOpenedOrder(true); setIsOrderDrawerOpen(true); };
  const [isAssistantOpen, setIsAssistantOpen]     = useState(false);
  const [quickView, setQuickView] = useState(null);
  const quickViewProduct = quickView?.product;

  // ── Configurações da Loja ──────────────────────────────────────────────
  const [storeSettings, setStoreSettings]         = useState({
    store_name: 'FRANCISCO - Produtos & Bem-Estar',
    whatsapp_number: DEFAULT_WHATSAPP_NUMBER,
  });

  const whatsappNumber = resolveWhatsappNumber(storeSettings);
  const whatsappHref   = buildWhatsappLink(
    whatsappNumber,
    'Olá, Francisco! Gostaria de mais informações sobre os produtos do catálogo.'
  );

  const catalogSectionRef = useRef(null);
  const openProductDetails = (product, image) => {
    const rect = image?.complete && image.naturalWidth && image.getBoundingClientRect();
    const motionOrigin = rect && rect.width && rect.height && rect.bottom > 0 && rect.top < window.innerHeight
      ? { id: product.id, src: image.currentSrc || image.src, left: rect.left, top: rect.top, width: rect.width, height: rect.height, time: performance.now() }
      : null;
    setQuickView({ product, motionOrigin });
  };

  /* ── Requisições à API ────────────────────────────────────────────────── */
  const loadCategories = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/categories`);
      if (res.ok) setCategories(await res.json());
    } catch (err) {
      console.warn('Categorias operando em modo fallback:', err);
    }
  }, []);

  useEffect(() => {
    if (currentRoute === '/admin') return;

    const controller = new AbortController();
    async function loadProducts() {
      try {
        const res = await fetch(`${API_BASE_URL}/products`, { signal: controller.signal });
        if (!res.ok) throw new Error('Falha ao obter dados do catálogo.');
        const products = await res.json();
        if (!controller.signal.aborted) {
          setAllProducts(products);
          setError(null);
        }
      } catch {
        if (!controller.signal.aborted) setError('Tente novamente para carregar os produtos.');
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [currentRoute, reloadCatalog]);

  const loadSettings = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/settings`);
      if (res.ok) {
        const data = await res.json();
        setStoreSettings((prev) => ({
          ...prev,
          ...data,
        }));
      }
    } catch (err) {
      console.warn('Configurações padrão mantidas:', err);
    }
  }, []);

  // Persiste carrinho no LocalStorage
  useEffect(() => {
    try { localStorage.setItem('francisco_cart', JSON.stringify(cartItems)); } catch { /* armazenamento local indisponível */ }
  }, [cartItems]);

  useEffect(() => {
    async function loadStoreData() {
      await Promise.all([loadCategories(), currentRoute !== '/admin' && loadSettings()]);
    }

    loadStoreData();
  }, [currentRoute, loadCategories, loadSettings]);

  /* ── Handler de Sucesso na Autenticação ────────────────────────────────── */
  const handleAuthSuccess = (user, token) => {
    if (user?.role === 'client' && customerAccountsEnabled !== true) { clearAuthSession(); return; }
    setAdminSessionNotice('');
    setCurrentUser(user);
    setAuthToken(token);

    // Se usuário for admin, redireciona AUTOMATICAMENTE para a rota dedicada /admin
    if (user.role === 'admin') {
      showToast(`Bem-vindo, Gestor ${user.name}! Redirecionando para o Painel Administrativo...`, 'success');
      if (currentRoute !== '/admin') navigateTo('/admin');
    } else {
      showToast(`Bem-vindo(a), ${user.name}! Sessão iniciada.`, 'success');
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setAdminSessionNotice('');
    showToast('Sessão encerrada com sucesso.', 'info');

    // Se estiver na rota admin, volta para a loja
    if (currentRoute === '/admin') {
      navigateTo('/');
    }
  };

  const catalogCategories = categories.length ? categories : Array.from(
    new Map(allProducts
      .filter((product) => product.category_id != null && product.category_name)
      .map((product) => [
        product.category_id,
        { id: product.category_id, name: product.category_name },
      ])).values()
  );

  const filteredProducts = useMemo(() => {
    const term = normalizeSearch(searchTerm.trim());
    return allProducts.filter((product) => {
      const matchesCategory = selectedFilterKey === 'all' || selectedFilterKey === `cat-${product.category_id}`;
      const matchesSearch = !term || [product.name, product.catalog_description, product.description, product.category_name, product.catalog_family, product.olfactory_reference, product.olfactory_family, product.olfactory_character, product.olfactory_description, ...(Array.isArray(product.olfactory_notes) ? product.olfactory_notes : [])]
        .some((value) => normalizeSearch(value).includes(term));
      return matchesCategory && matchesSearch && (!favoritesOnly || favoriteIds.includes(String(product.id)));
    });
  }, [allProducts, searchTerm, selectedFilterKey, favoritesOnly, favoriteIds]);

  const searchSuggestions = useMemo(() => {
    const term = normalizeSearch(searchTerm.trim());
    if (term.length < 2) return [];
    return [...new Set(allProducts.map((product) => product.name).filter((name) =>
      normalizeSearch(name).includes(term) && normalizeSearch(name) !== term
    ))].slice(0, 6);
  }, [allProducts, searchTerm]);

  /* ── Operações do Pedido ─────────────────────────────────────────────── */
  const handleAddToCart = (product, quantity = 1) => {
    if (!product || Number(product.is_active ?? 1) !== 1 || product.price == null ||
        !Number.isFinite(Number(product.price)) || Number(product.price) <= 0) {
      showToast('Este produto está indisponível.', 'error');
      return;
    }
    if (!Number.isSafeInteger(quantity) || quantity < 1 || cartItems.reduce((sum, item) => sum + item.quantity, 0) + quantity > 100) {
      showToast('Quantidade máxima atingida: o pedido permite até 100 unidades.', 'error');
      return false;
    }
    setCartItems((prev) => {
      if (prev.reduce((sum, item) => sum + item.quantity, 0) + quantity > 100) return prev;
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });

    showToast(`"${product.name}" adicionado ao seu pedido.`, 'success');
    return true;
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (!Number.isSafeInteger(newQuantity)) return;
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    if (cartItems.reduce((sum, item) => sum + (item.id === productId ? newQuantity : item.quantity), 0) > 100) {
      showToast('Quantidade máxima atingida: o pedido permite até 100 unidades.', 'error');
      return;
    }
    setCartItems((prev) =>
      prev.reduce((sum, item) => sum + (item.id === productId ? newQuantity : item.quantity), 0) > 100 ? prev : prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    showToast('Item removido do pedido.', 'info');
  };

  const handleClearCart = () => setCartItems([]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToCatalog = () => {
    const catalog = catalogSectionRef.current;
    if (!catalog) return;
    catalog.focus({ preventScroll: true });
    catalog.scrollIntoView({ block: 'start' });
  };

  const resetCatalogFilters = () => {
    setFavoritesOnly(false);
    setSelectedFilterKey('all');
    setSearchTerm('');
  };

  const openCatalog = () => {
    resetCatalogFilters();
    setShowFullCatalog(true);
    window.scrollTo(0, 0);
  };

  const openFavorites = () => {
    resetCatalogFilters();
    setFavoritesOnly(true);
    setShowFullCatalog(true);
    if (isPreview) navigateTo('/');
    window.scrollTo(0, 0);
  };

  const openCategory = (id) => {
    setFavoritesOnly(false);
    setSearchTerm('');
    setSelectedFilterKey(`cat-${id}`);
    setShowFullCatalog(true);
    window.scrollTo(0, 0);
  };

  const showHighlights = () => {
    resetCatalogFilters();
    setShowFullCatalog(false);
    scrollToCatalog();
  };

  const navigateHome = () => {
    if (!isPreview) {
      resetCatalogFilters();
      setShowFullCatalog(false);
    }
    navigateTo(isPreview ? '/previa' : '/');
  };

  const retryCatalog = () => {
    catalogSectionRef.current?.focus({ preventScroll: true });
    setIsLoading(true);
    setError(null);
    setReloadCatalog((value) => value + 1);
  };

  // ── SE ESTIVER NA ROTA /admin (TELA DEDICADA ISOLADA) ────────────────────
  if (currentRoute === '/admin') {
    return (
      <ErrorBoundary>
        <div className={`boutique-app theme-${theme}`} data-theme={theme}>
          {/* Toast Notificação de Feedback */}
          {toast && (
            <div className={`boutique-toast toast-${toast.type}`} role="status" aria-live="polite">
              <span className="toast-icon">
                {toast.type === 'success' && '✓'}
                {toast.type === 'error' && '✕'}
                {toast.type === 'info' && 'ℹ'}
              </span>
              <span>{toast.message}</span>
            </div>
          )}

          <Suspense fallback={<p role="status">Carregando área administrativa…</p>}>
            <AdminPage
              key={authToken}
              currentUser={currentUser}
              token={authToken}
              sessionStatus={adminSession.status}
              sessionNotice={adminSessionNotice}
              onRetrySession={adminSession.retry}
              onSessionRejected={rejectAdminSession}
              onLoginSuccess={handleAuthSuccess}
              onLogout={handleLogout}
              onNavigateToCatalog={() => navigateTo('/')}
              onShowToast={showToast}
              categories={categories}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          </Suspense>
        </div>
      </ErrorBoundary>
    );
  }

  if (['/privacidade', '/termos', '/meus-dados'].includes(currentRoute)) {
    return (
      <ErrorBoundary>
        <div className={`boutique-app storefront francisco-home theme-${theme}`} data-theme={theme}>
          <Suspense fallback={<p role="status">Carregando informações…</p>}>
            <PrivacyPage route={currentRoute} whatsappNumber={whatsappNumber} theme={theme} onToggleTheme={toggleTheme} />
          </Suspense>
        </div>
      </ErrorBoundary>
    );
  }

  // ── SE ESTIVER NA ROTA DO CATÁLOGO PRINCIPAL (ÁREA DO CLIENTE) ───────────
  return (
    <ErrorBoundary>
      <div className={`boutique-app storefront${isPreview ? ' storefront-preview' : ' francisco-home'} theme-${theme}`} data-theme={theme} data-motion={lightMotion ? 'light' : undefined}>

        <Header
          searchTerm={searchTerm}
          searchSuggestions={searchSuggestions}
          setSearchTerm={setSearchTerm}
          cartCount={totalCartCount}
          favoriteCount={favoriteIds.length}
          onOpenFavorites={openFavorites}
          onOpenOrderDrawer={openOrder}
          onOpenAssistant={() => setIsAssistantOpen(true)}
          onOpenAdmin={() => navigateTo('/admin')}
          storeName={storeSettings.store_name}
          currentUser={currentUser}
          canOpenAdmin={adminSession.status === 'verified'}
          customerAccountsEnabled={customerAccountsEnabled}
          onOpenAuth={() => { if (customerAccountsEnabled) setIsAuthModalOpen(true); }}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateHome={navigateHome}
          onExploreCatalog={scrollToCatalog}
          storefrontNavigation={!isPreview && (
            <StorefrontNavigation
              categories={catalogCategories}
              isLoading={isLoading}
              catalogActive={showFullCatalog || selectedFilterKey !== "all" || Boolean(searchTerm.trim())}
              onCategory={openCategory}
              onHome={navigateHome}
              onExplore={openCatalog}
            />
          )}
        />

        {/* Toast Notificação de Feedback */}
        {toast && (
          <div className={`boutique-toast toast-${toast.type}`} role="status" aria-live="polite">
            <span className="toast-icon">
              {toast.type === 'success' && '✓'}
              {toast.type === 'error' && '✕'}
              {toast.type === 'info' && 'ℹ'}
            </span>
            <span>{toast.message}</span>
          </div>
        )}

        {isPreview ? (
          <Suspense fallback={<p role="status">Carregando prévia…</p>}><StorefrontPreview
            catalogSectionRef={catalogSectionRef}
            onExplore={scrollToCatalog}
            onExit={() => navigateTo('/')}
            onRetry={retryCatalog}
            categories={catalogCategories}
            selectedFilterKey={selectedFilterKey}
            onSelectFilterKey={setSelectedFilterKey}
            products={filteredProducts}
            isLoading={isLoading}
            error={error}
            onAddToCart={handleAddToCart}
            onOpenQuickView={openProductDetails}
          /></Suspense>
        ) : (
          <StorefrontHome
            lightMotion={lightMotion}
            onToggleLightMotion={() => setLightMotion(value => !value)}
            categories={catalogCategories}
            allProducts={allProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            favoritesOnly={favoritesOnly}
            products={filteredProducts}
            selectedFilterKey={selectedFilterKey}
            onSelectFilterKey={setSelectedFilterKey}
            onCategory={openCategory}
            showFullCatalog={showFullCatalog || selectedFilterKey !== 'all' || Boolean(searchTerm.trim())}
            onExplore={openCatalog}
            onShowHighlights={showHighlights}
            onHome={navigateHome}
            catalogSectionRef={catalogSectionRef}
            isLoading={isLoading}
            error={error}
            onRetry={retryCatalog}
            onResetFilters={resetCatalogFilters}
            onAddToCart={handleAddToCart}
            onOpenQuickView={openProductDetails}
            onOpenAssistant={() => setIsAssistantOpen(true)}
            onOpenAdmin={() => navigateTo('/admin')}
            storeName={storeSettings.store_name}
            whatsappHref={whatsappHref}
          />
        )}

        {!isPreview && <MobileCatalogNav
          onHome={() => { navigateHome(); window.scrollTo(0,0); }}
          onCatalog={() => { if (!(showFullCatalog || selectedFilterKey !== 'all' || searchTerm.trim()) || favoritesOnly) openCatalog(); else scrollToCatalog(); }}
          onFavorites={openFavorites}
          onOrder={openOrder}
          onSearch={() => { window.scrollTo(0,0); document.getElementById('store-search-input')?.focus({preventScroll:true}); }}
          onFilters={() => { const toggle = document.querySelector('.catalog-filter-toggle'); if (toggle && toggle.getAttribute('aria-expanded') !== 'true') toggle.click(); toggle?.scrollIntoView({block:'center'}); toggle?.focus({preventScroll:true}); }}
          catalogActive={showFullCatalog || selectedFilterKey !== 'all' || Boolean(searchTerm.trim())}
          favoritesOnly={favoritesOnly} favoriteCount={favoriteIds.length} cartCount={totalCartCount}
          hidden={isOrderDrawerOpen || !!quickViewProduct || isAssistantOpen || isAuthModalOpen}
        />}

        {/* 5 ── Componentes de Suporte / Modais / Drawers */}
        {hasOpenedOrder && <Suspense fallback={<p role="status">Carregando pedido…</p>}><OrderDrawer
          isOpen={isOrderDrawerOpen}
          commercialOrders={commercialOrders}
          onClose={() => setIsOrderDrawerOpen(false)}
          onExplore={isPreview ? scrollToCatalog : openCatalog}
          cartItems={cartItems}
          catalogProducts={allProducts}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          storeSettings={storeSettings}
          currentUser={currentUser}
          onShowToast={showToast}
        /></Suspense>}

        {quickViewProduct && <Suspense fallback={<p role="status" className="store-loading-message">Carregando detalhes…</p>}><ProductQuickView
          key={quickViewProduct?.id || 'none'}
          product={quickViewProduct}
          motionOrigin={quickView.motionOrigin}
          remainingQuantity={Math.max(0, 100 - totalCartCount)}
          apiBase={API_BASE_URL}
          token={authToken}
          currentUser={currentUser}
          customerAccountsEnabled={customerAccountsEnabled}
          onLogin={() => { if (customerAccountsEnabled) { setQuickView(null); setIsAuthModalOpen(true); } }}
          isFavorite={favoriteIds.includes(String(quickViewProduct?.id))}
          onToggleFavorite={toggleFavorite}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickView(null)}
          onAddToCart={handleAddToCart}
        /></Suspense>}

        {isAssistantOpen && <Suspense fallback={<p role="status">Carregando consultoria…</p>}><ProductAssistantModal
          isOpen={isAssistantOpen}
          onClose={() => setIsAssistantOpen(false)}
          products={allProducts}
          onAddToCart={handleAddToCart}
          onSelectProductDetails={openProductDetails}
          onExploreCatalog={isPreview ? scrollToCatalog : openCatalog}
        /></Suspense>}

        {customerAccountsEnabled && isAuthModalOpen && <Suspense fallback={<p role="status">Carregando acesso…</p>}><AuthModal
          isOpen={customerAccountsEnabled && isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onLoginSuccess={handleAuthSuccess}
          onShowToast={showToast}
        /></Suspense>}

      </div>
    </ErrorBoundary>
  );
}

export default App;
