import { useEffect, useState } from 'react';
import {
  fetchAdminOrders, fetchAdminProducts, hideAdminProduct, saveAdminProduct, updateAdminOrderStatus,
} from '../services/adminService.js';
import ProductForm from '../components/admin/ProductForm.jsx';
import InventoryList from '../components/admin/InventoryList.jsx';
import AdminOrdersList from '../components/admin/AdminOrdersList.jsx';

export default function AdminPage({ api, onBack }) {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formKey, setFormKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function load(fetcher, assign) {
    setLoading(true);
    try {
      const data = await fetcher(api);
      assign(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  const refreshProducts = () => load(fetchAdminProducts, (data) => setProducts(data.products || []));
  const refreshOrders = () => load(fetchAdminOrders, (data) => setOrders(data.orders || []));

  useEffect(() => {
    if (tab === 'products') refreshProducts(); else refreshOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  function resetEditor(product = null) {
    setEditingProduct(product);
    setFormKey((key) => key + 1);
  }

  function startEdit(product) {
    resetEditor(product);
    document.getElementById('product-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** Devuelve `true` si se guardó, para que el formulario sepa si debe limpiarse. */
  async function handleSave({ id, form, file }) {
    setMessage('');
    setError('');
    try {
      await saveAdminProduct(api, { id, form, file });
      setMessage(id ? 'Producto actualizado correctamente.' : 'Nuevo modelo publicado en el catálogo.');
      if (id) resetEditor();
      await refreshProducts();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleHide(product) {
    if (!window.confirm(`¿Ocultar “${product.name}” del catálogo?`)) return;
    try {
      await hideAdminProduct(api, product.id);
      setMessage('Producto ocultado del catálogo.');
      await refreshProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await updateAdminOrderStatus(api, id, status);
      await refreshOrders();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-topline"><button className="back-link" onClick={onBack}>← VOLVER A LA TIENDA</button><span>CS / CONTROL ROOM / 2026</span></div>
      <div className="admin-heading"><div><p className="eyebrow"><span className="eyebrow-dot" /> ACCESO DE ADMINISTRADOR</p><h1>CONTROL<br /><em>ROOM.</em></h1></div><div className="admin-heading-note"><span>✳</span><p>Gestiona el inventario,<br />los nuevos drops y los pedidos.</p></div></div>
      <div className="admin-tabs">
        <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>PRODUCTOS <span>{products.length}</span></button>
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>PEDIDOS <span>{orders.length}</span></button>
      </div>
      {error && <div className="error-banner">{error}</div>}
      {message && <div className="success-banner">✓ {message}</div>}

      {tab === 'products' ? (
        <div className="admin-grid">
          <ProductForm key={formKey} editingProduct={editingProduct} onSave={handleSave} onCancel={() => resetEditor()} />
          <InventoryList products={products} loading={loading} onEdit={startEdit} onHide={handleHide} />
        </div>
      ) : (
        <AdminOrdersList orders={orders} loading={loading} onStatusChange={handleStatusChange} />
      )}
    </main>
  );
}
