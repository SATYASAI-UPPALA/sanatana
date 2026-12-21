"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  getPanchangam,
  LOCATIONS,
  formatLocalDateInput,
  generateObservancesIcs,
} from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function CalendarPage() {
  const { selectedLocation, setLocation } = useStore();
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentDate(new Date());
  }, []);

  const activeDate = currentDate ?? new Date(2026, 0, 1);
  const year = activeDate.getFullYear();
  const month = activeDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = useMemo(() => {
    if (!currentDate) return [];
    return Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(year, month, i + 1);
      const p = getPanchangam(
        date,
        selectedLocation.lat,
        selectedLocation.lng,
        selectedLocation.utcOffsetMinutes ?? 330
      );
      return { date, day: i + 1, panchangam: p };
    });
  }, [currentDate, year, month, daysInMonth, selectedLocation]);

  const monthName = activeDate.toLocaleString("en-IN", { month: "long", year: "numeric" });
  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const todayStr = currentDate ? formatLocalDateInput(new Date()) : "";
  const isToday = (d: Date) => formatLocalDateInput(d) === todayStr;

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

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 py-16 px-4">
        <div className="max-w-screen-xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Hindu Calendar</h1>
          <p className="text-blue-200 text-sm">Monthly view with daily Tithi, Nakshatra, Ekadashi, Pradosham, and Purnima</p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <button onClick={prevMonth} className="p-2 rounded-lg border border-amber-200 bg-white hover:bg-amber-50 transition-colors" aria-label="Previous month">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-bold text-gray-900">{monthName}</h2>
          <button onClick={nextMonth} className="p-2 rounded-lg border border-amber-200 bg-white hover:bg-amber-50 transition-colors" aria-label="Next month">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <select
            value={selectedLocation.name}
            onChange={(e) => {
              const loc = LOCATIONS.find((l) => l.name === e.target.value);
              if (loc) setLocation(loc);
            }}
            className="px-4 py-2 rounded-xl border border-amber-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.name} value={loc.name}>📍 {loc.name}</option>
            ))}
          </select>
          <button
            onClick={handleExportIcs}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" /> Export Observances (.ics)
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="grid grid-cols-7 bg-gradient-to-r from-orange-600 to-amber-600">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="text-center text-white text-sm font-semibold py-3">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="border-b border-r border-amber-50 h-24 md:h-28" />
            ))}

            {days.map(({ date, day, panchangam: p }) => (
              <Link
                key={day}
                href={`/panchangam?date=${formatLocalDateInput(date)}`}
                className={`border-b border-r border-amber-50 h-24 md:h-28 p-1.5 md:p-2 hover:bg-orange-50 transition-colors cursor-pointer overflow-hidden ${
                  isToday(date) ? "bg-orange-50 border-orange-200" : ""
                }`}
              >
                <div className={`font-bold text-sm mb-1 ${isToday(date) ? "w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs" : "text-gray-800"}`}>
                  {day}
                </div>
                <div className="text-[11px] text-blue-600 leading-tight truncate">
                  {p.tithi.split(" ").pop()}
                </div>
                <div className="text-[11px] text-amber-600 leading-tight truncate">
                  {p.nakshatra}
                </div>
                {p.isEkadashi && <div className="text-[10px] text-blue-500 font-semibold truncate">Ekadashi</div>}
                {p.isPurnima && <div className="text-[10px] text-yellow-600 font-semibold truncate">🌕 Purnima</div>}
                {p.isAmavasya && <div className="text-[10px] text-gray-500 font-semibold truncate">🌑 Amavasya</div>}
                {p.isPradosham && <div className="text-[10px] text-orange-600 font-semibold truncate">Pradosham</div>}
                {p.isSankashti && <div className="text-[10px] text-amber-700 font-semibold truncate">Sankashti</div>}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <Link href="/panchangam" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            ← Back to Today&apos;s Panchangam
          </Link>
        </div>
      </div>
    </div>
  );
}
