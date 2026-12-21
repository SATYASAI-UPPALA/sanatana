"use client";
import { useEffect, useState } from "react";
import { useStore, type BookmarkType } from "@/store/useStore";
import { Bookmark, BookmarkCheck } from "lucide-react";

export default function BookmarkButton({
  type,
  id,
  label,
}: {
  type: BookmarkType;
  id: string;
  label?: string;
}) {
  const { addRecentlyViewed, addBookmark, removeBookmark, isBookmarked } = useStore();
  const [mounted, setMounted] = useState(false);
  const bookmarkKey = `${type}-${id}`;

  useEffect(() => {
    setMounted(true);
    addRecentlyViewed(bookmarkKey);
  }, [bookmarkKey, addRecentlyViewed]);

  const saved = mounted ? isBookmarked(bookmarkKey) : false;

  return (
    <button
      onClick={() => (saved ? removeBookmark(bookmarkKey) : addBookmark(bookmarkKey))}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-medium text-sm transition-all ${
        saved
          ? "border-orange-500 bg-orange-50 text-orange-700"
          : "border-amber-300 bg-white/10 text-white hover:border-amber-400 hover:bg-white/20"
      }`}
    >
      {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
      {saved ? "Bookmarked" : label ?? "Bookmark"}
    </button>
  );
}
