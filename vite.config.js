import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// Vite configuration for Chrome Extension
// We build a single HTML file (popup.html) that Chrome loads as the extension popup
export default defineConfig({
  plugins: [react()],

  build: {
    // Output directory where the built extension files will go
    outDir: "dist",

    rollupOptions: {
      input: {
        // The popup page that Chrome opens when you click the extension icon
        popup: resolve(__dirname, "index.html"),
      },
    },
  },
});
