import { useEffect, useRef, useState } from 'react';

export interface ToastApi {
  toast: string;
  showToast: (message: string) => void;
}

export function useToast(duration = 2400): ToastApi {
  const [toast, setToast] = useState('');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => { window.clearTimeout(timer.current); }, []);

  function showToast(message: string): void {
    window.clearTimeout(timer.current);
    setToast(message);
    timer.current = window.setTimeout(() => { setToast(''); }, duration);
  }

  return { toast, showToast };
}
