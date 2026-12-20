import type { ZodType } from 'zod';
import type {
  AdminOrder, AdminProduct, CreatedOrder, CustomerOrder, OrderStatusUpdate, Product,
} from './domain.js';

/* ---- Contratos de respuesta ---- */

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  pages: number;
}

export interface BrandsResponse {
  brands: string[];
}

export interface CreateOrderResponse {
  order: CreatedOrder;
  message: string;
}

export interface MyOrdersResponse {
  orders: CustomerOrder[];
}

export interface AdminProductsResponse {
  products: AdminProduct[];
}

export interface AdminProductResponse {
  product: AdminProduct;
}

export interface AdminOrdersResponse {
  orders: AdminOrder[];
}

export interface OrderStatusResponse {
  order: OrderStatusUpdate;
}

export interface MessageResponse {
  message: string;
}

/* ---- Cliente HTTP ---- */

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: string | FormData;
}

/**
 * Cliente autenticado. El esquema valida en tiempo de ejecución la respuesta
 * y es lo que garantiza el tipo `T` devuelto.
 */
export type ApiClient = <T>(path: string, schema: ZodType<T>, options?: ApiRequestOptions) => Promise<T>;
