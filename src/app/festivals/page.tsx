"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Calendar } from "lucide-react";
import { FESTIVALS } from "@/lib/festivals-data";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import TempleImage from "@/components/ui/TempleImage";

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

export default function FestivalsPage() {
  const { language } = useStore();
  const tr = useT(language);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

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
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div className="bg-gradient-to-br from-red-900 via-orange-900 to-amber-800 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 70% 50%, rgba(255,200,50,0.5) 0%, transparent 50%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🪔</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {tr("festivals.title")}
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto mb-6">
            {tr("festivals.subtitle")}
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tr("festivals.search")}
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
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm border transition-all ${
                activeCategory === cat.id
                  ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-md"
                  : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent hover:text-theme-accent"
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
            <p className="text-theme-muted">No festivals found</p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-16 bg-theme-surface border border-theme-border rounded-2xl p-6">
          <h3 className="font-bold text-theme-accent mb-2">📌 About Festival Dates</h3>
          <p className="text-sm text-theme-muted leading-relaxed">
            Hindu festival dates are calculated based on the Hindu lunar calendar (Panchang) and vary each year. The dates shown here are based on traditional tithi calculations. For exact dates in your region and year, please consult your local Panchangam or a knowledgeable priest. Customs and practices also vary significantly between regions, families, and sampradayas.
          </p>
        </div>
      </div>
    </div>
  );
}

function FestivalCard({ festival }: { festival: (typeof FESTIVALS)[0] }) {
  return (
    <Link
      href={`/festivals/${festival.id}`}
      className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-theme-accent transition-all duration-300 hover:-translate-y-1 flex flex-col"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900">
        <TempleImage
          src={festival.imageUrl || ""}
          alt={festival.name}
          emoji={festival.iconEmoji || "🎊"}
          position="upper"
          className="w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs capitalize">
          <span>{festival.iconEmoji || "🎊"}</span>
          <span>{festival.month}</span>
        </div>
        {festival.category && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm text-amber-200 text-[11px] uppercase tracking-wider font-medium">
            {festival.category.replace("-", " ")}
          </span>
        )}
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-bold text-white text-lg leading-tight drop-shadow group-hover:text-amber-300 transition-colors">
            {festival.name}
          </h3>
          <div className="text-amber-200 text-xs mt-0.5 truncate drop-shadow">
            {festival.nameTelugu}
            {festival.nameHindi ? ` · ${festival.nameHindi}` : ""}
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-theme-muted text-xs leading-relaxed line-clamp-3 mb-3">
          {festival.description}
        </p>
        <div className="mt-auto space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-theme-accent shrink-0" />
            <span className="text-xs text-theme-muted line-clamp-1">{festival.tithiInfo}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {festival.deities.slice(0, 3).map((d) => (
              <span
                key={d}
                className="text-xs bg-theme-bg border border-theme-border text-theme-accent px-2.5 py-0.5 rounded-full capitalize"
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
