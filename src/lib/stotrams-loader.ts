import fs from "node:fs";
import path from "node:path";
import type { StotramEntry, StotramLibraryData } from "@/types/stotram";

const DATA_PATH = path.join(process.cwd(), "public", "data", "stotrams-library.json");

let cachedLibrary: StotramLibraryData | null = null;

export function loadStotramsLibrary(): StotramLibraryData {
  if (cachedLibrary && process.env.NODE_ENV === "production") {
    return cachedLibrary;
  }
  const raw = fs.readFileSync(DATA_PATH, "utf8");
  const parsed = JSON.parse(raw) as StotramLibraryData;
  cachedLibrary = parsed;
  return parsed;
}

export function getAllStotrams(): StotramEntry[] {
  return loadStotramsLibrary().items;
}

export function getStotramBySlug(slug: string): StotramEntry | undefined {
  return getAllStotrams().find((item) => item.slug === slug);
}

/** Light summary list (without full verses) for the hub directory page. */
export function getStotramSummaries(): Omit<StotramEntry, "verses">[] {
  return getAllStotrams().map(({ verses: _verses, ...rest }) => rest);
}
