"use client";
import { useState, useMemo, useCallback } from "react";
import { getPanchangam, LOCATIONS } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { MapPin, ChevronDown } from "lucide-react";

export default function PanchangamPage() {
  const { selectedLocation, setLocation } = useStore();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const panchangam = useMemo(
    () => getPanchangam(selectedDate, selectedLocation.lat, selectedLocation.lng),
    [selectedDate, selectedLocation]
  );

  const handleDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const d = new Date(e.target.value);
    if (!isNaN(d.getTime())) setSelectedDate(d);
  }, []);

  const dateInputValue = selectedDate.toISOString().split("T")[0];

  const panchangamItems = [
    { label: "Tithi", value: panchangam.tithi, icon: "🌙", description: "Lunar day" },
    { label: "Vara", value: panchangam.vara, icon: "📅", description: "Day of week" },
    { label: "Nakshatra", value: panchangam.nakshatra, icon: "⭐", description: "Lunar mansion" },
    { label: "Yoga", value: panchangam.yoga, icon: "🔱", description: "Luni-solar combination" },
    { label: "Karana", value: panchangam.karana, icon: "🌀", description: "Half of a Tithi" },
    { label: "Paksha", value: panchangam.paksha, icon: "☽", description: "Lunar fortnight" },
    { label: "Masa", value: panchangam.masa, icon: "📆", description: "Hindu month" },
    { label: "Ritu", value: panchangam.ritu, icon: "🌿", description: "Season" },
    { label: "Ayana", value: panchangam.ayana, icon: "🌞", description: "Solar half-year" },
    { label: "Samvatsara", value: panchangam.samvatsara, icon: "🕰️", description: "Hindu year name" },
  ];

  const timings = [
    { label: "Sunrise", value: panchangam.sunrise, icon: "🌅", color: "text-orange-500" },
    { label: "Sunset", value: panchangam.sunset, icon: "🌇", color: "text-indigo-500" },
    { label: "Rahu Kalam", value: panchangam.rahuKalam, icon: "⚠️", color: "text-red-500", note: "Inauspicious" },
    { label: "Abhijit Muhurtham", value: panchangam.abhijitMuhurtham, icon: "✨", color: "text-green-600", note: "Most Auspicious" },
  ];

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
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Complete daily Panchangam with Tithi, Nakshatra, Yoga, Karana, Vara, and auspicious timings.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
          {/* Date picker */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={dateInputValue}
              onChange={handleDateChange}
              className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
            />
          </div>

          {/* Location picker */}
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
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-amber-200 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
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

        {/* Special Day Badge */}
        {(panchangam.isEkadashi || panchangam.isPurnima || panchangam.isAmavasya) && (
          <div className="max-w-2xl mx-auto mb-8">
            {panchangam.isEkadashi && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center text-blue-800 font-medium">
                🔵 This is Ekadashi — a sacred fasting day dedicated to Lord Vishnu
              </div>
            )}
            {panchangam.isPurnima && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center text-yellow-800 font-medium">
                🌕 This is Purnima (Full Moon) — an auspicious day for prayers and charity
              </div>
            )}
            {panchangam.isAmavasya && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center text-gray-700 font-medium">
                🌑 This is Amavasya (New Moon) — sacred day for ancestor rituals (Pitru Tarpan)
              </div>
            )}
          </div>
        )}

        {/* Main Panchangam Grid */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Panchangam for{" "}
            {selectedDate.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </h2>
          <p className="text-center text-amber-700 text-sm mb-8">📍 {selectedLocation.name}</p>

          {/* Panchangam Cards */}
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

          {/* Timings */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {timings.map((t) => (
              <div key={t.label} className="bg-white border border-amber-100 rounded-2xl p-5 text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">{t.icon}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{t.label}</div>
                <div className={`text-sm font-bold ${t.color} mb-1`}>{t.value}</div>
                {t.note && <div className="text-xs text-gray-400">{t.note}</div>}
              </div>
            ))}
          </div>

          {/* Explanation Section */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Understanding Panchangam</h3>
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
              <strong>📌 Accuracy Note:</strong> The Panchangam calculations shown here are based on approximate astronomical algorithms. For precise muhurtams, Griha Pravesh, marriage dates, or other important occasions, please consult your local Panchangam and a qualified Jyotishi (Vedic astrologer). Regional conventions (Drik vs. Lahiri vs. Surya Siddhanta) may also affect calculations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
