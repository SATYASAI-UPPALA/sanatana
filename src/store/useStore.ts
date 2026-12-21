"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Language } from "@/types";
import { LOCATIONS, PanchangLocation } from "@/lib/panchangam";
import { DEFAULT_THEME, ThemeId, getThemeOption, isValidTheme } from "@/lib/themes";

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

const BOOKMARK_META: Record<BookmarkType, { basePath: string; emoji: string; label: string }> = {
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
  const meta = BOOKMARK_META[rawType];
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

export type LocationStatus = "idle" | "detecting" | "granted" | "denied" | "error";
export type LocationSource = "default" | "gps" | "manual";

interface AppStore {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (val: boolean) => void;
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  selectedLocation: PanchangLocation;
  locationSource: LocationSource;
  setLocation: (location: PanchangLocation, source?: LocationSource) => void;
  locationStatus: LocationStatus;
  setLocationStatus: (status: LocationStatus) => void;
  locationError: string | null;
  setLocationError: (err: string | null) => void;
  locationPromptOpen: boolean;
  setLocationPromptOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  bookmarks: string[];
  addBookmark: (id: string) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;
  completedGitaChapters: number[];
  toggleGitaChapter: (chapterNum: number) => void;
  japaCounts: Record<string, number>;
  japaTotalBeads: number;
  japaTotalMalas: number;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (val: boolean) => void;
  lastNotifiedDate: string | null;
  setLastNotifiedDate: (dateStr: string | null) => void;
  japaProgress: Record<string, { count: number; malas: number; total: number }>;
  incrementJapa: (mantraId: string, target?: number) => boolean;
  resetJapa: (mantraId: string) => void;
  resetJapaRound: (mantraId: string) => void;
  resetJapaAll: (mantraId: string) => void;
}

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      language: "en",
      setLanguage: (lang) => set({ language: lang }),

      darkMode: false,
      toggleDarkMode: () => {
        const nextDark = !get().darkMode;
        const nextTheme: ThemeId = nextDark ? "chola-bronze" : "tala-patra";
        set({ darkMode: nextDark, theme: nextTheme });
        applyTheme(nextTheme);
      },
      setDarkMode: (val) => {
        const nextTheme: ThemeId = val ? "chola-bronze" : "tala-patra";
        set({ darkMode: val, theme: nextTheme });
        applyTheme(nextTheme);
      },

      theme: DEFAULT_THEME,
      setTheme: (theme) => {
        const safeTheme: ThemeId = isValidTheme(theme) ? theme : DEFAULT_THEME;
        const opt = getThemeOption(safeTheme);
        set({ theme: safeTheme, darkMode: opt.isDark });
        applyTheme(safeTheme);
      },

      selectedLocation: LOCATIONS[0],
      locationSource: "default",
      setLocation: (location, source = "manual") =>
        set({ selectedLocation: location, locationSource: source, locationError: null }),

      locationStatus: "idle",
      setLocationStatus: (status) => set({ locationStatus: status }),
      locationError: null,
      setLocationError: (err) => set({ locationError: err }),
      locationPromptOpen: false,
      setLocationPromptOpen: (open) => set({ locationPromptOpen: open }),

      searchQuery: "",
      setSearchQuery: (q) => set({ searchQuery: q }),

      bookmarks: [],
      addBookmark: (id) =>
        set((s) => ({ bookmarks: [...new Set([...s.bookmarks, id])] })),
      removeBookmark: (id) =>
        set((s) => ({ bookmarks: s.bookmarks.filter((b) => b !== id) })),
      isBookmarked: (id) => get().bookmarks.includes(id),

      recentlyViewed: [],
      addRecentlyViewed: (id) =>
        set((s) => ({
          recentlyViewed: [id, ...s.recentlyViewed.filter((r) => r !== id)].slice(0, 20),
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
      notificationsEnabled: false,
      setNotificationsEnabled: (val) => set({ notificationsEnabled: val }),
      lastNotifiedDate: null,
      setLastNotifiedDate: (dateStr) => set({ lastNotifiedDate: dateStr }),

      japaProgress: {},
      incrementJapa: (mantraId, target = 108) => {
        let completedMala = false;
        set((s) => {
          const prev = s.japaProgress[mantraId] ?? { count: 0, malas: 0, total: 0 };
          const nextCount = prev.count + 1;
          const hitMala = nextCount >= target;
          completedMala = hitMala;
          return {
            japaProgress: {
              ...s.japaProgress,
              [mantraId]: {
                count: hitMala ? 0 : nextCount,
                malas: hitMala ? prev.malas + 1 : prev.malas,
                total: prev.total + 1,
              },
            },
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
        set((s) => {
          const prev = s.japaProgress[mantraId] ?? { count: 0, malas: 0, total: 0 };
          return {
            japaCounts: { ...s.japaCounts, [mantraId]: 0 },
            japaProgress: { ...s.japaProgress, [mantraId]: { ...prev, count: 0 } },
          };
        }),
      resetJapaRound: (mantraId) =>
        set((s) => {
          const prev = s.japaProgress[mantraId] ?? { count: 0, malas: 0, total: 0 };
          return {
            japaCounts: { ...s.japaCounts, [mantraId]: 0 },
            japaProgress: {
              ...s.japaProgress,
              [mantraId]: { ...prev, count: 0 },
            },
          };
        }),
      resetJapaAll: (mantraId) =>
        set((s) => ({
          japaCounts: { ...s.japaCounts, [mantraId]: 0 },
          japaProgress: {
            ...s.japaProgress,
            [mantraId]: { count: 0, malas: 0, total: 0 },
          },
        })),
    }),
    {
      name: "sanatana-store",
      // Only persist these keys
      partialize: (s) => ({
        language: s.language,
        darkMode: s.darkMode,
        theme: s.theme,
        selectedLocation: s.selectedLocation,
        locationSource: s.locationSource,
        bookmarks: s.bookmarks,
        recentlyViewed: s.recentlyViewed,
        completedGitaChapters: s.completedGitaChapters,
        japaCounts: s.japaCounts,
        japaTotalBeads: s.japaTotalBeads,
        japaTotalMalas: s.japaTotalMalas,
        notificationsEnabled: s.notificationsEnabled,
        lastNotifiedDate: s.lastNotifiedDate,
        japaProgress: s.japaProgress,
      }),
    }
  )
);

export function applyTheme(theme: ThemeId) {
  if (typeof document !== "undefined") {
    const safeTheme: ThemeId = isValidTheme(theme) ? theme : DEFAULT_THEME;
    const opt = getThemeOption(safeTheme);
    document.documentElement.setAttribute("data-theme", safeTheme);
    document.documentElement.classList.toggle("dark", opt.isDark);
    // Ensure no legacy inline background overrides the CSS variables
    document.body.style.backgroundColor = "";
  }
}

// Called once on app boot to sync persisted dark mode / theme with DOM
export function initDarkMode(dark: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", dark);
    document.body.style.backgroundColor = "";
  }
}
