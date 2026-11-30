import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { deckDark, deckLight } from "./src/lib/code-themes.mjs";

export default defineConfig({
  integrations: [mdx()],
  markdown: {
    // Dual themes as CSS variables only (defaultColor: false), so the deck
    // CSS picks light or dark to match the colour scheme.
    shikiConfig: {
      themes: { light: deckLight, dark: deckDark },
      defaultColor: false,
    },
  },
});
