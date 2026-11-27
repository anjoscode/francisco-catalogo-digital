function CategoryFilter({ selectedFilterKey, onSelectFilterKey, categories = [] }) {
  const filters = [
    { key: 'all', label: 'Todos os produtos' },
    ...categories.map(({ id, name }) => ({ key: `cat-${id}`, label: name })),
  ];

  return (
    <nav className="store-filters" aria-label="Filtrar catálogo por categoria">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          aria-pressed={selectedFilterKey === key}
          onClick={() => onSelectFilterKey(key)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

export default CategoryFilter;
