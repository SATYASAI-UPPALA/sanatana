"use client";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { getPanchangam } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import { Sun, Moon, Clock, AlertCircle } from "lucide-react";

export default function TodaysPanchangam() {
  const { selectedLocation, language } = useStore();
  const tr = useT(language);
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  const panchangam = useMemo(
    () =>
      today
        ? getPanchangam(
            today,
            selectedLocation.lat,
            selectedLocation.lng,
            selectedLocation.utcOffsetMinutes ?? 330
          )
        : null,
    [today, selectedLocation]
  );

  if (!panchangam || !today) {
    return (
      <section className="py-16 bg-gradient-to-b from-amber-50 to-orange-50">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{tr("home.panchangam.title")}</h2>
          <p className="text-gray-500 text-sm">Loading today&apos;s sidereal Panchangam...</p>
        </div>
      </section>
    );
  }

  const cards = [
    { label: tr("panchangam.tithi"), value: panchangam.tithi, icon: "🌙", color: "from-blue-50 to-indigo-50 border-blue-200" },
    { label: tr("panchangam.nakshatra"), value: panchangam.nakshatra, icon: "⭐", color: "from-yellow-50 to-amber-50 border-yellow-200" },
    { label: tr("panchangam.yoga"), value: panchangam.yoga, icon: "🔱", color: "from-purple-50 to-violet-50 border-purple-200" },
    { label: tr("panchangam.karana"), value: panchangam.karana, icon: "🌀", color: "from-green-50 to-emerald-50 border-green-200" },
    { label: tr("panchangam.vara"), value: panchangam.vara, icon: "📅", color: "from-orange-50 to-amber-50 border-orange-200" },
    { label: tr("panchangam.masa"), value: panchangam.masa, icon: "📆", color: "from-rose-50 to-pink-50 border-rose-200" },
  ];

  const timeCards = [
    { label: tr("panchangam.sunrise"), value: panchangam.sunrise, icon: <Sun className="w-4 h-4 text-orange-500" /> },
    { label: tr("panchangam.sunset"), value: panchangam.sunset, icon: <Moon className="w-4 h-4 text-indigo-500" /> },
    { label: tr("panchangam.rahu"), value: panchangam.rahuKalam, icon: <AlertCircle className="w-4 h-4 text-red-500" /> },
    { label: tr("panchangam.abhijit"), value: panchangam.abhijitMuhurtham, icon: <Clock className="w-4 h-4 text-green-500" /> },
  ];

  const dateStr = today.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-orange-50">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <span>🌅</span> Today&apos;s Spiritual Highlights
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{tr("home.panchangam.title")}</h2>
          <p className="text-gray-500 text-sm">{dateStr}</p>
          <p className="text-amber-700 text-sm font-medium mt-1">
            📍 {selectedLocation.name} · {tr("panchangam.samvatsara")}: {panchangam.samvatsara}
          </p>
        </div>

        {/* Special day badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {panchangam.isEkadashi && (
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">🔵 Ekadashi Today</span>
          )}
          {panchangam.isPurnima && (
            <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold">🌕 Purnima Today</span>
          )}
          {panchangam.isAmavasya && (
            <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold">🌑 Amavasya Today</span>
          )}
          {panchangam.isPradosham && (
            <span className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold">🕉️ Pradosham Today</span>
          )}
          {panchangam.isSankashti && (
            <span className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold">🐘 Sankashti Chaturthi</span>
          )}
        </div>

        {/* Panchangam cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {cards.map((c) => (
            <div key={c.label} className={`bg-gradient-to-br ${c.color} border rounded-2xl p-4 text-center hover:shadow-md transition-shadow`}>
              <div className="text-2xl mb-2">{c.icon}</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{c.label}</div>
              <div className="text-sm font-bold text-gray-800 leading-tight">{c.value}</div>
            </div>
          ))}
        </div>

        {/* Time cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {timeCards.map((c) => (
            <div key={c.label} className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2">{c.icon}</div>
              <div className="text-xs font-medium text-gray-500 mb-1">{c.label}</div>
              <div className="text-sm font-bold text-gray-800">{c.value}</div>
            </div>
          ))}
        </div>

        {/* Meta row */}
        <div className="bg-white border border-amber-100 rounded-2xl p-6 max-w-2xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-center">
            <div>
              <div className="text-gray-500 text-xs mb-1">{tr("panchangam.paksha")}</div>
              <div className="font-semibold text-gray-800">{panchangam.paksha}</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs mb-1">{tr("panchangam.ritu")}</div>
              <div className="font-semibold text-gray-800">{panchangam.ritu.split("(")[0].trim()}</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs mb-1">{tr("panchangam.ayana")}</div>
              <div className="font-semibold text-gray-800">{panchangam.ayana.split("(")[0].trim()}</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs mb-1">{tr("panchangam.samvatsara")}</div>
              <div className="font-semibold text-gray-800">{panchangam.samvatsara}</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/panchangam"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold px-6 py-3 rounded-xl hover:from-orange-700 hover:to-amber-700 transition-all shadow-md"
          >
            📅 View Full Panchangam
          </Link>
        </div>
      </div>
    </section>
  );
}
