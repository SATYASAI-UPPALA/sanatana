"use client";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { getPanchangam } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import { translateTerm, translateTithi, translateMasa, translateYoga, translateSamvatsara, translateLocation, isLocationTranslated } from "@/lib/panchangam-translations";
import { Sun, Moon, Clock, AlertCircle, MapPin } from "lucide-react";

export default function TodaysPanchangam() {
  const { selectedLocation, language, setLocationPromptOpen } = useStore();
  const tr = useT(language);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const panchangam = useMemo(
    () =>
      getPanchangam(
        new Date(),
        selectedLocation.lat,
        selectedLocation.lng,
        selectedLocation.timezone
      ),
    [selectedLocation]
  );

  const cards = [
    { label: tr("panchangam.tithi"), value: translateTithi(panchangam.tithi, language), icon: "🌙" },
    { label: tr("panchangam.nakshatra"), value: translateTerm(panchangam.nakshatra, language), icon: "⭐" },
    { label: tr("panchangam.yoga"), value: translateYoga(panchangam.yoga, language), icon: "🔱" },
    { label: tr("panchangam.karana"), value: translateTerm(panchangam.karana, language), icon: "🌀" },
    { label: tr("panchangam.vara"), value: translateTerm(panchangam.vara, language), icon: "📅" },
    { label: tr("panchangam.masa"), value: translateMasa(panchangam.masa, language), icon: "📆" },
  ];

  const timeCards = [
    { label: tr("panchangam.sunrise"), value: panchangam.sunrise, sub: `${tr("panchangam.day_length")}: ${panchangam.dayLength}`, icon: <Sun className="w-4 h-4 text-theme-accent" /> },
    { label: tr("panchangam.sunset"), value: panchangam.sunset, sub: panchangam.timezone, icon: <Moon className="w-4 h-4 text-theme-accent-secondary" /> },
    { label: tr("panchangam.rahu"), value: panchangam.rahuKalam, sub: tr("panchangam.inauspicious"), icon: <AlertCircle className="w-4 h-4 text-theme-accent" /> },
    { label: tr("panchangam.abhijit"), value: panchangam.abhijitMuhurtham, sub: tr("panchangam.most_auspicious"), icon: <Clock className="w-4 h-4 text-theme-accent-secondary" /> },
  ];

  const today = new Date();
  const dateStr = mounted
    ? today.toLocaleDateString(language === "en" ? "en-IN" : `${language}-IN`, { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    : "";

  return (
    <section className="py-16 bg-theme-bg transition-colors duration-300 notranslate" translate="no">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-theme-surface border border-theme-border text-theme-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <span>🌅</span> {tr("home.panchangam.highlights")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-theme-text mb-2">{tr("home.panchangam.title")}</h2>
          <p className="text-theme-muted text-sm min-h-[20px]">{dateStr}</p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
            <button
              onClick={() => setLocationPromptOpen(true)}
              className="inline-flex items-center gap-1.5 bg-theme-surface hover:border-theme-accent border border-theme-border text-theme-text px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors shadow-sm"
              title="Change location for Panchangam, sunrise & sunset"
            >
              <MapPin className="w-3.5 h-3.5 text-theme-accent" />
              <span
                translate={language !== "en" && !isLocationTranslated(selectedLocation.name, language) ? "yes" : undefined}
                className={language !== "en" && !isLocationTranslated(selectedLocation.name, language) ? "translate" : undefined}
              >
                {mounted ? translateLocation(selectedLocation.name, language) : tr("common.loading")}
              </span>
              <span className="text-xs text-theme-accent underline underline-offset-2 ml-1">{tr("location.change")}</span>
            </button>
            <span className="text-theme-accent-secondary text-sm font-medium">
              · {tr("panchangam.samvatsara")}: {mounted ? translateSamvatsara(panchangam.samvatsara, language) : "—"}
            </span>
          </div>
        </div>

        {/* Special day badges */}
        {mounted && (panchangam.isEkadashi || panchangam.isPurnima || panchangam.isAmavasya) && (
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {panchangam.isEkadashi && (
              <span className="bg-theme-surface border border-theme-accent-secondary text-theme-accent-secondary px-4 py-2 rounded-full text-sm font-semibold">
                🔵 {language === "te" ? "నేడు ఏకాదశి" : language === "hi" ? "आज एकादशी" : "Ekadashi Today"}
              </span>
            )}
            {panchangam.isPurnima && (
              <span className="bg-theme-surface border border-theme-accent-secondary text-theme-accent-secondary px-4 py-2 rounded-full text-sm font-semibold">
                🌕 {language === "te" ? "నేడు పౌర్ణమి" : language === "hi" ? "आज पूर्णिमा" : "Purnima Today"}
              </span>
            )}
            {panchangam.isAmavasya && (
              <span className="bg-theme-surface border border-theme-border text-theme-text px-4 py-2 rounded-full text-sm font-semibold">
                🌑 {language === "te" ? "నేడు అమావాస్య" : language === "hi" ? "आज अमावस्या" : "Amavasya Today"}
              </span>
            )}
          </div>
        )}

        {/* Panchangam cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {cards.map((c) => (
            <div key={c.label} className="bg-theme-surface border border-theme-border rounded-2xl p-4 text-center hover:shadow-md hover:border-theme-accent transition-all">
              <div className="text-2xl mb-2">{c.icon}</div>
              <div className="text-xs font-medium text-theme-muted uppercase tracking-wide mb-1">{c.label}</div>
              <div className="text-sm font-bold text-theme-text leading-tight">{mounted ? c.value : "—"}</div>
            </div>
          ))}
        </div>

        {/* Time cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {timeCards.map((c) => (
            <div key={c.label} className="bg-theme-surface border border-theme-border rounded-2xl p-4 text-center hover:shadow-md hover:border-theme-accent-secondary transition-all">
              <div className="flex justify-center mb-2">{c.icon}</div>
              <div className="text-xs font-medium text-theme-muted mb-1">{c.label}</div>
              <div className="text-sm font-bold text-theme-text">{mounted ? c.value : "—"}</div>
              {mounted && c.sub && <div className="text-[11px] text-theme-muted mt-0.5 truncate">{c.sub}</div>}
            </div>
          ))}
        </div>

        {/* Meta row */}
        <div className="bg-theme-surface border border-theme-border rounded-2xl p-6 max-w-2xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-center">
            <div>
              <div className="text-theme-muted text-xs mb-1">{tr("panchangam.paksha")}</div>
              <div className="font-semibold text-theme-text">{mounted ? translateTerm(panchangam.paksha, language) : "—"}</div>
            </div>
            <div>
              <div className="text-theme-muted text-xs mb-1">{tr("panchangam.ritu")}</div>
              <div className="font-semibold text-theme-text">{mounted ? translateTerm(panchangam.ritu, language).split("(")[0].trim() : "—"}</div>
            </div>
            <div>
              <div className="text-theme-muted text-xs mb-1">{tr("panchangam.ayana")}</div>
              <div className="font-semibold text-theme-text">{mounted ? translateTerm(panchangam.ayana, language).split("(")[0].trim() : "—"}</div>
            </div>
            <div>
              <div className="text-theme-muted text-xs mb-1">{tr("panchangam.samvatsara")}</div>
              <div className="font-semibold text-theme-text">{mounted ? translateSamvatsara(panchangam.samvatsara, language) : "—"}</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/panchangam"
            className="inline-flex items-center gap-2 bg-theme-accent text-theme-accent-text font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-md"
          >
            📅 {tr("home.panchangam.view_full")}
          </Link>
        </div>
      </div>
    </section>
  );
}
