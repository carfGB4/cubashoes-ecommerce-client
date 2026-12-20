import type { ReactElement } from 'react';
import { CATEGORIES } from '../../config/constants.js';
import type { CatalogState } from '../../types/catalog.js';
import type { Product } from '../../types/domain.js';
import { isProductSort } from '../../utils/guards.js';
import FilterSidebar from './FilterSidebar';
import ProductGrid from './ProductGrid';

interface CatalogSectionProps {
  catalog: CatalogState;
  onAdd: (product: Product, size: string) => void;
  onOpenProduct: (product: Product) => void;
}

export default function CatalogSection({ catalog, onAdd, onOpenProduct }: CatalogSectionProps): ReactElement {
  const { filters, updateFilter, resetFilters, products, brands, total, loading, loadError } = catalog;

  return (
    <section className="catalog-section" id="catalogo">
      <div className="section-heading">
        <div><p className="eyebrow">ELIGE TU PRÓXIMO PAR</p><h2>EL <em>CATÁLOGO</em></h2></div>
        <p className="section-aside">No seguimos tendencias.<br />Las caminamos.</p>
      </div>

      <div className="category-strip">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            className={(filters.category || 'Todas') === category ? 'category-chip active' : 'category-chip'}
            onClick={() => { updateFilter('category', category === 'Todas' ? '' : category); }}
          >
            {category}<span>↗</span>
          </button>
        ))}
      </div>

      <div className="catalog-layout">
        <FilterSidebar filters={filters} brands={brands} onChange={updateFilter} onReset={resetFilters} />

        <div className="catalog-results">
          <div className="results-toolbar">
            <div><strong>{loading ? '...' : total}</strong> <span>MODELOS ENCONTRADOS</span></div>
            <label>ORDENAR POR <select value={filters.sort} onChange={(event) => { if (isProductSort(event.target.value)) updateFilter('sort', event.target.value); }}><option value="featured">Destacados</option><option value="newest">Más recientes</option><option value="price_asc">Precio: menor a mayor</option><option value="price_desc">Precio: mayor a menor</option><option value="name_asc">Nombre A–Z</option></select></label>
          </div>
          {loadError && <div className="error-banner">{loadError} <span>Comprueba que la API y PostgreSQL estén activos.</span></div>}
          <ProductGrid products={products} loading={loading} onAdd={onAdd} onOpen={onOpenProduct} onReset={resetFilters} />
          <div className="catalog-footnote"><span>CS / SELECCIÓN 2026</span><span>LOS PARES CORRECTOS NO NECESITAN EXPLICACIÓN.</span><span>↗</span></div>
        </div>
      </div>
    </section>
  );
}
