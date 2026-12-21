"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Bookmark, BookmarkCheck } from "lucide-react";
import { DEITIES } from "@/lib/deities-data";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import TempleImage from "@/components/ui/TempleImage";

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
    const matchSearch =
      !q ||
      d.name.toLowerCase().includes(q) ||
      (d.nameHindi?.toLowerCase().includes(q) ?? false) ||
      (d.nameTelugu?.toLowerCase().includes(q) ?? false) ||
      d.description.toLowerCase().includes(q) ||
      (d.tags?.some((t) => t.includes(q)) ?? false);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div className="bg-gradient-to-br from-orange-900 via-amber-900 to-orange-800 py-20 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,200,50,0.5) 0%, transparent 50%)",
          }}
        />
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
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-amber-400/30 text-white placeholder-amber-200/70 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Filters */}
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

        {activeCategory === "all" ? (
          <>
            <DeitySection title={tr("gods.trimurti")} deities={filtered.filter((d) => d.category === "trimurti")} />
            <DeitySection title={tr("gods.tridevi")} deities={filtered.filter((d) => d.category === "tridevi")} />
            <DeitySection title={tr("gods.major")} deities={filtered.filter((d) => d.category === "major")} />
          </>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((deity) => (
              <DeityCard key={deity.id} deity={deity} />
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-theme-muted">No deities found for &quot;{searchQuery}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}

function DeitySection({
  title,
  deities,
}: {
  title: string;
  deities: (typeof DEITIES)[number][];
}) {
  if (!deities.length) return null;
  return (
    <div className="mb-14">
      <div className="flex items-center gap-4 mb-8">
        <div
          className="flex-1 h-px"
          style={{ background: "linear-gradient(to right, var(--accent-secondary), transparent)" }}
        />
        <h2 className="text-xl md:text-2xl font-bold text-theme-text whitespace-nowrap px-2">
          {title}
        </h2>
        <div
          className="flex-1 h-px"
          style={{ background: "linear-gradient(to left, var(--accent-secondary), transparent)" }}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {deities.map((deity) => (
          <DeityCard key={deity.id} deity={deity} />
        ))}
      </div>
    </div>
  );
}

function DeityCard({ deity }: { deity: (typeof DEITIES)[number] }) {
  const { addBookmark, removeBookmark, isBookmarked } = useStore();
  const bookmarkKey = `deity-${deity.id}`;
  const saved = isBookmarked(bookmarkKey);

  return (
    <div className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-theme-accent transition-all duration-300 hover:-translate-y-1 relative flex flex-col">
      {/* Bookmark button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          saved ? removeBookmark(bookmarkKey) : addBookmark(bookmarkKey);
        }}
        className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white shadow transition-all"
        title={saved ? "Remove bookmark" : "Bookmark"}
      >
        {saved ? (
          <BookmarkCheck className="w-4 h-4 text-amber-300" />
        ) : (
          <Bookmark className="w-4 h-4 text-white/90 hover:text-amber-300" />
        )}
      </button>

      <Link href={`/gods/${deity.id}`} className="flex flex-col flex-1">
        {/* Aligned portrait container: aspect-[4/5] + position="top" so faces/crowns never crop */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-theme-bg">
          <TempleImage
            src={deity.imageUrl || ""}
            alt={deity.name}
            emoji={deity.iconEmoji || "🕉️"}
            position="top"
            className="w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 bg-black/55 backdrop-blur-sm text-amber-200 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full capitalize">
            {deity.category}
          </span>
          <div className="absolute bottom-3 left-3.5 right-3.5">
            <h3 className="font-bold text-white text-lg leading-tight drop-shadow">
              {deity.name}
            </h3>
            <div className="text-amber-200/95 text-xs mt-0.5 truncate">
              {deity.nameTelugu} · {deity.nameHindi}
            </div>
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <p className="text-theme-muted text-xs leading-relaxed line-clamp-3">
            {deity.description}
          </p>
          {deity.tags && (
            <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
              {deity.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] bg-theme-bg border border-theme-border text-theme-accent-secondary px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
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
