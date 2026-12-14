"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { getPanchangam, LOCATIONS } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarPage() {
  const { selectedLocation, setLocation } = useStore();
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = useMemo(() => {
    return Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(year, month, i + 1);
      const p = getPanchangam(date, selectedLocation.lat, selectedLocation.lng);
      return { date, day: i + 1, panchangam: p };
    });
  }, [year, month, selectedLocation]);

  const monthName = currentDate.toLocaleString("en-IN", { month: "long", year: "numeric" });

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const today = new Date();
  const isToday = (d: Date) => d.toDateString() === today.toDateString();

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 py-16 px-4">
        <div className="max-w-screen-xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Hindu Calendar</h1>
          <p className="text-blue-200 text-sm">Monthly view with daily Tithi, Nakshatra, and festivals</p>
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

        {/* Location */}
        <div className="flex justify-center mb-6">
          <select
            value={selectedLocation.name}
            onChange={(e) => {
              const loc = LOCATIONS.find((l) => l.name === e.target.value);
              if (loc) setLocation(loc);
            }}
            className="px-4 py-2 rounded-xl border border-amber-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.name} value={loc.name}>{loc.name}</option>
            ))}
          </select>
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
                  href={`/panchangam?date=${date.toISOString().split("T")[0]}`}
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
                    {p.tithi.split(" ").pop()}
                  </div>
                  <div className="text-xs text-amber-600 leading-tight truncate">
                    {p.nakshatra}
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
            ← Back to Today&apos;s Panchangam
          </Link>
        </div>
      </div>
    </div>
  );
}
