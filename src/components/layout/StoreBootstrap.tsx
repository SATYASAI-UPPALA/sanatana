"use client";
import { useEffect } from "react";
import { useStore, initDarkMode } from "@/store/useStore";

/**
 * Runs on client mount to sync persisted store values to the DOM.
 */
export default function StoreBootstrap() {
  const { darkMode, language } = useStore();

  useEffect(() => {
    initDarkMode(darkMode);
  }, [darkMode]);

  useEffect(() => {
    const el = document.documentElement;
    el.setAttribute("lang", language);
    const fontClasses = [
      "font-devanagari",
      "font-telugu",
      "font-tamil",
      "font-kannada",
      "font-malayalam",
      "font-gujarati",
      "font-bengali",
    ];
    el.classList.remove(...fontClasses);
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
