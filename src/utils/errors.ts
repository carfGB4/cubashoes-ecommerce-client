/** Extrae un mensaje legible de cualquier valor capturado en un `catch`. */
export function getErrorMessage(error: unknown, fallback = 'No se pudo completar la solicitud.'): string {
  return error instanceof Error && error.message ? error.message : fallback;
}
