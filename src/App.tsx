import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import { useUser } from '@clerk/react';
import CartDrawer from './components/cart/CartDrawer';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Header from './components/layout/Header';
import ProductModal from './components/store/ProductModal';
import { useApi } from './hooks/useApi.js';
import { useCart } from './hooks/useCart.js';
import { useCatalog } from './hooks/useCatalog.js';
import { useToast } from './hooks/useToast.js';
import AdminPage from './pages/AdminPage';
import OrdersPage from './pages/OrdersPage';
import StorePage from './pages/StorePage';
import type { Product } from './types/domain.js';
import type { View } from './types/ui.js';

/** Componente raíz: orquesta estado global, navegación entre vistas y overlays. */
export default function App(): ReactElement {
  const { user, isLoaded } = useUser();
  const api = useApi();
  const isAdmin = user?.publicMetadata.role === 'admin';

  const catalog = useCatalog();
  const cart = useCart();
  const { toast, showToast } = useToast();

  const [view, setView] = useState<View>('store');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (view === 'admin' && !isAdmin) setView('store');
  }, [view, isAdmin]);

  function navigate(nextView: View): void {
    setView(nextView);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAdd(product: Product, size: string): void {
    if (!product.stock) return;
    cart.addItem(product, size);
    showToast('Añadido a tu bolsa');
  }

  return (
    <div className="app-shell">
      <AnnouncementBar />
      <Header
        view={view}
        isAdmin={isAdmin}
        search={catalog.filters.q}
        cartCount={cart.count}
        onNavigate={navigate}
        onFilterChange={catalog.updateFilter}
        onSearch={(value) => { catalog.updateFilter('q', value); }}
        onOpenCart={() => { setCartOpen(true); }}
      />

      {view === 'store' && (
        <StorePage catalog={catalog} onAdd={handleAdd} onOpenProduct={setSelectedProduct} onNavigate={navigate} />
      )}
      {view === 'admin' && isAdmin && <AdminPage api={api} onBack={() => { navigate('store'); }} />}
      {view === 'orders' && <OrdersPage api={api} onBack={() => { navigate('store'); }} />}

      {cartOpen && (
        <CartDrawer
          cart={cart.items}
          subtotal={cart.subtotal}
          api={api}
          isSignedIn={Boolean(user)}
          onClose={() => { setCartOpen(false); }}
          onChange={cart.changeQuantity}
          onRemove={cart.removeItem}
          onClear={cart.clear}
        />
      )}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => { setSelectedProduct(null); }}
          onAdd={(product, size) => { handleAdd(product, size); setSelectedProduct(null); }}
        />
      )}
      {toast && <div className="toast-message"><span>✓</span>{toast}</div>}
      {!isLoaded && <div className="auth-loading" aria-hidden="true" />}
    </div>
  );
}
