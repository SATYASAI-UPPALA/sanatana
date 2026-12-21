"use client";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  Lightbulb,
  Compass,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Globe,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { LANGUAGE_OPTIONS } from "@/lib/languages";

interface GitaChapter {
  n: number;
  name: string;
  translit: string;
  translation: string;
  meaning: string;
  count: number;
  summaryEn: string;
  summaryHi: string;
}

interface GitaVerse {
  ch: number;
  v: number;
  sa: string;
  tr: string;
  wm: string;
  en: string;
  hi: string;
  tag: string;
  sit: string;
  ex: string;
}

interface GitaPayload {
  source: string;
  totalChapters: number;
  totalVerses: number;
  chapters: GitaChapter[];
  verses: GitaVerse[];
}

export default function BhagavadGitaExplorer() {
  const { language, bookmarks, addBookmark, removeBookmark } = useStore();
  const [data, setData] = useState<GitaPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState<number>(1); // 0 = All Chapters
  const [activeTag, setActiveTag] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(25);
  const [expandedWords, setExpandedWords] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showBothLangs, setShowBothLangs] = useState(false);

  const langObj = LANGUAGE_OPTIONS.find((l) => l.code === language);

  useEffect(() => {
    let active = true;
    fetch("/data/bhagavad-gita-700.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json: GitaPayload) => {
        if (active) setData(json);
      })
      .catch((err) => {
        if (active) setError(String(err.message || err));
      });
    return () => {
      active = false;
    };
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(activeChapter === 0 ? 25 : 50);
  }, [activeChapter, activeTag, searchQuery]);

  const allTags = useMemo(() => {
    if (!data) return ["All"];
    const set = new Set<string>();
    for (const v of data.verses) set.add(v.tag);
    return ["All", ...Array.from(set).sort()];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.verses.filter((verse) => {
      if (activeChapter !== 0 && verse.ch !== activeChapter && !q) return false;
      if (activeTag !== "All" && verse.tag !== activeTag) return false;
      if (!q) return true;
      const ref = `${verse.ch}.${verse.v}`;
      return (
        ref === q ||
        ref.includes(q) ||
        verse.sa.includes(q) ||
        verse.tr.toLowerCase().includes(q) ||
        verse.en.toLowerCase().includes(q) ||
        verse.hi.includes(q) ||
        verse.wm.toLowerCase().includes(q) ||
        verse.sit.toLowerCase().includes(q) ||
        verse.ex.toLowerCase().includes(q) ||
        verse.tag.toLowerCase().includes(q)
      );
    });
  }, [data, activeChapter, activeTag, searchQuery]);

  const displayed = filtered.slice(0, visibleCount);
  const currentChapterMeta =
    activeChapter > 0 && data ? data.chapters.find((c) => c.n === activeChapter) : null;

  const handleCopy = (verse: GitaVerse) => {
    const key = `${verse.ch}.${verse.v}`;
    const meaning = language === "hi" ? verse.hi : verse.en;
    const text = `Bhagavad Gita ${key}\n${verse.sa}\n${verse.tr}\n\nMeaning: ${meaning}\nWhen to apply: ${verse.sit}\nLife example: ${verse.ex}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    });
  };

  if (error) {
    return (
      <div className="bg-theme-surface border border-red-400/50 rounded-2xl p-8 text-center text-red-500">
        Unable to load the 700 Bhagavad Gita verses ({error}). Please refresh the page.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-theme-surface border border-theme-border rounded-3xl p-14 flex flex-col items-center justify-center gap-3 text-theme-muted">
        <Loader2 className="w-8 h-8 animate-spin text-theme-accent" />
        <p className="text-sm font-medium">Loading all 18 chapters &amp; 701 authentic Bhagavad Gita verses...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-theme-text">
      {/* Header Summary & Search */}
      <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 space-y-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-bg border border-theme-border text-xs font-bold text-theme-accent mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              {data.totalChapters} Chapters · {data.totalVerses} Authentic Verses
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-theme-text">
              Complete Bhagavad Gita Explorer
            </h2>
            <p className="text-xs text-theme-muted mt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-theme-accent-secondary" />
                Active Language: <strong className="text-theme-text">{langObj?.nativeName ?? language.toUpperCase()}</strong>
              </span>
              <span>· Sanskrit preserved untouched + Swami Sivananda (EN) &amp; Swami Tejomayananda (HI)</span>
            </p>
          </div>

          <button
            onClick={() => setShowBothLangs((b) => !b)}
            className="self-start md:self-center px-4 py-2 rounded-xl border border-theme-border bg-theme-bg text-xs font-semibold text-theme-text hover:border-theme-accent transition-colors shrink-0"
          >
            {showBothLangs ? "Single Language View" : "Show Both EN + HI"}
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-theme-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search all 701 verses — e.g. "2.47", "karma", "anger", "stress", "peace", "dharma"...'
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent"
          />
        </div>

        {/* Chapter Selector Pills */}
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted">
            Select Chapter (1–18)
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setActiveChapter(0)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                activeChapter === 0
                  ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                  : "bg-theme-bg border-theme-border text-theme-text hover:border-theme-accent"
              }`}
            >
              All ({data.totalVerses})
            </button>
            {data.chapters.map((c) => (
              <button
                key={c.n}
                onClick={() => {
                  setActiveChapter(c.n);
                  setSearchQuery("");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  activeChapter === c.n
                    ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-sm"
                    : "bg-theme-bg border-theme-border text-theme-text hover:border-theme-accent"
                }`}
                title={`${c.translation} (${c.count} verses)`}
              >
                Ch {c.n} <span className="opacity-70 font-normal">({c.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Life Situation Filter Pills */}
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted">
            Filter by Real-Life Situation
          </div>
          <div className="flex flex-wrap gap-1.5">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                  activeTag === tag
                    ? "bg-theme-accent-secondary text-white border-theme-accent-secondary"
                    : "bg-theme-bg border-theme-border text-theme-muted hover:text-theme-text hover:border-theme-accent"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Chapter Intro Card */}
      {currentChapterMeta && !searchQuery.trim() && (
        <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 space-y-3 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-theme-accent">
                Chapter {currentChapterMeta.n} · {currentChapterMeta.count} Verses
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-theme-text mt-0.5">
                {currentChapterMeta.translation}{" "}
                <span className="text-theme-accent-secondary font-devanagari text-lg notranslate" translate="no">
                  ({currentChapterMeta.name})
                </span>
              </h3>
              <p className="text-xs text-theme-muted italic">{currentChapterMeta.meaning}</p>
            </div>
            <button
              onClick={() => setVisibleCount(currentChapterMeta.count)}
              className="px-4 py-1.5 rounded-full text-xs font-bold bg-theme-bg border border-theme-border text-theme-accent hover:border-theme-accent transition-colors"
            >
              Show All {currentChapterMeta.count} Verses
            </button>
          </div>
          <p className="text-sm text-theme-muted leading-relaxed">
            {language === "hi" ? currentChapterMeta.summaryHi : currentChapterMeta.summaryEn}
          </p>
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-theme-muted px-1">
        <span>
          Showing <strong className="text-theme-text">{displayed.length}</strong> of{" "}
          <strong className="text-theme-text">{filtered.length}</strong> matching verses
        </span>
        {filtered.length > visibleCount && (
          <button
            onClick={() => setVisibleCount(filtered.length)}
            className="font-semibold text-theme-accent hover:underline"
          >
            Load all {filtered.length}
          </button>
        )}
      </div>

      {/* Verses List */}
      {displayed.length === 0 ? (
        <div className="bg-theme-surface border border-theme-border rounded-2xl p-12 text-center text-theme-muted">
          No verses matched your filter. Try clearing the search or choosing &quot;All&quot;.
        </div>
      ) : (
        <div className="space-y-5">
          {displayed.map((verse) => {
            const key = `${verse.ch}.${verse.v}`;
            const bookmarkKey = `gita-${key}`;
            const isSaved = bookmarks.includes(bookmarkKey);
            const wordsOpen = !!expandedWords[key];

            return (
              <article
                key={key}
                id={`verse-${verse.ch}-${verse.v}`}
                className="bg-theme-surface border border-theme-border rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm hover:border-theme-accent transition-colors"
              >
                {/* Verse Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-theme-border">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-theme-accent text-theme-accent-text text-xs font-bold">
                      Chapter {verse.ch}, Verse {verse.v}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-theme-bg border border-theme-border text-[11px] font-semibold text-theme-accent-secondary">
                      {verse.tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopy(verse)}
                      className="p-2 rounded-lg bg-theme-bg border border-theme-border text-theme-muted hover:text-theme-accent transition-colors"
                      title="Copy verse, meaning & life example"
                    >
                      {copiedKey === key ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() =>
                        isSaved ? removeBookmark(bookmarkKey) : addBookmark(bookmarkKey)
                      }
                      className="p-2 rounded-lg bg-theme-bg border border-theme-border text-theme-muted hover:text-theme-accent transition-colors"
                      title={isSaved ? "Remove bookmark" : "Bookmark verse"}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 text-theme-accent" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Sacred Sanskrit Shloka (always preserved accurately) */}
                <div
                  className="notranslate bg-theme-bg border-l-4 border-theme-accent rounded-r-xl p-4 text-center space-y-2"
                  translate="no"
                >
                  <p className="text-lg sm:text-xl font-bold text-theme-text leading-[1.8] whitespace-pre-line font-devanagari">
                    {verse.sa}
                  </p>
                  <p className="text-xs sm:text-sm text-theme-muted italic leading-relaxed whitespace-pre-line">
                    {verse.tr}
                  </p>
                </div>

                {/* Meaning in selected language */}
                <div className="space-y-2.5">
                  {language === "hi" ? (
                    <>
                      <div className="notranslate" translate="no">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-theme-accent mb-1">
                          अर्थ (Swami Tejomayananda)
                        </div>
                        <p className="text-sm sm:text-base text-theme-text leading-relaxed font-devanagari">
                          {verse.hi}
                        </p>
                      </div>
                      {showBothLangs && (
                        <div className="pt-2 border-t border-theme-border/60">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted mb-1">
                            English (Swami Sivananda)
                          </div>
                          <p className="text-sm text-theme-muted leading-relaxed">{verse.en}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-theme-accent mb-1">
                          Meaning
                        </div>
                        <p className="text-sm sm:text-base text-theme-text leading-relaxed">
                          {verse.en}
                        </p>
                      </div>
                      {showBothLangs && (
                        <div className="notranslate pt-2 border-t border-theme-border/60" translate="no">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted mb-1">
                            हिन्दी अर्थ (Swami Tejomayananda)
                          </div>
                          <p className="text-sm text-theme-muted leading-relaxed font-devanagari">
                            {verse.hi}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Real-Life Situation & Application Example */}
                <div className="bg-theme-bg border border-theme-border rounded-xl p-4 space-y-2.5">
                  <div className="flex items-start gap-2 text-xs sm:text-sm">
                    <Compass className="w-4 h-4 text-theme-accent-secondary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-theme-accent-secondary">
                        When to Apply (Situation):{" "}
                      </span>
                      <span className="text-theme-text leading-relaxed">{verse.sit}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-xs sm:text-sm">
                    <Lightbulb className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-theme-accent">
                        Life Example (How to Apply):{" "}
                      </span>
                      <span className="text-theme-text leading-relaxed">{verse.ex}</span>
                    </div>
                  </div>
                </div>

                {/* Toggleable Word-by-Word Sanskrit Meaning */}
                {verse.wm && (
                  <div>
                    <button
                      onClick={() =>
                        setExpandedWords((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-theme-muted hover:text-theme-accent transition-colors"
                    >
                      {wordsOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      {wordsOpen ? "Hide Word-by-Word Meaning" : "Show Word-by-Word Meaning"}
                    </button>
                    {wordsOpen && (
                      <p className="mt-2 text-xs text-theme-muted leading-relaxed bg-theme-bg/70 border border-theme-border rounded-xl p-3">
                        {verse.wm}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Load More / Chapter Navigation */}
      <div className="flex flex-col items-center gap-4 pt-2">
        {filtered.length > visibleCount && (
          <button
            onClick={() => setVisibleCount((c) => c + 30)}
            className="px-6 py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm"
          >
            Load More Verses ({filtered.length - visibleCount} remaining)
          </button>
        )}

        {activeChapter > 0 && !searchQuery.trim() && (
          <div className="w-full flex items-center justify-between pt-4 border-t border-theme-border">
            <button
              disabled={activeChapter <= 1}
              onClick={() => {
                setActiveChapter((c) => Math.max(1, c - 1));
                window.scrollTo({ top: 320, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-theme-surface border border-theme-border text-sm font-semibold text-theme-text hover:border-theme-accent disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> Chapter {Math.max(1, activeChapter - 1)}
            </button>
            <span className="text-xs text-theme-muted font-semibold">
              Chapter {activeChapter} / 18
            </span>
            <button
              disabled={activeChapter >= 18}
              onClick={() => {
                setActiveChapter((c) => Math.min(18, c + 1));
                window.scrollTo({ top: 320, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-theme-surface border border-theme-border text-sm font-semibold text-theme-text hover:border-theme-accent disabled:opacity-40"
            >
              Chapter {Math.min(18, activeChapter + 1)} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
