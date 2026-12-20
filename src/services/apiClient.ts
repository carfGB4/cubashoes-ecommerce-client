import type { ZodType } from 'zod';
import { API_URL } from '../config/constants.js';
import type { ApiClient, ApiRequestOptions } from '../types/api.js';
import { isRecord } from '../utils/guards.js';

export type GetToken = () => Promise<string | null>;

interface RequestConfig extends ApiRequestOptions {
  getToken?: GetToken;
  fallbackMessage?: string;
}

function extractErrorMessage(data: unknown): string | null {
  return isRecord(data) && typeof data.error === 'string' && data.error ? data.error : null;
}

/**
 * Cliente HTTP base. Si recibe `getToken`, adjunta el JWT de Clerk.
 * La respuesta se valida con `schema`; el `T` devuelto está garantizado en tiempo de ejecución.
 */
export async function request<T>(path: string, schema: ZodType<T>, config: RequestConfig = {}): Promise<T> {
  const { getToken, fallbackMessage, ...init } = config;
  const headers: Record<string, string> = {};

  if (getToken) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  if (init.body && !(init.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_URL}${path}`, { ...init, headers });
  const data: unknown = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(extractErrorMessage(data) ?? fallbackMessage ?? 'No se pudo completar la solicitud.');
  }

  const parsed = schema.safeParse(data);
  if (!parsed.success) throw new Error('La respuesta del servidor no tiene el formato esperado.');
  return parsed.data;
}

/** Crea un cliente `api(path, schema, options)` ya autenticado. */
export function createAuthenticatedClient(getToken: GetToken): ApiClient {
  return <T>(path: string, schema: ZodType<T>, options: ApiRequestOptions = {}): Promise<T> =>
    request(path, schema, { ...options, getToken });
}
