import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

/** Web app manifest — Malitos brand icons, site UI colours for chrome. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.alias} — ${SITE.name}`,
    short_name: SITE.alias,
    start_url: "/",
    display: "standalone",
    background_color: "#04070d",
    theme_color: "#04070d",
    icons: [
      { src: "/android-chrome-192x192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
  };
}
