import type { ReactElement } from 'react';
import { ORDER_STATUS_LABELS } from '../../config/constants.js';
import type { AdminOrder, OrderStatus } from '../../types/domain.js';
import { isOrderStatus } from '../../utils/guards.js';
import { money, shortOrderId } from '../../utils/format.js';

interface AdminOrdersListProps {
  orders: AdminOrder[];
  loading: boolean;
  onStatusChange: (id: string, status: OrderStatus) => void;
}

export default function AdminOrdersList({ orders, loading, onStatusChange }: AdminOrdersListProps): ReactElement {
  return (
    <section className="admin-orders">
      <div className="admin-section-title"><p className="eyebrow">OPERACIONES / ÚLTIMOS 100</p><h2>ENTRADAS.</h2></div>
      {loading ? <p className="admin-loading">Cargando pedidos...</p> : !orders.length ? <p className="admin-loading">Todavía no hay pedidos.</p> : orders.map((order) => (
        <article className="admin-order-card" key={order.id}>
          <div>
            <span className="order-ref">#{shortOrderId(order.id)} · {new Date(order.created_at).toLocaleDateString('es-ES')}</span>
            <h3>{order.shipping_address.name || 'Cliente CubaShoes'}</h3>
            <p>{order.shipping_address.phone} · {order.shipping_address.address}</p>
            <small>{order.items.map((item) => `${item.product_name} ×${String(item.quantity)}${item.selected_size ? ` / T.${item.selected_size}` : ''}`).join(' · ')}</small>
          </div>
          <div className="admin-order-right">
            <strong>{money(order.total)}</strong>
            <select value={order.status} onChange={(event) => { if (isOrderStatus(event.target.value)) onStatusChange(order.id, event.target.value); }}>
              {Object.entries(ORDER_STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
        </article>
      ))}
    </section>
  );
}
