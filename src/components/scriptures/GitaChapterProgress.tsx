"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { Check, Copy } from "lucide-react";

export function GitaProgressBanner({ totalChapters }: { totalChapters: number }) {
  const { completedGitaChapters } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const doneCount = mounted ? completedGitaChapters.length : 0;
  const pct = Math.round((doneCount / totalChapters) * 100);

  return (
    <div className="mb-8 bg-white border border-emerald-200 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-4 mb-2 flex-wrap">
        <div className="text-sm font-bold text-gray-900">
          Your Bhagavad Gita Reading Progress
        </div>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
          {doneCount}/{totalChapters} chapters ({pct}%)
        </span>
      </div>
      <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function GitaChapterToggle({ chapterNumber }: { chapterNumber: number }) {
  const { completedGitaChapters, toggleGitaChapter } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const done = mounted && completedGitaChapters.includes(chapterNumber);

  return (
    <button
      onClick={() => toggleGitaChapter(chapterNumber)}
      className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
        done
          ? "bg-emerald-600 text-white border-emerald-600"
          : "bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50"
      }`}
    >
      <Check className="w-3.5 h-3.5" />
      {done ? "Read" : "Mark Read"}
    </button>
  );
}

export function CopyVerseButton({
  sanskrit,
  transliteration,
  englishMeaning,
  reference,
}: {
  sanskrit: string;
  transliteration: string;
  englishMeaning: string;
  reference: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${sanskrit}\n\n${transliteration}\n\n"${englishMeaning}"\n— ${reference} (SANATANA)`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 text-xs text-amber-700 hover:text-orange-600 transition-colors"
      title="Copy verse"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
