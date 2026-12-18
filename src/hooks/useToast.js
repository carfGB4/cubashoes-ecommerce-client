import { useEffect, useRef, useState } from 'react';

export function useToast(duration = 2400) {
  const [toast, setToast] = useState('');
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function showToast(message) {
    window.clearTimeout(timer.current);
    setToast(message);
    timer.current = window.setTimeout(() => setToast(''), duration);
  }

  return { toast, showToast };
}
