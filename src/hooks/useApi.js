import { useMemo } from 'react';
import { useAuth } from '@clerk/react';
import { createAuthenticatedClient } from '../services/apiClient.js';

/** Devuelve `api(path, options)` con el token de Clerk incluido. */
export function useApi() {
  const { getToken } = useAuth();
  return useMemo(() => createAuthenticatedClient(getToken), [getToken]);
}
