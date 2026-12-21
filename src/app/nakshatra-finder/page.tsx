"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Sparkles, Calendar, Clock, ArrowUpRight, Star } from "lucide-react";
import { calculateJanmaNakshatra } from "@/lib/nakshatra-data";
import { DEITIES } from "@/lib/deities-data";
import TempleImage from "@/components/ui/TempleImage";

export default function NakshatraFinderPage() {
  const [dob, setDob] = useState("2000-01-15");
  const [tob, setTob] = useState("09:00");
  const [submitted, setSubmitted] = useState(true);

  const result = useMemo(() => {
    if (!dob || !submitted) return null;
    const [y, m, d] = dob.split("-").map(Number);
    const [hh, mm] = (tob || "12:00").split(":").map(Number);
    if (!y || !m || !d) return null;
    // Construct IST (UTC+5:30) birth timestamp accurately
    const utcMs = Date.UTC(y, m - 1, d, (hh || 12) - 5, (mm || 0) - 30);
    return calculateJanmaNakshatra(new Date(utcMs));
  }, [dob, tob, submitted]);

  const deityInfo = useMemo(() => {
    if (!result) return undefined;
    return DEITIES.find((d) => d.id === result.nakshatra.deityId);
  }, [result]);

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div
        className="py-16 px-4 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0E1324 0%, #242F56 60%, #4A2511 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-3">🌟</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-[1.4]">
            Janma Nakshatra Finder
          </h1>
          <p className="text-amber-200 text-sm md:text-base leading-relaxed">
            Enter your Date &amp; Time of Birth to discover your Vedic Nakshatra (with Pada), Moon Sign (Rashi), Ishta Daivam, Lucky Colour, Lucky Day, and Personal Mantra.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="bg-theme-surface border border-theme-border rounded-3xl p-6 md:p-8 shadow-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5 mb-2">
                <Calendar className="w-3.5 h-3.5 text-theme-accent" /> Date of Birth
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5 mb-2">
                <Clock className="w-3.5 h-3.5 text-theme-accent-secondary" /> Birth Time (IST, optional)
              </label>
              <input
                type="time"
                value={tob}
                onChange={(e) => setTob(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-sm"
            >
              <Sparkles className="w-4 h-4" /> Find My Nakshatra
            </button>
          </div>
          <p className="text-[11px] text-theme-muted mt-3">
            Calculated using sidereal (Lahiri Ayanamsha) lunar longitude. For exact cusp-minute precision, cross-check with your birth chart (Janam Kundali).
          </p>
        </form>

        {/* Results */}
        {result && (
          <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            {/* Primary Nakshatra Banner */}
            <div className="flex flex-col md:flex-row items-center gap-6 pb-6 border-b border-theme-border">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-theme-accent-secondary shadow-md bg-stone-900 shrink-0">
                <TempleImage
                  src={deityInfo?.imageUrl || ""}
                  alt={result.nakshatra.deity}
                  emoji="🕉️"
                  position="top"
                  className="w-full h-full"
                />
              </div>
              <div className="text-center md:text-left flex-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-theme-bg border border-theme-border text-xs font-bold text-theme-accent mb-2">
                  <Star className="w-3.5 h-3.5" /> Nakshatra #{result.nakshatraIndex} · Pada {result.pada}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-theme-text">
                  {result.nakshatra.name}{" "}
                  <span className="text-theme-accent text-2xl font-telugu">
                    ({result.nakshatra.telugu})
                  </span>
                </h2>
                <p className="text-sm text-theme-muted mt-1">
                  Moon Rashi: <strong className="text-theme-text">{result.rashi.name}</strong> ({result.rashi.telugu}) · Sidereal Moon: {result.moonLongitude}°
                </p>
              </div>
            </div>

            {/* Key Attributes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <AttrCard label="Ishta Daivam (Recommended Deity)" value={result.nakshatra.deity} />
              <AttrCard label="Ruling Planet (Graha)" value={result.nakshatra.rulingPlanet} />
              <AttrCard label="Sacred Symbol" value={result.nakshatra.symbol} />
              <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted mb-1">
                  Lucky Colour
                </div>
                <div className="font-bold text-theme-text flex items-center gap-2">
                  <span
                    className="w-4 h-4 rounded-full border border-theme-border shrink-0"
                    style={{ backgroundColor: result.nakshatra.luckyColorHex }}
                  />
                  {result.nakshatra.luckyColor}
                </div>
              </div>
              <AttrCard label="Lucky Day" value={result.nakshatra.luckyDay} />
              <AttrCard label="Lucky Numbers" value={result.nakshatra.luckyNumber} />
              <AttrCard label="Sacred Tree" value={result.nakshatra.sacredTree} />
              <AttrCard label="Rashi Lord" value={result.rashi.lord} />
              <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted mb-1">
                  Personal Mantra
                </div>
                <div className="font-semibold text-theme-accent font-serif">
                  {result.nakshatra.mantra}
                </div>
              </div>
            </div>

            {/* Traits */}
            <div className="bg-theme-bg border border-theme-border rounded-2xl p-5">
              <h3 className="font-bold text-theme-text mb-1.5">✨ Key Qualities &amp; Nature</h3>
              <p className="text-sm text-theme-muted leading-relaxed">{result.nakshatra.traits}</p>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/gods/${result.nakshatra.deityId}`}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-theme-accent text-theme-accent-text text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Explore {result.nakshatra.deity} <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/japa-mala"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-text hover:border-theme-accent text-sm font-semibold transition-colors"
              >
                📿 Chant Personal Mantra
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AttrCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
      <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted mb-1">
        {label}
      </div>
      <div className="font-bold text-theme-text">{value}</div>
    </div>
  );
}
