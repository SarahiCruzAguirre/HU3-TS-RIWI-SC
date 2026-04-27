import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite + React plugin for JSX transform
export default defineConfig({
  plugins: [react()],
});
