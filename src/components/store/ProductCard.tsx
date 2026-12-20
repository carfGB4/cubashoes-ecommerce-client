import { useState } from 'react';
import type { ReactElement } from 'react';
import { FALLBACK_IMAGE } from '../../config/constants.js';
import type { Product } from '../../types/domain.js';
import { imageUrl, money } from '../../utils/format.js';

interface ProductCardProps {
  product: Product;
  index: number;
  onAdd: (product: Product, size: string) => void;
  onOpen: (product: Product) => void;
}

export default function ProductCard({ product, index, onAdd, onOpen }: ProductCardProps): ReactElement {
  const [size, setSize] = useState(product.sizes[0] ?? '');
  return (
    <article className="product-card">
      <div className="product-image-wrap" onClick={() => { onOpen(product); }} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') onOpen(product); }}>
        <img src={imageUrl(product.image_url)} alt={product.name} loading="lazy" onError={(event) => { event.currentTarget.src = FALLBACK_IMAGE; }} />
        <div className="product-index">CS / {String(index + 1).padStart(2, '0')}</div>
        <div className="product-badges">{product.featured && <span className="badge-featured">SELECCIÓN</span>}<span className={product.condition === 'uso' ? 'badge-used' : 'badge-new'}>{product.condition === 'uso' ? 'PRE-LOVED' : 'NUEVO'}</span></div>
        <button className="quick-view" onClick={(event) => { event.stopPropagation(); onOpen(product); }} aria-label={`Ver ${product.name}`}>↗</button>
      </div>
      <div className="product-info">
        <div className="product-brand-line"><span>{product.brand}</span><span>{product.category}</span></div>
        <h3>{product.name}</h3>
        <div className="product-bottom-row"><div><strong>{money(product.price)}</strong>{product.compare_at_price && <del>{money(product.compare_at_price)}</del>}</div><span className="stock-line">{product.stock > 0 ? `${String(product.stock)} DISP.` : 'AGOTADO'}</span></div>
        <div className="product-buy-row">
          <select aria-label={`Seleccionar talla para ${product.name}`} value={size} onChange={(event) => { setSize(event.target.value); }} disabled={product.sizes.length === 0}>
            {(product.sizes.length ? product.sizes : ['Única']).map((item) => <option value={item} key={item}>T. {item}</option>)}
          </select>
          <button disabled={!product.stock} onClick={() => { onAdd(product, size); }}>{product.stock ? 'AÑADIR +' : 'SIN STOCK'}</button>
        </div>
      </div>
    </article>
  );
}
