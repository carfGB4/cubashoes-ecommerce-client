import { imageUrl, money } from '../../utils/format.js';

export default function CartItem({ item, onChange, onRemove }) {
  const { product, size, quantity } = item;
  return (
    <div className="cart-item">
      <img src={imageUrl(product.image_url)} alt={product.name} />
      <div className="cart-item-copy">
        <div className="cart-item-top"><span>{product.brand}</span><button onClick={() => onRemove(product.id, size)}>×</button></div>
        <h3>{product.name}</h3>
        <p>Talla {size || 'Única'}</p>
        <strong>{money(product.price)}</strong>
        <div className="quantity-control">
          <button onClick={() => onChange(product.id, size, -1)}>−</button>
          <span>{quantity}</span>
          <button onClick={() => onChange(product.id, size, 1)}>+</button>
        </div>
      </div>
    </div>
  );
}
