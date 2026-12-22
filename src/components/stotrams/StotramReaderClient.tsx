"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  ExternalLink,
  Minus,
  Pause,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Share2,
  SunMedium,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  STOTRAM_CATEGORIES,
  STOTRAM_DEITIES,
  pickLocalized,
  type StotramEntry,
} from "@/types/stotram";

type ScriptMode = "te" | "hi" | "en";

interface Props {
  entry: StotramEntry;
  related: Pick<StotramEntry, "slug" | "title" | "deity" | "category" | "totalCount">[];
}

function defaultScriptForLang(lang: string): ScriptMode {
  if (lang === "te") return "te";
  if (lang === "hi" || lang === "sa" || lang === "mr") return "hi";
  return "en";
}

function ringSoftBell() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.9);
  } catch {
    // ignore audio errors
  }
}

export default function StotramReaderClient({ entry, related }: Props) {
  const { language } = useStore();
  const isTe = language === "te";
  const isHi = language === "hi" || language === "sa";

  const [script, setScript] = useState<ScriptMode>(() => defaultScriptForLang(language));
  const [fontSize, setFontSize] = useState<number>(22);
  const [showMeaning, setShowMeaning] = useState<boolean>(true);
  const [showDualEn, setShowDualEn] = useState<boolean>(true);

  // Interactive verse / 108-name tracker
  const [activeIndex, setActiveIndex] = useState<number>(0); // 0-based index
  const [completed, setCompleted] = useState<boolean>(false);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [autoIntervalMs, setAutoIntervalMs] = useState<number>(4000);

  // Screen Wake Lock API state
  const [wakeLockActive, setWakeLockActive] = useState<boolean>(false);
  const [wakeLockSupported, setWakeLockSupported] = useState<boolean>(true);
  const [wakeLockNotice, setWakeLockNotice] = useState<string | null>(null);
  const wakeLockRef = useRef<{ release: () => Promise<void>; addEventListener?: (e: string, fn: () => void) => void } | null>(null);
  const verseRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Sync script when global language selector changes
  useEffect(() => {
    setScript(defaultScriptForLang(language));
  }, [language]);

  // Check Wake Lock availability
  useEffect(() => {
    if (typeof navigator === "undefined" || !("wakeLock" in navigator)) {
      setWakeLockSupported(false);
    }
    return () => {
      wakeLockRef.current?.release().catch(() => {});
    };
  }, []);

  const toggleWakeLock = async () => {
    setWakeLockNotice(null);
    if (!("wakeLock" in navigator)) {
      setWakeLockNotice("Screen Wake Lock is not supported on this browser.");
      return;
    }
    try {
      if (wakeLockActive && wakeLockRef.current) {
        await wakeLockRef.current.release();
        wakeLockRef.current = null;
        setWakeLockActive(false);
        return;
      }
      const navWithWL = navigator as Navigator & {
        wakeLock: {
          request: (type: "screen") => Promise<{
            release: () => Promise<void>;
            addEventListener: (e: string, fn: () => void) => void;
          }>;
        };
      };
      const sentinel = await navWithWL.wakeLock.request("screen");
      sentinel.addEventListener("release", () => {
        setWakeLockActive(false);
        wakeLockRef.current = null;
      });
      wakeLockRef.current = sentinel;
      setWakeLockActive(true);
    } catch {
      setWakeLockNotice("Could not enable Wake Lock (requires HTTPS or active tab).");
      setWakeLockActive(false);
    }
  };

  // Re-acquire Wake Lock when returning to tab if previously active
  useEffect(() => {
    const onVis = async () => {
      if (document.visibilityState === "visible" && wakeLockActive && !wakeLockRef.current) {
        try {
          const navWithWL = navigator as Navigator & {
            wakeLock: { request: (type: "screen") => Promise<{ release: () => Promise<void>; addEventListener: (e: string, fn: () => void) => void }> };
          };
          const sentinel = await navWithWL.wakeLock.request("screen");
          sentinel.addEventListener("release", () => {
            setWakeLockActive(false);
            wakeLockRef.current = null;
          });
          wakeLockRef.current = sentinel;
        } catch {
          setWakeLockActive(false);
        }
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [wakeLockActive]);

  const scrollToVerse = useCallback((idx: number) => {
    const el = verseRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const advance = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev >= entry.verses.length - 1) {
        setCompleted(true);
        setAutoPlay(false);
        ringSoftBell();
        return prev;
      }
      const next = prev + 1;
      setCompleted(false);
      requestAnimationFrame(() => scrollToVerse(next));
      return next;
    });
  }, [entry.verses.length, scrollToVerse]);

  const goPrev = useCallback(() => {
    setCompleted(false);
    setActiveIndex((prev) => {
      const next = Math.max(0, prev - 1);
      requestAnimationFrame(() => scrollToVerse(next));
      return next;
    });
  }, [scrollToVerse]);

  const resetProgress = () => {
    setAutoPlay(false);
    setCompleted(false);
    setActiveIndex(0);
    requestAnimationFrame(() => scrollToVerse(0));
  };

  // Auto-advance timer
  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(advance, autoIntervalMs);
    return () => window.clearInterval(id);
  }, [autoPlay, autoIntervalMs, advance]);

  // Spacebar / Arrow keys shortcut for effortless chanting
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space" || e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        advance();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, goPrev]);

  const deityMeta = STOTRAM_DEITIES.find((d) => d.id === entry.deity);
  const catMeta = STOTRAM_CATEGORIES.find((c) => c.id === entry.category);
  const isAshtottaram = entry.category === "ashtottaram";
  const total = entry.verses.length;
  const currentNum = activeIndex + 1;
  const pct = completed ? 100 : Math.round((currentNum / total) * 100);

  const shareText = `${pickLocalized(entry.title, language)} (${total} ${
    isAshtottaram ? "Names" : "Verses"
  })\n${pickLocalized(entry.subtitle, language)}\n\nRead & chant on Sanatana Heritage:\n${
    typeof window !== "undefined" ? window.location.href : ""
  }`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300 pb-28">
      {/* Header Banner */}
      <div
        className="py-10 md:py-12 px-4 print:bg-white print:text-black print:py-4"
        style={{
          background: "linear-gradient(135deg, #2B1D14 0%, #6D230E 55%, #171F38 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto space-y-4">
          <Link
            href="/stotrams"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 hover:text-white print:hidden"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isTe ? "స్తోత్ర గ్రంథాలయానికి తిరిగి" : isHi ? "पुस्तकालय पर लौटें" : "Back to Stotrams Library"}
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-amber-100 font-semibold print:border-gray-400 print:text-black">
              {deityMeta?.emoji} {pickLocalized(entry.deityName, language)}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-amber-100 font-semibold print:border-gray-400 print:text-black">
              {catMeta ? pickLocalized(catMeta.label, language) : entry.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-amber-200 inline-flex items-center gap-1 print:text-black">
              <Calendar className="w-3.5 h-3.5" />
              {pickLocalized(entry.recommended_day_label, language)}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-amber-200 inline-flex items-center gap-1 print:text-black">
              <Clock className="w-3.5 h-3.5" />~{entry.estimatedMinutes} min
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-white leading-[1.35] print:text-black">
            {pickLocalized(entry.title, language)}
          </h1>
          {entry.subtitle && (
            <p className="text-amber-200 text-sm md:text-base print:text-gray-700">
              {pickLocalized(entry.subtitle, language)}
            </p>
          )}
          {entry.composer && (
            <p className="text-xs text-amber-100/80 print:text-gray-600">
              {isTe ? "రచన: " : isHi ? "रचयिता: " : "Composer: "}
              {pickLocalized(entry.composer, language)}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Sticky Reader Controls Toolbar */}
        <div className="sticky top-[104px] z-30 bg-theme-surface/95 backdrop-blur border border-theme-border rounded-2xl p-3 shadow-md space-y-2.5 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Script selector */}
            <div className="inline-flex rounded-xl bg-theme-bg border border-theme-border p-1 gap-0.5">
              {(
                [
                  { id: "te", label: "తెలుగు" },
                  { id: "hi", label: "देवनागरी" },
                  { id: "en", label: "IAST" },
                ] as { id: ScriptMode; label: string }[]
              ).map((s) => (
                <button
                  key={s.id}
                  onClick={() => setScript(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    script === s.id
                      ? "bg-theme-accent text-theme-accent-text"
                      : "text-theme-muted hover:text-theme-text"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Font size, Meaning, Wake Lock, Share, Print */}
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center rounded-xl bg-theme-bg border border-theme-border">
                <button
                  onClick={() => setFontSize((v) => Math.max(15, v - 2))}
                  title="Decrease font size"
                  className="px-2.5 py-1.5 text-theme-text hover:text-theme-accent font-bold text-xs inline-flex items-center gap-0.5"
                >
                  <Minus className="w-3 h-3" /> A
                </button>
                <span className="text-[11px] font-semibold text-theme-muted px-1 tabular-nums">
                  {fontSize}
                </span>
                <button
                  onClick={() => setFontSize((v) => Math.min(34, v + 2))}
                  title="Increase font size"
                  className="px-2.5 py-1.5 text-theme-text hover:text-theme-accent font-bold text-xs inline-flex items-center gap-0.5"
                >
                  A <Plus className="w-3 h-3" />
                </button>
              </div>

              <button
                onClick={() => setShowMeaning((v) => !v)}
                className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 ${
                  showMeaning
                    ? "bg-theme-accent-secondary/15 border-theme-accent-secondary text-theme-text"
                    : "bg-theme-bg border-theme-border text-theme-muted"
                }`}
                title="Toggle verse meanings"
              >
                {showMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Meaning</span>
              </button>

              {script !== "en" && (
                <button
                  onClick={() => setShowDualEn((v) => !v)}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold ${
                    showDualEn
                      ? "bg-theme-accent/10 border-theme-accent text-theme-accent"
                      : "bg-theme-bg border-theme-border text-theme-muted"
                  }`}
                  title="Show IAST transliteration below"
                >
                  +IAST
                </button>
              )}

              <button
                onClick={toggleWakeLock}
                className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                  wakeLockActive
                    ? "bg-amber-500 text-stone-950 border-amber-500"
                    : "bg-theme-bg border-theme-border text-theme-text hover:border-theme-accent"
                }`}
                title={
                  wakeLockSupported
                    ? "Prevent phone screen from sleeping while chanting"
                    : "Wake Lock unavailable in this browser"
                }
              >
                <SunMedium className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {wakeLockActive ? "Awake ON" : "Keep Awake"}
                </span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-xl border border-green-600/40 bg-green-600/10 text-green-700 dark:text-green-300 text-xs font-semibold inline-flex items-center gap-1 hover:bg-green-600/20"
                title="Share on WhatsApp"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>

              <button
                onClick={() => window.print()}
                className="px-2.5 py-1.5 rounded-xl border border-theme-border bg-theme-bg text-theme-text text-xs font-semibold inline-flex items-center gap-1 hover:border-theme-accent"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print</span>
              </button>
            </div>
          </div>

          {wakeLockNotice && (
            <p className="text-[11px] text-amber-600 dark:text-amber-300">{wakeLockNotice}</p>
          )}

          {/* Compact Progress Bar */}
          <div className="flex items-center gap-3 text-xs">
            <span className="font-bold text-theme-accent tabular-nums shrink-0">
              {completed ? `${total} / ${total} ✓` : `${currentNum} / ${total}`}
            </span>
            <div className="flex-1 h-2 rounded-full bg-theme-bg overflow-hidden border border-theme-border">
              <div
                className="h-full transition-all duration-300 rounded-full"
                style={{
                  width: `${pct}%`,
                  background: "linear-gradient(90deg, var(--accent), var(--accent-secondary))",
                }}
              />
            </div>
            <span className="text-[11px] text-theme-muted tabular-nums shrink-0">{pct}%</span>
          </div>
        </div>

        {/* Significance / Phala Sruti Summary */}
        <div className="bg-theme-surface border border-theme-border rounded-2xl p-5 space-y-1.5 stotram-verse-card">
          <div className="text-xs font-bold uppercase tracking-wider text-theme-accent-secondary flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            {isTe ? "ఫలశృతి & విశిష్టత" : isHi ? "महत्व एवं फलश्रुति" : "Significance & Phala Sruti"}
          </div>
          <p className="text-sm text-theme-muted leading-relaxed">
            {pickLocalized(entry.significance, language)}
          </p>
        </div>

        {/* Completion Banner */}
        {completed && (
          <div className="bg-green-500/10 border-2 border-green-500/40 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0" />
              <div>
                <h2 className="font-bold text-theme-text">
                  {isAshtottaram
                    ? "108 Sacred Names Completed! 🙏"
                    : "Parayana Completed! 🙏"}
                </h2>
                <p className="text-xs text-theme-muted">
                  Om Shanti Shanti Shantih — May grace, peace, and auspiciousness abide with you.
                </p>
              </div>
            </div>
            <button
              onClick={resetProgress}
              className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-bold hover:opacity-90 shrink-0"
            >
              Chant Again
            </button>
          </div>
        )}

        {/* Verses / 108 Names List */}
        <div className={isAshtottaram ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-4"}>
          {entry.verses.map((verse, idx) => {
            const isActive = idx === activeIndex;
            const isDone = completed || idx < activeIndex;
            const primaryText =
              verse.text[script] || verse.text.te || verse.text.hi || verse.text.sa || verse.text.en;
            const meaningText = verse.meaning
              ? pickLocalized(verse.meaning, language)
              : "";

            return (
              <div
                key={verse.index}
                ref={(el) => {
                  verseRefs.current[idx] = el;
                }}
                onClick={() => {
                  setActiveIndex(idx);
                  setCompleted(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setActiveIndex(idx);
                    setCompleted(false);
                  }
                }}
                className={`stotram-verse-card rounded-2xl p-5 border-2 transition-all cursor-pointer select-text ${
                  isActive
                    ? "bg-theme-surface border-theme-accent shadow-md ring-2 ring-theme-accent/20"
                    : isDone
                    ? "bg-theme-surface/60 border-theme-accent-secondary/40 opacity-90"
                    : "bg-theme-surface border-theme-border hover:border-theme-accent/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                      isActive
                        ? "bg-theme-accent text-theme-accent-text"
                        : isDone
                        ? "bg-theme-accent-secondary/20 text-theme-text"
                        : "bg-theme-bg text-theme-muted border border-theme-border"
                    }`}
                  >
                    {verse.label ? pickLocalized(verse.label, language) : `#${verse.index}`}
                  </span>
                  {isDone && !isActive && (
                    <span className="text-[11px] text-green-600 font-semibold print:hidden">✓</span>
                  )}
                  {isActive && (
                    <span className="text-[11px] font-bold text-theme-accent uppercase tracking-wide print:hidden">
                      Active
                    </span>
                  )}
                </div>

                <p
                  className="font-serif font-semibold text-theme-text whitespace-pre-line leading-[1.75]"
                  style={{ fontSize: `${isAshtottaram ? Math.max(16, fontSize - 2) : fontSize}px` }}
                >
                  {primaryText}
                </p>

                {showDualEn && script !== "en" && verse.text.en && (
                  <p className="text-xs md:text-sm text-theme-accent-secondary italic mt-2 whitespace-pre-line leading-relaxed">
                    {verse.text.en}
                  </p>
                )}

                {showMeaning && meaningText && (
                  <p className="text-xs md:text-sm text-theme-muted mt-3 pt-2.5 border-t border-theme-border/60 leading-relaxed">
                    {meaningText}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Source Attribution */}
        <div className="bg-theme-surface border border-theme-border rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-theme-muted">
          <div>
            <strong className="text-theme-text">Source:</strong> {entry.source.name} ({entry.source.license})
          </div>
          <a
            href={entry.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-theme-accent font-semibold hover:underline"
          >
            View Source <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Related Stotrams */}
        {related.length > 0 && (
          <div className="space-y-3 pt-4 print:hidden">
            <h2 className="text-lg font-bold text-theme-text">
              {isTe ? "మరిన్ని పవిత్ర స్తోత్రాలు" : "More Sacred Stotrams & Chalisas"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {related.map((r) => {
                const dm = STOTRAM_DEITIES.find((d) => d.id === r.deity);
                return (
                  <Link
                    key={r.slug}
                    href={`/stotrams/${r.slug}`}
                    className="p-4 rounded-2xl bg-theme-surface border border-theme-border hover:border-theme-accent flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{dm?.emoji ?? "🕉️"}</span>
                      <div>
                        <div className="font-bold text-sm text-theme-text">
                          {pickLocalized(r.title, language)}
                        </div>
                        <div className="text-[11px] text-theme-muted">
                          {r.category} · {r.totalCount} {r.category === "ashtottaram" ? "Names" : "Verses"}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-theme-accent shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Floating Chanting Tracker Bar (Mobile-Friendly 108-Name / Verse Counter) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-theme-surface/95 backdrop-blur border-t border-theme-border shadow-2xl print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={goPrev}
              disabled={activeIndex === 0}
              className="p-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-text disabled:opacity-40 hover:border-theme-accent"
              aria-label="Previous verse"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={resetProgress}
              className="p-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-muted hover:text-theme-accent hover:border-theme-accent"
              title="Reset counter"
              aria-label="Reset counter"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={advance}
            className="flex-1 max-w-xs py-2.5 px-5 rounded-2xl bg-theme-accent text-theme-accent-text font-bold text-sm shadow-md hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span className="tabular-nums">
              {completed ? `${total} / ${total}` : `${currentNum} / ${total}`}
            </span>
            <span>·</span>
            <span>
              {activeIndex === total - 1
                ? isAshtottaram
                  ? "Finish 108"
                  : "Finish"
                : isTe
                ? "తదుపరి (Tap)"
                : "Next (Tap)"}
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setAutoPlay((v) => !v)}
              className={`px-3 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                autoPlay
                  ? "bg-amber-500 text-stone-950 border-amber-500"
                  : "bg-theme-bg border-theme-border text-theme-text hover:border-theme-accent"
              }`}
              title="Auto-advance verses while chanting"
            >
              {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="hidden sm:inline">{autoPlay ? "Pause" : "Auto"}</span>
            </button>
            <select
              value={autoIntervalMs}
              onChange={(e) => setAutoIntervalMs(Number(e.target.value))}
              aria-label="Auto advance speed"
              className="hidden sm:block px-2 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-[11px] font-semibold text-theme-text"
            >
              <option value={2500}>2.5s</option>
              <option value={4000}>4s</option>
              <option value={6000}>6s</option>
              <option value={8000}>8s</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
