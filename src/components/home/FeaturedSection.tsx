"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { DEITIES } from "@/lib/deities-data";
import { FESTIVALS } from "@/lib/festivals-data";
import { STORIES } from "@/lib/stories-data";
import { BHAGAVAD_GITA_CHAPTERS } from "@/lib/scriptures-data";
import { BookOpen, Calendar, ArrowRight, Copy, Check } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

const ALL_SHLOKAS = BHAGAVAD_GITA_CHAPTERS.flatMap((ch) =>
  (ch.verses ?? []).map((v) => ({
    sanskrit: v.sanskrit,
    transliteration: v.transliteration,
    meaning: v.englishMeaning,
    source: `Bhagavad Gita ${ch.number}.${v.number}`,
  }))
);

function getDaySeed(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / 86400000);
}

export default function FeaturedSection() {
  const { language } = useStore();
  const tr = useT(language);
  const [daySeed, setDaySeed] = useState(0);
  const [monthSeed, setMonthSeed] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const now = new Date();
    setDaySeed(getDaySeed(now));
    setMonthSeed(now.getMonth());
  }, []);

  const deityOfWeek = DEITIES[Math.floor(daySeed / 7) % DEITIES.length];
  const festivalOfMonth = FESTIVALS[monthSeed % FESTIVALS.length];
  const storyOfDay = STORIES[daySeed % STORIES.length];
  const shlokaOfDay = ALL_SHLOKAS[daySeed % ALL_SHLOKAS.length];

  const handleCopyShloka = async () => {
    const text = `${shlokaOfDay.sanskrit}\n\n${shlokaOfDay.transliteration}\n\n"${shlokaOfDay.meaning}"\n— ${shlokaOfDay.source} (SANATANA)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <section className="py-20 bg-theme-bg transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-theme-surface border border-theme-border text-theme-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <span>⭐</span>
            {tr("home.featured.badge")}
          </div>
          <h2 className="text-4xl font-bold text-theme-text mb-3">
            {tr("home.featured.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Deity of the Week */}
          <div className="bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              <span className="text-7xl block mb-3">{deityOfWeek.iconEmoji}</span>
              <div className="text-xs text-blue-200 uppercase tracking-wider mb-1">Deity of the Week</div>
              <h3 className="text-2xl font-bold text-white">{deityOfWeek.name}</h3>
              <div className="text-blue-200 text-sm mt-1">{deityOfWeek.nameTelugu} · {deityOfWeek.nameHindi}</div>
            </div>
            <div className="p-6">
              <p className="text-theme-muted text-sm leading-relaxed mb-4 line-clamp-3">
                {deityOfWeek.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {deityOfWeek.tags?.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs bg-theme-bg border border-theme-border text-theme-accent-secondary px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={`/gods/${deityOfWeek.id}`}
                className="inline-flex items-center gap-2 text-theme-accent font-semibold text-sm hover:opacity-80 group-hover:translate-x-1 transition-all"
              >
                Learn About {deityOfWeek.name.split(" ").pop()} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Festival of the Month */}
          <div className="bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group">
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              <span className="text-7xl block mb-3">{festivalOfMonth.iconEmoji}</span>
              <div className="text-xs text-orange-100 uppercase tracking-wider mb-1">Festival of the Month</div>
              <h3 className="text-2xl font-bold text-white">{festivalOfMonth.name}</h3>
              <div className="text-orange-100 text-sm mt-1">{festivalOfMonth.nameTelugu} · {festivalOfMonth.nameHindi}</div>
            </div>
            <div className="p-6">
              <p className="text-theme-muted text-sm leading-relaxed mb-4 line-clamp-3">
                {festivalOfMonth.description}
              </p>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-theme-accent" />
                <span className="text-xs text-theme-muted">{festivalOfMonth.tithiInfo}</span>
              </div>
              <Link
                href={`/festivals/${festivalOfMonth.id}`}
                className="inline-flex items-center gap-2 text-theme-accent font-semibold text-sm hover:opacity-80 group-hover:translate-x-1 transition-all"
              >
                Full Festival Guide <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Story of the Day */}
          <div className="bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              <span className="text-7xl block mb-3">{storyOfDay.iconEmoji}</span>
              <div className="text-xs text-emerald-100 uppercase tracking-wider mb-1">Story of the Day</div>
              <h3 className="text-xl font-bold text-white leading-[1.45]">{storyOfDay.title}</h3>
            </div>
            <div className="p-6">
              <p className="text-theme-muted text-sm leading-relaxed mb-4 line-clamp-3">
                {storyOfDay.description}
              </p>
              <div className="bg-theme-bg border border-theme-border rounded-lg p-3 mb-4">
                <div className="text-xs text-theme-accent-secondary font-medium mb-1">💡 Moral</div>
                <p className="text-xs text-theme-muted line-clamp-2">{storyOfDay.moral}</p>
              </div>
              <Link
                href={`/stories/${storyOfDay.id}`}
                className="inline-flex items-center gap-2 text-theme-accent font-semibold text-sm hover:opacity-80 group-hover:translate-x-1 transition-all"
              >
                Read the Full Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Shloka of the Day */}
        <div className="mt-10 bg-theme-surface border border-theme-border rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-md transition-colors duration-300">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, var(--accent-secondary) 0%, transparent 50%), radial-gradient(circle at 80% 50%, var(--accent) 0%, transparent 50%)",
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-theme-bg border border-theme-border text-theme-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              {tr("home.featured.shloka")}
            </div>
            <div className="text-theme-text text-xl md:text-2xl font-serif leading-loose mb-4" style={{ fontFamily: "Georgia, serif" }}>
              {shlokaOfDay.sanskrit}
            </div>
            <div className="text-theme-accent-secondary text-sm italic mb-6">
              {shlokaOfDay.transliteration}
            </div>
            <div className="text-theme-muted text-base leading-relaxed mb-4">
              &ldquo;{shlokaOfDay.meaning}&rdquo;
            </div>
            <div className="text-theme-accent text-sm font-medium">
              — {shlokaOfDay.source}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/scriptures/bhagavad-gita"
                className="inline-flex items-center gap-2 bg-theme-accent text-theme-accent-text font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow"
              >
                <BookOpen className="w-4 h-4" />
                Explore All 700 Verses
              </Link>
              <button
                onClick={handleCopyShloka}
                className="inline-flex items-center gap-2 bg-theme-bg border border-theme-border text-theme-text font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
              >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied Shloka" : "Copy & Share"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
