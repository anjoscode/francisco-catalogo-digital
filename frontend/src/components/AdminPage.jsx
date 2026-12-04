// src/components/AdminPage.jsx
// Página Dedicada e Rota Protegida de Gestão Administrativa (/admin)
// Inclui Dashboard Analítico com Gráficos Interativos, CRUD Completo de Produtos e Gestão de Pedidos
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { formatPrice } from '../config/storeConfig';
import { productMainPhoto } from '../config/productMedia';
import { StorefrontIcon, StorefrontMark } from './StorefrontIcon';
import AdminCharts from './AdminCharts';
import AdminReviews from './AdminReviews';
import './AdminPageBase.css';
import './AdminPage.css';

const orderLabels = {
  pendente: 'Pendente', confirmado: 'Confirmado', preparando: 'Em preparo',
  pronto_retirada: 'Pronto para retirada', retirado: 'Retirado',
  saiu_entrega: 'Saiu para entrega', entregue: 'Entregue', cancelado: 'Cancelado',
};
const fulfillmentLabels = { pickup: 'Retirada no local', delivery: 'Entrega em domicílio', legacy: 'Modalidade não registrada' };
const paymentLabels = { pix: 'PIX', card: 'Cartão', cash: 'Dinheiro' };
const labelsForOrder = (method) => {
  if (method === 'pickup') return { ...orderLabels, saiu_entrega: undefined, entregue: undefined };
  if (method === 'delivery') return { ...orderLabels, pronto_retirada: undefined, retirado: undefined };
  return { ...orderLabels, pronto_retirada: undefined, retirado: undefined, saiu_entrega: 'Aguardando recebimento', entregue: 'Concluído' };
};
const volumePattern = /\b(\d+(?:[.,]\d+)?)\s*(ml|kg|g|l)\b/i;
const productVolume = (name) => { const m = name.match(volumePattern); return m ? m[1] + ' ' + m[2].toLowerCase() : ''; };
const normalizeSearch = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
const timestamp = (value) => Date.parse(value) || 0;
const dateLabel = (value) => timestamp(value) ? new Date(value).toLocaleString('pt-BR', {dateStyle:'short',timeStyle:'short'}) : '—';

import { API_BASE_URL } from '../config/api';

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
  categories: providedCategories = []
}) {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'products', 'orders', 'settings'
  const [products, setProducts] = useState([]);
  const [addedCategories, setAddedCategories] = useState([]);
  const categories = [...new Map([...providedCategories, ...addedCategories].map(category => [String(category.id), category])).values()];
  const [categoryName, setCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const [creatingCategory, setCreatingCategory] = useState(false);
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
  const [volumeFilter, setVolumeFilter] = useState('');
  const [availability, setAvailability] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState('');
  const [fulfillmentFilter, setFulfillmentFilter] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [period, setPeriod] = useState('30');
  const [system, setSystem] = useState(null);
  const [lastLoaded, setLastLoaded] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);
  const [priceReview, setPriceReview] = useState(null);
  const [saving, setSaving] = useState(false);
  const mutationLocks = useRef(new Set());
  const [busyKeys, setBusyKeys] = useState([]);
  const beginMutation = key => {
    if (mutationLocks.current.has(key)) return false;
    mutationLocks.current.add(key);
    setBusyKeys([...mutationLocks.current]);
    return true;
  };
  const endMutation = key => {
    mutationLocks.current.delete(key);
    setBusyKeys([...mutationLocks.current]);
  };
  const [formError, setFormError] = useState('');

  // Login form se não estiver autenticado como admin
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Modal / Formulário de Criação/Edição de Produto
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [initialForm, setInitialForm] = useState(null);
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
      const [, loadedOrders, settingsResponse, systemStatus] = await Promise.all([
        fetchProducts(signal),
        readOrders(signal),
        adminFetch(API_BASE_URL + '/admin/settings', { signal }),
        fetch(API_BASE_URL + '/status', { signal }).then(r => r.ok ? r.json() : null).catch(() => null),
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
        setSystem(systemStatus);
        setLastLoaded(new Date());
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

  const fallbackMode = /^Fallback/i.test(system?.modo_banco || '');
  const persistentMode = /^MySQL Ativo/i.test(system?.modo_banco || '');
  const chronologicalOrders = useMemo(() => [...orders].sort((a, b) => timestamp(b.created_at) - timestamp(a.created_at) || Number(b.id) - Number(a.id)), [orders]);
  const periodEnd = new Date(lastLoaded || 0);
  periodEnd.setHours(23, 59, 59, 999);
  const periodStart = new Date(periodEnd);
  periodStart.setHours(0, 0, 0, 0);
  if (period) periodStart.setDate(periodStart.getDate() - Number(period) + 1);
  const periodOrders = chronologicalOrders.filter(o => !period || (timestamp(o.created_at) >= periodStart.getTime() && timestamp(o.created_at) <= periodEnd.getTime()));
  const activeCount = products.filter(p => Number(p.is_active) === 1).length;
  const pendingCount = periodOrders.filter(o => o.status === 'pendente').length;
  const metrics = [
    { icon: 'bag', label: 'Produtos cadastrados', value: products.length, note: 'No catálogo' },
    { icon: 'tag', label: 'Produtos inativos', value: products.length - activeCount, note: activeCount + ' ativos no catálogo' },
    { icon: 'cart', label: 'Pedidos registrados', value: periodOrders.length, note: 'No período selecionado' },
    { icon: 'shield', label: 'Pedidos pendentes', value: pendingCount, note: 'Aguardando atendimento' },
  ];
  const availableVolumes = [...new Set(products.map(p => productVolume(p.name)).filter(Boolean))].sort((a,b) => a.localeCompare(b,'pt-BR',{numeric:true}));
  const filteredProducts = products.filter(p => normalizeSearch(p.name).includes(normalizeSearch(searchTerm))
    && (categoryFilter === 'all' || String(p.category_id) === categoryFilter)
    && (!volumeFilter || productVolume(p.name) === volumeFilter)
    && (!availability || Number(p.is_active) === Number(availability)));
  const filteredOrders = chronologicalOrders.filter(o => (!orderFilter || o.status === orderFilter)
    && (!fulfillmentFilter || (o.fulfillment_method || 'legacy') === fulfillmentFilter)
    && [o.id, o.customer_name, o.customer_phone].some(value => normalizeSearch(value).includes(normalizeSearch(orderSearch.replace(/^#/, '')))));
  const dayCounts = new Map();
  if (period) {
    const day = new Date(periodStart);
    while (day <= periodEnd) {
      dayCounts.set(day.toLocaleDateString('pt-BR'), 0);
      day.setDate(day.getDate() + 1);
    }
  }
  for (const order of [...periodOrders].reverse()) {
    const time = timestamp(order.created_at);
    if (!time) continue;
    const label = new Date(time).toLocaleDateString('pt-BR');
    dayCounts.set(label, (dayCounts.get(label) || 0) + 1);
  }
  const dates = [...dayCounts.entries()];
  const navigate = (tab) => { setActiveTab(tab); setMenuOpen(false); };
  const createCategory = async (event) => {
    event.preventDefault();
    const name = categoryName.trim();
    if (!name || creatingCategory) return;
    setCreatingCategory(true); setCategoryError('');
    try {
      const response = await adminFetch(API_BASE_URL + '/categories', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) });
      const category = await response.json();
      if (!response.ok) throw new Error(category.erro || 'Não foi possível cadastrar a categoria.');
      setAddedCategories(current => [...current, category]);
      setCategoryName('');
      onShowToast?.(persistentMode ? 'Categoria cadastrada.' : 'Categoria cadastrada nesta sessão. Persistência não confirmada.', 'success');
    } catch (error) { setCategoryError(error.message); }
    finally { setCreatingCategory(false); }
  };
  const showItems = async (id) => {
    setOrderDetails({ id, loading: true });
    try {
      const response = await adminFetch(API_BASE_URL + '/orders/' + id + '/items');
      if (!response.ok) throw new Error('Não foi possível carregar os itens.');
      const items = await response.json();
      setOrderDetails(current => current?.id === id ? { id, items } : current);
    } catch (error) { setOrderDetails(current => current?.id === id ? { id, error: error.message } : current); }
  };
  // Alternar Disponibilidade (Ativo/Inativo) com toggle direto
  const handleToggleProductActive = async (product) => {
    const newActiveState = Number(product.is_active) !== 1;
    if (!newActiveState && !window.confirm('Pausar este produto no catálogo público?')) return;
    const mutationKey = 'product:' + product.id;
    if (!beginMutation(mutationKey)) return;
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
    } finally { endMutation(mutationKey); }
  };

  // Alternar Destaque
  const handleToggleProductFeatured = async (product) => {
    const newFeaturedState = !(product.is_featured === 1 || product.is_featured === true);
    const mutationKey = 'product:' + product.id;
    if (!beginMutation(mutationKey)) return;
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
    } finally { endMutation(mutationKey); }
  };

  // Abrir modal para novo produto
  const handleOpenCreateProduct = () => {
    setFormError(''); setPriceReview(null); setInitialForm(null);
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
    setFormError(''); setPriceReview(null);
    const draft = {
      id: prod.id,
      name: prod.name,
      category_id: prod.category_id,
      price: prod.price,
      description: prod.description || '',
      image_url: prod.image_url || '',
      is_featured: prod.is_featured === 1 || prod.is_featured === true,
      is_active: prod.is_active === 1 || prod.is_active === true
    };
    setInitialForm(draft);
    setProductForm(draft);
    setIsProductModalOpen(true);
  };

  const closeProduct = () => {
    if (saving) return;
    const changed = initialForm ? JSON.stringify(initialForm) !== JSON.stringify(productForm)
      : [productForm.name, productForm.price, productForm.description, productForm.image_url].some(v => String(v).trim()) || productForm.is_featured || !productForm.is_active || productForm.category_id !== (categories[0]?.id || 1);
    if (!changed || window.confirm('Sair e descartar as alterações do produto?')) setIsProductModalOpen(false);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (saving) return;
    const price = Number(productForm.price);
    if (!productForm.name.trim() || String(productForm.price).trim() === '' || !Number.isFinite(price) || price <= 0 || price > 99999999.99 || Math.abs(price * 100 - Math.round(price * 100)) > 0.000001 || productForm.name.trim().length > 150) {
      setFormError('Informe um nome de até 150 caracteres e um preço positivo com até duas casas decimais.'); return;
    }
    const previous = products.find(p => p.id === productForm.id);
    if (previous && Number(previous.price) !== price && priceReview !== price) { setPriceReview(price); return; }
    setSaving(true); setFormError('');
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
        body: JSON.stringify({ ...productForm, name: productForm.name.trim(), price })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.erro || 'Falha ao salvar produto.');

      setIsProductModalOpen(false);
      await fetchProducts();

      if (onShowToast) {
        onShowToast(
          isUpdating
            ? (persistentMode ? 'Produto atualizado.' : 'Produto atualizado nesta sessão. Persistência não confirmada.')
            : (persistentMode ? 'Produto cadastrado.' : 'Produto cadastrado nesta sessão. Persistência não confirmada.'),
          'success'
        );
      }
    } catch (err) {
      setFormError(err.message);
    } finally { setSaving(false); }
  };

  // Excluir produto
  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Tem certeza que deseja excluir o produto "${name}" do catálogo?`)) return;

    const mutationKey = 'product:' + id;
    if (!beginMutation(mutationKey)) return;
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
    } finally { endMutation(mutationKey); }
  };

  // Atualizar Status do Pedido
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    const mutationKey = 'order:' + orderId;
    if (!beginMutation(mutationKey)) return;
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
        onShowToast(`Status do Pedido #${orderId} alterado para "${orderLabels[newStatus] || newStatus}".`, 'success');
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message, 'error');
    } finally { endMutation(mutationKey); }
  };

  // Salvar Configurações da Loja
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    const mutationKey = 'settings';
    if (!beginMutation(mutationKey)) return;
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
    } finally { endMutation(mutationKey); }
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

            <form onSubmit={handleAdminLogin} autoComplete="off">
              <div className="admin-input-group">
                <label htmlFor="admin-email">E-mail do Administrador</label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  placeholder="Digite seu e-mail"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  autoComplete="username" name="admin-access-email"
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
                  autoComplete="current-password" name="admin-access-password"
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
    <div className="admin-page-root admin-refined">

      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div className="admin-heading"><h1>Painel Administrativo</h1><p>{settings.store_name}</p></div>
          <div className="admin-topbar-user">
            <span className="admin-identity"><StorefrontIcon name="user" />{currentUser?.name || 'Administrador'}</span>
            <button type="button" onClick={onToggleTheme}>{theme === 'dark' ? 'Tema claro' : 'Tema escuro'}</button>
            <button type="button" onClick={onNavigateToCatalog}>Ver loja ↗</button>
            <button type="button" onClick={onLogout}>Sair</button>
          </div>
        </div>
      </header>

      <aside className="admin-sidebar">
        <button className="admin-sidebar-toggle" type="button" aria-controls="admin-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>Menu do painel <span aria-hidden="true">⌄</span></button>
        <div className="admin-sidebar-brand"><StorefrontMark /><strong>FRANCISCO</strong><small>Produtos &amp; Bem-Estar</small></div>
        <nav id="admin-navigation" className={menuOpen ? 'is-open' : ''} aria-label="Navegação administrativa">
          {[
            ['dashboard', 'shield', 'Painel'], ['products', 'bag', 'Produtos'], ['categories', 'tag', 'Categorias'],
            ['orders', 'cart', 'Pedidos'], ['reviews', 'message', 'Avaliações'], ['settings', 'wellness', 'Configurações'],
          ].map(([tab, icon, label]) => (
            <button key={tab} type="button" className="admin-nav-item" aria-current={activeTab === tab ? 'page' : undefined} onClick={() => navigate(tab)}>
              <StorefrontIcon name={icon} /> {label}
              {tab === 'orders' && orders.length > 0 && <span>{orders.length}</span>}
            </button>
          ))}
        </nav>
      </aside>
      <main className="admin-main-viewport">
        <div className="admin-content-container">
          {dataError && <div className="admin-error-box" role="alert">{dataError} <button type="button" onClick={() => loadAllData()}>Tentar novamente</button></div>}
          {fallbackMode && <p className="admin-mode-notice" role="status">Modo de contingência. Inclui pedidos de demonstração. Alterações ficam em memória até o próximo reinício.</p>}
          {isLoading && <p role="status" className="admin-mode-notice">Carregando dados do painel…</p>}

          {activeTab === 'dashboard' && (
            <div className="admin-tab-pane">
              <div className="pane-intro-row admin-overview">
                <div><h2 className="pane-heading">Visão geral da loja</h2><p className="pane-subheading">Acompanhe produtos, pedidos e a operação do catálogo.</p></div>
                <label>Período dos pedidos <select value={period} onChange={e => setPeriod(e.target.value)}><option value="7">Últimos 7 dias</option><option value="30">Últimos 30 dias</option><option value="">Todo o período</option></select></label>
              </div>
              <div className="admin-dashboard-grid">
                <div className="admin-dashboard-content">
                  <div className="metrics-grid">
                    {metrics.map(({ label, value, note, icon }) => (
                      <section className="metric-card" key={label}>
                        <span className="metric-label"><StorefrontIcon name={icon} /> {label}</span>
                        <strong className="metric-value">{isLoading || dataError ? '—' : value}</strong>
                        <small className="metric-footer-note">{note}</small>
                        {!isLoading && !dataError && <small className="metric-footer-note">{note}</small>}
                      </section>
                    ))}
                  </div>
                  {!isLoading && !dataError && <AdminCharts dates={dates} products={products} activeCount={activeCount} orders={periodOrders} orderLabels={orderLabels} />}
                  <section className="admin-surface">
                    <div className="recent-orders-header"><h3>Últimos pedidos recebidos</h3><button className="btn-view-all-orders" type="button" onClick={() => navigate('orders')}>Ver todos os pedidos →</button></div>
                    <div className="admin-table-responsive">
                      <table className="admin-data-table">
                        <thead><tr><th>Pedido</th><th>Cliente</th><th>Total</th><th>Pagamento</th><th>Situação</th><th>Data</th><th>Itens</th></tr></thead>
                        <tbody>
                          {!isLoading && !dataError && !chronologicalOrders.length && <tr><td colSpan={7}>Nenhum pedido registrado.</td></tr>}
                          {!isLoading && !dataError && chronologicalOrders.slice(0,5).map(o => <tr key={o.id}>
                            <td><strong>#{o.id}</strong></td><td>{o.customer_name}</td><td>{formatPrice(o.total_amount)}</td>
                            <td>{paymentLabels[o.payment_method] || 'Não informado'}</td>
                            <td><span className={'admin-order-status status-' + o.status}>{labelsForOrder(o.fulfillment_method)[o.status] || o.status || '—'}</span></td>
                            <td>{dateLabel(o.created_at)}</td><td><button type="button" onClick={() => showItems(o.id)} aria-label={'Ver itens do pedido ' + o.id}>Ver itens</button></td>
                          </tr>)}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
                <aside className="admin-dashboard-rail">
                  <section className="admin-surface admin-quick-actions"><h3>Ações rápidas</h3>
                    <button type="button" onClick={() => { navigate('products'); handleOpenCreateProduct(); }}><StorefrontIcon name="bag" /> Cadastrar produto <span aria-hidden="true">›</span></button>
                    <button type="button" onClick={() => navigate('products')}><StorefrontIcon name="tag" /> Gerenciar produtos <span aria-hidden="true">›</span></button>
                    <button type="button" onClick={() => navigate('orders')}><StorefrontIcon name="cart" /> Ver pedidos <span aria-hidden="true">›</span></button>
                    <button type="button" onClick={() => navigate('settings')}><StorefrontIcon name="wellness" /> Configurar a loja <span aria-hidden="true">›</span></button>
                  </section>
                  <section className="admin-surface admin-system"><h3>Status do sistema</h3>
                    <dl><div><dt>API</dt><dd>{system?.status === 'ok' ? 'Online' : 'Sem confirmação'}</dd></div>
                      <div><dt>Banco de dados</dt><dd>{persistentMode ? 'MySQL conectado' : fallbackMode ? 'Em contingência' : 'Sem confirmação'}</dd></div>
                      <div><dt>Última leitura</dt><dd>{dateLabel(lastLoaded)}</dd></div></dl>
                    <button type="button" onClick={() => loadAllData()} disabled={isLoading}>Atualizar dados</button>
                  </section>
                </aside>
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <section className="admin-surface"><h2 className="pane-heading">Categorias</h2>
              <form className="admin-table-filters-bar" onSubmit={createCategory}><label>Nome da nova categoria <input required maxLength={100} value={categoryName} onChange={e => setCategoryName(e.target.value)} /></label><button className="btn-refresh-data" type="submit" disabled={creatingCategory}>Cadastrar categoria</button></form>
              {categoryError && <p role="alert">{categoryError}</p>}
              <div className="admin-table-responsive"><table className="admin-data-table">
                <thead><tr><th>Categoria</th><th>Produtos vinculados</th></tr></thead>
                <tbody>{categories.map(category => <tr key={category.id}><td>{category.name}</td><td>{products.filter(p => String(p.category_id) === String(category.id)).length}</td></tr>)}
                {!categories.length && <tr><td colSpan={2}>Nenhuma categoria disponível.</td></tr>}</tbody>
              </table></div>
            </section>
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
                  <StorefrontIcon name="search" />
                  <input
                    type="search"
                    aria-label="Pesquisar produtos do painel"
                    placeholder="Buscar por nome…"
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

                <button type="button" className="btn-refresh-data" onClick={() => { setSearchTerm(''); setCategoryFilter('all'); setVolumeFilter(''); setAvailability(''); }}>Limpar filtros</button>
                <span className="table-count-label">
                  Exibindo {filteredProducts.length} de {products.length} itens
                </span>
                <label>Volume <select value={volumeFilter} onChange={e => setVolumeFilter(e.target.value)}><option value="">Todos</option>{availableVolumes.map(v => <option key={v}>{v}</option>)}</select></label>
                <label>Situação no catálogo <select value={availability} onChange={e => setAvailability(e.target.value)}><option value="">Todas</option><option value="1">Ativos</option><option value="0">Inativos</option></select></label>
              </div>

              {/* Tabela de Produtos */}
              <div className="admin-table-responsive">
                <table className="admin-data-table products-table">
                  <thead>
                    <tr>
                      <th>Foto</th>
                      <th>Produto</th>
                      <th>Categoria</th>
                      <th>Volume</th><th>Preço</th>
                      <th>Destaque</th>
                      <th>Situação no catálogo</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!isLoading && !filteredProducts.length && <tr><td colSpan={8}>Nenhum produto encontrado.</td></tr>}
                    {filteredProducts.map((prod) => {
                      const isActive = prod.is_active === 1 || prod.is_active === true;
                      const isFeatured = prod.is_featured === 1 || prod.is_featured === true;

                      return (
                        <tr key={prod.id} className={!isActive ? 'row-inactive' : ''}>
                          <td className="cell-thumbnail">
                            {productMainPhoto(prod) && <img src={productMainPhoto(prod)} alt="" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} />}
                          </td>
                          <td className="cell-product-meta">
                            <strong>{prod.name}</strong>
                            <small>{prod.description ? `${prod.description.slice(0, 75)}...` : 'Sem descrição'}</small>
                          </td>
                          <td>
                            <span className="cat-badge">{prod.category_name || 'Geral'}</span>
                          </td>
                          <td>{productVolume(prod.name) || "—"}</td><td className="cell-price">
                            <strong>{formatPrice(prod.price)}</strong>
                          </td>
                          <td>
                            <button
                              type="button"
                              className={`btn-toggle-featured ${isFeatured ? 'featured' : ''}`}
                              disabled={busyKeys.includes('product:' + prod.id)}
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
                                disabled={busyKeys.includes('product:' + prod.id)}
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
                              disabled={busyKeys.includes('product:' + prod.id)}
                              onClick={() => handleOpenEditProduct(prod)}
                              title="Editar Produto"
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              className="btn-action-delete"
                              disabled={busyKeys.includes('product:' + prod.id)}
                              onClick={() => handleDeleteProduct(prod.id, prod.name)}
                              title="Excluir Produto" aria-label={`Excluir ${prod.name}`}
                            >
                              <StorefrontIcon name="trash" />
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
                  <h2 className="pane-heading">Pedidos e Retiradas</h2>
                  <p className="pane-subheading">
                    Acompanhe retiradas, entregas, pagamentos e situações dos pedidos.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-refresh-data"
                  onClick={refreshOrders}
                  disabled={isLoading}
                >
                  Atualizar Pedidos
                </button>
              </div>

              <div className="admin-table-filters-bar"><label>Buscar pedidos <input type="search" value={orderSearch} onChange={e => setOrderSearch(e.target.value)} placeholder="Número, nome ou telefone" /></label><label>Situação <select value={orderFilter} onChange={e => setOrderFilter(e.target.value)}><option value="">Todas</option>{Object.entries(orderLabels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
                <label>Recebimento <select aria-label="Recebimento" value={fulfillmentFilter} onChange={e => setFulfillmentFilter(e.target.value)}>
                  <option value="">Todos</option>{Object.entries(fulfillmentLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select></label>
                <button type="button" className="btn-refresh-data" onClick={() => { setOrderSearch(''); setOrderFilter(''); setFulfillmentFilter(''); }}>Limpar filtros</button><span className="table-count-label" role="status">{filteredOrders.length} de {orders.length} pedidos</span></div>
              <div className="admin-table-responsive">
                <table className="admin-data-table orders-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Data</th>
                      <th>Cliente &amp; Contato</th>
                      <th>Local registrado no pedido</th>
                      <th>Pagamento / Troco</th>
                      <th>Observações</th>
                      <th>Valor Total</th>
                      <th>Alterar Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!isLoading && !filteredOrders.length && <tr><td colSpan={8}>Nenhum pedido encontrado.</td></tr>}
                    {filteredOrders.map((o) => (
                      <tr key={o.id}>
                        <td><strong>#{o.id}</strong><br/><button type="button" onClick={() => showItems(o.id)}>Ver itens</button></td>
                        <td>
                          {dateLabel(o.created_at)}
                        </td>
                        <td>
                          <div className="table-client-meta">
                            <strong>{o.customer_name}</strong>
                            <span>{o.customer_phone}</span>
                          </div>
                        </td>
                        <td className="cell-address">
                          <strong>{fulfillmentLabels[o.fulfillment_method || 'legacy']}</strong><br />
                          {o.delivery_address || 'Local não registrado'}
                        </td>
                        <td>
                          <div className="table-payment-info">
                            <strong>{paymentLabels[o.payment_method] || "Não informado"}</strong>
                            {o.change_for && <small>Troco: {o.change_for}</small>}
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
                            aria-label={`Situação do pedido ${o.id}`}
                            className={`select-status status-${o.status}`}
                            value={o.status || 'pendente'}
                            disabled={busyKeys.includes('order:' + o.id)}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                          >
                            {Object.entries(labelsForOrder(o.fulfillment_method)).map(([value, label]) =>
                              label && <option key={value} value={value}>{label}</option>
                            )}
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
          {activeTab === 'reviews' && <AdminReviews apiBase={API_BASE_URL} adminFetch={adminFetch} />}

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
                      WhatsApp do Revendedor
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

                  <button type="submit" className="btn-save-settings" disabled={busyKeys.includes('settings')}>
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
        <div className="product-modal-backdrop" onClick={closeProduct}>
          <div className="product-modal-card" role="dialog" aria-modal="true" aria-label="Editar dados do produto" onKeyDown={e => { if (e.key === "Escape") closeProduct(); }} onClick={(e) => e.stopPropagation()}>
            <div className="product-modal-header">
              <h3>{productForm.id ? 'Editar Produto' : '✨ Cadastrar Novo Produto'}</h3>
              <button
                type="button"
                className="btn-modal-close" aria-label="Fechar formulário do produto"
                onClick={closeProduct}
              >
                ✕
              </button>
            </div>

            <form className="product-modal-form" onSubmit={handleSaveProduct}>
              <div className="form-group-field">
                <label htmlFor="prod-name">Nome do produto e volume *</label>
                <input
                  id="prod-name"
                  autoFocus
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
                  <label htmlFor="prod-price">Preço (R$) *</label>
                  <input
                    id="prod-price"
                    type="number"
                    step="0.01"
                    min="0"
                    max="99999999.99"
                    required
                    placeholder="100.00"
                    value={productForm.price}
                    onChange={(e) => { setPriceReview(null); setProductForm({ ...productForm, price: e.target.value }); }}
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

              {/^https?:\/\/|^\/images\//i.test(productForm.image_url) && <img key={productForm.image_url} className="admin-photo-preview" src={productForm.image_url} alt="Prévia da fotografia" onError={e => { e.currentTarget.hidden = true; }} />}
              {formError && <p className="admin-error-box" role="alert">{formError}</p>}
              {priceReview !== null && <p className="admin-mode-notice" role="status">Confirme a mudança de {formatPrice(initialForm?.price)} para {formatPrice(priceReview)}.</p>}
              <div className="product-modal-actions">
                <button
                  type="button"
                  className="btn-modal-cancel"
                  onClick={closeProduct}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-modal-save" disabled={saving}>
                  {saving ? "Salvando…" : priceReview !== null ? "Confirmar novo preço" : productForm.id ? "Salvar alterações" : "Cadastrar produto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {orderDetails && <dialog ref={node => { if (node && !node.open) node.showModal(); }} onCancel={() => setOrderDetails(null)} className="admin-order-details" aria-labelledby="order-detail-heading">
        <h2 id="order-detail-heading">Itens do pedido #{orderDetails.id}</h2>
        {orderDetails.loading && <p role="status">Carregando itens…</p>}
        {orderDetails.error && <p role="alert">{orderDetails.error}</p>}
        {orderDetails.items?.length === 0 && <p>Nenhum item disponível para este pedido.</p>}
        {orderDetails.items?.length > 0 && <ul>{orderDetails.items.map(item => <li key={item.id}>{item.quantity} × {item.product_name} · {formatPrice(item.unit_price)} por unidade</li>)}</ul>}
        <button type="button" autoFocus onClick={() => setOrderDetails(null)}>Fechar</button>
      </dialog>}
    </div>
  );
}

export default AdminPage;
