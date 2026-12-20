import type { ReactElement } from 'react';
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react';
import type { UpdateFilter } from '../../types/catalog.js';
import type { View } from '../../types/ui.js';

interface HeaderProps {
  view: View;
  isAdmin: boolean;
  search: string;
  cartCount: number;
  onNavigate: (view: View) => void;
  onFilterChange: UpdateFilter;
  onSearch: (value: string) => void;
  onOpenCart: () => void;
}

export default function Header({
  view, isAdmin, search, cartCount, onNavigate, onFilterChange, onSearch, onOpenCart,
}: HeaderProps): ReactElement {
  return (
    <header className="site-header">
      <button className="brand-lockup" onClick={() => { onNavigate('store'); }} aria-label="Ir al inicio">
        <span className="brand-mark">CS</span>
        <span className="brand-word">CUBA<span>SHOES</span><small>CALZADO CON CARÁCTER</small></span>
      </button>
      <nav className="main-nav" aria-label="Navegación principal">
        <button className={view === 'store' ? 'active' : ''} onClick={() => { onNavigate('store'); }}>Tienda</button>
        <button onClick={() => { onNavigate('store'); onFilterChange('category', 'Sneakers'); }}>Sneakers</button>
        <button onClick={() => { onNavigate('store'); onFilterChange('condition', 'uso'); }}>Pre-loved</button>
        {isAdmin && <button className={view === 'admin' ? 'active admin-nav' : 'admin-nav'} onClick={() => { onNavigate('admin'); }}>Admin <span>↗</span></button>}
        <Show when="signed-in"><button onClick={() => { onNavigate('orders'); }}>Mis pedidos</button></Show>
      </nav>
      <div className="header-actions">
        <label className="header-search">
          <span aria-hidden="true">⌕</span>
          <input aria-label="Buscar modelos" placeholder="Buscar modelo..." value={search} onChange={(event) => { onSearch(event.target.value); }} />
          <kbd>/</kbd>
        </label>
        <Show when="signed-out">
          <SignInButton mode="modal"><button className="login-button">Entrar</button></SignInButton>
          <SignUpButton mode="modal"><button className="signup-button">Crear cuenta <span>↗</span></button></SignUpButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
        <button className="bag-button" onClick={onOpenCart} aria-label={`Abrir bolsa, ${String(cartCount)} artículos`}>
          <span>Bolsa</span><b>{cartCount}</b>
        </button>
      </div>
    </header>
  );
}
