// src/components/AdminPage.jsx
// Página Dedicada e Rota Protegida de Gestão Administrativa (/admin)
// Inclui Dashboard Analítico com Gráficos Interativos, CRUD Completo de Produtos e Gestão de Pedidos
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { formatPrice } from '../config/storeConfig';

const API_BASE_URL = 'http://localhost:5000/api';

function AdminPage({
  currentUser,
  token,
  sessionStatus,
  sessionNotice,
  onRetrySession,
  onSessionRejected,
  theme,
  onToggleTheme,
  onLoginSuccess,
  onLogout,
  onNavigateToCatalog,
  onShowToast,
  categories = []
}) {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'products', 'orders', 'settings'
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [settings, setSettings] = useState({
    store_name: 'FRANCISCO — Produtos & Bem-Estar',
    whatsapp_number: '',
    greeting_message: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [dataError, setDataError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Login form se não estiver autenticado como admin
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Modal / Formulário de Criação/Edição de Produto
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [productForm, setProductForm] = useState({
    id: null,
    name: '',
    category_id: 1,
    price: '',
    description: '',
    image_url: '',
    is_featured: false,
    is_active: true
  });

  const isAdmin = sessionStatus === 'verified';

  const adminFetch = useCallback(async (url, options = {}) => {
    const headers = new Headers(options.headers);
    headers.set('Authorization', `Bearer ${token}`);
    const response = await fetch(url, { ...options, headers });
    if (response.status === 401 || response.status === 403) {
      onSessionRejected(token);
      throw new Error('A sessão administrativa precisa ser renovada.');
    }
    return response;
  }, [onSessionRejected, token]);

  const fetchProducts = useCallback(async (signal) => {
    const res = await adminFetch(`${API_BASE_URL}/products?all=true`, { signal });
    if (!res.ok) throw new Error('Não foi possível carregar os produtos.');
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('A API devolveu uma lista de produtos inválida.');
    if (!signal?.aborted) setProducts(data);
  }, [adminFetch]);

  const readOrders = useCallback(async (signal) => {
    const response = await adminFetch(`${API_BASE_URL}/orders`, { signal });
    if (!response.ok) throw new Error('Não foi possível carregar os pedidos.');
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('A API devolveu uma lista de pedidos inválida.');
    return data;
  }, [adminFetch]);

  const refreshOrders = async () => {
    setIsLoading(true);
    setDataError('');
    try {
      setOrders(await readOrders());
    } catch (error) {
      setDataError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadAllData = useCallback(async (signal) => {
    setIsLoading(true);
    setDataError('');
    try {
      const [, loadedOrders, settingsResponse] = await Promise.all([
        fetchProducts(signal),
        readOrders(signal),
        adminFetch(`${API_BASE_URL}/admin/settings`, { signal }),
      ]);
      if (!settingsResponse.ok) throw new Error('Não foi possível carregar as configurações.');
      const loadedSettings = await settingsResponse.json();
      if (!loadedSettings ||
          typeof loadedSettings !== 'object' || Array.isArray(loadedSettings)) {
        throw new Error('A API devolveu dados administrativos inválidos.');
      }
      if (!signal?.aborted) {
        setOrders(loadedOrders);
        setSettings(loadedSettings);
      }
    } catch (error) {
      if (!signal?.aborted) setDataError(error.message);
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, [adminFetch, fetchProducts, readOrders]);

  useEffect(() => {
    if (!isAdmin) return;
    const controller = new AbortController();
    async function loadPanel() {
      await loadAllData(controller.signal);
    }

    loadPanel();
    return () => controller.abort();
  }, [isAdmin, loadAllData]);

  // Login administrativo exclusivo
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.erro || 'Falha ao autenticar.');
      }

      if (data.user?.role !== 'admin' || !data.token) {
        throw new Error('Acesso restrito. Esta conta não possui privilégios de administrador.');
      }

      localStorage.setItem('francisco_auth_token', data.token);
      localStorage.setItem('francisco_auth_user', JSON.stringify(data.user));

      if (onShowToast) {
        onShowToast(`Autenticado com sucesso como ${data.user.name}.`, 'success');
      }

      onLoginSuccess(data.user, data.token);
    } catch (err) {
      setLoginError(err.message);
      if (onShowToast) {
        onShowToast(err.message, 'error');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const metrics = [
    { label: 'Pedidos registrados', value: orders.length, note: 'Inclui todos os status' },
    { label: 'Pedidos pendentes', value: orders.filter((order) => order.status === 'pendente').length, note: 'Status pendente na API' },
    { label: 'Produtos cadastrados', value: products.length, note: `${products.filter((product) => Number(product.is_active) === 1).length} ativos` },
    { label: 'Produtos em destaque', value: products.filter((product) => Number(product.is_featured) === 1).length, note: 'Marcados no catálogo' },
  ];

  // ── Operações CRUD de Produtos ─────────────────────────────────────────────
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchSearch =
        !searchTerm.trim() ||
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (prod.description && prod.description.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchCat =
        categoryFilter === 'all' || prod.category_id === parseInt(categoryFilter);

      return matchSearch && matchCat;
    });
  }, [products, searchTerm, categoryFilter]);

  // Alternar Disponibilidade (Ativo/Inativo) com toggle direto
  const handleToggleProductActive = async (product) => {
    const newActiveState = !(product.is_active === 1 || product.is_active === true);
    try {
      const res = await adminFetch(`${API_BASE_URL}/products/${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...product,
          is_active: newActiveState
        })
      });

      if (!res.ok) throw new Error('Não foi possível alterar a disponibilidade.');

      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, is_active: newActiveState ? 1 : 0 } : p))
      );

      if (onShowToast) {
        onShowToast(
          `Produto "${product.name}" agora está ${newActiveState ? 'ATIVO' : 'PAUSADO'} no catálogo.`,
          'success'
        );
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message, 'error');
    }
  };

  // Alternar Destaque
  const handleToggleProductFeatured = async (product) => {
    const newFeaturedState = !(product.is_featured === 1 || product.is_featured === true);
    try {
      const res = await adminFetch(`${API_BASE_URL}/products/${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...product,
          is_featured: newFeaturedState
        })
      });

      if (!res.ok) throw new Error('Não foi possível alterar o destaque.');

      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, is_featured: newFeaturedState ? 1 : 0 } : p))
      );

      if (onShowToast) {
        onShowToast(
          `Destaque de "${product.name}" ${newFeaturedState ? 'ativado' : 'desativado'}.`,
          'info'
        );
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message, 'error');
    }
  };

  // Abrir modal para novo produto
  const handleOpenCreateProduct = () => {
    setProductForm({
      id: null,
      name: '',
      category_id: categories[0]?.id || 1,
      price: '',
      description: '',
      image_url: '',
      is_featured: false,
      is_active: true
    });
    setIsProductModalOpen(true);
  };

  // Abrir modal para editar produto
  const handleOpenEditProduct = (prod) => {
    setProductForm({
      id: prod.id,
      name: prod.name,
      category_id: prod.category_id,
      price: prod.price,
      description: prod.description || '',
      image_url: prod.image_url || '',
      is_featured: prod.is_featured === 1 || prod.is_featured === true,
      is_active: prod.is_active === 1 || prod.is_active === true
    });
    setIsProductModalOpen(true);
  };

  // Salvar produto (Create / Update)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const isUpdating = !!productForm.id;
      const url = isUpdating
        ? `${API_BASE_URL}/products/${productForm.id}`
        : `${API_BASE_URL}/products`;

      const method = isUpdating ? 'PUT' : 'POST';

      const res = await adminFetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productForm)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.erro || 'Falha ao salvar produto.');

      setIsProductModalOpen(false);
      await fetchProducts();

      if (onShowToast) {
        onShowToast(
          isUpdating
            ? `Produto "${productForm.name}" atualizado com sucesso!`
            : `Produto "${productForm.name}" cadastrado no catálogo!`,
          'success'
        );
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message, 'error');
    }
  };

  // Excluir produto
  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Tem certeza que deseja excluir o produto "${name}" do catálogo?`)) return;

    try {
      const res = await adminFetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE'
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.erro || 'Erro ao excluir produto.');

      await fetchProducts();
      if (onShowToast) {
        onShowToast(`Produto "${name}" excluído do catálogo.`, 'info');
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message, 'error');
    }
  };

  // Atualizar Status do Pedido
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await adminFetch(`${API_BASE_URL}/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!res.ok) throw new Error('Erro ao atualizar status.');

      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );

      if (onShowToast) {
        onShowToast(`Status do Pedido #${orderId} alterado para "${newStatus}".`, 'success');
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message, 'error');
    }
  };

  // Salvar Configurações da Loja
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await adminFetch(`${API_BASE_URL}/admin/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(settings)
      });

      if (!res.ok) throw new Error('Erro ao salvar configurações.');

      if (onShowToast) {
        onShowToast('Configurações da loja e WhatsApp salvas com sucesso!', 'success');
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message, 'error');
    }
  };

  /* ── Se não for Admin: Tela de Login Exclusiva e Segura ──────────────────── */
  if (!isAdmin) {
    return (
      <div className="admin-login-screen">
        <div className="admin-login-container">
          <div className="admin-login-brand">
            <span className="admin-brand-icon">F</span>
            <h2>FRANCISCO</h2>
            <span className="admin-brand-badge">Área Restrita da Gestão</span>
            {onToggleTheme && (
              <button
                type="button"
                className="btn-theme-toggle"
                onClick={onToggleTheme}
                title={theme === 'dark' ? 'Ativar Modo Claro ☀️' : 'Ativar Modo Escuro 🌙'}
                style={{ marginTop: '10px' }}
              >
                <span className="theme-toggle-icon" aria-hidden="true">
                  {theme === 'dark' ? '☀️' : '🌙'}
                </span>
                <span className="theme-toggle-label">
                  {theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
                </span>
              </button>
            )}
          </div>

          <div className="admin-login-card">
            <h3>Login Administrativo</h3>
            <p>Painel de gestão operacional, catálogo de produtos e análise de pedidos.</p>

            {loginError && (
              <div className="admin-error-box" role="alert">
                <span className="error-icon">⚠️</span>
                <span>{loginError}</span>
              </div>
            )}

            {sessionNotice && <p role="status">{sessionNotice}</p>}
            {sessionStatus === 'checking' && <p role="status">Verificando a sessão administrativa…</p>}
            {sessionStatus === 'unavailable' && (
              <div className="admin-error-box" role="alert">
                <span>Não foi possível verificar a sessão.</span>
                <button type="button" className="btn-return-store" onClick={onRetrySession}>Tentar novamente</button>
              </div>
            )}

            <form onSubmit={handleAdminLogin}>
              <div className="admin-input-group">
                <label htmlFor="admin-email">E-mail do Administrador</label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  placeholder="admin@francisco.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>

              <div className="admin-input-group">
                <label htmlFor="admin-password">Senha de Acesso</label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  placeholder="Digite sua senha de administrador"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              <button
                type="submit"
                className="btn-admin-login-submit"
                disabled={isLoggingIn || sessionStatus === 'checking'}
              >
                {isLoggingIn ? 'Autenticando gestor...' : 'Acessar Painel Administrativo →'}
              </button>
            </form>

            <div className="admin-login-footer">
              <button
                type="button"
                className="btn-return-store"
                onClick={onNavigateToCatalog}
              >
                ← Voltar para a Loja Virtual
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Tela Completa do Administrador Autenticado ──────────────────────────── */
  return (
    <div className="admin-page-root">
      {dataError && (
        <div className="admin-error-box" role="alert">
          <span>{dataError}</span>
          <button type="button" className="btn-return-store" disabled={isLoading} onClick={() => loadAllData()}>
            Tentar novamente
          </button>
        </div>
      )}
      
      {/* 1. Header Oficial do Gestor */}
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div className="admin-topbar-brand" onClick={onNavigateToCatalog} style={{ cursor: 'pointer' }}>
            <span className="brand-logo-mark">F</span>
            <div>
              <span className="admin-brand-title">FRANCISCO</span>
              <span className="admin-brand-subtitle">Gestão &amp; Performance</span>
            </div>
          </div>

          <div className="admin-topbar-user">
            <span className="admin-role-pill">🛡️ Gestor Autorizado</span>
            <span className="admin-user-name">{currentUser?.name || 'Administrador'}</span>
            {onToggleTheme && (
              <button
                type="button"
                className="btn-theme-toggle"
                onClick={onToggleTheme}
                title={theme === 'dark' ? 'Ativar Modo Claro ☀️' : 'Ativar Modo Escuro 🌙'}
                aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
              >
                <span className="theme-toggle-icon" aria-hidden="true">
                  {theme === 'dark' ? '☀️' : '🌙'}
                </span>
                <span className="theme-toggle-label">
                  {theme === 'dark' ? 'Claro' : 'Escuro'}
                </span>
              </button>
            )}
            <button
              type="button"
              className="btn-admin-header-store"
              onClick={onNavigateToCatalog}
              title="Visualizar catálogo como cliente"
            >
              Ver Loja ↗
            </button>
            <button
              type="button"
              className="btn-admin-header-logout"
              onClick={onLogout}
              title="Encerrar sessão"
            >
              Sair 🚪
            </button>
          </div>
        </div>
      </header>

      {/* 2. Navegação em Abas do Painel */}
      <nav className="admin-tab-nav" aria-label="Navegação administrativa">
        <div className="admin-tab-nav-inner">
          <button
            type="button"
            className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Visão geral
          </button>
          <button
            type="button"
            className={`admin-nav-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Produtos ({products.length})
          </button>
          <button
            type="button"
            className={`admin-nav-item ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Pedidos ({orders.length})
          </button>
          <button
            type="button"
            className={`admin-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Configurações
          </button>
        </div>
      </nav>

      {/* 3. Conteúdo da Aba Ativa */}
      <main className="admin-main-viewport">
        <div className="admin-content-container">

          {/* ── ABA 1: DASHBOARD ANALÍTICO COM GRÁFICOS ────────────────────── */}
          {activeTab === 'dashboard' && (
            <div className="admin-tab-pane">
              <div className="pane-intro-row">
                <div>
                  <h2 className="pane-heading">Indicadores de Desempenho</h2>
                  <p className="pane-subheading">
                    Resumo dos pedidos registrados e dos produtos cadastrados.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-refresh-data"
                  onClick={() => loadAllData()}
                  disabled={isLoading}
                >
                  🔄 {isLoading ? 'Atualizando...' : 'Atualizar Dados'}
                </button>
              </div>

              <div className="metrics-grid">
                {metrics.map(({ label, value, note }) => (
                  <div className="metric-card" key={label}>
                    <span className="metric-label">{label}</span>
                    <h3 className="metric-value">{isLoading || dataError ? '—' : value}</h3>
                    {!isLoading && !dataError && <small className="metric-footer-note">{note}</small>}
                  </div>
                ))}
              </div>

              {/* Tabela de Pedidos Recentes no Dashboard */}
              <div className="recent-orders-card">
                <div className="recent-orders-header">
                  <h3>Últimos Pedidos Recebidos</h3>
                  <button
                    type="button"
                    className="btn-view-all-orders"
                    onClick={() => setActiveTab('orders')}
                  >
                    Ver Todos os Pedidos →
                  </button>
                </div>

                <div className="admin-table-responsive">
                  <table className="admin-data-table">
                    <thead>
                      <tr>
                        <th>Pedido</th>
                        <th>Cliente</th>
                        <th>Endereço / Logística</th>
                        <th>Forma de Pagamento</th>
                        <th>Total</th>
                        <th>Situação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {!isLoading && !dataError && orders.length === 0 && (
                        <tr><td colSpan={6}>Nenhum pedido registrado.</td></tr>
                      )}
                      {orders.slice(0, 5).map((o) => (
                        <tr key={o.id}>
                          <td><strong>#{o.id}</strong></td>
                          <td>
                            <div className="table-client-meta">
                              <strong>{o.customer_name}</strong>
                              <span>{o.customer_phone}</span>
                            </div>
                          </td>
                          <td className="cell-address">{o.delivery_address}</td>
                          <td>
                            <span className="badge-payment">
                              {o.payment_method === 'pix' && '🟢 PIX'}
                              {o.payment_method === 'card' && '💳 Cartão na Entrega'}
                              {o.payment_method === 'cash' && `💵 Dinheiro (${o.change_for ? `Troco p/ ${o.change_for}` : 'Sem troco'})`}
                              {!o.payment_method && 'Não informado'}
                            </span>
                          </td>
                          <td><strong>{formatPrice(o.total_amount)}</strong></td>
                          <td>
                            <span className={`status-pill status-${o.status}`}>
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── ABA 2: GESTÃO DE PRODUTOS (CRUD COMPLETO) ──────────────────── */}
          {activeTab === 'products' && (
            <div className="admin-tab-pane">
              <div className="pane-intro-row">
                <div>
                  <h2 className="pane-heading">Catálogo de Produtos</h2>
                  <p className="pane-subheading">
                    Cadastre, edite, exclua e alterne a disponibilidade dos produtos em tempo real.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-admin-add-product"
                  onClick={handleOpenCreateProduct}
                >
                  + Cadastrar Novo Produto
                </button>
              </div>

              {/* Filtros da Tabela */}
              <div className="admin-table-filters-bar">
                <div className="search-filter-input">
                  <span aria-hidden="true">🔍</span>
                  <input
                    type="search"
                    aria-label="Pesquisar produtos do painel"
                    placeholder="Filtrar por nome ou descrição..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <div className="category-select-filter">
                  <label htmlFor="cat-filter">Categoria:</label>
                  <select
                    id="cat-filter"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="all">Todas as Categorias</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <span className="table-count-label">
                  Exibindo {filteredProducts.length} de {products.length} itens
                </span>
              </div>

              {/* Tabela de Produtos */}
              <div className="admin-table-responsive">
                <table className="admin-data-table products-table">
                  <thead>
                    <tr>
                      <th>Foto</th>
                      <th>Produto</th>
                      <th>Categoria</th>
                      <th>Preço</th>
                      <th>Destaque</th>
                      <th>Disponibilidade</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((prod) => {
                      const isActive = prod.is_active === 1 || prod.is_active === true;
                      const isFeatured = prod.is_featured === 1 || prod.is_featured === true;

                      return (
                        <tr key={prod.id} className={!isActive ? 'row-inactive' : ''}>
                          <td className="cell-thumbnail">
                            <img
                              src={prod.image_url || '/images/atlantica-1.jpg'}
                              alt={prod.name}
                              onError={(e) => {
                                e.target.src = '/images/atlantica-1.jpg';
                              }}
                            />
                          </td>
                          <td className="cell-product-meta">
                            <strong>{prod.name}</strong>
                            <small>{prod.description ? `${prod.description.slice(0, 75)}...` : 'Sem descrição'}</small>
                          </td>
                          <td>
                            <span className="cat-badge">{prod.category_name || 'Geral'}</span>
                          </td>
                          <td className="cell-price">
                            <strong>{formatPrice(prod.price)}</strong>
                          </td>
                          <td>
                            <button
                              type="button"
                              className={`btn-toggle-featured ${isFeatured ? 'featured' : ''}`}
                              onClick={() => handleToggleProductFeatured(prod)}
                              title={isFeatured ? 'Remover dos destaques' : 'Destacar produto'}
                            >
                              {isFeatured ? '★ Destaque' : '☆ Comum'}
                            </button>
                          </td>
                          <td>
                            {/* Toggle interativo de Disponibilidade */}
                            <label className="switch-toggle" title={isActive ? 'Produto Visível' : 'Produto Pausado'}>
                              <input
                                type="checkbox"
                                checked={isActive}
                                onChange={() => handleToggleProductActive(prod)}
                              />
                              <span className="slider round"></span>
                              <span className="switch-label-text">
                                {isActive ? 'Ativo' : 'Pausado'}
                              </span>
                            </label>
                          </td>
                          <td className="cell-actions">
                            <button
                              type="button"
                              className="btn-action-edit"
                              onClick={() => handleOpenEditProduct(prod)}
                              title="Editar Produto"
                            >
                              ✏️ Editar
                            </button>
                            <button
                              type="button"
                              className="btn-action-delete"
                              onClick={() => handleDeleteProduct(prod.id, prod.name)}
                              title="Excluir Produto"
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── ABA 3: GESTÃO DE PEDIDOS & LOGÍSTICA ────────────────────────── */}
          {activeTab === 'orders' && (
            <div className="admin-tab-pane">
              <div className="pane-intro-row">
                <div>
                  <h2 className="pane-heading">Pedidos e Logística de Entrega</h2>
                  <p className="pane-subheading">
                    Controle de entregas presenciais, formas de pagamento e status dos pedidos.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-refresh-data"
                  onClick={refreshOrders}
                  disabled={isLoading}
                >
                  🔄 Atualizar Pedidos
                </button>
              </div>

              <div className="admin-table-responsive">
                <table className="admin-data-table orders-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Data</th>
                      <th>Cliente &amp; Contato</th>
                      <th>Endereço Completo de Entrega</th>
                      <th>Pagamento / Troco</th>
                      <th>Observações</th>
                      <th>Valor Total</th>
                      <th>Alterar Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td><strong>#{o.id}</strong></td>
                        <td>
                          {o.created_at ? new Date(o.created_at).toLocaleDateString('pt-BR') : 'Hoje'}
                        </td>
                        <td>
                          <div className="table-client-meta">
                            <strong>{o.customer_name}</strong>
                            <span>{o.customer_phone}</span>
                          </div>
                        </td>
                        <td className="cell-address">
                          {o.delivery_address || 'Endereço a combinar'}
                        </td>
                        <td>
                          <div className="table-payment-info">
                            <strong>
                              {o.payment_method === 'pix' && '🟢 PIX'}
                              {o.payment_method === 'card' && '💳 Cartão na Entrega'}
                              {o.payment_method === 'cash' && '💵 Dinheiro na Entrega'}
                              {!o.payment_method && 'Não informado'}
                            </strong>
                            {o.change_for && <small>Troco para: R$ {o.change_for}</small>}
                          </div>
                        </td>
                        <td className="cell-notes">
                          {o.notes ? <em>"{o.notes}"</em> : <span className="text-muted">—</span>}
                        </td>
                        <td className="cell-price">
                          <strong>{formatPrice(o.total_amount)}</strong>
                        </td>
                        <td>
                          <select
                            className={`select-status status-${o.status}`}
                            value={o.status || 'pendente'}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                          >
                            <option value="pendente">Pendente</option>
                            <option value="preparando">Em Preparo</option>
                            <option value="confirmado">Confirmado</option>
                            <option value="saiu_entrega">Saiu para Entrega</option>
                            <option value="entregue">Entregue / Concluído</option>
                            <option value="cancelado">Cancelado</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── ABA 4: CONFIGURAÇÕES DA LOJA & WHATSAPP ─────────────────────── */}
          {activeTab === 'settings' && (
            <div className="admin-tab-pane">
              <div className="pane-intro-row">
                <div>
                  <h2 className="pane-heading">Configurações Gerais do Catálogo</h2>
                  <p className="pane-subheading">
                    Ajuste o número oficial de WhatsApp que recebe os pedidos e os textos de saudação.
                  </p>
                </div>
              </div>

              <div className="settings-card-wrapper">
                <form className="settings-form" onSubmit={handleSaveSettings}>
                  <div className="settings-field">
                    <label htmlFor="setting-store-name">Nome da Loja</label>
                    <input
                      id="setting-store-name"
                      type="text"
                      required
                      value={settings.store_name}
                      onChange={(e) => setSettings({ ...settings, store_name: e.target.value })}
                    />
                    <small>Exibido no cabeçalho e rodapé do catálogo.</small>
                  </div>

                  <div className="settings-field">
                    <label htmlFor="setting-whatsapp">
                      WhatsApp Oficial para Recebimento de Pedidos
                    </label>
                    <input
                      id="setting-whatsapp"
                      type="text"
                      required
                      placeholder="Ex: 5511999999999"
                      value={settings.whatsapp_number}
                      onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                    />
                    <small>
                      Formato internacional: DDI + DDD + Número sem espaços ou traços.
                    </small>
                  </div>

                  <div className="settings-field">
                    <label htmlFor="setting-greeting">Mensagem Padrão de Saudação</label>
                    <textarea
                      id="setting-greeting"
                      rows="3"
                      value={settings.greeting_message}
                      onChange={(e) => setSettings({ ...settings, greeting_message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-save-settings">
                    Salvar Alterações de Configuração
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* ── MODAL DE CRIAR / EDITAR PRODUTO ─────────────────────────────────── */}
      {isProductModalOpen && (
        <div className="product-modal-backdrop" onClick={() => setIsProductModalOpen(false)}>
          <div className="product-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="product-modal-header">
              <h3>{productForm.id ? '✏️ Editar Produto' : '✨ Cadastrar Novo Produto'}</h3>
              <button
                type="button"
                className="btn-modal-close"
                onClick={() => setIsProductModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="product-modal-form" onSubmit={handleSaveProduct}>
              <div className="form-group-field">
                <label htmlFor="prod-name">Nome do Produto *</label>
                <input
                  id="prod-name"
                  type="text"
                  required
                  placeholder="Ex: Eau de Parfum Amore 100ml"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                />
              </div>

              <div className="form-group-row">
                <div className="form-group-field">
                  <label htmlFor="prod-cat">Categoria *</label>
                  <select
                    id="prod-cat"
                    value={productForm.category_id}
                    onChange={(e) => setProductForm({ ...productForm, category_id: parseInt(e.target.value) })}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group-field">
                  <label htmlFor="prod-price">Preço Oficial (R$) *</label>
                  <input
                    id="prod-price"
                    type="number"
                    step="0.01"
                    required
                    placeholder="100.00"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group-field">
                <label htmlFor="prod-image">URL da Imagem</label>
                <input
                  id="prod-image"
                  type="text"
                  inputMode="url"
                  pattern="https?://.+|/images/.+"
                  placeholder="https://... ou /images/exemplo.jpg"
                  value={productForm.image_url}
                  onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })}
                />
              </div>

              <div className="form-group-field">
                <label htmlFor="prod-desc">Descrição do Produto</label>
                <textarea
                  id="prod-desc"
                  rows="3"
                  placeholder="Detalhes de fragrância, notas olfativas, modo de uso ou benefícios funcionais..."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                />
              </div>

              <div className="form-checkboxes-row">
                <label className="checkbox-control">
                  <input
                    type="checkbox"
                    checked={productForm.is_active}
                    onChange={(e) => setProductForm({ ...productForm, is_active: e.target.checked })}
                  />
                  <span>Disponível no Catálogo (Ativo)</span>
                </label>

                <label className="checkbox-control">
                  <input
                    type="checkbox"
                    checked={productForm.is_featured}
                    onChange={(e) => setProductForm({ ...productForm, is_featured: e.target.checked })}
                  />
                  <span>Destaque na Página Inicial</span>
                </label>
              </div>

              <div className="product-modal-actions">
                <button
                  type="button"
                  className="btn-modal-cancel"
                  onClick={() => setIsProductModalOpen(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-modal-save">
                  {productForm.id ? 'Salvar Alterações' : 'Cadastrar Produto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminPage;
