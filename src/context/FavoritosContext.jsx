import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

// Context API: comparte los favoritos con cualquier componente sin pasar props en cadena
const FavoritosContext = createContext(null);

export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useLocalStorage("recetario-favoritos", []);

  const alternarFavorito = id =>
    setFavoritos(actuales => (actuales.includes(id) ? actuales.filter(f => f !== id) : [...actuales, id]));

  const esFavorito = id => favoritos.includes(id);

  return (
    <FavoritosContext.Provider value={{ favoritos, alternarFavorito, esFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  const contexto = useContext(FavoritosContext);
  if (!contexto) throw new Error("useFavoritos debe usarse dentro de <FavoritosProvider>");
  return contexto;
}
