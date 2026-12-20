import { useMemo } from 'react';
import { useAuth } from '@clerk/react';
import { createAuthenticatedClient } from '../services/apiClient.js';
import type { ApiClient } from '../types/api.js';

/** Devuelve `api(path, schema, options)` con el token de Clerk incluido. */
export function useApi(): ApiClient {
  const { getToken } = useAuth();
  return useMemo(() => createAuthenticatedClient(getToken), [getToken]);
}
