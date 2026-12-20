import type { ReactElement } from 'react';
import type { CustomerOrder } from '../../types/domain.js';
import { money, shortOrderId, statusLabel } from '../../utils/format.js';

interface CustomerOrderCardProps {
  order: CustomerOrder;
}

export default function CustomerOrderCard({ order }: CustomerOrderCardProps): ReactElement {
  return (
    <article className="customer-order">
      <div className="customer-order-heading"><span>ORDEN #{shortOrderId(order.id)}</span><span className={`order-status status-${order.status}`}>{statusLabel(order.status)}</span></div>
      <div className="customer-order-body">
        <div>{order.items.map((item, index) => <p key={index}>{item.product_name} <span>× {item.quantity} · T. {item.selected_size || 'Única'}</span></p>)}</div>
        <strong>{money(order.total)}</strong>
      </div>
      <div className="customer-order-date">{new Date(order.created_at).toLocaleString('es-ES')}</div>
    </article>
  );
}
