import { brandsResponseSchema, productListResponseSchema } from '../schemas/api.js';
import type { BrandsResponse, ProductListResponse } from '../types/api.js';
import { request } from './apiClient.js';

export function fetchProducts(queryString: string): Promise<ProductListResponse> {
  return request(`/api/products?${queryString}`, productListResponseSchema, {
    fallbackMessage: 'No se pudo cargar el catálogo.',
  });
}

export function fetchBrands(): Promise<BrandsResponse> {
  return request('/api/meta', brandsResponseSchema);
}
