import { useState, useEffect } from 'react';

export const useLocalStorage = (chave, valorInicial) => {
  const [valor, setValor] = useState(() => {
    try {
      const item = localStorage.getItem(chave);
      return item ? JSON.parse(item) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(valor));
  }, [chave, valor]);

  return [valor, setValor];
};
