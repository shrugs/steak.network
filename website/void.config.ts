import { defineConfig } from "void/config";

export default defineConfig({
  output: "static",
  cloudflare: {
    account_id: "27865b6f10511e684fc55bc2b96d1141", // personal, not Peak Wagyu
    name: "steak-network",
    routes: [
      { pattern: "steak.network", custom_domain: true },
      { pattern: "www.steak.network", custom_domain: true },
    ],
  },
  routing: {
    redirects: {
      "https://www.steak.network/*": { to: "https://steak.network/:splat", status: 301 },
    },
  },
  head: {
    htmlAttrs: { lang: "en" },
    meta: [{ charset: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }],
    link: [
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
    ],
  },
});
