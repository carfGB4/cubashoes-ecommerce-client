import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import AdminOrdersList from '../components/admin/AdminOrdersList';
import InventoryList from '../components/admin/InventoryList';
import ProductForm from '../components/admin/ProductForm';
import {
  fetchAdminOrders, fetchAdminProducts, hideAdminProduct, saveAdminProduct, updateAdminOrderStatus,
} from '../services/adminService.js';
import type { ApiClient } from '../types/api.js';
import type { AdminOrder, AdminProduct, OrderStatus } from '../types/domain.js';
import type { SaveProductInput } from '../types/forms.js';
import { getErrorMessage } from '../utils/errors.js';

interface AdminPageProps {
  api: ApiClient;
  onBack: () => void;
}

type AdminTab = 'products' | 'orders';

export default function AdminPage({ api, onBack }: AdminPageProps): ReactElement {
  const [tab, setTab] = useState<AdminTab>('products');
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function load<T>(fetcher: (client: ApiClient) => Promise<T>, assign: (data: T) => void): Promise<void> {
    setLoading(true);
    try {
      assign(await fetcher(api));
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }
  const refreshProducts = (): Promise<void> => load(fetchAdminProducts, (data) => { setProducts(data.products); });
  const refreshOrders = (): Promise<void> => load(fetchAdminOrders, (data) => { setOrders(data.orders); });

  useEffect(() => {
    if (tab === 'products') void refreshProducts(); else void refreshOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  function resetEditor(product: AdminProduct | null = null): void {
    setEditingProduct(product);
    setFormKey((key) => key + 1);
  }

  function startEdit(product: AdminProduct): void {
    resetEditor(product);
    document.getElementById('product-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** Devuelve `true` si se guardó, para que el formulario sepa si debe limpiarse. */
  async function handleSave(input: SaveProductInput): Promise<boolean> {
    setMessage('');
    setError('');
    try {
      await saveAdminProduct(api, input);
      setMessage(input.id ? 'Producto actualizado correctamente.' : 'Nuevo modelo publicado en el catálogo.');
      if (input.id) resetEditor();
      await refreshProducts();
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    }
  }

  async function handleHide(product: AdminProduct): Promise<void> {
    if (!window.confirm(`¿Ocultar “${product.name}” del catálogo?`)) return;
    try {
      await hideAdminProduct(api, product.id);
      setMessage('Producto ocultado del catálogo.');
      await refreshProducts();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleStatusChange(id: string, status: OrderStatus): Promise<void> {
    try {
      await updateAdminOrderStatus(api, id, status);
      await refreshOrders();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-topline"><button className="back-link" onClick={onBack}>← VOLVER A LA TIENDA</button><span>CS / CONTROL ROOM / 2026</span></div>
      <div className="admin-heading"><div><p className="eyebrow"><span className="eyebrow-dot" /> ACCESO DE ADMINISTRADOR</p><h1>CONTROL<br /><em>ROOM.</em></h1></div><div className="admin-heading-note"><span>✳</span><p>Gestiona el inventario,<br />los nuevos drops y los pedidos.</p></div></div>
      <div className="admin-tabs">
        <button className={tab === 'products' ? 'active' : ''} onClick={() => { setTab('products'); }}>PRODUCTOS <span>{products.length}</span></button>
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => { setTab('orders'); }}>PEDIDOS <span>{orders.length}</span></button>
      </div>
      {error && <div className="error-banner">{error}</div>}
      {message && <div className="success-banner">✓ {message}</div>}

      {tab === 'products' ? (
        <div className="admin-grid">
          <ProductForm key={formKey} editingProduct={editingProduct} onSave={handleSave} onCancel={() => { resetEditor(); }} />
          <InventoryList products={products} loading={loading} onEdit={startEdit} onHide={(product) => void handleHide(product)} />
        </div>
      ) : (
        <AdminOrdersList orders={orders} loading={loading} onStatusChange={(id, status) => void handleStatusChange(id, status)} />
      )}
    </main>
  );
}
