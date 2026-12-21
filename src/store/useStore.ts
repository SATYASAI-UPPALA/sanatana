"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Language } from "@/types";
import { LOCATIONS, type PanchangamLocation } from "@/lib/panchangam";

export type BookmarkType =
  | "deity"
  | "festival"
  | "story"
  | "scripture"
  | "temple"
  | "puja"
  | "culture";

export interface ParsedBookmark {
  key: string;
  type: BookmarkType;
  id: string;
  href: string;
  emoji: string;
  label: string;
}

const TYPE_META: Record<BookmarkType, { basePath: string; emoji: string; label: string }> = {
  deity: { basePath: "/gods", emoji: "🙏", label: "Deity" },
  festival: { basePath: "/festivals", emoji: "🪔", label: "Festival" },
  story: { basePath: "/stories", emoji: "📖", label: "Story" },
  scripture: { basePath: "/scriptures", emoji: "📜", label: "Scripture" },
  temple: { basePath: "/temples", emoji: "🛕", label: "Temple" },
  puja: { basePath: "/puja-guides", emoji: "🔥", label: "Puja Guide" },
  culture: { basePath: "/culture", emoji: "🏺", label: "Culture" },
};

/** Safely parse a bookmark or recently-viewed key even when the ID contains hyphens. */
export function parseBookmarkKey(key: string): ParsedBookmark | null {
  const idx = key.indexOf("-");
  if (idx === -1) return null;
  const rawType = key.slice(0, idx) as BookmarkType;
  const id = key.slice(idx + 1);
  const meta = TYPE_META[rawType];
  if (!meta || !id) return null;
  return {
    key,
    type: rawType,
    id,
    href: `${meta.basePath}/${id}`,
    emoji: meta.emoji,
    label: meta.label,
  };
}

interface AppStore {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (val: boolean) => void;
  selectedLocation: PanchangamLocation;
  setLocation: (location: PanchangamLocation) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  bookmarks: string[];
  addBookmark: (key: string) => void;
  removeBookmark: (key: string) => void;
  isBookmarked: (key: string) => boolean;
  recentlyViewed: string[];
  addRecentlyViewed: (key: string) => void;
  completedGitaChapters: number[];
  toggleGitaChapter: (chapterNum: number) => void;
  japaCounts: Record<string, number>;
  japaTotalBeads: number;
  japaTotalMalas: number;
  incrementJapa: (mantraId: string, target?: number) => boolean;
  resetJapa: (mantraId: string) => void;
}

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      language: "en",
      setLanguage: (lang) => set({ language: lang }),

      darkMode: false,
      toggleDarkMode: () => {
        const next = !get().darkMode;
        set({ darkMode: next });
        applyDarkMode(next);
      },
      setDarkMode: (val) => {
        set({ darkMode: val });
        applyDarkMode(val);
      },

      selectedLocation: LOCATIONS[0],
      setLocation: (location) => set({ selectedLocation: location }),

      searchQuery: "",
      setSearchQuery: (q) => set({ searchQuery: q }),

      bookmarks: [],
      addBookmark: (key) =>
        set((s) => ({ bookmarks: [...new Set([...s.bookmarks, key])] })),
      removeBookmark: (key) =>
        set((s) => ({ bookmarks: s.bookmarks.filter((b) => b !== key) })),
      isBookmarked: (key) => get().bookmarks.includes(key),

      recentlyViewed: [],
      addRecentlyViewed: (key) =>
        set((s) => ({
          recentlyViewed: [key, ...s.recentlyViewed.filter((r) => r !== key)].slice(0, 20),
        })),

      completedGitaChapters: [],
      toggleGitaChapter: (chapterNum) =>
        set((s) => {
          const exists = s.completedGitaChapters.includes(chapterNum);
          return {
            completedGitaChapters: exists
              ? s.completedGitaChapters.filter((n) => n !== chapterNum)
              : [...s.completedGitaChapters, chapterNum].sort((a, b) => a - b),
          };
        }),

      japaCounts: {},
      japaTotalBeads: 0,
      japaTotalMalas: 0,
      incrementJapa: (mantraId, target = 108) => {
        let completedMala = false;
        set((s) => {
          const nextCount = (s.japaCounts[mantraId] ?? 0) + 1;
          const hitMala = nextCount >= target;
          completedMala = hitMala;
          return {
            japaCounts: {
              ...s.japaCounts,
              [mantraId]: hitMala ? 0 : nextCount,
            },
            japaTotalBeads: s.japaTotalBeads + 1,
            japaTotalMalas: s.japaTotalMalas + (hitMala ? 1 : 0),
          };
        });
        return completedMala;
      },
      resetJapa: (mantraId) =>
        set((s) => ({
          japaCounts: { ...s.japaCounts, [mantraId]: 0 },
        })),
    }),
    {
      name: "sanatana-store",
      partialize: (s) => ({
        language: s.language,
        darkMode: s.darkMode,
        selectedLocation: s.selectedLocation,
        bookmarks: s.bookmarks,
        recentlyViewed: s.recentlyViewed,
        completedGitaChapters: s.completedGitaChapters,
        japaCounts: s.japaCounts,
        japaTotalBeads: s.japaTotalBeads,
        japaTotalMalas: s.japaTotalMalas,
      }),
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<AppStore>;
        // Backfill utcOffsetMinutes if user had an older persisted location
        const loc = persisted.selectedLocation;
        const normalizedLocation = loc
          ? LOCATIONS.find((l) => l.name === loc.name) ?? {
              ...loc,
              utcOffsetMinutes: loc.utcOffsetMinutes ?? 330,
            }
          : currentState.selectedLocation;
        return {
          ...currentState,
          ...persisted,
          selectedLocation: normalizedLocation,
        };
      },
    }
  )
);

function applyDarkMode(dark: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", dark);
  }
}

export function initDarkMode(dark: boolean) {
  applyDarkMode(dark);
}
