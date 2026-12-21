"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SCRIPTURES } from "@/lib/scriptures-data";

const CATEGORIES = [
  { id: "all", label: "All Scriptures", emoji: "📚" },
  { id: "gita", label: "Bhagavad Gita", emoji: "📖" },
  { id: "veda", label: "Vedas", emoji: "🕉️" },
  { id: "upanishad", label: "Upanishads", emoji: "💡" },
  { id: "itihasa", label: "Itihasas", emoji: "⚔️" },
  { id: "purana", label: "Puranas", emoji: "🌸" },
];

const categoryColors: Record<string, string> = {
  gita: "from-emerald-600 to-teal-700",
  veda: "from-orange-600 to-amber-700",
  upanishad: "from-violet-600 to-purple-700",
  itihasa: "from-blue-600 to-indigo-700",
  purana: "from-rose-600 to-pink-700",
  other: "from-gray-500 to-gray-600",
};

function ScripturesPageContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") ?? "all");

  useEffect(() => {
    setActiveCategory(searchParams.get("category") ?? "all");
  }, [searchParams]);

  const filtered = SCRIPTURES.filter(
    (s) => activeCategory === "all" || s.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">📜</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hindu Sacred Scriptures
          </h1>
          <p className="text-emerald-200 text-lg max-w-2xl mx-auto">
            Explore the Vedas, Upanishads, Bhagavad Gita, Ramayana, Mahabharata, and Puranas — the eternal wisdom of Sanatana Dharma.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                activeCategory === cat.id
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-white border border-emerald-200 text-gray-700 hover:border-emerald-400 hover:text-emerald-700"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bhagavad Gita Feature */}
        {(activeCategory === "all" || activeCategory === "gita") && (
          <div className="mb-12 bg-gradient-to-br from-emerald-900 to-teal-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,220,50,0.5) 0%, transparent 50%)" }} />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="text-8xl">📖</div>
              <div className="flex-1 text-center md:text-left">
                <div className="text-emerald-300 text-sm uppercase tracking-widest mb-2">Featured Scripture</div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Bhagavad Gita</h2>
                <p className="text-emerald-100/80 mb-2">भगवद्गीता · భగవద్గీత</p>
                <p className="text-emerald-100/70 text-sm leading-relaxed mb-6 max-w-xl">
                  The Song of God — 18 chapters with summaries, key teachings, and selected verses in Sanskrit, transliteration, Telugu, Hindi, and English.
                </p>
                <Link
                  href="/scriptures/bhagavad-gita"
                  className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3 rounded-xl transition-colors"
                >
                  📖 Explore 18 Chapters
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Scripture Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered
            .filter((s) => s.id !== "bhagavad-gita" || activeCategory !== "all")
            .map((scripture) => (
              <Link
                key={scripture.id}
                href={`/scriptures/${scripture.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`bg-gradient-to-br ${categoryColors[scripture.category] || categoryColors.other} p-8 text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                  <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">
                    {scripture.iconEmoji || "📜"}
                  </div>
                  <div className="text-white/70 text-xs uppercase tracking-wider capitalize">
                    {scripture.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-0.5 group-hover:text-emerald-700 transition-colors">
                    {scripture.title}
                  </h3>
                  {(scripture.titleHindi || scripture.titleTelugu) && (
                    <div className="text-amber-600 text-sm mb-3">
                      {scripture.titleTelugu} · {scripture.titleHindi}
                    </div>
                  )}
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-3">
                    {scripture.description}
                  </p>
                  {(scripture.chapters || scripture.verses) && (
                    <div className="flex gap-3 text-xs text-gray-400">
                      {scripture.chapters && <span>📑 {scripture.chapters} chapters</span>}
                      {scripture.verses && <span>📝 {scripture.verses.toLocaleString()} verses</span>}
                    </div>
                  )}
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

export default function ScripturesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center"><div className="text-4xl animate-pulse">📜</div></div>}>
      <ScripturesPageContent />
    </Suspense>
  );
}
