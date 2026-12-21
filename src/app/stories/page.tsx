"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { STORIES } from "@/lib/stories-data";

const CATEGORIES = [
  { id: "all", label: "All Stories", emoji: "📚" },
  { id: "Ganesha Stories", label: "Ganesha", emoji: "🐘" },
  { id: "Vishnu Stories", label: "Vishnu", emoji: "🔵" },
  { id: "Shiva Stories", label: "Shiva", emoji: "🕉️" },
  { id: "Krishna Stories", label: "Krishna", emoji: "🎶" },
  { id: "Hanuman Stories", label: "Hanuman", emoji: "🐒" },
  { id: "Stories from Mahabharata", label: "Mahabharata", emoji: "⚔️" },
  { id: "children", label: "For Children", emoji: "👶" },
];

function StoriesPageContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("children") === "true" ? "children" : "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (searchParams.get("children") === "true") {
      setActiveCategory("children");
    }
  }, [searchParams]);

  const filtered = STORIES.filter((s) => {
    const matchCat =
      activeCategory === "all"
        ? true
        : activeCategory === "children"
        ? s.isChildFriendly === true
        : s.category === activeCategory;

    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      (s.tags?.some((t) => t.includes(q)) ?? false);

    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">📖</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hindu Stories & Mythology
          </h1>
          <p className="text-purple-200 text-lg max-w-2xl mx-auto mb-6">
            Ancient tales of gods, heroes, devotees, and sages — with moral lessons and spiritual wisdom for all ages.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stories..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-purple-400/30 text-white placeholder-purple-200/60 focus:outline-none focus:ring-2 focus:ring-purple-400"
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
                  ? "bg-purple-600 text-white shadow-md"
                  : "bg-white border border-purple-200 text-gray-700 hover:border-purple-400 hover:text-purple-600"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📖</div>
            <p className="text-gray-500">No stories found</p>
          </div>
        )}
      </div>
    </div>
  );
}

function StoryCard({ story }: { story: (typeof STORIES)[0] }) {
  const categoryColors: Record<string, string> = {
    "Ganesha Stories": "from-orange-500 to-amber-600",
    "Vishnu Stories": "from-blue-500 to-indigo-600",
    "Shiva Stories": "from-gray-600 to-gray-700",
    "Krishna Stories": "from-blue-600 to-purple-700",
    "Hanuman Stories": "from-red-500 to-orange-600",
    "Stories from Mahabharata": "from-indigo-600 to-blue-700",
  };
  const bg = categoryColors[story.category] || "from-purple-500 to-indigo-600";

  return (
    <Link
      href={`/stories/${story.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`bg-gradient-to-br ${bg} p-8 text-center relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
        <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">
          {story.iconEmoji || "📖"}
        </div>
        <div className="flex justify-center gap-2 mt-2">
          {story.isChildFriendly && (
            <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
              👶 Child-Friendly
            </span>
          )}
        </div>
      </div>
      <div className="p-5">
        <div className="text-xs text-purple-600 font-medium uppercase tracking-wide mb-1">
          {story.category}
        </div>
        <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight group-hover:text-purple-700 transition-colors">
          {story.title}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-3">
          {story.description}
        </p>
        {story.moral && (
          <div className="bg-purple-50 border border-purple-100 rounded-lg p-3">
            <div className="text-xs font-semibold text-purple-700 mb-0.5">Moral</div>
            <p className="text-xs text-gray-600 line-clamp-2">{story.moral}</p>
          </div>
        )}
        {story.sourceScripture && (
          <div className="mt-2 text-xs text-amber-600">
            📚 {story.sourceScripture}
          </div>
        )}
      </div>
    </Link>
  );
}

export default function StoriesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center"><div className="text-4xl animate-pulse">📖</div></div>}>
      <StoriesPageContent />
    </Suspense>
  );
}
