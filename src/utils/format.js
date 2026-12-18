import { API_URL, FALLBACK_IMAGE, ORDER_STATUS_LABELS } from '../config/constants.js';

export function money(value) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })
    .format(Number(value || 0));
}

export function imageUrl(value) {
  if (!value) return FALLBACK_IMAGE;
  return value.startsWith('/uploads/') ? `${API_URL}${value}` : value;
}

export function statusLabel(status) {
  return ORDER_STATUS_LABELS[status] || status;
}

export function shortOrderId(id) {
  return String(id).slice(0, 8).toUpperCase();
}
