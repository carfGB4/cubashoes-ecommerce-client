import { API_URL } from '../config/constants.js';

/**
 * Cliente HTTP base. Si recibe `getToken`, adjunta el JWT de Clerk.
 * Lanza un Error con el mensaje que devuelve la API.
 */
export async function request(path, { getToken, fallbackMessage, ...options } = {}) {
  const headers = { ...(options.headers || {}) };

  if (getToken) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || fallbackMessage || 'No se pudo completar la solicitud.');
  return data;
}

/** Crea una función `api(path, options)` ya autenticada. */
export function createAuthenticatedClient(getToken) {
  return (path, options = {}) => request(path, { ...options, getToken });
}
