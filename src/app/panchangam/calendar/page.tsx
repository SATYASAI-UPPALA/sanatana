"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { getPanchangam, generateObservancesIcs } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import { translateTerm, translateTithi, translateLocation } from "@/lib/panchangam-translations";
import { ChevronLeft, ChevronRight, MapPin, Download } from "lucide-react";

function toLocalDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function CalendarPage() {
  const { selectedLocation, setLocationPromptOpen, language } = useStore();
  const tr = useT(language);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = useMemo(() => {
    return Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(year, month, i + 1);
      const p = getPanchangam(date, selectedLocation.lat, selectedLocation.lng, selectedLocation.timezone);
      return { date, day: i + 1, panchangam: p };
    });
  }, [year, month, selectedLocation]);

  const monthName = currentDate.toLocaleString(language === "en" ? "en-IN" : `${language}-IN`, { month: "long", year: "numeric" });

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const handleExportIcs = () => {
    const ics = generateObservancesIcs(year, month, selectedLocation);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sanatana-observances-${year}-${String(month + 1).padStart(2, "0")}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const today = new Date();
  const isToday = (d: Date) => d.toDateString() === today.toDateString();

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 py-16 px-4">
        <div className="max-w-screen-xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{tr("panchangam.calendar_title")}</h1>
          <p className="text-blue-200 text-sm">{tr("panchangam.calendar_subtitle")}</p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={prevMonth} className="p-2 rounded-lg border border-amber-200 hover:bg-amber-50 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900">{monthName}</h2>
          </div>
          <button onClick={nextMonth} className="p-2 rounded-lg border border-amber-200 hover:bg-amber-50 transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Location & Export */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <button
            onClick={() => setLocationPromptOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-amber-200 bg-white hover:bg-orange-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors shadow-sm"
          >
            <MapPin className="w-4 h-4 text-orange-500" />
            <span>{mounted ? translateLocation(selectedLocation.name, language) : tr("common.loading")}</span>
            <span className="text-xs text-orange-600 ml-1">{tr("location.change")}</span>
          </button>
          <button
            onClick={handleExportIcs}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export Observances (.ics)</span>
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-7 bg-gradient-to-r from-orange-600 to-amber-600">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="text-center text-white text-sm font-semibold py-3">
                {d}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7">
            {/* Empty cells for first week */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="border-b border-r border-amber-50 h-24 md:h-28" />
            ))}

            {days.map(({ date, day, panchangam: p }) => {
              const isSpecial = p.isEkadashi || p.isPurnima || p.isAmavasya;
              return (
                <Link
                  key={day}
                  href={`/panchangam?date=${toLocalDateStr(date)}`}
                  className={`border-b border-r border-amber-50 h-24 md:h-28 p-2 hover:bg-orange-50 transition-colors cursor-pointer ${
                    isToday(date) ? "bg-orange-50 border-orange-200" : ""
                  }`}
                >
                  <div className={`font-bold text-sm mb-1 ${isToday(date) ? "text-orange-600 w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center" : "text-gray-800"}`}>
                    {isToday(date) ? (
                      <span className="text-xs">{day}</span>
                    ) : day}
                  </div>
                  <div className="text-xs text-blue-600 leading-tight truncate">
                    {translateTithi(p.tithi.split(" ").pop() ?? "", language)}
                  </div>
                  <div className="text-xs text-amber-600 leading-tight truncate">
                    {translateTerm(p.nakshatra, language)}
                  </div>
                  {p.isEkadashi && <div className="text-xs text-blue-500 font-medium">Ekadashi</div>}
                  {p.isPurnima && <div className="text-xs text-yellow-600 font-medium">🌕 Purnima</div>}
                  {p.isAmavasya && <div className="text-xs text-gray-500 font-medium">🌑 Amavasya</div>}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <Link href="/panchangam" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            ← {tr("panchangam.back_today")}
          </Link>
        </div>
      </div>
    </div>
  );
}
