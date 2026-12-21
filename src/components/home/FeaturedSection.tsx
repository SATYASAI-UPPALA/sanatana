"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { DEITIES } from "@/lib/deities-data";
import { FESTIVALS } from "@/lib/festivals-data";
import { STORIES } from "@/lib/stories-data";
import { BHAGAVAD_GITA_CHAPTERS } from "@/lib/scriptures-data";
import { BookOpen, Calendar, ArrowRight, Copy, Check } from "lucide-react";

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
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-amber-50/20">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <span>⭐</span>
            Featured Content
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Daily Inspiration & Discovery
          </h2>
          <p className="text-gray-500 text-sm">Rotates automatically every day, week, and month</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Deity of the Week */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              <span className="text-7xl block mb-3">{deityOfWeek.iconEmoji}</span>
              <div className="text-xs text-blue-200 uppercase tracking-wider mb-1">Deity of the Week</div>
              <h3 className="text-2xl font-bold text-white">{deityOfWeek.name}</h3>
              <div className="text-blue-200 text-sm mt-1">{deityOfWeek.nameTelugu} · {deityOfWeek.nameHindi}</div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {deityOfWeek.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {deityOfWeek.tags?.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={`/gods/${deityOfWeek.id}`}
                className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-800 group-hover:translate-x-1 transition-transform"
              >
                Learn About {deityOfWeek.name.split(" ").pop()} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Festival of the Month */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              <span className="text-7xl block mb-3">{festivalOfMonth.iconEmoji}</span>
              <div className="text-xs text-orange-100 uppercase tracking-wider mb-1">Featured Festival</div>
              <h3 className="text-2xl font-bold text-white">{festivalOfMonth.name}</h3>
              <div className="text-orange-100 text-sm mt-1">{festivalOfMonth.nameTelugu} · {festivalOfMonth.nameHindi}</div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {festivalOfMonth.description}
              </p>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-orange-500" />
                <span className="text-xs text-gray-500">{festivalOfMonth.tithiInfo}</span>
              </div>
              <Link
                href={`/festivals/${festivalOfMonth.id}`}
                className="inline-flex items-center gap-2 text-orange-600 font-semibold text-sm hover:text-orange-800 group-hover:translate-x-1 transition-transform"
              >
                Full Festival Guide <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Story of the Day */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              <span className="text-7xl block mb-3">{storyOfDay.iconEmoji}</span>
              <div className="text-xs text-emerald-100 uppercase tracking-wider mb-1">Story of the Day</div>
              <h3 className="text-xl font-bold text-white leading-tight">{storyOfDay.title}</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {storyOfDay.description}
              </p>
              <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3 mb-4">
                <div className="text-xs text-emerald-700 font-medium mb-1">💡 Moral</div>
                <p className="text-xs text-gray-600 line-clamp-2">{storyOfDay.moral}</p>
              </div>
              <Link
                href={`/stories/${storyOfDay.id}`}
                className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm hover:text-emerald-800 group-hover:translate-x-1 transition-transform"
              >
                Read the Full Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Shloka of the Day */}
        <div className="mt-10 bg-gradient-to-br from-amber-900 to-orange-950 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,200,50,0.5) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,100,0,0.5) 0%, transparent 50%)" }} />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-amber-700/40 text-amber-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              Shloka of the Day
            </div>
            <div className="text-amber-100 text-xl md:text-2xl font-serif leading-loose mb-4">
              {shlokaOfDay.sanskrit}
            </div>
            <div className="text-amber-300/70 text-sm italic mb-6">
              {shlokaOfDay.transliteration}
            </div>
            <div className="text-amber-100/80 text-base leading-relaxed mb-4">
              &ldquo;{shlokaOfDay.meaning}&rdquo;
            </div>
            <div className="text-amber-400 text-sm font-medium">
              — {shlokaOfDay.source}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/scriptures/bhagavad-gita"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Explore Gita Chapters
              </Link>
              <button
                onClick={handleCopyShloka}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-amber-400/40 text-amber-100 font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-green-300" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied Shloka" : "Copy & Share"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
