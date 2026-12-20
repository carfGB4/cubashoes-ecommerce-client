import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import CustomerOrderCard from '../components/orders/CustomerOrderCard';
import { fetchMyOrders } from '../services/orderService.js';
import type { ApiClient } from '../types/api.js';
import type { CustomerOrder } from '../types/domain.js';
import { getErrorMessage } from '../utils/errors.js';

interface OrdersPageProps {
  api: ApiClient;
  onBack: () => void;
}

export default function OrdersPage({ api, onBack }: OrdersPageProps): ReactElement {
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    void fetchMyOrders(api)
      .then((data) => { setOrders(data.orders); })
      .catch((err: unknown) => { setError(getErrorMessage(err)); })
      .finally(() => { setLoading(false); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="orders-page">
      <div className="admin-topline"><button className="back-link" onClick={onBack}>← VOLVER A LA TIENDA</button><span>CS / CUSTOMER DESK</span></div>
      <div className="admin-heading"><div><p className="eyebrow">TU HISTORIAL / CUBA SHOES</p><h1>TUS<br /><em>PEDIDOS.</em></h1></div><div className="admin-heading-note"><span>↗</span><p>Cada pedido es el comienzo<br />de una nueva historia.</p></div></div>
      {loading ? <p className="admin-loading">Cargando tus pedidos...</p>
        : error ? <div className="error-banner">{error}</div>
        : !orders.length ? <div className="empty-state"><div className="empty-symbol">◎</div><h3>Aún no has hecho un pedido.</h3><p>El próximo par está a un paso.</p><button className="button-primary" onClick={onBack}>EXPLORAR TIENDA ↗</button></div>
        : orders.map((order) => <CustomerOrderCard key={order.id} order={order} />)}
    </main>
  );
}
