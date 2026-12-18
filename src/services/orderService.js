export function placeOrder(api, { cart, shipping }) {
  return api('/api/orders', {
    method: 'POST',
    body: JSON.stringify({
      items: cart.map((item) => ({ product_id: item.product.id, size: item.size, quantity: item.quantity })),
      shipping,
    }),
  });
}

export function fetchMyOrders(api) {
  return api('/api/orders/mine');
}
