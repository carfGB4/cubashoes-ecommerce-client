import { useState } from 'react';
import type { ReactElement } from 'react';
import type { Product } from '../../types/domain.js';
import { imageUrl, money } from '../../utils/format.js';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAdd: (product: Product, size: string) => void;
}

export default function ProductModal({ product, onClose, onAdd }: ProductModalProps): ReactElement {
  const [size, setSize] = useState(product.sizes[0] ?? '');
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="product-modal">
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-product-image"><img src={imageUrl(product.image_url)} alt={product.name} /></div>
        <div className="modal-product-copy">
          <p className="eyebrow">{product.brand} / {product.condition === 'uso' ? 'PRE-LOVED' : 'NUEVO'}</p>
          <h2>{product.name}</h2>
          <strong className="modal-price">{money(product.price)}</strong>
          <p>{product.description || 'Un par seleccionado para sumar estilo a tu día a día.'}</p>
          <div className="modal-meta"><span>CATEGORÍA</span><b>{product.category}</b><span>DISPONIBILIDAD</span><b>{product.stock} unidades</b></div>
          <label className="modal-size-label">SELECCIONA TU TALLA</label>
          <div className="modal-sizes">{product.sizes.map((item) => <button key={item} className={item === size ? 'selected' : ''} onClick={() => { setSize(item); }}>{item}</button>)}</div>
          <button className="button-primary modal-add" disabled={!product.stock} onClick={() => { onAdd(product, size); }}>AÑADIR A LA BOLSA <span>↗</span></button>
        </div>
      </div>
    </div>
  );
}
