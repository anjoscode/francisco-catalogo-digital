// src/components/Header.jsx
// Cabeçalho Boutique Premium — FRANCISCO — Produtos & Bem-Estar
import React from 'react';

function Header({
  searchTerm,
  setSearchTerm,
  cartCount,
  onOpenOrderDrawer,
  onOpenAssistant,
  onOpenAdmin,
  storeName
}) {
  return (
    <header className="header-boutique">
      <div className="header-boutique-inner">

        {/* Marca / Identidade Boutique */}
        <div className="brand-boutique" title={storeName || 'FRANCISCO — Produtos & Bem-Estar'}>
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
          
          {/* Assistente Inteligente */}
          <button
            type="button"
            className="btn-header-quiz"
            onClick={onOpenAssistant}
            title="Encontre o Produto Ideal"
            aria-label="Abrir assistente de produto ideal"
          >
            <span className="quiz-star-icon" aria-hidden="true">✨</span>
            <span className="quiz-header-text">Encontre o Ideal</span>
          </button>

          {/* Botão Fixo/Destaque Meu Pedido */}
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

          {/* Botão Discreto de Gestão */}
          <button
            type="button"
            className="btn-header-admin-subtle"
            onClick={onOpenAdmin}
            title="Área Administrativa"
            aria-label="Abrir painel de gestão"
          >
            ⚙️
          </button>

        </nav>

      </div>
    </header>
  );
}

export default Header;
