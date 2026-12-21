"use client";
import { useState, useMemo, useCallback, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  getPanchangam,
  LOCATIONS,
  formatLocalDateInput,
  parseLocalDateInput,
  generateObservancesIcs,
} from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { MapPin, ChevronDown, Download, Calendar } from "lucide-react";

function PanchangamContent() {
  const searchParams = useSearchParams();
  const { selectedLocation, setLocation } = useStore();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  useEffect(() => {
    const param = searchParams.get("date");
    const parsed = param ? parseLocalDateInput(param) : null;
    setSelectedDate(parsed ?? new Date());
  }, [searchParams]);

  const activeDate = selectedDate ?? new Date(2026, 0, 1);

  const panchangam = useMemo(
    () =>
      selectedDate
        ? getPanchangam(
            selectedDate,
            selectedLocation.lat,
            selectedLocation.lng,
            selectedLocation.utcOffsetMinutes ?? 330
          )
        : null,
    [selectedDate, selectedLocation]
  );

  const handleDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseLocalDateInput(e.target.value);
    if (parsed) setSelectedDate(parsed);
  }, []);

  const handleExportIcs = useCallback(() => {
    const d = selectedDate ?? new Date();
    const ics = generateObservancesIcs(d.getFullYear(), d.getMonth(), selectedLocation);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sanatana-observances-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }, [selectedDate, selectedLocation]);

  const dateInputValue = selectedDate ? formatLocalDateInput(selectedDate) : "";

  const panchangamItems = panchangam
    ? [
        { label: "Tithi", value: panchangam.tithi, icon: "🌙", description: "Lunar day" },
        { label: "Vara", value: panchangam.vara, icon: "📅", description: "Day of week" },
        { label: "Nakshatra", value: panchangam.nakshatra, icon: "⭐", description: "Sidereal lunar mansion" },
        { label: "Yoga", value: panchangam.yoga, icon: "🔱", description: "Luni-solar yoga" },
        { label: "Karana", value: panchangam.karana, icon: "🌀", description: "Half of a Tithi" },
        { label: "Paksha", value: panchangam.paksha, icon: "☽", description: "Lunar fortnight" },
        { label: "Masa", value: panchangam.masa, icon: "📆", description: "Solar-linked month" },
        { label: "Ritu", value: panchangam.ritu, icon: "🌿", description: "Season" },
        { label: "Ayana", value: panchangam.ayana, icon: "🌞", description: "Solar half-year" },
        { label: "Samvatsara", value: panchangam.samvatsara, icon: "🕰️", description: "60-year cycle name" },
      ]
    : [];

  const timings = panchangam
    ? [
        { label: "Sunrise", value: panchangam.sunrise, icon: "🌅", color: "text-orange-500", note: selectedLocation.name },
        { label: "Sunset", value: panchangam.sunset, icon: "🌇", color: "text-indigo-500", note: selectedLocation.name },
        { label: "Rahu Kalam", value: panchangam.rahuKalam, icon: "⚠️", color: "text-red-500", note: "Avoid new starts" },
        { label: "Abhijit Muhurtham", value: panchangam.abhijitMuhurtham, icon: "✨", color: "text-green-600", note: "Auspicious midday" },
        { label: "Yamagandam", value: panchangam.yamagandam, icon: "🕯️", color: "text-amber-600", note: "Inauspicious period" },
        { label: "Gulika Kalam", value: panchangam.gulikaKalam, icon: "⏳", color: "text-purple-600", note: "Neutral / mixed" },
      ]
    : [];

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🕉️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hindu Panchangam
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto mb-6">
            Daily sidereal (Nirayana / Lahiri) Panchangam with Tithi, Nakshatra, Yoga, Karana, Yamagandam, Gulika, and Abhijit Muhurtham.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/panchangam/calendar"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
            >
              <Calendar className="w-4 h-4" /> Monthly Calendar
            </Link>
            <Link
              href="/panchangam/muhurtam"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
            >
              ✨ Muhurtam Guide
            </Link>
            <button
              onClick={handleExportIcs}
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4" /> Export Month Reminders (.ics)
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={dateInputValue}
              onChange={handleDateChange}
              className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
            />
          </div>

          <div className="flex-1 relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <button
              onClick={() => setShowLocationPicker(!showLocationPicker)}
              className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-left text-gray-800 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-500" />
                {selectedLocation.name}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
            {showLocationPicker && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-amber-200 rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    onClick={() => { setLocation(loc); setShowLocationPicker(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 transition-colors ${selectedLocation.name === loc.name ? "text-orange-600 font-semibold bg-orange-50" : "text-gray-700"}`}
                  >
                    📍 {loc.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {!panchangam ? (
          <div className="text-center py-20 text-gray-500">Loading Panchangam...</div>
        ) : (
          <>
            {/* Special Day Badges */}
            {panchangam.festivals.length > 0 && (
              <div className="max-w-2xl mx-auto mb-8 flex flex-wrap justify-center gap-3">
                {panchangam.isEkadashi && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-center text-blue-800 font-medium text-sm">
                    🔵 Ekadashi — sacred fasting day dedicated to Lord Vishnu
                  </div>
                )}
                {panchangam.isPurnima && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-3 text-center text-yellow-800 font-medium text-sm">
                    🌕 Purnima (Full Moon) — auspicious for Satyanarayana Vratam & prayers
                  </div>
                )}
                {panchangam.isAmavasya && (
                  <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-center text-gray-700 font-medium text-sm">
                    🌑 Amavasya (New Moon) — sacred day for ancestor remembrance (Pitru Tarpan)
                  </div>
                )}
                {panchangam.isPradosham && (
                  <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 text-center text-orange-800 font-medium text-sm">
                    🕉️ Pradosham — auspicious twilight worship of Lord Shiva
                  </div>
                )}
                {panchangam.isSankashti && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-center text-amber-800 font-medium text-sm">
                    🐘 Sankashti Chaturthi — sacred fasting day for Lord Ganesha
                  </div>
                )}
              </div>
            )}

            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                Panchangam for{" "}
                {activeDate.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </h2>
              <p className="text-center text-amber-700 text-sm mb-8">📍 {selectedLocation.name} ({selectedLocation.timezone})</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                {panchangamItems.map((item) => (
                  <div key={item.label} className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md transition-shadow">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{item.label}</div>
                    <div className="text-sm font-bold text-gray-900 leading-tight mb-1">{item.value}</div>
                    <div className="text-xs text-amber-600">{item.description}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                {timings.map((t) => (
                  <div key={t.label} className="bg-white border border-amber-100 rounded-2xl p-5 text-center hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-2">{t.icon}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{t.label}</div>
                    <div className={`text-sm font-bold ${t.color} mb-1`}>{t.value}</div>
                    {t.note && <div className="text-xs text-gray-400">{t.note}</div>}
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Understanding Panchangam</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { term: "Tithi (तिथि)", meaning: "The lunar day — 30 tithis in a lunar month. The 15th is Purnima (Full Moon), the 30th is Amavasya (New Moon)." },
                    { term: "Nakshatra (नक्षत्र)", meaning: "The sidereal lunar mansion — the Moon's position in one of the 27 constellations using Lahiri Ayanamsa." },
                    { term: "Yoga (योग)", meaning: "Derived from the sum of sidereal Sun and Moon longitudes. There are 27 Yogas." },
                    { term: "Karana (करण)", meaning: "Half of a Tithi — 4 fixed Karanas and 7 repeating movable Karanas form a lunar month." },
                    { term: "Vara (वार)", meaning: "The weekday, governed traditionally by Sun, Moon, Mars, Mercury, Jupiter, Venus, and Saturn." },
                    { term: "Rahu / Yamaganda / Gulika", meaning: "Eighth-segments of local daytime (sunrise to sunset) varying by weekday and location." },
                  ].map((item) => (
                    <div key={item.term} className="bg-white rounded-xl p-4 border border-amber-100">
                      <h4 className="font-bold text-orange-700 mb-2">{item.term}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-blue-700">
                  <strong>📌 Accuracy Note:</strong> These calculations use simplified sidereal (Lahiri Ayanamsa) astronomy evaluated near local sunrise. For weddings, Griha Pravesh, or exact tithi transition times, please consult your local Panchangam or a qualified Jyotishi.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function PanchangamPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center"><div className="text-4xl animate-pulse">🕉️</div></div>}>
      <PanchangamContent />
    </Suspense>
  );
}
