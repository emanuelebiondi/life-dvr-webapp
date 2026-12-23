import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isHaPanel = process.env.BUILD_TARGET === "ha";

export default defineConfig({
  base: "./",
  publicDir: isHaPanel ? false : "public",
  plugins: [react()],
  define: isHaPanel
    ? { "process.env.NODE_ENV": JSON.stringify("production") }
    : undefined,
  build: isHaPanel
    ? {
        outDir: "../custom_components/life_dvr/frontend",
        emptyOutDir: true,
        lib: {
          entry: "src/ha-panel.tsx",
          formats: ["es"],
          fileName: () => "life-dvr-panel.js",
        },
        rollupOptions: {
          output: {
            inlineDynamicImports: true,
          },
        },
      }
    : undefined,
  server: {
    port: 5173,
    proxy: {
      "/api": "http://127.0.0.1:8080",
      "/healthz": "http://127.0.0.1:8080",
    },
  },
});
