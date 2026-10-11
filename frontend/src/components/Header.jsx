// src/components/Header.jsx
// Cabeçalho Boutique Premium — FRANCISCO — Produtos & Bem-Estar
// Suporte a Tema Claro/Escuro, autenticação de clientes, navegação administrativa e ações interativas
import React from 'react';

function Header({
  searchTerm,
  setSearchTerm,
  cartCount,
  onOpenOrderDrawer,
  onOpenAssistant,
  onOpenAdmin,
  storeName,
  currentUser = null,
  onOpenAuth = null,
  onLogout = null,
  theme = 'light',
  onToggleTheme = null,
  onNavigateHome = null
}) {
  const firstName = currentUser?.name ? currentUser.name.split(' ')[0] : '';
  const isAdmin = currentUser?.role === 'admin';

  return (
    <header className="header-boutique">
      <div className="header-boutique-inner">

        {/* Marca / Identidade Boutique com clique para Home */}
        <div
          className="brand-boutique"
          title={storeName || 'FRANCISCO — Produtos & Bem-Estar'}
          onClick={onNavigateHome}
          style={{ cursor: onNavigateHome ? 'pointer' : 'default' }}
        >
          <div className="brand-logo-mark" aria-hidden="true">
            <span>F</span>
          </div>
          <div className="brand-text-block">
            <span className="brand-main-name">FRANCISCO</span>
            <span className="brand-tagline">Produtos &amp; Bem-Estar</span>
          </div>
          <span className="brand-reseller-badge">Revenda Oficial</span>
        </div>

        {/* Barra de Busca Flexível */}
        <div className="header-search-container">
          <div className="header-search-box">
            <span className="search-icon-svg" aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Buscar perfumes, Geoflex, Café Marita..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Buscar produtos no catálogo"
            />
            {searchTerm && (
              <button
                type="button"
                className="btn-clear-search"
                onClick={() => setSearchTerm('')}
                aria-label="Limpar termo de busca"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Ações e Navegação */}
        <nav className="header-nav-actions" aria-label="Ações do cabeçalho">
          
          {/* 1. Alternador de Tema (Dark / Light Mode) */}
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

          {/* 2. Assistente Inteligente */}
          <button
            type="button"
            className="btn-header-quiz"
            onClick={onOpenAssistant}
            title="Consultoria Rápida: Encontre o Produto Ideal"
            aria-label="Abrir assistente de produto ideal"
          >
            <span className="quiz-star-icon" aria-hidden="true">✨</span>
            <span className="quiz-header-text">Encontre o Ideal</span>
          </button>

          {/* 3. Botão Fixo/Destaque Meu Pedido */}
          <button
            type="button"
            className="btn-header-order"
            onClick={onOpenOrderDrawer}
            title="Abrir Meu Pedido"
            aria-label={`Meu Pedido com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
          >
            <span className="cart-icon" aria-hidden="true">🛒</span>
            <span className="order-btn-label">Meu Pedido</span>
            <span className="order-counter-badge" aria-live="polite">
              ({cartCount})
            </span>
          </button>

          {/* 4. Autenticação: Cliente ou Gestor */}
          {currentUser ? (
            <div className="header-user-menu">
              <div className="user-greeting-box">
                <span className="user-avatar-circle" aria-hidden="true">
                  {firstName.charAt(0).toUpperCase()}
                </span>
                <div className="user-name-meta">
                  <span className="user-greeting-name">Olá, {firstName}</span>
                  <span className={`user-role-badge ${isAdmin ? 'role-admin' : 'role-client'}`}>
                    {isAdmin ? 'Admin' : 'Cliente'}
                  </span>
                </div>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  className="btn-header-admin-nav"
                  onClick={onOpenAdmin}
                  title="Acessar Painel Administrativo (/admin)"
                >
                  Painel Gestor ⚙️
                </button>
              )}

              {onLogout && (
                <button
                  type="button"
                  className="btn-header-logout"
                  onClick={onLogout}
                  title="Encerrar sessão"
                  aria-label="Sair da conta"
                >
                  Sair
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="btn-header-auth"
              onClick={onOpenAuth}
              title="Acessar Conta ou Cadastrar-se"
              aria-label="Acessar conta ou criar cadastro de cliente"
            >
              <span className="auth-user-icon" aria-hidden="true">👤</span>
              <span className="auth-btn-label">Entrar / Cadastrar</span>
            </button>
          )}

          {/* 5. Acesso Exclusivo à Gestão via Ícone de Engrenagem (leva para /admin) */}
          {!isAdmin && (
            <button
              type="button"
              className="btn-header-admin-subtle"
              onClick={(e) => {
                e.preventDefault();
                onOpenAdmin();
              }}
              title="Acesso Gestor / Área Administrativa (/admin)"
              aria-label="Abrir painel de gestão"
            >
              ⚙️
            </button>
          )}

        </nav>

      </div>
    </header>
  );
}

export default Header;
