"use client";
import { useEffect } from "react";
import { useStore, applyTheme } from "@/store/useStore";

/**
 * Runs once on client mount to sync persisted store values to the DOM.
 * Place inside layout BEFORE Navbar so theme / fonts apply immediately.
 */
export default function StoreBootstrap() {
  const { theme, language } = useStore();

  // Sync theme attribute on mount and whenever theme changes
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Apply font class based on language script
  useEffect(() => {
    const el = document.documentElement;
    el.setAttribute("lang", language);
    // Add script-specific font class
    el.classList.remove("font-devanagari", "font-telugu", "font-tamil", "font-kannada", "font-malayalam", "font-gujarati", "font-bengali");
    const scriptFonts: Record<string, string> = {
      te: "font-telugu",
      hi: "font-devanagari",
      mr: "font-devanagari",
      sa: "font-devanagari",
      ta: "font-tamil",
      kn: "font-kannada",
      ml: "font-malayalam",
      gu: "font-gujarati",
      bn: "font-bengali",
    };
    if (scriptFonts[language]) el.classList.add(scriptFonts[language]);
  }, [language]);

  return null;
}
