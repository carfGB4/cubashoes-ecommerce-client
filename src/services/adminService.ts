import {
  adminOrdersResponseSchema, adminProductResponseSchema, adminProductsResponseSchema,
  messageResponseSchema, orderStatusResponseSchema,
} from '../schemas/api.js';
import type {
  AdminOrdersResponse, AdminProductResponse, AdminProductsResponse, ApiClient, MessageResponse, OrderStatusResponse,
} from '../types/api.js';
import type { OrderStatus } from '../types/domain.js';
import type { SaveProductInput } from '../types/forms.js';

export function fetchAdminProducts(api: ApiClient): Promise<AdminProductsResponse> {
  return api('/api/admin/products', adminProductsResponseSchema);
}

export function saveAdminProduct(api: ApiClient, { id, form, file }: SaveProductInput): Promise<AdminProductResponse> {
  const body = new FormData();
  Object.entries(form).forEach(([key, value]) => { body.append(key, String(value)); });
  if (file) body.append('image', file);

  return api(id ? `/api/admin/products/${id}` : '/api/admin/products', adminProductResponseSchema, {
    method: id ? 'PUT' : 'POST',
    body,
  });
}

export function hideAdminProduct(api: ApiClient, id: string): Promise<MessageResponse> {
  return api(`/api/admin/products/${id}`, messageResponseSchema, { method: 'DELETE' });
}

export function fetchAdminOrders(api: ApiClient): Promise<AdminOrdersResponse> {
  return api('/api/admin/orders', adminOrdersResponseSchema);
}

export function updateAdminOrderStatus(api: ApiClient, id: string, status: OrderStatus): Promise<OrderStatusResponse> {
  return api(`/api/admin/orders/${id}/status`, orderStatusResponseSchema, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}
