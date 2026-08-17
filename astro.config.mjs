import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";

import { alternatePathFor } from "./src/i18n/paths.ts";

const SITE = "https://www.mauckertgallery.com";

export default defineConfig({
  site: SITE,
  build: { format: "directory" },
  image: { service: { entrypoint: "astro/assets/services/sharp" } },
  integrations: [
    sitemap({
      // Die eingebaute i18n-Option paart Sprachfassungen über gleiche Pfade.
      // Unsere englischen Pfade sind übersetzt (/en/gallery/ statt
      // /en/galerie/), deshalb rechnen wir die Paare selbst aus — sonst stünde
      // im XML nur die Startseite mit Alternativen und alles andere nackt.
      serialize(item) {
        const pair = alternatePathFor(new URL(item.url).pathname);
        if (!pair) return item;
        return {
          ...item,
          links: [
            { lang: "de-DE", url: new URL(pair.de, SITE).toString() },
            { lang: "en-GB", url: new URL(pair.en, SITE).toString() },
            { lang: "x-default", url: new URL(pair.de, SITE).toString() },
          ],
        };
      },
    }),
  ],
  adapter: cloudflare()
});
