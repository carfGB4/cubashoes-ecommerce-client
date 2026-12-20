import { useState } from 'react';
import type { ReactElement, SubmitEvent } from 'react';
import { SignInButton } from '@clerk/react';
import { placeOrder } from '../../services/orderService.js';
import type { ApiClient } from '../../types/api.js';
import type { CartItem as CartItemModel, CreatedOrder, ShippingAddress } from '../../types/domain.js';
import { getErrorMessage } from '../../utils/errors.js';
import { money } from '../../utils/format.js';
import CartItem from './CartItem';
import CheckoutForm from './CheckoutForm';
import OrderSuccess from './OrderSuccess';

interface CartDrawerProps {
  cart: CartItemModel[];
  subtotal: number;
  api: ApiClient;
  isSignedIn: boolean;
  onClose: () => void;
  onChange: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
  onClear: () => void;
}

const EMPTY_SHIPPING: ShippingAddress = { name: '', phone: '', address: '', notes: '' };

export default function CartDrawer({
  cart, subtotal, api, isSignedIn, onClose, onChange, onRemove, onClear,
}: CartDrawerProps): ReactElement {
  const [checkout, setCheckout] = useState(false);
  const [shipping, setShipping] = useState<ShippingAddress>(EMPTY_SHIPPING);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<CreatedOrder | null>(null);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setSending(true);
    setError('');
    try {
      const result = await placeOrder(api, { cart, shipping });
      setSuccess(result.order);
      onClear();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  }

  const title = success ? 'PEDIDO LISTO.' : checkout ? 'CASI TUYO.' : 'TU BOLSA.';

  return (
    <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="cart-drawer">
        <div className="drawer-heading">
          <div><p className="eyebrow">CUBA SHOES / YOUR PICKS</p><h2>{title}</h2></div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {success ? (
          <OrderSuccess order={success} onClose={onClose} />
        ) : checkout ? (
          <CheckoutForm
            shipping={shipping}
            onShippingChange={setShipping}
            subtotal={subtotal}
            sending={sending}
            error={error}
            canSubmit={cart.length > 0}
            onSubmit={handleSubmit}
            onBack={() => { setCheckout(false); }}
          />
        ) : (
          <>
            <div className="cart-items">
              {!cart.length ? (
                <div className="cart-empty"><span>◎</span><h3>Tu bolsa está en blanco.</h3><p>Hay pares esperando por ti.</p><button className="button-outline" onClick={onClose}>VOLVER A LA TIENDA ↗</button></div>
              ) : cart.map((item) => (
                <CartItem key={`${item.product.id}-${item.size}`} item={item} onChange={onChange} onRemove={onRemove} />
              ))}
            </div>
            {cart.length > 0 && (
              <div className="cart-summary">
                <div><span>SUBTOTAL</span><strong>{money(subtotal)}</strong></div>
                <p>Envío y detalles de entrega se confirman al coordinar tu pedido.</p>
                {isSignedIn ? (
                  <button className="button-primary checkout-submit" onClick={() => { setCheckout(true); }}>CONTINUAR <span>↗</span></button>
                ) : (
                  <div className="cart-signin"><p>Inicia sesión para confirmar tu pedido.</p><SignInButton mode="modal"><button className="button-primary checkout-submit">ENTRAR Y CONTINUAR ↗</button></SignInButton></div>
                )}
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
