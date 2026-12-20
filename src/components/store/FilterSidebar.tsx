import type { ReactElement } from 'react';
import { SIZES } from '../../config/constants.js';
import type { CatalogFilters, UpdateFilter } from '../../types/catalog.js';

interface FilterSidebarProps {
  filters: CatalogFilters;
  brands: string[];
  onChange: UpdateFilter;
  onReset: () => void;
}

export default function FilterSidebar({ filters, brands, onChange, onReset }: FilterSidebarProps): ReactElement {
  return (
    <aside className="filter-sidebar">
      <div className="filter-title"><span>AFINA TU BÚSQUEDA</span><button onClick={onReset}>LIMPIAR ×</button></div>
      <div className="filter-group">
        <label className="filter-label">MARCA</label>
        <select value={filters.brand} onChange={(event) => { onChange('brand', event.target.value); }}>
          <option value="">Todas las marcas</option>
          {brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <label className="filter-label">ESTADO</label>
        <div className="filter-pills">
          <button className={!filters.condition ? 'selected' : ''} onClick={() => { onChange('condition', ''); }}>Todos</button>
          <button className={filters.condition === 'nuevo' ? 'selected' : ''} onClick={() => { onChange('condition', 'nuevo'); }}>Nuevo</button>
          <button className={filters.condition === 'uso' ? 'selected' : ''} onClick={() => { onChange('condition', 'uso'); }}>Pre-loved</button>
        </div>
      </div>
      <div className="filter-group">
        <label className="filter-label">TALLA EU</label>
        <div className="size-grid">
          {SIZES.map((size) => <button key={size} className={filters.size === size ? 'selected' : ''} onClick={() => { onChange('size', filters.size === size ? '' : size); }}>{size}</button>)}
        </div>
      </div>
      <div className="filter-group">
        <label className="filter-label">PRECIO · USD</label>
        <div className="price-inputs">
          <input type="number" min="0" placeholder="Desde" value={filters.minPrice} onChange={(event) => { onChange('minPrice', event.target.value); }} />
          <span>—</span>
          <input type="number" min="0" placeholder="Hasta" value={filters.maxPrice} onChange={(event) => { onChange('maxPrice', event.target.value); }} />
        </div>
      </div>
      <div className="sidebar-note"><span>✳</span><p>Un par elegido con intención dura más. Dale una segunda mirada a los modelos pre-loved.</p></div>
    </aside>
  );
}
