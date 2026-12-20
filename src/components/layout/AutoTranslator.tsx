"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/store/useStore";
import type { Language } from "@/types";

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const INCLUDED_LANGS = "en,te,hi,ta,kn,ml,mr,gu,bn,sa";
const SCRIPT_ID = "google-translate-script";

function setGoogTransCookie(lang: Language) {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  if (lang === "en") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    if (host && host !== "localhost") {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
    }
    return;
  }
  document.cookie = `googtrans=/en/${lang}; path=/;`;
  if (host && host !== "localhost") {
    document.cookie = `googtrans=/en/${lang}; path=/; domain=.${host};`;
  }
}

function getTranslateCombo(): HTMLSelectElement | null {
  return document.querySelector<HTMLSelectElement>("select.goog-te-combo");
}

function applyComboLanguage(lang: Language): boolean {
  const combo = getTranslateCombo();
  if (!combo) return false;

  if (lang === "en") {
    const hasEn = Array.from(combo.options).some((opt) => opt.value === "en");
    combo.value = hasEn ? "en" : "";
    combo.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  const hasOption = Array.from(combo.options).some((opt) => opt.value === lang);
  if (!hasOption) return false;

  if (combo.value !== lang) {
    combo.value = lang;
    combo.dispatchEvent(new Event("change", { bubbles: true }));
  } else {
    // Re-trigger translation after client-side route navigation
    combo.value = "";
    combo.dispatchEvent(new Event("change", { bubbles: true }));
    combo.value = lang;
    combo.dispatchEvent(new Event("change", { bubbles: true }));
  }
  return true;
}

/**
 * Integrates Google's official embedded Website Translator driven seamlessly
 * by the app's own language selector. Translates all body prose across every
 * route and all 10 languages (including Sanskrit, Telugu, Hindi, Tamil, Kannada,
 * Malayalam, Marathi, Gujarati, Bengali), while elements marked with `notranslate`
 * preserve exact static Vedic terminology and React-controlled UI chrome.
 */
export default function AutoTranslator() {
  const { language } = useStore();
  const pathname = usePathname();
  const prevLangRef = useRef<Language>("en");
  const scriptLoadedRef = useRef(false);

  // Inject Google Translate script lazily once a non-English language is needed
  useEffect(() => {
    if (typeof window === "undefined") return;

    const ensureScript = () => {
      if (scriptLoadedRef.current || document.getElementById(SCRIPT_ID)) {
        scriptLoadedRef.current = true;
        return;
      }

      window.googleTranslateElementInit = () => {
        const container = document.getElementById("google_translate_element");
        if (!container || !window.google?.translate?.TranslateElement) return;
        container.innerHTML = "";
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: INCLUDED_LANGS,
            autoDisplay: false,
          },
          "google_translate_element"
        );
      };

      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
      scriptLoadedRef.current = true;
    };

    const prevLang = prevLangRef.current;
    prevLangRef.current = language;

    setGoogTransCookie(language);

    if (language === "en") {
      // If we were previously translated by Google, restore cleanly
      const wasTranslated =
        prevLang !== "en" ||
        document.documentElement.classList.contains("translated-ltr") ||
        document.documentElement.classList.contains("translated-rtl");

      if (wasTranslated) {
        const applied = applyComboLanguage("en");
        if (!applied) {
          window.location.reload();
        } else {
          // Ensure Google's wrapper classes are removed cleanly
          setTimeout(() => {
            if (
              document.documentElement.classList.contains("translated-ltr") ||
              document.documentElement.classList.contains("translated-rtl")
            ) {
              window.location.reload();
            }
          }, 500);
        }
      }
      return;
    }

    ensureScript();

    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const tryApply = () => {
      attempts += 1;
      const ok = applyComboLanguage(language);
      if (!ok && attempts < 25) {
        timer = setTimeout(tryApply, 250);
      }
    };

    // Slight delay lets Next.js route / React static labels paint first
    timer = setTimeout(tryApply, 150);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [language, pathname]);

  return (
    <div
      id="google_translate_element"
      className="notranslate"
      translate="no"
      style={{ display: "none" }}
      aria-hidden="true"
    />
  );
}
