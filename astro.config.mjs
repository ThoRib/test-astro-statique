// @ts-check
import { defineConfig, envField } from 'astro/config';

import mdx from "@astrojs/mdx";

import vue from "@astrojs/vue";

// https://astro.build/config
export default defineConfig({
  redirects: {
      "/accueil": "/",
      "/articles/[slug]": "/blog-js/[slug]",
  },

  integrations: [mdx(), vue()],

  env: {
    schema: {
      PUBLIC_NOM_SITE: envField.string({ context: "client", access: "public"}),
    }
  }
});