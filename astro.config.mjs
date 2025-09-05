import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: 'https://falastech.org',
  integrations: [tailwind({
    applyBaseStyles: false
  })]
});
