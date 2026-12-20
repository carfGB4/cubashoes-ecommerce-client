import type { ReactElement } from 'react';
import type { Product } from '../../types/domain.js';
import ProductCard from './ProductCard';
import ProductSkeletons from './ProductSkeletons';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  onAdd: (product: Product, size: string) => void;
  onOpen: (product: Product) => void;
  onReset: () => void;
}

export default function ProductGrid({ products, loading, onAdd, onOpen, onReset }: ProductGridProps): ReactElement {
  if (loading) return <ProductSkeletons />;

  if (!products.length) {
    return (
      <div className="empty-state">
        <div className="empty-symbol">⌕</div>
        <h3>No hay pares por aquí.</h3>
        <p>Prueba quitando algún filtro o cambia tu búsqueda.</p>
        <button className="button-outline" onClick={onReset}>VER TODO EL CATÁLOGO ↗</button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} onAdd={onAdd} onOpen={onOpen} />
      ))}
    </div>
  );
}
