import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" hace que el build funcione también dentro de GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: "./"
});
