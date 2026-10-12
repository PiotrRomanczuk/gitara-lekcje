import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Ikony maskable (Android): znak w bezpiecznym kole 80% — patrz docs/ikony-marki.md. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `Nauka gry na gitarze — ${site.teacherName}`,
    short_name: "Gitara Warszawa",
    start_url: "/",
    display: "browser",
    background_color: "#efe9dc",
    theme_color: "#17322a",
    lang: "pl",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
