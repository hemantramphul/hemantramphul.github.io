// @ts-check
import { defineConfig } from "astro/config";

// Static site for GitHub Pages: English at "/", French at "/fr/".
export default defineConfig({
  site: "https://hemantramphul.github.io",
  trailingSlash: "ignore",
});
