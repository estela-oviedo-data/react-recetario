import { useMemo, useState, useCallback } from "react";
import { recetas, filtrarRecetas } from "./data/recetas";
import { useFavoritos } from "./context/FavoritosContext";
import RecetaCard from "./components/RecetaCard";
import DetalleReceta from "./components/DetalleReceta";
import Inspiracion from "./components/Inspiracion";

export default function App() {
  const [texto, setTexto] = useState("");
  const [tiempoMax, setTiempoMax] = useState(90);
  const [soloFavoritas, setSoloFavoritas] = useState(false);
  const [abierta, setAbierta] = useState(null);
  const { favoritos } = useFavoritos();

  // useMemo: recalcula la lista solo cuando cambia algún filtro
  const visibles = useMemo(() => {
    const filtradas = filtrarRecetas(recetas, texto, tiempoMax);
    return soloFavoritas ? filtradas.filter(r => favoritos.includes(r.id)) : filtradas;
  }, [texto, tiempoMax, soloFavoritas, favoritos]);

  const cerrar = useCallback(() => setAbierta(null), []);

  return (
    <>
      <header className="cabecera">
        <h1>Recetario<br />Latino</h1>
        <p>Seis clásicos de Latinoamérica. Buscá por nombre, país o ingrediente.</p>
      </header>

      <main>
        <section className="filtros" aria-label="Filtros">
          <input
            type="search"
            placeholder="Buscar: tacos, Perú, vegetariana…"
            value={texto}
            onChange={e => setTexto(e.target.value)}
            aria-label="Buscar recetas"
          />
          <label className="rango">
            Hasta {tiempoMax} min
            <input type="range" min="15" max="90" step="5" value={tiempoMax} onChange={e => setTiempoMax(Number(e.target.value))} />
          </label>
          <label className="check">
            <input type="checkbox" checked={soloFavoritas} onChange={e => setSoloFavoritas(e.target.checked)} />
            Solo favoritas ({favoritos.length})
          </label>
        </section>

        {visibles.length > 0 ? (
          <div className="grilla">
            {visibles.map(r => <RecetaCard key={r.id} receta={r} alAbrir={setAbierta} />)}
          </div>
        ) : (
          <p className="vacio">No hay recetas con esos filtros. Probá con otra palabra o subí el tiempo máximo.</p>
        )}

        <Inspiracion />
      </main>

      {abierta && <DetalleReceta receta={abierta} alCerrar={cerrar} />}
      <footer className="pie">Recetario Latino · React + Hooks + Context API</footer>
    </>
  );
}
