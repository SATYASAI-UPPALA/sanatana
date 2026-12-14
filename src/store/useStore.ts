"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Language } from "@/types";
import { LOCATIONS } from "@/lib/panchangam";

type Location = (typeof LOCATIONS)[0];

interface AppStore {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (val: boolean) => void;
  selectedLocation: Location;
  setLocation: (location: Location) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  bookmarks: string[];
  addBookmark: (id: string) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;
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
    }),
    {
      name: "sanatana-store",
      // Only persist these keys
      partialize: (s) => ({
        language: s.language,
        darkMode: s.darkMode,
        selectedLocation: s.selectedLocation,
        bookmarks: s.bookmarks,
        recentlyViewed: s.recentlyViewed,
      }),
    }
  )
);

function applyDarkMode(dark: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", dark);
    document.body.style.backgroundColor = dark ? "#0F0A05" : "#FFF8E7";
  }
}

// Called once on app boot to sync persisted dark mode with DOM
export function initDarkMode(dark: boolean) {
  applyDarkMode(dark);
}
