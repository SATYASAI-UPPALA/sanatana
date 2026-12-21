"use client";
import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import { Bookmark, BookmarkCheck } from "lucide-react";

export default function FestivalDetailClient({ id, name }: { id: string; name: string }) {
  const { addRecentlyViewed, addBookmark, removeBookmark, isBookmarked } = useStore();
  const bookmarkKey = `festival-${id}`;
  const saved = isBookmarked(bookmarkKey);

  useEffect(() => {
    addRecentlyViewed(`festival-${id}`);
  }, [id, addRecentlyViewed]);

  return (
    <button
      onClick={() => saved ? removeBookmark(bookmarkKey) : addBookmark(bookmarkKey)}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border-2 font-medium text-sm transition-all mt-4 mx-auto ${
        saved
          ? "border-amber-400 bg-amber-500/25 text-amber-100"
          : "border-amber-300/60 bg-black/30 backdrop-blur-sm text-white hover:border-amber-300 hover:bg-black/45"
      }`}
    >
      {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
      {saved ? "Bookmarked" : `Bookmark ${name}`}
    </button>
  );
}
