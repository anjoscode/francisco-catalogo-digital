// src/App.jsx
// Aplicação Principal: FRANCISCO — Produtos & Bem-Estar (Catálogo Digital Multicategoria)
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import ProductQuickView from './components/ProductQuickView';
import ProductAssistantModal from './components/ProductAssistantModal';
import OrderDrawer from './components/OrderDrawer';
import AdminModal from './components/AdminModal';
import {
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsappLink,
  resolveWhatsappNumber,
} from './config/storeConfig';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

/* ── Skeleton de carregamento refinado ─────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="boutique-skeleton-card" aria-hidden="true">
      <div className="skeleton-img-box" />
      <div className="skeleton-text-box">
        <div className="skeleton-pill" />
        <div className="skeleton-line long" />
        <div className="skeleton-line medium" />
        <div className="skeleton-footer-row">
          <div className="skeleton-line short" />
          <div className="skeleton-btn" />
        </div>
      </div>
    </div>
  );
}

function App() {
  // ── Estados do Catálogo ────────────────────────────────────────────────
  const [allProducts, setAllProducts]           = useState([]);
  const [categories, setCategories]             = useState([]);
  const [selectedFilterKey, setSelectedFilterKey] = useState('all');
  const [searchTerm, setSearchTerm]             = useState('');
  const [isLoading, setIsLoading]               = useState(true);
  const [error, setError]                       = useState(null);

  // ── Estados de Interação e Modais ──────────────────────────────────────
  const [cartItems, setCartItems]               = useState(() => {
    try {
      const saved = localStorage.getItem('francisco_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen]   = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isAdminOpen, setIsAdminOpen]           = useState(false);

  // ── Configurações da Loja ──────────────────────────────────────────────
  const [storeSettings, setStoreSettings]       = useState({
    store_name: 'FRANCISCO — Produtos & Bem-Estar',
    whatsapp_number: DEFAULT_WHATSAPP_NUMBER,
  });

  // Número do WhatsApp efetivamente em uso (configurável: painel > .env)
  const whatsappNumber = resolveWhatsappNumber(storeSettings);
  const whatsappHref   = buildWhatsappLink(
    whatsappNumber,
    'Olá, Francisco! Gostaria de mais informações sobre os produtos do catálogo.'
  );

  const formatPhoneNumber = (phone) => {
    if (!phone) return '';
    const clean = phone.replace(/\D/g, '');
    if (clean.length === 13 && clean.startsWith('55')) {
      return `+55 (${clean.slice(2, 4)}) ${clean.slice(4, 9)}-${clean.slice(9)}`;
    }
    if (clean.length === 11) {
      return `(${clean.slice(0, 2)}) ${clean.slice(2, 7)}-${clean.slice(7)}`;
    }
    if (clean.length === 10) {
      return `(${clean.slice(0, 2)}) ${clean.slice(2, 6)}-${clean.slice(6)}`;
    }
    return phone;
  };

  // ── Feedback Toast ─────────────────────────────────────────────────────
  const [toastMessage, setToastMessage]         = useState('');
  const catalogSectionRef                       = useRef(null);

  /* ── Requisições à API ────────────────────────────────────────────────── */
  const loadCategories = React.useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/categories`);
      if (res.ok) setCategories(await res.json());
    } catch (err) {
      console.warn('Categorias operando em modo local ou fallback:', err);
    }
  }, []);

  const loadProducts = React.useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Carrega produtos da API (com suporte a busca no backend)
      let url = `${API_BASE_URL}/products?`;
      if (searchTerm.trim()) {
        url += `search=${encodeURIComponent(searchTerm.trim())}&`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error('Falha ao obter dados do catálogo.');
      const data = await res.json();
      setAllProducts(data);
    } catch (err) {
      console.error(err);
      setError('Não foi possível sincronizar os produtos com o servidor. Verifique o status da API.');
    } finally {
      setIsLoading(false);
    }
  }, [searchTerm]);

  const loadSettings = React.useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/settings`);
      if (res.ok) {
        const data = await res.json();
        setStoreSettings((prev) => ({
          ...prev,
          ...data,
          store_name: 'FRANCISCO — Produtos & Bem-Estar'
        }));
      }
    } catch (err) {
      console.warn('Configurações padrão mantidas:', err);
    }
  }, []);

  // Persiste carrinho no LocalStorage
  useEffect(() => {
    localStorage.setItem('francisco_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Carga inicial dos dados
  useEffect(() => {
    loadCategories();
    loadSettings();
  }, [loadCategories, loadSettings]);

  // Recarrega produtos conforme busca
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  /* ── Filtragem Dinâmica Multicategoria ────────────────────────────────── */
  const filteredProducts = useMemo(() => {
    if (!allProducts || allProducts.length === 0) return [];

    return allProducts.filter((product) => {
      const catName = (product.category_name || '').toLowerCase();
      const pName = (product.name || '').toLowerCase();
      const pDesc = (product.description || '').toLowerCase();
      const full = `${pName} ${pDesc} ${catName}`;

      // 1. Filtro de Categorias / Presets
      if (selectedFilterKey === 'all') {
        return true;
      }

      if (selectedFilterKey === 'fem') {
        return product.category_id === 1 || catName.includes('feminin') || full.includes('feminina') || full.includes('mulher');
      }

      if (selectedFilterKey === 'masc') {
        return product.category_id === 2 || catName.includes('masculin') || full.includes('homem') || full.includes("men's") || full.includes('men');
      }

      if (selectedFilterKey === 'massagem') {
        return (
          product.category_id === 4 ||
          catName.includes('bem-estar') ||
          catName.includes('massagem') ||
          full.includes('geoflex') ||
          full.includes('massageador') ||
          full.includes('muscular') ||
          full.includes('alívio')
        );
      }

      if (selectedFilterKey === 'saude') {
        return (
          product.category_id === 5 ||
          catName.includes('saúde') ||
          catName.includes('café') ||
          catName.includes('marita') ||
          full.includes('marita') ||
          full.includes('café') ||
          full.includes('termogênico')
        );
      }

      if (selectedFilterKey.startsWith('cat-')) {
        const catId = parseInt(selectedFilterKey.replace('cat-', ''), 10);
        return product.category_id === catId;
      }

      return true;
    });
  }, [allProducts, selectedFilterKey]);

  /* ── Operações do Pedido ─────────────────────────────────────────────── */
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    setToastMessage(`"${product.name}" adicionado ao seu pedido! 🛍️`);
    setTimeout(() => setToastMessage(''), 3200);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => setCartItems([]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToCatalog = () => {
    if (catalogSectionRef.current) {
      catalogSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Título amigável da seção ativa
  const getSectionTitle = () => {
    switch (selectedFilterKey) {
      case 'fem':
        return '🌸 Perfumes Femininos';
      case 'masc':
        return '🌿 Perfumes Masculinos';
      case 'massagem':
        return '💪 Massagem & Alívio (Geoflex)';
      case 'saude':
        return '☕ Saúde & Cafés (Marita)';
      case 'all':
      default:
        if (selectedFilterKey.startsWith('cat-')) {
          const catId = parseInt(selectedFilterKey.replace('cat-', ''), 10);
          return categories.find((c) => c.id === catId)?.name || 'Categoria Selecionada';
        }
        return 'Catálogo Completo — Perfumes & Bem-Estar';
    }
  };

  return (
    <div className="boutique-app">

      {/* 1 ── Cabeçalho Fixo Boutique */}
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={totalCartCount}
        onOpenOrderDrawer={() => setIsOrderDrawerOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        storeName={storeSettings.store_name}
      />

      {/* Toast Notificação de Feedback */}
      {toastMessage && (
        <div className="boutique-toast" role="status" aria-live="polite">
          <span className="toast-icon">✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 2 ── Hero Section Editorial */}
      <HeroSection
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onExploreClick={scrollToCatalog}
      />

      {/* 3 ── Banner Intermediário do Assistente Inteligente */}
      <section className="quiz-teaser-strip" aria-label="Assistente de Escolha">
        <div className="quiz-teaser-inner">
          <div className="quiz-teaser-text">
            <span className="quiz-teaser-badge">✨ Consultoria Rápida</span>
            <h3>Em dúvida sobre qual produto escolher?</h3>
            <p>
              Use nosso assistente interativo em 3 passos para encontrar a fragrância, o item de alívio muscular ou o café ideal.
            </p>
          </div>
          <button
            type="button"
            className="btn-quiz-teaser"
            onClick={() => setIsAssistantOpen(true)}
          >
            Encontrar Produto Ideal →
          </button>
        </div>
      </section>

      {/* 4 ── Catálogo Principal */}
      <main className="catalog-wrapper" ref={catalogSectionRef}>

        {/* Filtros em Pílulas Multicategoria */}
        <CategoryFilter
          categories={categories}
          selectedFilterKey={selectedFilterKey}
          onSelectFilterKey={setSelectedFilterKey}
        />

        {/* Informações da Seção e Contador */}
        <div className="catalog-header-meta">
          <div>
            <span className="catalog-subhead">Curadoria Oficial Atlântica Natural</span>
            <h2 className="catalog-title">{getSectionTitle()}</h2>
          </div>
          {!isLoading && !error && (
            <span className="catalog-counter-pill">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item disponível' : 'produtos disponíveis'}
            </span>
          )}
        </div>

        {/* Grade de Produtos / Estados */}
        <section className="catalog-products-container" aria-label="Lista de Produtos">
          
          {/* Carregando: Skeletons */}
          {isLoading && (
            <div className="boutique-grid-skeletons" aria-label="Carregando catálogo...">
              {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* Erro */}
          {!isLoading && error && (
            <div className="boutique-error-state" role="alert">
              <span className="error-icon">⚠️</span>
              <h3>Não foi possível carregar os produtos</h3>
              <p>{error}</p>
              <button className="btn-retry" onClick={loadProducts}>
                Tentar Recarregar
              </button>
            </div>
          )}

          {/* Vazio */}
          {!isLoading && !error && filteredProducts.length === 0 && (
            <div className="boutique-empty-state">
              <span className="empty-icon" aria-hidden="true">🍃</span>
              <h3>Nenhum produto encontrado nesta seleção</h3>
              <p>Não há itens que correspondam ao filtro selecionado no momento.</p>
              <button
                className="btn-clear-filters"
                onClick={() => {
                  setSelectedFilterKey('all');
                  setSearchTerm('');
                }}
              >
                Ver Catálogo Completo
              </button>
            </div>
          )}

          {/* Grade de Produtos Reais */}
          {!isLoading && !error && filteredProducts.length > 0 && (
            <div className="boutique-products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onOpenQuickView={(prod) => setQuickViewProduct(prod)}
                />
              ))}
            </div>
          )}

        </section>
      </main>

      {/* 5 ── Componentes de Suporte / Modais / Drawers */}
      <OrderDrawer
        isOpen={isOrderDrawerOpen}
        onClose={() => setIsOrderDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        storeSettings={storeSettings}
      />

      <ProductQuickView
        key={quickViewProduct?.id || 'none'}
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ProductAssistantModal
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        products={allProducts}
        onAddToCart={handleAddToCart}
        onSelectProductDetails={(prod) => setQuickViewProduct(prod)}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        categories={categories}
        onProductsUpdated={loadProducts}
        onSettingsUpdated={(newSettings) => setStoreSettings((prev) => ({ ...prev, ...newSettings }))}
      />

      {/* 6 ── Rodapé Boutique */}
      <footer className="boutique-footer">
        <div className="footer-inner">
          <div className="footer-brand-col">
            <span className="footer-logo">FRANCISCO</span>
            <span className="footer-sub">Produtos &amp; Bem-Estar</span>
            <p className="footer-about">
              Revendedor oficial da linha Atlântica Natural &amp; Bortoletto.
              Perfumaria fina pocket 15ml, produtos de massagem/alívio muscular (Geoflex) e saúde/suplementação funcional.
            </p>
          </div>

          <div className="footer-info-col">
            <h4>Como Funciona</h4>
            <ul>
              <li>1. Escolha seus produtos no catálogo</li>
              <li>2. Clique em <strong>+ Adicionar ao Pedido</strong></li>
              <li>3. Finalize direto no WhatsApp oficial</li>
            </ul>
          </div>

          <div className="footer-contact-col">
            <h4>Atendimento Direto</h4>
            <p>Dúvidas, recomendações de fragrâncias ou pedidos especiais.</p>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-badge-whatsapp"
                title="Abrir atendimento no WhatsApp"
              >
                <span>WhatsApp Oficial:</span>
                <strong>{formatPhoneNumber(whatsappNumber)}</strong>
              </a>
            ) : (
              <p className="footer-whatsapp-unconfigured">
                WhatsApp oficial ainda não configurado.
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>© {new Date().getFullYear()} FRANCISCO — Produtos &amp; Bem-Estar · Revenda Oficial · Todos os direitos reservados.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;
