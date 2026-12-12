// @ts-check
import { defineConfig } from "astro/config";

// Custom domain served from the root of GitHub Pages, so no `base` is needed.
export default defineConfig({
  site: "https://adityakumargupta.info.np",
  output: "static",
  build: { inlineStylesheets: "auto" },
  server: { host: true, port: 4321 },
});
