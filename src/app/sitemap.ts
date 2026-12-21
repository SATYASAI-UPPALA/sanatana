import type { MetadataRoute } from "next";
import { DEITIES } from "@/lib/deities-data";
import { FESTIVALS } from "@/lib/festivals-data";
import { SCRIPTURES } from "@/lib/scriptures-data";
import { STORIES } from "@/lib/stories-data";
import { TEMPLES_DATA } from "@/lib/temples-data";
import { PUJA_GUIDES } from "@/lib/puja-data";
import { CULTURE_TOPICS } from "@/lib/culture-data";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanatana.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/gods",
    "/festivals",
    "/panchangam",
    "/panchangam/calendar",
    "/panchangam/muhurtam",
    "/scriptures",
    "/stories",
    "/temples",
    "/puja-guides",
    "/japa",
    "/japa-mala",
    "/story-podcast",
    "/virtual-pooja",
    "/ai-guru",
    "/community",
    "/dharma-quiz",
    "/ebooks",
    "/nakshatra-finder",
    "/nearby-temples",
    "/culture",
    "/culture/daily-wisdom",
    "/search",
    "/profile",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: path === "/panchangam" ? ("daily" as const) : ("weekly" as const),
    priority: path === "" ? 1 : 0.8,
  }));

  const dynamicRoutes = [
    ...DEITIES.map((d) => `/gods/${d.id}`),
    ...FESTIVALS.map((f) => `/festivals/${f.id}`),
    ...SCRIPTURES.map((s) => `/scriptures/${s.id}`),
    ...STORIES.map((s) => `/stories/${s.id}`),
    ...TEMPLES_DATA.map((t) => `/temples/${t.id}`),
    ...PUJA_GUIDES.map((p) => `/puja-guides/${p.id}`),
    ...CULTURE_TOPICS.filter((c) => !c.dedicatedRoute).map((c) => `/culture/${c.id}`),
    "/culture/divya-desams",
    "/culture/shakti-peethas",
    "/culture/sacred-rivers",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
