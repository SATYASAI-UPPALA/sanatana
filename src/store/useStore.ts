"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Language } from "@/types";
import { LOCATIONS, PanchangLocation } from "@/lib/panchangam";
import { DEFAULT_THEME, ThemeId, getThemeOption, isValidTheme } from "@/lib/themes";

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
  notificationsEnabled: boolean;
  setNotificationsEnabled: (val: boolean) => void;
  lastNotifiedDate: string | null;
  setLastNotifiedDate: (dateStr: string | null) => void;
  japaProgress: Record<string, { count: number; malas: number; total: number }>;
  incrementJapa: (mantraId: string, target: number) => void;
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

      notificationsEnabled: false,
      setNotificationsEnabled: (val) => set({ notificationsEnabled: val }),
      lastNotifiedDate: null,
      setLastNotifiedDate: (dateStr) => set({ lastNotifiedDate: dateStr }),

      japaProgress: {},
      incrementJapa: (mantraId, target) =>
        set((s) => {
          const prev = s.japaProgress[mantraId] ?? { count: 0, malas: 0, total: 0 };
          const nextCount = prev.count + 1;
          const completed = nextCount >= target;
          return {
            japaProgress: {
              ...s.japaProgress,
              [mantraId]: {
                count: completed ? 0 : nextCount,
                malas: completed ? prev.malas + 1 : prev.malas,
                total: prev.total + 1,
              },
            },
          };
        }),
      resetJapaRound: (mantraId) =>
        set((s) => {
          const prev = s.japaProgress[mantraId] ?? { count: 0, malas: 0, total: 0 };
          return {
            japaProgress: {
              ...s.japaProgress,
              [mantraId]: { ...prev, count: 0 },
            },
          };
        }),
      resetJapaAll: (mantraId) =>
        set((s) => ({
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
