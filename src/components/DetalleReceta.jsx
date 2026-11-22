import { useEffect, useRef } from "react";

export default function DetalleReceta({ receta, alCerrar }) {
  const botonCerrar = useRef(null);

  // Al abrir: foco en "Cerrar" y la tecla Escape cierra el panel
  useEffect(() => {
    botonCerrar.current?.focus();
    const alPresionar = e => e.key === "Escape" && alCerrar();
    document.addEventListener("keydown", alPresionar);
    return () => document.removeEventListener("keydown", alPresionar); // limpieza del efecto
  }, [alCerrar]);

  return (
    <div className="fondo-modal" onClick={alCerrar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-receta"
        style={{ "--color": receta.color }}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-cabecera">
          <span className="modal-emoji" aria-hidden="true">{receta.emoji}</span>
          <h2 id="titulo-receta">{receta.nombre}</h2>
          <button ref={botonCerrar} className="cerrar" onClick={alCerrar}>Cerrar</button>
        </div>
        <h3>Ingredientes</h3>
        <ul>{receta.ingredientes.map(i => <li key={i}>{i}</li>)}</ul>
        <h3>Preparación</h3>
        <ol>{receta.pasos.map(p => <li key={p}>{p}</li>)}</ol>
      </div>
    </div>
  );
}
