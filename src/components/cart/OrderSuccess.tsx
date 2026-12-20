import type { ReactElement } from 'react';
import type { CreatedOrder } from '../../types/domain.js';
import { shortOrderId } from '../../utils/format.js';

interface OrderSuccessProps {
  order: CreatedOrder;
  onClose: () => void;
}

export default function OrderSuccess({ order, onClose }: OrderSuccessProps): ReactElement {
  return (
    <div className="order-success">
      <div className="success-mark">✓</div>
      <p className="eyebrow">ORDEN #{shortOrderId(order.id)}</p>
      <h3>Tu próximo par<br /><em>ya está en marcha.</em></h3>
      <p>Hemos recibido tu pedido. Nuestro equipo te contactará para confirmar entrega y pago.</p>
      <button className="button-primary" onClick={onClose}>SEGUIR EXPLORANDO ↗</button>
    </div>
  );
}
