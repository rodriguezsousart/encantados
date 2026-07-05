import { useState, useEffect } from 'react';

export const useDebounce = (valor, delay = 300) => {
  const [debounced, setDebounced] = useState(valor);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(valor), delay);
    return () => clearTimeout(timer);
  }, [valor, delay]);
  return debounced;
};
