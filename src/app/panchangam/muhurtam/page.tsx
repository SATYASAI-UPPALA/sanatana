"use client";
import { useMemo, useState, useEffect } from "react";
import { getPanchangam } from "@/lib/panchangam";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import { translateLocation } from "@/lib/panchangam-translations";
import Link from "next/link";
import { MapPin } from "lucide-react";

const MUHURTAM_INFO = [
  {
    name: "Abhijit Muhurtham",
    description: "The most auspicious muhurtam of the day — midday period ruled by Lord Brahma. Excellent for all important activities except travel south.",
    time: "12:00 PM – 12:48 PM (approx)",
    goodFor: ["Starting new ventures", "Important decisions", "Signing contracts", "Beginning education"],
    icon: "⭐",
  },
  {
    name: "Brahma Muhurtam",
    description: "The sacred pre-dawn period — 1.5 hours before sunrise. Ideal for meditation, yoga, and spiritual study.",
    time: "4:30 AM – 6:00 AM (approx)",
    goodFor: ["Meditation & prayer", "Yoga & pranayama", "Vedic study", "Spiritual sadhana"],
    icon: "🌅",
  },
  {
    name: "Godhuli Muhurtam",
    description: "The auspicious twilight period at dusk — when cows return home. Excellent for weddings and new beginnings.",
    time: "30 mins around sunset",
    goodFor: ["Weddings", "New beginnings", "Prayers & aarti", "Lighting lamps"],
    icon: "🐄",
  },
  {
    name: "Rahu Kalam",
    description: "The inauspicious period each day — avoid starting important activities. The timing changes daily.",
    time: "Varies by day",
    goodFor: [],
    avoid: ["Starting new ventures", "Important travel", "Signing documents", "Medical procedures"],
    icon: "⚠️",
    isInauspicious: true,
  },
  {
    name: "Yamagandam",
    description: "Another inauspicious period — also avoid starting new activities during this time.",
    time: "Varies by day",
    goodFor: [],
    avoid: ["Important new activities"],
    icon: "⚠️",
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
  const { selectedLocation, setLocationPromptOpen, language } = useStore();
  const tr = useT(language);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const today = useMemo(
    () =>
      getPanchangam(
        new Date(),
        selectedLocation.lat,
        selectedLocation.lng,
        selectedLocation.timezone
      ),
    [selectedLocation]
  );
  const dayOfWeek = new Date().getDay();

  return (
    <div className="min-h-screen bg-amber-50">
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">✨</div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">{tr("panchangam.muhurtam_title")}</h1>
          <p className="text-indigo-200 text-base max-w-xl mx-auto">
            {tr("panchangam.muhurtam_subtitle")}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Today's Key Timings */}
        <div className="bg-white border border-amber-100 rounded-2xl p-6 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>📅</span> {tr("panchangam.todays_timings")}
            </h2>
            <button
              onClick={() => setLocationPromptOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 bg-amber-50 hover:bg-orange-50 border border-amber-200 px-3 py-1.5 rounded-full transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              <span>{mounted ? translateLocation(selectedLocation.name, language) : tr("common.loading")}</span>
              <span className="text-xs text-orange-600 ml-1">{tr("location.change")}</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <TimeCard label={tr("panchangam.sunrise")} value={mounted ? today.sunrise : "—"} icon="🌅" color="text-orange-500" note={mounted ? today.dayLength : undefined} />
            <TimeCard label={tr("panchangam.sunset")} value={mounted ? today.sunset : "—"} icon="🌇" color="text-indigo-500" />
            <TimeCard label={tr("panchangam.brahma")} value={mounted ? today.brahmaMuhurtham : "—"} icon="🪔" color="text-purple-600" note={tr("panchangam.predawn")} />
            <TimeCard label={tr("panchangam.abhijit")} value={mounted ? today.abhijitMuhurtham : "—"} icon="⭐" color="text-green-600" note={tr("panchangam.most_auspicious")} />
            <TimeCard label={tr("panchangam.rahu")} value={mounted ? today.rahuKalam : "—"} icon="⚠️" color="text-red-500" note={tr("panchangam.inauspicious")} />
            <TimeCard label={tr("panchangam.yamagandam")} value={mounted ? today.yamagandam : "—"} icon="⏳" color="text-rose-600" note={tr("panchangam.inauspicious")} />
          </div>
        </div>

        {/* Muhurtam Details */}
        <div className="space-y-6 mb-10">
          {MUHURTAM_INFO.map((m) => (
            <div
              key={m.name}
              className={`bg-white border rounded-2xl p-6 ${m.isInauspicious ? "border-red-200" : "border-amber-100"}`}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{m.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900 text-lg">{m.name}</h3>
                    {m.isInauspicious && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Inauspicious</span>
                    )}
                    {!m.isInauspicious && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Auspicious</span>
                    )}
                  </div>
                  <div className="text-amber-600 text-sm font-medium mb-2">⏰ {m.time}</div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">{m.description}</p>
                  {m.goodFor && m.goodFor.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-green-700 mb-1">Good for:</div>
                      <div className="flex flex-wrap gap-2">
                        {m.goodFor.map((item, i) => (
                          <span key={i} className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-1 rounded-full">
                            ✓ {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {m.avoid && m.avoid.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-red-700 mb-1">Avoid:</div>
                      <div className="flex flex-wrap gap-2">
                        {m.avoid.map((item, i) => (
                          <span key={i} className="text-xs bg-red-50 text-red-700 border border-red-200 px-2 py-1 rounded-full">
                            ✗ {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rahu Kalam Table */}
        <div className="bg-white border border-amber-100 rounded-2xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-red-600 to-rose-700 px-6 py-4">
            <h3 className="font-bold text-white flex items-center gap-2">⚠️ Rahu Kalam — Day-wise Table</h3>
            <p className="text-red-100 text-xs mt-1">Approximate timings (between sunrise and sunset). Exact timing varies by location.</p>
          </div>
          <div className="divide-y divide-amber-50">
            {RAHU_KALAM_TABLE.map((row, i) => (
              <div
                key={row.day}
                className={`flex items-center justify-between px-6 py-3 ${i === dayOfWeek ? "bg-red-50" : ""}`}
              >
                <span className={`text-sm font-medium ${i === dayOfWeek ? "text-red-700 font-bold" : "text-gray-700"}`}>
                  {row.day}
                  {i === dayOfWeek && <span className="ml-2 text-xs bg-red-200 text-red-800 px-2 py-0.5 rounded-full">Today</span>}
                </span>
                <span className={`text-sm ${i === dayOfWeek ? "text-red-600 font-semibold" : "text-gray-500"}`}>{row.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-amber-700">
            <strong>📌 Note:</strong> Muhurtam calculations depend on exact sunrise and sunset times at your location. The timings here are approximations. For precise muhurtams for important events like weddings, Griha Pravesh, or Upanayanam, consult a qualified Jyotishi with your complete birth details and location.
          </p>
        </div>

        <div className="flex justify-between items-center">
          <Link href="/panchangam" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            ← {tr("home.panchangam.title")}
          </Link>
          <Link href="/panchangam/calendar" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            {tr("panchangam.monthly_calendar")} →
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
