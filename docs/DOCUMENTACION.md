# Documentación técnica — Recetario Latino (React)

## Objetivo
App en React para buscar recetas latinoamericanas por nombre, país o etiqueta, filtrar por tiempo, guardar favoritas y descubrir un plato al azar desde una API pública.

## Estructura
```
src/App.jsx
src/components/     # RecetaCard, DetalleReceta, Inspiracion
src/context/        # FavoritosContext
src/hooks/          # useLocalStorage
src/data/recetas.js # datos + función filtrarRecetas
tests/
```

## Conceptos aplicados
- Componentes y props
- `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`
- Hook personalizado `useLocalStorage`
- Context API para estado global
- Consumo de API con `fetch` y `AbortController`
- Renderizado condicional y listas con `key`
- Modal accesible (foco, Escape, `aria-modal`)

## Buenas prácticas aplicadas
- Código comentado en español explicando el *por qué*, no solo el *qué*.
- Funciones pequeñas con una sola responsabilidad.
- Pruebas automáticas que documentan el comportamiento esperado.
- Sin claves ni datos sensibles en el repositorio (`.gitignore`).
