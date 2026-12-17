import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  base: import.meta.env.NODE_ENV === "production" ? "/your-repo-name/" : "/",
  plugins: [react()],
});
