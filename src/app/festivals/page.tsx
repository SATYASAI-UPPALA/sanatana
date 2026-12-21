"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Calendar } from "lucide-react";
import { FESTIVALS } from "@/lib/festivals-data";

const CATEGORIES = [
  { id: "all", label: "All Festivals", emoji: "🎊" },
  { id: "major", label: "Major Festivals", emoji: "⭐" },
  { id: "vaishnava", label: "Vaishnava", emoji: "🔵" },
  { id: "solar", label: "Solar / Harvest", emoji: "☀️" },
  { id: "new-year", label: "New Year", emoji: "🌿" },
  { id: "spring", label: "Spring", emoji: "🌸" },
  { id: "cultural", label: "Cultural", emoji: "🧵" },
  { id: "spiritual", label: "Spiritual", emoji: "🙏" },
];

function FestivalsPageContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") ?? "all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setActiveCategory(searchParams.get("category") ?? "all");
  }, [searchParams]);

  const filtered = FESTIVALS.filter((f) => {
    const matchCat = activeCategory === "all" || f.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      f.name.toLowerCase().includes(q) ||
      (f.nameHindi?.toLowerCase().includes(q) ?? false) ||
      (f.nameTelugu?.toLowerCase().includes(q) ?? false) ||
      f.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-red-900 via-orange-900 to-amber-800 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 70% 50%, rgba(255,200,50,0.5) 0%, transparent 50%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🪔</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hindu Festival Guide
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto mb-6">
            Complete guides for every Hindu festival — why we celebrate, how to celebrate, puja procedures, stories, and traditions.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search festivals..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-amber-400/30 text-white placeholder-amber-200/60 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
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
                  ? "bg-orange-600 text-white shadow-md"
                  : "bg-white border border-orange-200 text-gray-700 hover:border-orange-400 hover:text-orange-600"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Festival Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((festival) => (
              <FestivalCard key={festival.id} festival={festival} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500">No festivals found</p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-16 bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h3 className="font-bold text-amber-800 mb-2">📌 About Festival Dates</h3>
          <p className="text-sm text-amber-700 leading-relaxed">
            Hindu festival dates are calculated based on the Hindu lunar calendar (Panchang) and vary each year. The dates shown here are based on traditional tithi calculations. For exact dates in your region and year, please consult your local Panchangam or a knowledgeable priest. Customs and practices also vary significantly between regions, families, and sampradayas.
          </p>
        </div>
      </div>
    </div>
  );
}

function FestivalCard({ festival }: { festival: (typeof FESTIVALS)[0] }) {
  const categoryColors: Record<string, string> = {
    major: "from-orange-500 to-red-600",
    vaishnava: "from-blue-500 to-indigo-600",
    solar: "from-yellow-500 to-amber-600",
    "new-year": "from-green-500 to-teal-600",
    spring: "from-pink-500 to-rose-600",
    cultural: "from-purple-500 to-violet-600",
    spiritual: "from-amber-500 to-orange-600",
  };
  const bg = categoryColors[festival.category ?? "major"] || "from-orange-500 to-amber-600";

  return (
    <Link
      href={`/festivals/${festival.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`bg-gradient-to-br ${bg} p-8 text-center relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
        <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">
          {festival.iconEmoji || "🎊"}
        </div>
        <div className="text-white/70 text-xs uppercase tracking-wider capitalize mb-1">
          {festival.month}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-gray-900 text-lg mb-0.5 group-hover:text-orange-600 transition-colors">
          {festival.name}
        </h3>
        <div className="text-amber-600 text-sm mb-3">
          {festival.nameTelugu} · {festival.nameHindi}
        </div>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-3">
          {festival.description}
        </p>
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-orange-500" />
          <span className="text-xs text-gray-500 line-clamp-1">{festival.tithiInfo}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {festival.deities.slice(0, 2).map((d) => (
            <span key={d} className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full capitalize">
              {d}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default function FestivalsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center"><div className="text-4xl animate-pulse">🪔</div></div>}>
      <FestivalsPageContent />
    </Suspense>
  );
}
