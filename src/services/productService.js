import { request } from './apiClient.js';

export function fetchProducts(queryString) {
  return request(`/api/products?${queryString}`, { fallbackMessage: 'No se pudo cargar el catálogo.' });
}

export function fetchBrands() {
  return request('/api/meta');
}
