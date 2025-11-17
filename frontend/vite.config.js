import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5177, // your frontend port
    proxy: {
      "/api": {
        target: "http://localhost/Hotel_reservation/backend/public",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "/api"), // forward /api correctly
      },
    },
  },
});
