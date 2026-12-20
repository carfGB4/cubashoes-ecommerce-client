/** Modelos de dominio tal y como los entrega la API (JSON: fechas en ISO, NUMERIC como string). */

export type ProductCondition = 'nuevo' | 'uso';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: string;
  condition: ProductCondition;
  description: string;
  price: string;
  compare_at_price: string | null;
  stock: number;
  sizes: string[];
  colors: string[];
  image_url: string;
  featured: boolean;
  created_at: string;
}

/** Producto del panel admin (`SELECT *`): incluye visibilidad y fecha de edición. */
export interface AdminProduct extends Product {
  active: boolean;
  updated_at: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

export interface CreatedOrder {
  id: string;
  status: OrderStatus;
  total: string;
  created_at: string;
}

export interface CustomerOrderItem {
  product_name: string;
  product_image: string;
  selected_size: string;
  unit_price: number | string;
  quantity: number;
}

export interface CustomerOrder {
  id: string;
  status: OrderStatus;
  total: string;
  /** JSONB: los pedidos antiguos pueden no tener todos los campos. */
  shipping_address: Partial<ShippingAddress>;
  created_at: string;
  items: CustomerOrderItem[];
}

export type AdminOrderItem = Omit<CustomerOrderItem, 'product_image'>;

export interface AdminOrder extends Omit<CustomerOrder, 'items'> {
  clerk_user_id: string;
  subtotal: string;
  items: AdminOrderItem[];
}

export interface OrderStatusUpdate {
  id: string;
  status: OrderStatus;
}
