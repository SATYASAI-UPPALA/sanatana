import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SANATANA — Discover Hindu Culture & Heritage",
    short_name: "SANATANA",
    description:
      "Explore Hindu deities, festivals, sidereal Panchangam, Bhagavad Gita, stories, temples, puja checklists, and Japa Mala.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8E7",
    theme_color: "#FF6B00",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
