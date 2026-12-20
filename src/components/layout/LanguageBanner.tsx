"use client";
import { useStore } from "@/store/useStore";
import { LANGUAGE_OPTIONS } from "@/lib/languages";
import { X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

/**
 * Shows a brief banner after language change to confirm the switch.
 */
export default function LanguageBanner() {
  const { language } = useStore();
  const [show, setShow] = useState(false);
  const [prevLang, setPrevLang] = useState(language);
  const hydratedRef = useRef(false);

  useEffect(() => {
    // Skip the initial zustand persist hydration transition
    if (!hydratedRef.current) {
      const t = setTimeout(() => {
        hydratedRef.current = true;
        setPrevLang(language);
      }, 300);
      return () => clearTimeout(t);
    }

    if (language !== prevLang) {
      setShow(true);
      setPrevLang(language);
      const t = setTimeout(() => setShow(false), 3000);
      return () => clearTimeout(t);
    }
  }, [language, prevLang]);

  if (!show) return null;

  const opt = LANGUAGE_OPTIONS.find((o) => o.code === language);
  return (
    <div translate="no" className="notranslate fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-medium animate-bounce-once">
      <span className="text-amber-400">🌐</span>
      <span>Language changed to <strong>{opt?.name}</strong> ({opt?.nativeName})</span>
      <button onClick={() => setShow(false)} className="ml-2 opacity-60 hover:opacity-100">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
