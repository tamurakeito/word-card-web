import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/word-card-web/",
  plugins: [react()],
  build: {
    outDir: "build",
  },
});
