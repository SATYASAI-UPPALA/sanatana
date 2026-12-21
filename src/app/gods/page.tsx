"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Bookmark, BookmarkCheck } from "lucide-react";
import { DEITIES } from "@/lib/deities-data";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

function GodsPageContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") ?? "all";
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState("");
  const { language } = useStore();
  const tr = useT(language);

  useEffect(() => {
    const cat = searchParams.get("category");
    setActiveCategory(cat || "all");
  }, [searchParams]);

  const CATEGORIES = [
    { id: "all", label: "All Deities", emoji: "🕉️" },
    { id: "trimurti", label: tr("gods.trimurti").split("—")[0].trim(), emoji: "🌟" },
    { id: "tridevi", label: tr("gods.tridevi").split("—")[0].trim(), emoji: "🌺" },
    { id: "major", label: tr("gods.major"), emoji: "⭐" },
  ];

  const filtered = DEITIES.filter((d) => {
    const matchCat = activeCategory === "all" || d.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      d.name.toLowerCase().includes(q) ||
      (d.nameHindi?.toLowerCase().includes(q) ?? false) ||
      (d.nameTelugu?.toLowerCase().includes(q) ?? false) ||
      d.description.toLowerCase().includes(q) ||
      (d.tags?.some((t) => t.includes(q)) ?? false);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-orange-900 via-amber-900 to-orange-800 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,200,50,0.5) 0%, transparent 50%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🛕</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{tr("gods.title")}</h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto mb-6">{tr("gods.subtitle")}</p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tr("gods.search")}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white bg-opacity-10 border border-amber-400 border-opacity-30 text-white placeholder-amber-200 placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                activeCategory === cat.id
                  ? "bg-orange-600 text-white shadow-md"
                  : "bg-white border border-orange-200 text-gray-700 hover:border-orange-400 hover:text-orange-600"
              }`}
            >
              <span>{cat.emoji}</span>{cat.label}
            </button>
          ))}
        </div>

        {activeCategory === "all" ? (
          <>
            <DeitySection title={tr("gods.trimurti")} deities={filtered.filter(d => d.category === "trimurti")} />
            <DeitySection title={tr("gods.tridevi")} deities={filtered.filter(d => d.category === "tridevi")} />
            <DeitySection title={tr("gods.major")} deities={filtered.filter(d => d.category === "major")} />
          </>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((deity) => <DeityCard key={deity.id} deity={deity} />)}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500">No deities found for &quot;{searchQuery}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}

function DeitySection({ title, deities }: { title: string; deities: (typeof DEITIES)[number][] }) {
  if (!deities.length) return null;
  return (
    <div className="mb-14">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-px bg-gradient-to-r from-amber-400 to-transparent" />
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 whitespace-nowrap px-2">{title}</h2>
        <div className="flex-1 h-px bg-gradient-to-l from-amber-400 to-transparent" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {deities.map((deity) => <DeityCard key={deity.id} deity={deity} />)}
      </div>
    </div>
  );
}

function DeityCard({ deity }: { deity: (typeof DEITIES)[number] }) {
  const { addBookmark, removeBookmark, isBookmarked } = useStore();
  const bookmarkKey = `deity-${deity.id}`;
  const saved = isBookmarked(bookmarkKey);

  const bgColors: Record<string, string> = {
    trimurti: "from-orange-500 to-amber-600",
    tridevi: "from-pink-500 to-rose-600",
    major: "from-blue-500 to-indigo-600",
  };
  const bg = bgColors[deity.category] || "from-gray-500 to-gray-700";

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
      {/* Bookmark button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          saved ? removeBookmark(bookmarkKey) : addBookmark(bookmarkKey);
        }}
        className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 shadow transition-all"
        title={saved ? "Remove bookmark" : "Bookmark"}
      >
        {saved
          ? <BookmarkCheck className="w-4 h-4 text-orange-600" />
          : <Bookmark className="w-4 h-4 text-gray-400 hover:text-orange-500" />}
      </button>

      <Link href={`/gods/${deity.id}`}>
        <div className={`bg-gradient-to-br ${bg} p-8 text-center relative overflow-hidden`}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
          />
          <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">{deity.iconEmoji || "🕉️"}</div>
          <div className="text-white text-opacity-70 text-xs uppercase tracking-wider capitalize mb-1">{deity.category}</div>
        </div>
        <div className="p-5">
          <h3 className="font-bold text-gray-900 text-lg mb-0.5 group-hover:text-orange-600 transition-colors">{deity.name}</h3>
          <div className="text-amber-600 text-sm mb-3">{deity.nameTelugu} · {deity.nameHindi}</div>
          <div className="text-xs text-gray-500 line-clamp-3">{deity.description}</div>
          {deity.tags && (
            <div className="flex flex-wrap gap-1 mt-3">
              {deity.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}

export default function GodsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-amber-50 flex items-center justify-center"><div className="text-4xl animate-pulse">🕉️</div></div>}>
      <GodsPageContent />
    </Suspense>
  );
}
