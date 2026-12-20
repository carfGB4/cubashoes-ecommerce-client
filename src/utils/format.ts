import { API_URL, FALLBACK_IMAGE, ORDER_STATUS_LABELS } from '../config/constants.js';
import type { OrderStatus } from '../types/domain.js';

export function money(value: string | number | null | undefined): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })
    .format(Number(value ?? 0));
}

export function imageUrl(value: string | null | undefined): string {
  if (!value) return FALLBACK_IMAGE;
  return value.startsWith('/uploads/') ? `${API_URL}${value}` : value;
}

export function statusLabel(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}

export function shortOrderId(id: string): string {
  return id.slice(0, 8).toUpperCase();
}
