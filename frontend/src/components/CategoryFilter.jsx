// src/components/CategoryFilter.jsx
// Barra de Filtros em Formato de "Pills" com Rolagem Suave — Multicategoria Boutique
import React from 'react';

const FILTER_PRESETS = [
  { key: 'all', label: 'Todos os Produtos', icon: '' },
  { key: 'fem', label: 'Perfumes Femininos', icon: '🌸' },
  { key: 'masc', label: 'Perfumes Masculinos', icon: '🌿' },
  { key: 'massagem', label: 'Massagem & Alívio (Geoflex)', icon: '💪' },
  { key: 'saude', label: 'Saúde & Cafés (Marita)', icon: '☕' }
];

function CategoryFilter({
  selectedFilterKey,
  onSelectFilterKey,
  categories = []
}) {
  // Categorias oficiais — já cobertas pelos FILTER_PRESETS acima.
  // Qualquer categoria do banco que corresponda a uma delas é descartada
  // para não gerar botões duplicados na barra de filtros.
  const officialNames = FILTER_PRESETS.map((tab) => tab.label);
  const officialSlugs = [
    'perfumes-femininos',
    'perfumes-masculinos',
    'massagem-alivio',
    'saude-cafes',
    'aromaterapia-bem-estar',
    'oleos-e-hidratantes'
  ];

  const normalize = (value) =>
    String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  const extraCategories = categories.filter(
    (c) =>
      !officialSlugs.includes(c.slug) &&
      !officialNames.includes(c.name) &&
      normalize(c.name).indexOf(normalize('saúde & cafés')) === -1 &&
      normalize(c.name).indexOf(normalize('massagem & alívio')) === -1
  );

  return (
    <nav className="boutique-category-bar" aria-label="Filtrar catálogo por categoria">
      <div className="category-scroll-container" role="tablist">
        {FILTER_PRESETS.map((tab) => {
          const isActive = selectedFilterKey === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`boutique-cat-pill${isActive ? ' active' : ''}`}
              onClick={() => onSelectFilterKey(tab.key)}
            >
              {tab.icon && <span className="cat-pill-emoji" aria-hidden="true">{tab.icon}</span>}
              <span className="cat-pill-label">{tab.label}</span>
            </button>
          );
        })}

        {/* Categorias adicionais vindas dinamicamente do MySQL */}
        {extraCategories.map((cat) => {
          const isActive = selectedFilterKey === `cat-${cat.id}`;
          return (
            <button
              key={`cat-${cat.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`boutique-cat-pill${isActive ? ' active' : ''}`}
              onClick={() => onSelectFilterKey(`cat-${cat.id}`)}
            >
              <span className="cat-pill-emoji" aria-hidden="true">✦</span>
              <span className="cat-pill-label">{cat.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default CategoryFilter;
