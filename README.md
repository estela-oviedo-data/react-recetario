# Recetario Latino (React)

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black&style=for-the-badge) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white&style=for-the-badge)

App en React para buscar recetas latinoamericanas por nombre, país o etiqueta, filtrar por tiempo, guardar favoritas y descubrir un plato al azar desde una API pública.

![Captura](images/captura-escritorio.png)

## 🛠️ Tecnologías

- React 18
- Vite
- Context API
- Vitest

## ▶️ Cómo ejecutarlo

Necesitás Node.js 18 o superior.

```bash
npm install
npm run dev      # abre http://localhost:5173
npm test         # pruebas con Vitest
npm run build    # genera la carpeta dist/ para publicar
```

**Publicar gratis:** importá el repositorio en [Vercel](https://vercel.com) (detecta Vite solo) o subí la carpeta `dist/` a GitHub Pages.

## 🧠 Lo que practiqué

- Componentes y props
- `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`
- Hook personalizado `useLocalStorage`
- Context API para estado global
- Consumo de API con `fetch` y `AbortController`
- Renderizado condicional y listas con `key`
- Modal accesible (foco, Escape, `aria-modal`)

## 📁 Estructura

```
src/App.jsx
src/components/     # RecetaCard, DetalleReceta, Inspiracion
src/context/        # FavoritosContext
src/hooks/          # useLocalStorage
src/data/recetas.js # datos + función filtrarRecetas
tests/
docs/                   # documentación
images/                 # capturas
version_history/        # historial de cambios
```

## 🚀 Próximas mejoras

- [ ] React Router con una página por receta
- [ ] Agregar recetas con un formulario
- [ ] Traducir platos de TheMealDB

## 👩‍💻 Autora

**Estela Oviedo Cortez** — Desarrolladora Full Stack en formación.
[LinkedIn](https://www.linkedin.com/in/estela-oviedo-cortez-796303228) · [GitHub](https://github.com/estela-oviedo-data)

## 📄 Licencia

MIT. Ver [LICENSE](LICENSE).
