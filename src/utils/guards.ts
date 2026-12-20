import { ORDER_STATUS_LABELS } from '../config/constants.js';
import type { ProductSort } from '../types/catalog.js';
import type { OrderStatus } from '../types/domain.js';

const PRODUCT_SORTS: readonly string[] = ['featured', 'newest', 'price_asc', 'price_desc', 'name_asc'];

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isProductSort(value: string): value is ProductSort {
  return PRODUCT_SORTS.includes(value);
}

export function isOrderStatus(value: string): value is OrderStatus {
  return Object.hasOwn(ORDER_STATUS_LABELS, value);
}
