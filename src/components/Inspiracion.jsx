import { useEffect, useState } from "react";

/**
 * Consume una API pública y gratuita (TheMealDB) para mostrar un plato al azar.
 * Muestra los tres estados típicos de una petición: cargando, error y éxito.
 */
export default function Inspiracion() {
  const [plato, setPlato] = useState(null);
  const [estado, setEstado] = useState("cargando"); // "cargando" | "error" | "listo"
  const [pedido, setPedido] = useState(0);           // cambiar este número vuelve a pedir

  useEffect(() => {
    const controlador = new AbortController(); // cancela la petición si el componente se desmonta
    setEstado("cargando");
    fetch("https://www.themealdb.com/api/json/v1/1/random.php", { signal: controlador.signal })
      .then(r => {
        if (!r.ok) throw new Error(`Error ${r.status}`);
        return r.json();
      })
      .then(datos => {
        setPlato(datos.meals[0]);
        setEstado("listo");
      })
      .catch(err => {
        if (err.name !== "AbortError") setEstado("error");
      });
    return () => controlador.abort();
  }, [pedido]);

  return (
    <section className="inspiracion" aria-live="polite">
      <div>
        <h2>Inspiración del mundo</h2>
        {estado === "cargando" && <p>Buscando un plato…</p>}
        {estado === "error" && <p>No pudimos conectar con TheMealDB. Revisá tu conexión y probá de nuevo.</p>}
        {estado === "listo" && plato && (
          <p>
            <strong>{plato.strMeal}</strong> · cocina {plato.strArea}, categoría {plato.strCategory}
          </p>
        )}
        <button onClick={() => setPedido(n => n + 1)}>Otro plato</button>
      </div>
      {estado === "listo" && plato && <img src={`${plato.strMealThumb}/preview`} alt={plato.strMeal} width="120" height="120" />}
    </section>
  );
}
