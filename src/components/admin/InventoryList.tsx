import type { ReactElement } from 'react';
import type { AdminProduct } from '../../types/domain.js';
import { imageUrl, money } from '../../utils/format.js';

interface InventoryListProps {
  products: AdminProduct[];
  loading: boolean;
  onEdit: (product: AdminProduct) => void;
  onHide: (product: AdminProduct) => void;
}

export default function InventoryList({ products, loading, onEdit, onHide }: InventoryListProps): ReactElement {
  return (
    <section className="admin-inventory">
      <div className="admin-section-title"><p className="eyebrow">INVENTARIO ACTUAL</p><h2>LOS PARES.</h2></div>
      {loading ? <p className="admin-loading">Cargando inventario...</p> : products.map((product) => (
        <div className={`inventory-row ${!product.active ? 'inactive' : ''}`} key={product.id}>
          <img src={imageUrl(product.image_url)} alt={product.name} />
          <div className="inventory-copy"><span>{product.brand} / {product.condition}</span><strong>{product.name}</strong><small>{money(product.price)} · Stock {product.stock} · {product.active ? 'Visible' : 'Oculto'}</small></div>
          <div className="inventory-actions"><button onClick={() => { onEdit(product); }}>EDITAR</button><button onClick={() => { onHide(product); }} aria-label={`Ocultar ${product.name}`}>×</button></div>
        </div>
      ))}
    </section>
  );
}
