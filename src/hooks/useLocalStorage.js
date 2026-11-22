import { useEffect, useState } from "react";

/**
 * Hook personalizado: funciona como useState, pero guarda el valor en localStorage
 * para que sobreviva al recargar la página.
 */
export function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave);
      return guardado !== null ? JSON.parse(guardado) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
      /* navegador en modo privado: seguimos sin guardar */
    }
  }, [clave, valor]);

  return [valor, setValor];
}
