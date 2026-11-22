// Datos locales del recetario. En un proyecto real vendrían de una API.
export const recetas = [
  {
    id: 1, nombre: "Tacos al pastor", pais: "México", tiempo: 40, dificultad: "Media", emoji: "🌮", color: "#FFB000",
    etiquetas: ["picante", "carne"],
    ingredientes: ["500 g de cerdo", "Tortillas de maíz", "Piña", "Chile guajillo", "Cebolla y cilantro"],
    pasos: ["Marinar el cerdo con chile y especias.", "Asar la carne y la piña.", "Picar fino y servir en tortillas calientes."]
  },
  {
    id: 2, nombre: "Arepas de queso", pais: "Venezuela", tiempo: 25, dificultad: "Fácil", emoji: "🫓", color: "#FF6B9A",
    etiquetas: ["vegetariana"],
    ingredientes: ["2 tazas de harina de maíz precocida", "Agua tibia", "Sal", "Queso blanco rallado"],
    pasos: ["Mezclar harina, agua y sal hasta formar una masa suave.", "Formar discos y cocinar en sartén 5 min por lado.", "Abrir y rellenar con queso."]
  },
  {
    id: 3, nombre: "Ceviche peruano", pais: "Perú", tiempo: 20, dificultad: "Fácil", emoji: "🐟", color: "#00B4D8",
    etiquetas: ["pescado", "sin cocción"],
    ingredientes: ["500 g de pescado blanco", "10 limones", "Cebolla morada", "Ají limo", "Cilantro"],
    pasos: ["Cortar el pescado en cubos.", "Cubrir con jugo de limón, sal y ají.", "Agregar cebolla y cilantro, servir enseguida."]
  },
  {
    id: 4, nombre: "Empanadas criollas", pais: "Argentina", tiempo: 75, dificultad: "Media", emoji: "🥟", color: "#F77F00",
    etiquetas: ["carne", "horno"],
    ingredientes: ["Tapas de empanada", "500 g de carne picada", "Cebolla", "Huevo duro", "Aceitunas"],
    pasos: ["Rehogar la cebolla y sumar la carne.", "Enfriar el relleno y agregar huevo y aceitunas.", "Rellenar, repulgar y hornear 20 min."]
  },
  {
    id: 5, nombre: "Bandeja de patacones", pais: "Colombia", tiempo: 30, dificultad: "Fácil", emoji: "🍌", color: "#80B918",
    etiquetas: ["vegetariana", "frito"],
    ingredientes: ["2 plátanos verdes", "Aceite", "Sal", "Hogao (tomate y cebolla)"],
    pasos: ["Freír rodajas gruesas de plátano.", "Aplastarlas y volver a freír hasta dorar.", "Servir con sal y hogao."]
  },
  {
    id: 6, nombre: "Pastel de choclo", pais: "Chile", tiempo: 90, dificultad: "Difícil", emoji: "🌽", color: "#9D4EDD",
    etiquetas: ["horno", "carne"],
    ingredientes: ["6 choclos", "Carne picada", "Pollo", "Cebolla", "Albahaca"],
    pasos: ["Preparar el pino con carne y cebolla.", "Licuar el choclo con albahaca y cocinar hasta espesar.", "Armar en fuente de barro y gratinar."]
  }
];

/**
 * Filtra recetas por texto (nombre, país o etiqueta) y por tiempo máximo.
 * Es una función pura: misma entrada → misma salida, ideal para testear.
 */
export function filtrarRecetas(lista, texto = "", tiempoMax = Infinity) {
  const busqueda = texto.trim().toLowerCase();
  return lista.filter(r => {
    const coincideTexto = !busqueda ||
      r.nombre.toLowerCase().includes(busqueda) ||
      r.pais.toLowerCase().includes(busqueda) ||
      r.etiquetas.some(e => e.includes(busqueda));
    return coincideTexto && r.tiempo <= tiempoMax;
  });
}
