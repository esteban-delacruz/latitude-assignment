import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The Vignette tokens live one level up in /design-system. We import that
// CSS directly (see src/styles/app.css) so the palette/type/spacing stay
// single-sourced; `fs.allow` lets Vite read outside the app root in dev.
export default defineConfig({
  plugins: [react()],
  server: {
    fs: { allow: [".."] },
  },
});
