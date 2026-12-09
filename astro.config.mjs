// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

import path from "path";
import { fileURLToPath } from "url";

import AutoImport from "astro-auto-import";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  server: {
    // Starting port for `astro dev` / `astro preview` (`PORT` overrides it).
    // If the port is busy, Astro/Vite automatically try the next free one.
    port: Number(process.env.PORT) || 4321,
  },
  markdown: {
    processor: unified(),
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@styles/mixins.scss" as *;',
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@assets": path.resolve(__dirname, "./src/assets"),
        "@components": path.resolve(__dirname, "./src/components"),
        "@layouts": path.resolve(__dirname, "./src/layouts"),
        "@styles": path.resolve(__dirname, "./src/styles"),
        "@utils": path.resolve(__dirname, "./src/utils"),
      },
    },
  },
  integrations: [
    AutoImport({
      imports: [
        "./src/components/TextPage.astro",
        "./src/components/BoxSpoiler.astro",
        "./src/components/CustomImg.astro",
        "./src/components/TitlePage.astro",
      ],
    }),
    icon({
      svgoOptions: {
        multipass: true,
        plugins: [
          {
            name: "preset-default",
            params: {
              overrides: {
                cleanupIds: false,
              },
            },
          },
        ],
      },
    }),
    mdx(),
  ],
  site: "https://paginanove.com.br",
});
