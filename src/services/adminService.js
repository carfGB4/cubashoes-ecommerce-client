export function fetchAdminProducts(api) {
  return api('/api/admin/products');
}

export function saveAdminProduct(api, { id, form, file }) {
  const body = new FormData();
  Object.entries(form).forEach(([key, value]) => body.append(key, String(value)));
  if (file) body.append('image', file);

  return api(id ? `/api/admin/products/${id}` : '/api/admin/products', {
    method: id ? 'PUT' : 'POST',
    body,
  });
}

export function hideAdminProduct(api, id) {
  return api(`/api/admin/products/${id}`, { method: 'DELETE' });
}

export function fetchAdminOrders(api) {
  return api('/api/admin/orders');
}

export function updateAdminOrderStatus(api, id, status) {
  return api(`/api/admin/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
}
