// src/components/AdminModal.jsx
// Painel Administrativo Completo: Autenticação, CRUD de Produtos, Gestão de Pedidos e Configurações
import React, { useState, useEffect } from 'react';

function AdminModal({ 
  isOpen, 
  onClose, 
  categories, 
  onProductsUpdated, 
  onSettingsUpdated 
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState('');
  const [activeTab, setActiveTab] = useState('products'); // 'products', 'orders', 'settings'

  // Login form state
  const [loginEmail, setLoginEmail] = useState('admin@francisco.com');
  const [loginPassword, setLoginPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');

  // Products state in admin
  const [adminProducts, setAdminProducts] = useState([]);
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [productForm, setProductForm] = useState({
    id: null,
    name: '',
    category_id: categories[0]?.id || 1,
    price: '',
    description: '',
    image_url: '',
    is_featured: false,
    is_active: true
  });

  // Orders state
  const [orders, setOrders] = useState([]);

  // Store settings state
  const [settings, setSettings] = useState({
    store_name: '',
    whatsapp_number: '',
    greeting_message: ''
  });

  // Fetch products and settings when modal opens and is logged in
  useEffect(() => {
    if (isLoggedIn && isOpen) {
      loadAdminProducts();
      loadOrders();
      loadSettings();
    }
  }, [isLoggedIn, isOpen]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    try {
      const res = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.erro || 'Falha na autenticação.');
      }

      setToken(data.token);
      setIsLoggedIn(true);
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const loadAdminProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products?all=true');
      const data = await res.json();
      setAdminProducts(data);
    } catch (err) {
      console.error('Erro ao carregar produtos do admin:', err);
    }
  };

  const loadOrders = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('Erro ao carregar pedidos:', err);
    }
  };

  const loadSettings = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/admin/settings');
      const data = await res.json();
      setSettings(data);
    } catch (err) {
      console.error('Erro ao carregar configurações:', err);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const isUpdating = !!productForm.id;
      const url = isUpdating 
        ? `http://localhost:5000/api/products/${productForm.id}`
        : 'http://localhost:5000/api/products';
      
      const method = isUpdating ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productForm)
      });

      if (!res.ok) throw new Error('Erro ao salvar produto.');

      alert(isUpdating ? 'Produto atualizado!' : 'Produto cadastrado com sucesso!');
      setIsEditingProduct(false);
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
      loadAdminProducts();
      onProductsUpdated();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Tem certeza que deseja remover este produto?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Erro ao excluir produto.');

      loadAdminProducts();
      onProductsUpdated();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      loadOrders();
    } catch (err) {
      alert('Erro ao atualizar status do pedido.');
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (!res.ok) throw new Error('Erro ao salvar configurações.');
      alert('Configurações da loja salvas com sucesso!');
      onSettingsUpdated(settings);
    } catch (err) {
      alert(err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>⚙️ Painel de Gestão do Catálogo</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        {!isLoggedIn ? (
          <div className="admin-login-box">
            <p>Faça login para gerenciar produtos, pedidos e configurações.</p>
            {loginError && <div className="status-box erro">{loginError}</div>}
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>E-mail do Administrador</label>
                <input 
                  type="email" 
                  value={loginEmail} 
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Senha</label>
                <input 
                  type="password" 
                  value={loginPassword} 
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required 
                />
              </div>
              <div className="login-hint">
                <small>💡 Dica didática de acesso: <code>admin@francisco.com</code> / senha: <code>admin123</code></small>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '12px' }}>
                Entrar no Painel
              </button>
            </form>
          </div>
        ) : (
          <div className="admin-dashboard">
            <div className="admin-nav-tabs">
              <button 
                className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
                onClick={() => setActiveTab('products')}
              >
                📦 Produtos ({adminProducts.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                🛍️ Pedidos ({orders.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                ⚙️ WhatsApp & Loja
              </button>
              <button 
                className="tab-btn btn-logout"
                onClick={() => setIsLoggedIn(false)}
              >
                Sair 🚪
              </button>
            </div>

            <div className="admin-tab-content">
              {/* TAB 1: GESTÃO DE PRODUTOS */}
              {activeTab === 'products' && (
                <div>
                  <div className="admin-actions-bar">
                    <h3>Catálogo de Fragrâncias e Produtos</h3>
                    <button 
                      className="btn-primary"
                      onClick={() => {
                        setIsEditingProduct(true);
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
                      }}
                    >
                      + Novo Produto
                    </button>
                  </div>

                  {isEditingProduct && (
                    <form className="admin-form card" onSubmit={handleSaveProduct}>
                      <h4>{productForm.id ? '✏️ Editar Produto' : '✨ Cadastrar Novo Produto'}</h4>
                      
                      <div className="form-row">
                        <div className="form-group flex-2">
                          <label>Nome do Produto *</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="Ex: Eau de Parfum Jasmin Sublime 100ml"
                            value={productForm.name}
                            onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                          />
                        </div>

                        <div className="form-group flex-1">
                          <label>Categoria *</label>
                          <select 
                            value={productForm.category_id}
                            onChange={(e) => setProductForm({...productForm, category_id: e.target.value})}
                          >
                            {categories.map(cat => (
                              <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group flex-1">
                          <label>Preço (R$) *</label>
                          <input 
                            type="number" 
                            step="0.01" 
                            required 
                            placeholder="129.90"
                            value={productForm.price}
                            onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                          />
                        </div>

                        <div className="form-group flex-2">
                          <label>URL da Imagem</label>
                          <input 
                            type="url" 
                            placeholder="https://..."
                            value={productForm.image_url}
                            onChange={(e) => setProductForm({...productForm, image_url: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Descrição e Notas Olfativas</label>
                        <textarea 
                          rows="3"
                          placeholder="Notas de topo: bergamota; Corpo: jasmim..."
                          value={productForm.description}
                          onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                        />
                      </div>

                      <div className="form-checkboxes">
                        <label>
                          <input 
                            type="checkbox" 
                            checked={productForm.is_featured}
                            onChange={(e) => setProductForm({...productForm, is_featured: e.target.checked})}
                          />
                          ⭐ Produto em Destaque
                        </label>
                        <label>
                          <input 
                            type="checkbox" 
                            checked={productForm.is_active}
                            onChange={(e) => setProductForm({...productForm, is_active: e.target.checked})}
                          />
                          ✅ Ativo no Catálogo
                        </label>
                      </div>

                      <div className="form-buttons">
                        <button type="submit" className="btn-primary">Salvar Produto</button>
                        <button 
                          type="button" 
                          className="btn-cancel"
                          onClick={() => setIsEditingProduct(false)}
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="table-responsive">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Foto</th>
                          <th>Nome</th>
                          <th>Categoria</th>
                          <th>Preço</th>
                          <th>Status</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {adminProducts.map(p => (
                          <tr key={p.id}>
                            <td>#{p.id}</td>
                            <td>
                              <img src={p.image_url} alt="" className="table-thumbnail" />
                            </td>
                            <td><strong>{p.name}</strong></td>
                            <td>{p.category_name}</td>
                            <td>R$ {parseFloat(p.price).toFixed(2).replace('.', ',')}</td>
                            <td>
                              <span className={`badge-status ${p.is_active ? 'active' : 'inactive'}`}>
                                {p.is_active ? 'Ativo' : 'Pausado'}
                              </span>
                            </td>
                            <td>
                              <button 
                                className="btn-table-action"
                                onClick={() => {
                                  setProductForm({
                                    id: p.id,
                                    name: p.name,
                                    category_id: p.category_id,
                                    price: p.price,
                                    description: p.description || '',
                                    image_url: p.image_url || '',
                                    is_featured: !!p.is_featured,
                                    is_active: !!p.is_active
                                  });
                                  setIsEditingProduct(true);
                                }}
                              >
                                ✏️
                              </button>
                              <button 
                                className="btn-table-action btn-del"
                                onClick={() => handleDeleteProduct(p.id)}
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 2: GESTÃO DE PEDIDOS */}
              {activeTab === 'orders' && (
                <div>
                  <h3>Pedidos Registrados</h3>
                  <div className="table-responsive">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>#ID</th>
                          <th>Cliente</th>
                          <th>WhatsApp</th>
                          <th>Total</th>
                          <th>Status</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map(o => (
                          <tr key={o.id}>
                            <td><strong>#{o.id}</strong></td>
                            <td>{o.customer_name}</td>
                            <td>{o.customer_phone}</td>
                            <td>R$ {parseFloat(o.total_amount).toFixed(2).replace('.', ',')}</td>
                            <td>
                              <span className={`badge-order ${o.status}`}>
                                {o.status}
                              </span>
                            </td>
                            <td>
                              <select 
                                value={o.status}
                                onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                              >
                                <option value="pendente">Pendente</option>
                                <option value="confirmado">Confirmado</option>
                                <option value="entregue">Entregue</option>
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

              {/* TAB 3: CONFIGURAÇÕES DA LOJA / WHATSAPP */}
              {activeTab === 'settings' && (
                <form className="admin-form" onSubmit={handleSaveSettings}>
                  <h3>Configurações do Catálogo & Contato</h3>
                  <div className="form-group">
                    <label>Nome do Catálogo / Loja</label>
                    <input 
                      type="text" 
                      value={settings.store_name || ''}
                      onChange={(e) => setSettings({...settings, store_name: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Número do WhatsApp para Receber Pedidos (com DDI e DDD)</label>
                    <input 
                      type="text" 
                      placeholder="Somente dígitos, ex.: 551199999999"
                      value={settings.whatsapp_number || ''}
                      onChange={(e) => setSettings({...settings, whatsapp_number: e.target.value})}
                      required
                    />
                    <small>Formato recomendado: 55 + DDD + 9 dígitos (apenas números)</small>
                  </div>

                  <div className="form-group">
                    <label>Mensagem Padrão de Saudação</label>
                    <textarea 
                      rows="3"
                      value={settings.greeting_message || ''}
                      onChange={(e) => setSettings({...settings, greeting_message: e.target.value})}
                    />
                  </div>

                  <button type="submit" className="btn-primary">
                    Salvar Alterações
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminModal;

