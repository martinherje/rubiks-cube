import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE lets CI override the public base path for GitHub Pages subpath
// e.g. /rubiks-cube/ for martinherje.github.io/rubiks-cube/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? "/",
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
