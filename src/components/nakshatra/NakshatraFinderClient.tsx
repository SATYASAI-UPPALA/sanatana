"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Download,
  Printer,
  Share2,
  AlertTriangle,
  Loader2,
  ArrowUpRight,
  Star,
  Heart,
  Sun,
  User,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { searchCities } from "@/lib/location";
import { LOCATIONS, type PanchangLocation } from "@/lib/panchangam";
import { DEITIES } from "@/lib/deities-data";
import { NAKSHATRA_PROFILES, RASHIS, type AstroLang } from "@/lib/nakshatra-data";
import {
  AYANAMSA_OPTIONS,
  calculateFullJanmaReport,
  computeQuickGunaMilan,
  computeTaraBala,
  type AyanamsaType,
  type JanmaCalculationResult,
} from "@/lib/nakshatra-engine";
import RashiChartSvg from "@/components/nakshatra/RashiChartSvg";
import {
  buildWhatsAppShareUrl,
  downloadNakshatraCardPng,
} from "@/components/nakshatra/NakshatraCardExport";
import TempleImage from "@/components/ui/TempleImage";

function getUi(lang: AstroLang) {
  if (lang === "te") {
    return {
      badge: "వేద జ్యోతిష గణన",
      title: "జన్మ రాశి & నక్షత్ర క్యాలిక్యులేటర్",
      subtitle:
        "మీ పుట్టిన తేదీ, సమయం, స్థలం ఆధారంగా ఖచ్చితమైన జన్మ రాశి, నక్షత్రం, పాదం, నామకరణ అక్షరాలు, కుండలి గుణాలు మరియు రాశి చక్రాన్ని తెలుసుకోండి.",
      nameLabel: "పేరు (ఐచ్ఛికం)",
      namePh: "ఉదా: సాయి / అనన్య",
      dobLabel: "పుట్టిన తేదీ",
      tobLabel: "పుట్టిన సమయం",
      unknownTime: "నాకు ఖచ్చితమైన పుట్టిన సమయం తెలియదు (12:00 PM తీసుకుంటాము)",
      pobLabel: "పుట్టిన స్థలం (నగరం వెతకండి)",
      pobPh: "నగరం పేరు టైప్ చేయండి...",
      advanced: "అడ్వాన్స్డ్ సెట్టింగ్‌లు (అయనాంశం)",
      calculate: "జన్మ నక్షత్రం కనుగొనండి",
      calculating: "గణన జరుగుతోంది...",
      janmaRashi: "జన్మ రాశి",
      janmaNakshatra: "జన్మ నక్షత్రం",
      pada: "పాదం",
      aksharasTitle: "నామకరణ అక్షరాలు (Baby Naming Syllables)",
      aksharasSub: "మీ నక్షత్ర పాదానికి అత్యంత శుభప్రదమైన ఆరంభ అక్షరం హైలైట్ చేయబడింది:",
      attrsTitle: "కుండలి & పంచాంగ గుణాలు",
      traitsTitle: "ప్రధాన లక్షణాలు & స్వభావం",
      downloadPng: "PNG కార్డు డౌన్‌లోడ్",
      printPdf: "PDF గా సేవ్ / ప్రింట్",
      whatsapp: "WhatsApp లో షేర్",
      taraBtn: "నేటి తారా బలం చూడండి (Daily Luck)",
      gunaBtn: "కుండలి మిలనం (Guna Milan)",
      partnerNak: "భాగస్వామి నక్షత్రం",
      partnerRashi: "భాగస్వామి రాశి",
    };
  }
  return {
    badge: "Vedic Lunar Ephemeris",
    title: "Janma Rashi & Nakshatra Calculator",
    subtitle:
      "Calculate your exact sidereal Moon Sign (Rashi), Birth Star (Nakshatra), Pada (1–4), auspicious baby naming syllables, Kundli attributes, and interactive Birth Charts.",
    nameLabel: "Name (Optional)",
    namePh: "e.g., Sai / Ananya (for card & PDF)",
    dobLabel: "Date of Birth",
    tobLabel: "Time of Birth",
    unknownTime: "I don't know my exact birth time (defaults to 12:00 PM)",
    pobLabel: "Place of Birth (City Autocomplete)",
    pobPh: "Type city name (e.g., Vijayawada, Hyderabad, London)...",
    advanced: "Advanced Settings (Ayanamsha)",
    calculate: "Calculate Janma Nakshatra",
    calculating: "Calculating...",
    janmaRashi: "Janma Rashi",
    janmaNakshatra: "Janma Nakshatra",
    pada: "Pada",
    aksharasTitle: "Baby Naming Syllables (Aksharas)",
    aksharasSub: "Auspicious starting syllables for your Nakshatra — your exact Pada syllable is highlighted:",
    attrsTitle: "Kundli & Panchang Attributes",
    traitsTitle: "Personality & Core Qualities",
    downloadPng: "Download PNG Card",
    printPdf: "Save / Print PDF",
    whatsapp: "Share on WhatsApp",
    taraBtn: "Check Today's Tara Bala (Daily Luck)",
    gunaBtn: "Check Kundli Matching (Guna Milan)",
    partnerNak: "Partner's Nakshatra",
    partnerRashi: "Partner's Rashi",
  };
}

export default function NakshatraFinderClient() {
  const { language, selectedLocation } = useStore();
  const [astroLang, setAstroLang] = useState<AstroLang>(language === "te" ? "te" : "en");
  const isTe = astroLang === "te";
  const L = getUi(astroLang);

  // Sync when global language toggles to Telugu/English
  useEffect(() => {
    if (language === "te" || language === "en") setAstroLang(language);
  }, [language]);

  // Form state
  const [name, setName] = useState("");
  const [dob, setDob] = useState("2000-01-15");
  const [tob, setTob] = useState("09:30");
  const [unknownTime, setUnknownTime] = useState(false);
  const [placeQuery, setPlaceQuery] = useState(selectedLocation.name || "Hyderabad");
  const [placeObj, setPlaceObj] = useState<PanchangLocation>(selectedLocation || LOCATIONS[0]);
  const [suggestions, setSuggestions] = useState<PanchangLocation[]>([]);
  const [searchingCity, setSearchingCity] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [ayanamsa, setAyanamsa] = useState<AyanamsaType>("lahiri");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [calculating, setCalculating] = useState(false);

  // Calculated result
  const [report, setReport] = useState<JanmaCalculationResult | null>(null);

  // Next-step interactive panels
  const [showTara, setShowTara] = useState(false);
  const [showGuna, setShowGuna] = useState(false);
  const [partnerNakIdx, setPartnerNakIdx] = useState(3); // Rohini default
  const [partnerRashiIdx, setPartnerRashiIdx] = useState(1); // Vrishabha default

  const cityWrapRef = useRef<HTMLDivElement>(null);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Run initial calculation on mount
  useEffect(() => {
    setReport(
      calculateFullJanmaReport({
        dateStr: dob,
        timeStr: tob,
        timeZone: placeObj.timezone,
        ayanamsa,
        unknownTime,
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close city dropdown on outside click
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (cityWrapRef.current && !cityWrapRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const handleCityInput = (val: string) => {
    setPlaceQuery(val);
    setShowDropdown(true);
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    if (val.trim().length < 2) {
      setSuggestions(LOCATIONS.slice(0, 6));
      return;
    }
    searchDebounceRef.current = setTimeout(async () => {
      setSearchingCity(true);
      const res = await searchCities(val);
      const fallbackPresets = LOCATIONS.filter((l) =>
        l.name.toLowerCase().includes(val.trim().toLowerCase())
      );
      setSuggestions(res.length > 0 ? res : fallbackPresets);
      setSearchingCity(false);
    }, 300);
  };

  const handleCalculate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setFormError(null);
    if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
      setFormError(isTe ? "దయచేసి సరైన పుట్టిన తేదీని ఎంచుకోండి." : "Please select a valid date of birth.");
      return;
    }
    setCalculating(true);
    setTimeout(() => {
      try {
        const res = calculateFullJanmaReport({
          dateStr: dob,
          timeStr: tob,
          timeZone: placeObj.timezone,
          ayanamsa,
          unknownTime,
        });
        setReport(res);
      } catch {
        setFormError(isTe ? "గణనలో లోపం జరిగింది. మళ్లీ ప్రయత్నించండి." : "Unable to calculate. Please check your inputs.");
      }
      setCalculating(false);
    }, 180);
  };

  const deityInfo = useMemo(() => {
    if (!report) return undefined;
    return DEITIES.find((d) => d.id === report.nakshatra.deityId);
  }, [report]);

  const taraResult = useMemo(() => {
    if (!report || !showTara) return null;
    return computeTaraBala(report.nakshatraIndex, new Date(), ayanamsa);
  }, [report, showTara, ayanamsa]);

  const gunaResult = useMemo(() => {
    if (!report || !showGuna) return null;
    return computeQuickGunaMilan(
      report.nakshatraIndex,
      report.rashiIndex,
      partnerNakIdx,
      partnerRashiIdx
    );
  }, [report, showGuna, partnerNakIdx, partnerRashiIdx]);

  const placeLabel = placeObj.region ? `${placeObj.name}, ${placeObj.region}` : placeObj.name;

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300 notranslate" translate="no">
      {/* Hero + Input Form */}
      <section
        className="py-14 md:py-16 px-4 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0E1324 0%, #242F56 58%, #4A2511 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Language Switcher + Title */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-amber-400/35 text-amber-200 px-3.5 py-1 rounded-full text-xs font-semibold">
                <Star className="w-3.5 h-3.5" /> {L.badge}
              </span>
              <div className="inline-flex rounded-full bg-black/35 border border-amber-400/35 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setAstroLang("en")}
                  className={`px-3 py-1 rounded-full font-bold transition-all ${
                    astroLang === "en" ? "bg-amber-400 text-stone-900" : "text-amber-100 hover:text-white"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setAstroLang("te")}
                  className={`px-3 py-1 rounded-full font-bold transition-all ${
                    astroLang === "te" ? "bg-amber-400 text-stone-900" : "text-amber-100 hover:text-white"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.45]">
              {L.title}
            </h1>
            <p className="text-amber-100/90 text-sm md:text-base max-w-3xl leading-[1.7]">
              {L.subtitle}
            </p>
          </div>

          {/* Input Card */}
          <form
            onSubmit={handleCalculate}
            className="bg-theme-surface/95 backdrop-blur-sm border border-theme-border rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5 text-theme-text"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Name */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5 mb-1.5">
                  <User className="w-3.5 h-3.5 text-theme-accent" /> {L.nameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={L.namePh}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent"
                />
              </div>

              {/* DOB */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5 mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-theme-accent" /> {L.dobLabel}
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
                />
              </div>

              {/* TOB */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5 mb-1.5">
                  <Clock className="w-3.5 h-3.5 text-theme-accent-secondary" /> {L.tobLabel}
                </label>
                <input
                  type="time"
                  value={unknownTime ? "12:00" : tob}
                  disabled={unknownTime}
                  onChange={(e) => setTob(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-theme-accent"
                />
              </div>

              {/* Place of Birth Autocomplete */}
              <div className="relative" ref={cityWrapRef}>
                <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5 mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-theme-accent" /> {L.pobLabel}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={placeQuery}
                    onFocus={() => {
                      setShowDropdown(true);
                      if (suggestions.length === 0) setSuggestions(LOCATIONS.slice(0, 6));
                    }}
                    onChange={(e) => handleCityInput(e.target.value)}
                    placeholder={L.pobPh}
                    className="w-full px-3.5 py-2.5 pr-8 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent"
                  />
                  {searchingCity && (
                    <Loader2 className="w-4 h-4 animate-spin text-theme-accent absolute right-2.5 top-1/2 -translate-y-1/2" />
                  )}
                </div>
                {showDropdown && suggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-1 bg-theme-surface border border-theme-border rounded-xl shadow-xl z-40 max-h-56 overflow-y-auto py-1">
                    {suggestions.map((c, idx) => (
                      <button
                        key={`${c.name}-${idx}`}
                        type="button"
                        onClick={() => {
                          setPlaceObj(c);
                          setPlaceQuery(c.region ? `${c.name}, ${c.region}` : c.name);
                          setShowDropdown(false);
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs hover:bg-theme-bg transition-colors"
                      >
                        <div className="font-bold text-theme-text">
                          {c.name}
                          {c.region ? <span className="font-normal text-theme-muted">, {c.region}</span> : null}
                        </div>
                        <div className="text-[10px] text-theme-muted">
                          {c.lat.toFixed(2)}°, {c.lng.toFixed(2)}° · {c.timezone}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Unknown time checkbox + coords preview */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer text-theme-text select-none">
                <input
                  type="checkbox"
                  checked={unknownTime}
                  onChange={(e) => setUnknownTime(e.target.checked)}
                  className="rounded accent-[var(--accent)] w-4 h-4"
                />
                <span>{L.unknownTime}</span>
              </label>
              <div className="text-[11px] text-theme-muted">
                📍 {placeObj.lat.toFixed(2)}°N, {placeObj.lng.toFixed(2)}°E · {placeObj.timezone}
              </div>
            </div>

            {/* Collapsible Advanced Settings (Ayanamsha) */}
            <div className="border-t border-theme-border pt-3">
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-theme-muted hover:text-theme-accent transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{L.advanced}</span>
                {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              {showAdvanced && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {AYANAMSA_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAyanamsa(opt.id)}
                      className={`text-left p-3 rounded-xl border text-xs transition-all ${
                        ayanamsa === opt.id
                          ? "bg-theme-bg border-theme-accent ring-1 ring-theme-accent/30"
                          : "bg-theme-bg/60 border-theme-border hover:border-theme-accent"
                      }`}
                    >
                      <div className="font-bold text-theme-text">
                        {isTe ? opt.labelTe : opt.label}
                      </div>
                      <div className="text-[11px] text-theme-muted mt-0.5">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {formError && <p className="text-xs text-red-500 font-semibold">{formError}</p>}

            <div className="flex justify-center pt-1">
              <button
                type="submit"
                disabled={calculating}
                className="px-8 py-3.5 rounded-2xl bg-theme-accent text-theme-accent-text font-bold text-sm inline-flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg disabled:opacity-60"
              >
                {calculating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>{calculating ? L.calculating : L.calculate}</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Results Dashboard */}
      {report && (
        <div className="max-w-5xl mx-auto px-4 py-10 space-y-8 print:py-4">
          {/* Unknown birth time Moon transition warning */}
          {report.unknownTimeTransition && (
            <div className="bg-amber-500/10 border border-amber-500/40 rounded-2xl p-4 flex items-start gap-3 text-sm text-theme-text">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-amber-600 dark:text-amber-300">
                  {isTe
                    ? "ఈ రోజున చంద్రుడు రాశి / నక్షత్రం మారుతున్నాడు!"
                    : "Moon Transitions Sign / Nakshatra on This Date"}
                </div>
                <p className="text-xs text-theme-muted mt-1 leading-relaxed">
                  {report.unknownTimeTransition.changesNakshatra
                    ? `Nakshatra changes from ${report.unknownTimeTransition.startNak} (midnight) to ${report.unknownTimeTransition.endNak} (night). `
                    : ""}
                  {report.unknownTimeTransition.changesRashi
                    ? `Rashi changes from ${report.unknownTimeTransition.startRashi} to ${report.unknownTimeTransition.endRashi}. `
                    : ""}
                  Because exact birth time is unknown, 12:00 PM was used. Confirming your exact birth time ensures precision.
                </p>
              </div>
            </div>
          )}

          {/* Primary 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-theme-surface border-2 border-theme-accent rounded-3xl p-6 text-center shadow-sm space-y-1.5">
              <div className="text-5xl mb-1">{report.rashi.icon}</div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-theme-accent">
                {L.janmaRashi}
              </div>
              <h2 className="text-2xl font-bold text-theme-text">
                {isTe ? report.rashi.telugu : `${report.rashi.name} (${report.rashi.english})`}
              </h2>
              <div className="text-xs text-theme-muted">
                {isTe ? `${report.rashi.name} · ${report.rashi.english}` : report.rashi.telugu}
              </div>
              <div className="text-[11px] font-semibold text-theme-accent-secondary pt-1">
                Moon at {report.degreeInRashi}
              </div>
            </div>

            <div className="bg-theme-surface border-2 border-theme-accent-secondary rounded-3xl p-6 text-center shadow-sm space-y-1.5">
              <div className="text-5xl mb-1">⭐</div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-theme-accent-secondary">
                {L.janmaNakshatra}
              </div>
              <h2 className="text-2xl font-bold text-theme-text">
                {isTe ? report.nakshatra.telugu : report.nakshatra.name}
              </h2>
              <div className="text-xs text-theme-muted">
                {isTe ? report.nakshatra.name : report.nakshatra.telugu} · #{report.nakshatraIndex + 1}/27
              </div>
              <div className="text-[11px] font-semibold text-theme-accent pt-1">
                {report.degreeInNakshatra} in star
              </div>
            </div>

            <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 text-center shadow-sm space-y-1.5">
              <div className="text-5xl mb-1">🪷</div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted">
                {L.pada} &amp; Akshara
              </div>
              <h2 className="text-2xl font-bold text-theme-text">
                {L.pada} {report.pada} · &ldquo;{isTe ? report.birthAksharaTe : report.birthAkshara}&rdquo;
              </h2>
              <div className="text-xs text-theme-muted">
                Ayanamsha: {report.ayanamsa.toUpperCase()} ({report.ayanamsaDeg.toFixed(2)}°)
              </div>
              <div className="text-[11px] text-theme-muted pt-1">
                Sidereal Moon: {report.moonSiderealDMS} ({report.offsetLabel})
              </div>
            </div>
          </div>

          {/* Action Bar: Download PNG, Print PDF, WhatsApp */}
          <div className="flex flex-wrap items-center justify-center gap-3 print:hidden">
            <button
              onClick={() =>
                downloadNakshatraCardPng({
                  name,
                  dateStr: dob,
                  timeStr: tob,
                  unknownTime,
                  placeLabel,
                  report,
                  lang: astroLang,
                })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm"
            >
              <Download className="w-4 h-4" /> {L.downloadPng}
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-theme-surface border border-theme-border text-theme-text hover:border-theme-accent font-semibold text-sm transition-colors"
            >
              <Printer className="w-4 h-4 text-theme-accent" /> {L.printPdf}
            </button>
            <a
              href={buildWhatsAppShareUrl({ name, dateStr: dob, placeLabel, report })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 font-semibold text-sm transition-colors shadow-sm"
            >
              <Share2 className="w-4 h-4" /> {L.whatsapp}
            </a>
          </div>

          {/* Baby Naming Syllables (Aksharas) */}
          <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="text-lg font-bold text-theme-text">👶 {L.aksharasTitle}</h3>
              <p className="text-xs text-theme-muted mt-0.5">{L.aksharasSub}</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {report.nakshatra.aksharas.map((sy, i) => {
                const isBirthPada = i + 1 === report.pada;
                return (
                  <div
                    key={i}
                    className={`rounded-2xl p-4 text-center border-2 transition-all ${
                      isBirthPada
                        ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-md scale-[1.02]"
                        : "bg-theme-bg border-theme-border text-theme-text"
                    }`}
                  >
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${isBirthPada ? "opacity-90" : "text-theme-muted"}`}>
                      {L.pada} {i + 1} {isBirthPada ? "★" : ""}
                    </div>
                    <div className="text-2xl font-bold mt-1">
                      {isTe ? report.nakshatra.aksharasTe[i] : sy}
                    </div>
                    <div className={`text-xs mt-0.5 ${isBirthPada ? "opacity-90" : "text-theme-muted"}`}>
                      {isTe ? sy : report.nakshatra.aksharasTe[i]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Attributes Table + Visual Rashi Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Kundli & Panchang Attributes */}
            <div className="lg:col-span-7 bg-theme-surface border border-theme-border rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-theme-text">📊 {L.attrsTitle}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <tbody className="divide-y divide-theme-border/70">
                    <AttrRow label={isTe ? "నక్షత్ర అధిపతి (Lord)" : "Ruling Planet (Nakshatra Lord)"} value={isTe ? `${report.nakshatra.rulingPlanetTe} (${report.nakshatra.rulingPlanet})` : report.nakshatra.rulingPlanet} />
                    <AttrRow label={isTe ? "రాశి అధిపతి" : "Rashi Lord"} value={isTe ? `${report.rashi.lordTe} (${report.rashi.lord})` : report.rashi.lord} />
                    <AttrRow label={isTe ? "గణం (Gana)" : "Gana"} value={isTe ? `${report.nakshatra.ganaTe} (${report.nakshatra.gana})` : report.nakshatra.gana} />
                    <AttrRow label={isTe ? "యోని (Yoni)" : "Yoni"} value={isTe ? `${report.nakshatra.yoniTe} (${report.nakshatra.yoni})` : report.nakshatra.yoni} />
                    <AttrRow label={isTe ? "నాడి (Nadi)" : "Nadi"} value={isTe ? `${report.nakshatra.nadiTe} (${report.nakshatra.nadi})` : report.nakshatra.nadi} />
                    <AttrRow label={isTe ? "వర్ణం (Varna)" : "Varna"} value={isTe ? `${report.rashi.varnaTe} (${report.rashi.varna})` : report.rashi.varna} />
                    <AttrRow label={isTe ? "తత్వం (Element)" : "Tatva (Element)"} value={isTe ? `${report.rashi.tatvaTe} (${report.rashi.tatva})` : report.rashi.tatva} />
                    <AttrRow label={isTe ? "చిహ్నం (Symbol)" : "Sacred Symbol"} value={isTe ? report.nakshatra.symbolTe : report.nakshatra.symbol} />
                    <AttrRow label={isTe ? "శుభ రత్నం (Lucky Stone)" : "Lucky Stone (Ratna)"} value={isTe ? report.nakshatra.luckyStoneTe : report.nakshatra.luckyStone} />
                    <tr>
                      <td className="py-2.5 pr-4 font-semibold text-theme-muted">{isTe ? "శుభ రంగు" : "Lucky Color"}</td>
                      <td className="py-2.5 font-bold text-theme-text">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full border border-theme-border shrink-0"
                            style={{ backgroundColor: report.nakshatra.luckyColorHex }}
                          />
                          {isTe ? report.nakshatra.luckyColorTe : report.nakshatra.luckyColor}
                        </span>
                      </td>
                    </tr>
                    <AttrRow label={isTe ? "శుభ వారం & సంఖ్యలు" : "Lucky Day & Numbers"} value={`${isTe ? report.nakshatra.luckyDayTe : report.nakshatra.luckyDay} · ${report.nakshatra.luckyNumber}`} />
                    <AttrRow label={isTe ? "పవిత్ర వృక్షం" : "Sacred Tree (Vriksha)"} value={report.nakshatra.sacredTree} />
                  </tbody>
                </table>
              </div>
            </div>

            {/* Rashi Chart SVG */}
            <div className="lg:col-span-5 bg-theme-surface border border-theme-border rounded-3xl p-6 flex flex-col justify-center">
              <RashiChartSvg
                rashiIndex={report.rashiIndex}
                degreeInRashi={report.degreeInRashi}
                nakshatraName={isTe ? report.nakshatra.telugu : report.nakshatra.name}
                pada={report.pada}
                lang={astroLang}
              />
            </div>
          </div>

          {/* Ishta Daivam + Traits + Mantra */}
          <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-theme-accent-secondary shadow-md bg-stone-900 shrink-0">
              <TempleImage
                src={deityInfo?.imageUrl || ""}
                alt={report.nakshatra.deity}
                emoji="🕉️"
                position="top"
                className="w-full h-full"
              />
            </div>
            <div className="space-y-2 text-center md:text-left flex-1">
              <div className="text-xs font-bold uppercase tracking-wider text-theme-accent">
                {isTe ? "ఇష్ట దైవం & స్వభావం" : "Ishta Daivam & Core Qualities"}
              </div>
              <h3 className="text-xl font-bold text-theme-text">{report.nakshatra.deity}</h3>
              <p className="text-sm text-theme-muted leading-relaxed">
                {isTe ? report.nakshatra.traitsTe : report.nakshatra.traits}
              </p>
              <div className="text-xs font-serif font-semibold text-theme-accent-secondary">
                🕉️ {report.nakshatra.mantra}
              </div>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
                <Link
                  href={`/gods/${report.nakshatra.deityId}`}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-theme-bg border border-theme-border text-xs font-semibold text-theme-text hover:border-theme-accent"
                >
                  Deity Guide <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/japa-mala"
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-theme-accent text-theme-accent-text text-xs font-semibold hover:opacity-90"
                >
                  📿 Chant Mantra
                </Link>
                <Link
                  href={`/stotrams?day=${encodeURIComponent(report.nakshatra.luckyDay.split("/")[0].trim())}`}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-theme-bg border border-theme-accent-secondary text-xs font-semibold text-theme-text hover:border-theme-accent"
                >
                  📜 {isTe ? "శుభ స్తోత్రాలు & 108 నామాలు" : `Stotrams for ${report.nakshatra.luckyDay.split("/")[0].trim()}`}
                </Link>
              </div>
            </div>
          </div>

          {/* Next-Step CTAs: Tara Bala & Kundli Matching (Pre-filled!) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:hidden">
            <button
              onClick={() => setShowTara((v) => !v)}
              className="p-5 rounded-2xl bg-theme-surface border-2 border-theme-border hover:border-theme-accent text-left flex items-center justify-between gap-4 transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-theme-bg border border-theme-border flex items-center justify-center shrink-0">
                  <Sun className="w-6 h-6 text-theme-accent" />
                </div>
                <div>
                  <div className="font-bold text-theme-text text-sm">{L.taraBtn}</div>
                  <div className="text-xs text-theme-muted mt-0.5">
                    Pre-filled with {report.nakshatra.name} vs today&apos;s live Moon star
                  </div>
                </div>
              </div>
              {showTara ? <ChevronUp className="w-5 h-5 text-theme-accent shrink-0" /> : <ChevronDown className="w-5 h-5 text-theme-muted shrink-0" />}
            </button>

            <button
              onClick={() => setShowGuna((v) => !v)}
              className="p-5 rounded-2xl bg-theme-surface border-2 border-theme-border hover:border-theme-accent text-left flex items-center justify-between gap-4 transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-theme-bg border border-theme-border flex items-center justify-center shrink-0">
                  <Heart className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <div className="font-bold text-theme-text text-sm">{L.gunaBtn}</div>
                  <div className="text-xs text-theme-muted mt-0.5">
                    Ashtakoota score (36 pts) pre-filled with {report.nakshatra.name}
                  </div>
                </div>
              </div>
              {showGuna ? <ChevronUp className="w-5 h-5 text-theme-accent shrink-0" /> : <ChevronDown className="w-5 h-5 text-theme-muted shrink-0" />}
            </button>
          </div>

          {/* Live Tara Bala Panel */}
          {showTara && taraResult && (
            <div className="bg-theme-surface border-2 border-theme-accent-secondary rounded-3xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-theme-accent-secondary">
                    Today&apos;s Live Tara Bala ({taraResult.count} / 27)
                  </div>
                  <h4 className="text-2xl font-bold text-theme-text mt-0.5">
                    {isTe ? taraResult.tara.telugu : taraResult.tara.name}
                  </h4>
                </div>
                <span
                  className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase ${
                    taraResult.tara.auspicious === "favorable"
                      ? "bg-green-500/15 text-green-700 dark:text-green-300 border border-green-500/40"
                      : taraResult.tara.auspicious === "caution"
                      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/40"
                      : "bg-theme-bg text-theme-text border border-theme-border"
                  }`}
                >
                  {taraResult.tara.auspicious}
                </span>
              </div>
              <p className="text-xs text-theme-muted">
                Janma Star: <strong className="text-theme-text">{report.nakshatra.name}</strong> · Today&apos;s Moon Star:{" "}
                <strong className="text-theme-text">{taraResult.todayPlacement.nakshatra.name}</strong> ({taraResult.todayPlacement.rashi.name})
              </p>
              <p className="text-sm text-theme-text leading-relaxed">
                {isTe ? taraResult.tara.meaningTe : taraResult.tara.meaning}
              </p>
            </div>
          )}

          {/* Pre-filled Kundli Matching (Guna Milan) Panel */}
          {showGuna && gunaResult && (
            <div className="bg-theme-surface border-2 border-theme-accent rounded-3xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-theme-accent">
                    Ashtakoota Guna Milan (Quick Preview)
                  </div>
                  <h4 className="text-2xl font-bold text-theme-text mt-0.5">
                    {gunaResult.total} / {gunaResult.max} Points —{" "}
                    <span className="text-theme-accent-secondary">{gunaResult.verdict}</span>
                  </h4>
                </div>
                <div className="flex flex-wrap gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-theme-muted mb-1">{L.partnerNak}</label>
                    <select
                      value={partnerNakIdx}
                      onChange={(e) => setPartnerNakIdx(Number(e.target.value))}
                      className="px-3 py-2 rounded-xl bg-theme-bg border border-theme-border text-theme-text"
                    >
                      {NAKSHATRA_PROFILES.map((n, i) => (
                        <option key={n.name} value={i}>
                          {isTe ? `${n.telugu} (${n.name})` : n.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-theme-muted mb-1">{L.partnerRashi}</label>
                    <select
                      value={partnerRashiIdx}
                      onChange={(e) => setPartnerRashiIdx(Number(e.target.value))}
                      className="px-3 py-2 rounded-xl bg-theme-bg border border-theme-border text-theme-text"
                    >
                      {RASHIS.map((r) => (
                        <option key={r.name} value={r.index}>
                          {r.icon} {isTe ? r.telugu : `${r.name} (${r.english})`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {gunaResult.breakdown.map((b) => (
                  <div key={b.label} className="bg-theme-bg border border-theme-border rounded-xl p-3 text-center">
                    <div className="text-theme-muted font-semibold">{b.label}</div>
                    <div className="text-lg font-bold text-theme-text mt-0.5 tabular-nums">
                      {b.score} / {b.max}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-theme-muted">
                Note: This is a quick educational Ashtakoota summary. For marriage decisions, please consult a qualified Vedic astrologer for full Dosha &amp; Lagna analysis.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AttrRow({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <td className="py-2.5 pr-4 font-semibold text-theme-muted whitespace-nowrap">{label}</td>
      <td className="py-2.5 font-bold text-theme-text">{value}</td>
    </tr>
  );
}
