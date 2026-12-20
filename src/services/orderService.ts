import { createOrderResponseSchema, myOrdersResponseSchema } from '../schemas/api.js';
import type { ApiClient, CreateOrderResponse, MyOrdersResponse } from '../types/api.js';
import type { CartItem, ShippingAddress } from '../types/domain.js';

interface PlaceOrderInput {
  cart: CartItem[];
  shipping: ShippingAddress;
}

export function placeOrder(api: ApiClient, { cart, shipping }: PlaceOrderInput): Promise<CreateOrderResponse> {
  return api('/api/orders', createOrderResponseSchema, {
    method: 'POST',
    body: JSON.stringify({
      items: cart.map((item) => ({ product_id: item.product.id, size: item.size, quantity: item.quantity })),
      shipping,
    }),
  });
}

export function fetchMyOrders(api: ApiClient): Promise<MyOrdersResponse> {
  return api('/api/orders/mine', myOrdersResponseSchema);
}
