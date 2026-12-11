import { defineConfig } from 'astro/config';
import icon from "astro-icon";
import navBreakpoint from "./src/styles/nav-breakpoint.mjs";

// https://astro.build/config
export default defineConfig({
  integrations: [icon()],
  content: {
    collections: './src/content/config.ts' // Point to your content config file
  },
  site: 'https://tessaSlice.github.io',
});
