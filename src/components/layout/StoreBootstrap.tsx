"use client";
import { useEffect } from "react";
import { useStore, initDarkMode } from "@/store/useStore";

/**
 * Runs once on client mount to sync persisted store values to the DOM.
 * Place inside layout BEFORE Navbar so dark mode / fonts apply immediately.
 */
export default function StoreBootstrap() {
  const { darkMode, language } = useStore();

  // Sync dark mode on first render
  useEffect(() => {
    initDarkMode(darkMode);
  }, [darkMode]);

  // Apply font class based on language script
  useEffect(() => {
    const el = document.documentElement;
    el.setAttribute("lang", language);
    // Add script-specific font class
    el.classList.remove("font-devanagari", "font-telugu", "font-tamil", "font-kannada", "font-malayalam");
    const scriptFonts: Record<string, string> = {
      te: "font-telugu",
      hi: "font-devanagari",
      mr: "font-devanagari",
      sa: "font-devanagari",
      ta: "font-tamil",
      kn: "font-kannada",
      ml: "font-malayalam",
    };
    if (scriptFonts[language]) el.classList.add(scriptFonts[language]);
  }, [language]);

  return null;
}
