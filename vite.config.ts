import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  root: path.resolve(__dirname, "src/ui"),
  plugins: [react()],
  build: {
    outDir: path.resolve(__dirname, "dist"),
    emptyOutDir: false,
    rollupOptions: {
      input: path.resolve(__dirname, "src/ui/index.html"),
      output: {
        entryFileNames: "ui.[hash].js",
        chunkFileNames: "ui.[hash].js",
        assetFileNames: "ui.[hash].[ext]",
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});
