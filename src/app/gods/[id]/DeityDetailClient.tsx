"use client";
import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import { Bookmark, BookmarkCheck } from "lucide-react";
import type { Deity } from "@/types";

export default function DeityDetailClient({ deity }: { deity: Deity }) {
  const { addRecentlyViewed, addBookmark, removeBookmark, isBookmarked } = useStore();
  const bookmarkKey = `deity-${deity.id}`;
  const saved = isBookmarked(bookmarkKey);

  useEffect(() => {
    addRecentlyViewed(`deity-${deity.id}`);
  }, [deity.id, addRecentlyViewed]);

  return (
    <div className="flex items-center gap-3 mt-4 justify-center">
      <button
        onClick={() => saved ? removeBookmark(bookmarkKey) : addBookmark(bookmarkKey)}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-medium text-sm transition-all ${
          saved
            ? "border-orange-500 bg-orange-50 text-orange-700"
            : "border-amber-300 bg-white bg-opacity-10 text-white hover:border-amber-400"
        }`}
      >
        {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
        {saved ? "Bookmarked" : "Bookmark"}
      </button>
    </div>
  );
}
