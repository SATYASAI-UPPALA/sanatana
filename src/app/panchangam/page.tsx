"use client";
import { useState, useMemo, useCallback, useEffect } from "react";
import { getPanchangam, generateObservancesIcs } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import { translateTerm, translateTithi, translateMasa, translateYoga, translateSamvatsara, translateLocation } from "@/lib/panchangam-translations";
import { MapPin, Navigation, Download } from "lucide-react";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";

function parseLocalDate(dateStr: string): Date | null {
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return isNaN(d.getTime()) ? null : d;
}

function toLocalDateInput(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function PanchangamPage() {
  const { selectedLocation, setLocationPromptOpen, language } = useStore();
  const tr = useT(language);
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const params = new URLSearchParams(window.location.search);
    const dateParam = params.get("date");
    if (dateParam) {
      const parsed = parseLocalDate(dateParam);
      if (parsed) setSelectedDate(parsed);
    }
  }, []);

  const panchangam = useMemo(
    () =>
      getPanchangam(
        selectedDate,
        selectedLocation.lat,
        selectedLocation.lng,
        selectedLocation.timezone
      ),
    [selectedDate, selectedLocation]
  );

  const handleDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const d = parseLocalDate(e.target.value);
    if (d) setSelectedDate(d);
  }, []);

  const handleExportIcs = useCallback(() => {
    const ics = generateObservancesIcs(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedLocation
    );
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sanatana-observances-${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }, [selectedDate, selectedLocation]);

  const dateInputValue = toLocalDateInput(selectedDate);

  const panchangamItems = [
    { label: tr("panchangam.tithi"), value: translateTithi(panchangam.tithi, language), icon: "🌙", description: tr("panchangam.lunar_day") },
    { label: tr("panchangam.vara"), value: translateTerm(panchangam.vara, language), icon: "📅", description: tr("panchangam.day_of_week") },
    { label: tr("panchangam.nakshatra"), value: translateTerm(panchangam.nakshatra, language), icon: "⭐", description: tr("panchangam.lunar_mansion") },
    { label: tr("panchangam.yoga"), value: translateYoga(panchangam.yoga, language), icon: "🔱", description: tr("panchangam.luni_solar") },
    { label: tr("panchangam.karana"), value: translateTerm(panchangam.karana, language), icon: "🌀", description: tr("panchangam.half_tithi") },
    { label: tr("panchangam.paksha"), value: translateTerm(panchangam.paksha, language), icon: "☽", description: tr("panchangam.lunar_fortnight") },
    { label: tr("panchangam.masa"), value: translateMasa(panchangam.masa, language), icon: "📆", description: tr("panchangam.hindu_month") },
    { label: tr("panchangam.ritu"), value: translateTerm(panchangam.ritu, language), icon: "🌿", description: tr("panchangam.season") },
    { label: tr("panchangam.ayana"), value: translateTerm(panchangam.ayana, language), icon: "🌞", description: tr("panchangam.solar_half") },
    { label: tr("panchangam.samvatsara"), value: translateSamvatsara(panchangam.samvatsara, language), icon: "🕰️", description: tr("panchangam.hindu_year") },
  ];

  const timings = [
    { label: tr("panchangam.sunrise"), value: panchangam.sunrise, icon: "🌅", color: "text-orange-500", note: `${tr("panchangam.day_length")}: ${panchangam.dayLength}` },
    { label: tr("panchangam.sunset"), value: panchangam.sunset, icon: "🌇", color: "text-indigo-500", note: panchangam.timezone },
    { label: tr("panchangam.rahu"), value: panchangam.rahuKalam, icon: "⚠️", color: "text-red-500", note: tr("panchangam.inauspicious") },
    { label: tr("panchangam.abhijit"), value: panchangam.abhijitMuhurtham, icon: "✨", color: "text-green-600", note: tr("panchangam.most_auspicious") },
    { label: tr("panchangam.yamagandam"), value: panchangam.yamagandam, icon: "⏳", color: "text-rose-600", note: tr("panchangam.inauspicious") },
    { label: tr("panchangam.gulika"), value: panchangam.gulikaKalam, icon: "🕰️", color: "text-amber-700", note: tr("panchangam.caution") },
    { label: tr("panchangam.brahma"), value: panchangam.brahmaMuhurtham, icon: "🪔", color: "text-purple-600", note: tr("panchangam.predawn") },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative notranslate" translate="no">
          <div className="text-6xl mb-4">🕉️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {tr("panchangam.page_title")}
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto mb-6">
            {tr("panchangam.page_subtitle")}
          </p>
          <button
            onClick={handleExportIcs}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow"
          >
            <Download className="w-4 h-4" />
            Export Month Reminders (.ics)
          </button>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
          {/* Date picker */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">{tr("common.select_date")}</label>
            <input
              type="date"
              value={dateInputValue}
              onChange={handleDateChange}
              className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
            />
          </div>

          {/* Location button opening global location modal */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">{tr("common.location")}</label>
            <button
              onClick={() => setLocationPromptOpen(true)}
              className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-orange-500 text-left text-gray-800 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="flex items-center gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                <span className="truncate font-medium">
                  {mounted ? translateLocation(selectedLocation.name, language) : tr("common.loading")}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 shrink-0">
                <Navigation className="w-3.5 h-3.5" />
                {tr("location.change")}
              </span>
            </button>
          </div>
        </div>

        {/* Special Day Badge */}
        {mounted && (panchangam.isEkadashi || panchangam.isPurnima || panchangam.isAmavasya) && (
          <div className="max-w-2xl mx-auto mb-8">
            {panchangam.isEkadashi && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center text-blue-800 font-medium">
                🔵 {tr("panchangam.ekadashi_banner")}
              </div>
            )}
            {panchangam.isPurnima && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center text-yellow-800 font-medium">
                🌕 {tr("panchangam.purnima_banner")}
              </div>
            )}
            {panchangam.isAmavasya && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center text-gray-700 font-medium">
                🌑 {tr("panchangam.amavasya_banner")}
              </div>
            )}
          </div>
        )}

        {/* Main Panchangam Grid */}
        <div className="max-w-4xl mx-auto">
          <VoiceNarrationBar
            title={`Panchangam for ${translateLocation(selectedLocation.name, language)}`}
            headingLabel="Listen to Daily Panchangam Briefing"
            compact
            sections={[
              {
                label: "Date & Location",
                text: `Panchangam for ${selectedDate.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} in ${selectedLocation.name}.`,
              },
              {
                label: "Panchangam Elements",
                text: `Tithi is ${translateTithi(panchangam.tithi, language)}. Vara is ${translateTerm(panchangam.vara, language)}. Nakshatra is ${translateTerm(panchangam.nakshatra, language)}. Yoga is ${translateYoga(panchangam.yoga, language)}. Karana is ${translateTerm(panchangam.karana, language)}. Paksha is ${translateTerm(panchangam.paksha, language)}. Masa is ${translateMasa(panchangam.masa, language)}. Ritu is ${translateTerm(panchangam.ritu, language)}. Ayana is ${translateTerm(panchangam.ayana, language)}. Samvatsara is ${translateSamvatsara(panchangam.samvatsara, language)}.`,
              },
              {
                label: "Key Timings",
                text: `Sunrise is ${panchangam.sunrise}. Sunset is ${panchangam.sunset}. Abhijit Muhurtham is ${panchangam.abhijitMuhurtham}. Rahu Kalam is ${panchangam.rahuKalam}. Yamagandam is ${panchangam.yamagandam}. Gulika Kalam is ${panchangam.gulikaKalam}. Brahma Muhurtham is ${panchangam.brahmaMuhurtham}.`,
              },
            ]}
          />
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            {tr("panchangam.for_date")}{" "}
            {mounted
              ? selectedDate.toLocaleDateString(language === "en" ? "en-IN" : `${language}-IN`, { weekday: "long", year: "numeric", month: "long", day: "numeric" })
              : "..."}
          </h2>
          <p className="text-center text-amber-700 text-sm mb-8">
            📍 {mounted ? translateLocation(selectedLocation.name, language) : "—"}
            {mounted && selectedLocation.region ? `, ${selectedLocation.region}` : ""}
            {mounted ? ` (${selectedLocation.lat.toFixed(2)}°, ${selectedLocation.lng.toFixed(2)}° · ${panchangam.timezone})` : ""}
          </p>

          {/* Panchangam Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8 notranslate" translate="no">
            {panchangamItems.map((item) => (
              <div key={item.label} className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md transition-shadow">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{item.label}</div>
                <div className="text-sm font-bold text-gray-900 leading-tight mb-1">{mounted ? item.value : "—"}</div>
                <div className="text-xs text-amber-600">{item.description}</div>
              </div>
            ))}
          </div>

          {/* Timings */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10 notranslate" translate="no">
            {timings.map((t) => (
              <div key={t.label} className="bg-white border border-amber-100 rounded-2xl p-5 text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">{t.icon}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{t.label}</div>
                <div className={`text-sm font-bold ${t.color} mb-1`}>{mounted ? t.value : "—"}</div>
                {mounted && t.note && <div className="text-xs text-gray-400">{t.note}</div>}
              </div>
            ))}
          </div>

          {/* Explanation Section */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">{tr("panchangam.understanding")}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { term: "Tithi (तिथि)", meaning: "The lunar day — there are 30 tithis in a lunar month. Each tithi has specific auspiciousness for different activities. The 15th is Purnima (Full Moon), the 30th is Amavasya (New Moon)." },
                { term: "Nakshatra (नक्षत्र)", meaning: "The lunar mansion — the position of the Moon in one of the 27 constellations. Each Nakshatra has specific qualities and governs different aspects of life." },
                { term: "Yoga (योग)", meaning: "A combination derived from the sum of Sun and Moon longitudes. There are 27 Yogas, ranging from auspicious to inauspicious. Vishkambha and Vaidhriti are considered inauspicious." },
                { term: "Karana (करण)", meaning: "Half of a Tithi. There are 11 Karanas in total. Vishti (Bhadra) Karana is considered inauspicious for starting new activities." },
                { term: "Vara (वार)", meaning: "The day of the week, each governed by a different planet. Sunday (Sun), Monday (Moon), Tuesday (Mars), Wednesday (Mercury), Thursday (Jupiter), Friday (Venus), Saturday (Saturn)." },
                { term: "Rahu Kalam", meaning: "A 90-minute period each day considered inauspicious for starting new ventures. The timing varies by day of the week." },
              ].map((item) => (
                <div key={item.term} className="bg-white rounded-xl p-4 border border-amber-100">
                  <h4 className="font-bold text-orange-700 mb-2">{item.term}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Accuracy Note */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-700">
              <strong>📌 </strong> {tr("panchangam.accuracy_note")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
