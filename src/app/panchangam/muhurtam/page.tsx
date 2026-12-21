"use client";
import { useMemo, useState, useEffect } from "react";
import { getPanchangam } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import Link from "next/link";

const MUHURTAM_INFO = [
  {
    name: "Abhijit Muhurtham",
    description: "The auspicious midday muhurtam — 8th of 15 daytime muhurtas centered around local solar noon. Excellent for starting important activities.",
    time: "Centered on local solar noon (~48 min)",
    goodFor: ["Starting new ventures", "Important decisions", "Signing contracts", "Beginning education"],
    icon: "⭐",
  },
  {
    name: "Brahma Muhurtam",
    description: "The sacred pre-dawn period — roughly 96 minutes before sunrise. Ideal for meditation, yoga, mantra japa, and spiritual study.",
    time: "~96 mins before local sunrise",
    goodFor: ["Meditation & prayer", "Yoga & pranayama", "Vedic study", "Spiritual sadhana"],
    icon: "🌅",
  },
  {
    name: "Godhuli Muhurtam",
    description: "The gentle twilight period at dusk — auspicious for prayers, lighting lamps, and evening aarti.",
    time: "~24 mins around sunset",
    goodFor: ["Evening prayers & aarti", "Lighting lamps", "New beginnings"],
    icon: "🐄",
  },
  {
    name: "Rahu Kalam",
    description: "An eighth-segment of local daytime considered inauspicious for starting important new ventures.",
    time: "Computed dynamically below",
    goodFor: [],
    avoid: ["Starting new ventures", "Important travel", "Signing documents"],
    icon: "⚠️",
    isInauspicious: true,
  },
  {
    name: "Yamagandam & Gulika Kalam",
    description: "Daily eighth-segments calculated from sunrise and sunset; traditionally avoided for auspicious launches.",
    time: "Computed dynamically below",
    goodFor: [],
    avoid: ["Important new beginnings"],
    icon: "⏳",
    isInauspicious: true,
  },
];

const RAHU_KALAM_TABLE = [
  { day: "Sunday", time: "4:30 PM – 6:00 PM" },
  { day: "Monday", time: "7:30 AM – 9:00 AM" },
  { day: "Tuesday", time: "3:00 PM – 4:30 PM" },
  { day: "Wednesday", time: "12:00 PM – 1:30 PM" },
  { day: "Thursday", time: "1:30 PM – 3:00 PM" },
  { day: "Friday", time: "10:30 AM – 12:00 PM" },
  { day: "Saturday", time: "9:00 AM – 10:30 AM" },
];

export default function MuhurtamPage() {
  const { selectedLocation } = useStore();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const today = useMemo(
    () =>
      now
        ? getPanchangam(
            now,
            selectedLocation.lat,
            selectedLocation.lng,
            selectedLocation.utcOffsetMinutes ?? 330
          )
        : null,
    [now, selectedLocation]
  );

  const dayOfWeek = now ? now.getDay() : -1;

  return (
    <div className="min-h-screen bg-amber-50">
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">✨</div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Muhurtam & Auspicious Timings</h1>
          <p className="text-indigo-200 text-base max-w-xl mx-auto">
            Daily auspicious and inauspicious timings computed from local sunrise and sunset.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {today && (
          <div className="bg-white border border-amber-100 rounded-2xl p-6 mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2 flex-wrap">
              <span>📅</span> Today&apos;s Key Timings
              <span className="text-sm font-normal text-gray-400">📍 {selectedLocation.name}</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <TimeCard label="Sunrise" value={today.sunrise} icon="🌅" color="text-orange-500" />
              <TimeCard label="Sunset" value={today.sunset} icon="🌇" color="text-indigo-500" />
              <TimeCard label="Abhijit" value={today.abhijitMuhurtham} icon="⭐" color="text-green-600" note="Auspicious" />
              <TimeCard label="Rahu Kalam" value={today.rahuKalam} icon="⚠️" color="text-red-500" note="Avoid" />
              <TimeCard label="Yamagandam" value={today.yamagandam} icon="🕯️" color="text-amber-600" note="Avoid" />
              <TimeCard label="Gulika Kalam" value={today.gulikaKalam} icon="⏳" color="text-purple-600" note="Traditional" />
            </div>
          </div>
        )}

        <div className="space-y-6 mb-10">
          {MUHURTAM_INFO.map((m) => (
            <div
              key={m.name}
              className={`bg-white border rounded-2xl p-6 ${m.isInauspicious ? "border-red-200" : "border-amber-100"}`}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{m.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-bold text-gray-900 text-lg">{m.name}</h3>
                    {m.isInauspicious ? (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Inauspicious</span>
                    ) : (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Auspicious</span>
                    )}
                  </div>
                  <div className="text-amber-600 text-sm font-medium mb-2">⏰ {m.time}</div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">{m.description}</p>
                  {m.goodFor && m.goodFor.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {m.goodFor.map((item, i) => (
                        <span key={i} className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-1 rounded-full">
                          ✓ {item}
                        </span>
                      ))}
                    </div>
                  )}
                  {m.avoid && m.avoid.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {m.avoid.map((item, i) => (
                        <span key={i} className="text-xs bg-red-50 text-red-700 border border-red-200 px-2 py-1 rounded-full">
                          ✗ {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-amber-100 rounded-2xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-red-600 to-rose-700 px-6 py-4">
            <h3 className="font-bold text-white flex items-center gap-2">⚠️ Rahu Kalam — Standard Reference (6 AM – 6 PM)</h3>
            <p className="text-red-100 text-xs mt-1">Above cards adjust precisely for {selectedLocation.name}&apos;s sunrise & sunset.</p>
          </div>
          <div className="divide-y divide-amber-50">
            {RAHU_KALAM_TABLE.map((row, i) => (
              <div key={row.day} className={`flex items-center justify-between px-6 py-3 ${i === dayOfWeek ? "bg-red-50" : ""}`}>
                <span className={`text-sm font-medium ${i === dayOfWeek ? "text-red-700 font-bold" : "text-gray-700"}`}>
                  {row.day}
                  {i === dayOfWeek && <span className="ml-2 text-xs bg-red-200 text-red-800 px-2 py-0.5 rounded-full">Today</span>}
                </span>
                <span className={`text-sm ${i === dayOfWeek ? "text-red-600 font-semibold" : "text-gray-500"}`}>{row.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <Link href="/panchangam" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            ← Today&apos;s Panchangam
          </Link>
          <Link href="/panchangam/calendar" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            Monthly Calendar →
          </Link>
        </div>
      </div>
    </div>
  );
}

function TimeCard({ label, value, icon, color, note }: {
  label: string; value: string; icon: string; color: string; note?: string;
}) {
  return (
    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-center">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-xs text-gray-500 mb-0.5">{label}</div>
      <div className={`text-sm font-bold ${color}`}>{value}</div>
      {note && <div className="text-xs text-gray-400 mt-0.5">{note}</div>}
    </div>
  );
}
