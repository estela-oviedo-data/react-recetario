import { useFavoritos } from "../context/FavoritosContext";

export default function RecetaCard({ receta, alAbrir }) {
  const { esFavorito, alternarFavorito } = useFavoritos();
  const favorita = esFavorito(receta.id);

  return (
    <article className="tarjeta" style={{ "--color": receta.color }}>
      <button className="tarjeta-abrir" onClick={() => alAbrir(receta)}>
        <span className="tarjeta-emoji" aria-hidden="true">{receta.emoji}</span>
        <h3>{receta.nombre}</h3>
        <p>{receta.pais} · {receta.tiempo} min · {receta.dificultad}</p>
      </button>
      <button
        className="corazon"
        aria-pressed={favorita}
        aria-label={favorita ? `Quitar ${receta.nombre} de favoritas` : `Guardar ${receta.nombre} en favoritas`}
        onClick={() => alternarFavorito(receta.id)}
      >
        {favorita ? "♥" : "♡"}
      </button>
    </article>
  );
}
