import type { CatalogFilters } from '../types/catalog.js';
import type { ProductFormState } from '../types/forms.js';
import type { OrderStatus } from '../types/domain.js';

export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';
export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=80';
export const CART_STORAGE_KEY = 'cubashoes-cart';

export const CATEGORIES: readonly string[] = ['Todas', 'Sneakers', 'Casual', 'Lifestyle', 'Running', 'Skate'];
export const ADMIN_CATEGORIES: readonly string[] = ['Sneakers', 'Casual', 'Lifestyle', 'Running', 'Skate', 'Formal', 'Sandalias', 'Otro'];
export const SIZES: readonly string[] = ['37', '38', '39', '40', '41', '42', '43', '44', '45'];

export const DEFAULT_FILTERS: CatalogFilters = {
  q: '', brand: '', category: '', condition: '', size: '', minPrice: '', maxPrice: '', sort: 'featured',
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pendiente',
  processing: 'Preparando',
  shipped: 'En camino',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
};

export const EMPTY_PRODUCT_FORM: ProductFormState = {
  name: '', brand: '', category: 'Sneakers', condition: 'nuevo', description: '', price: '',
  compare_at_price: '', stock: '1', sizes: '39, 40, 41, 42, 43', colors: '', image_url: '',
  featured: false, active: true,
};
