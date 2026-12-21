"use client";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { LANGUAGE_OPTIONS } from "@/lib/languages";
import type { Language } from "@/types";

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

export const SPEECH_LOCALES: Record<Language, string> = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  kn: "kn-IN",
  ml: "ml-IN",
  mr: "mr-IN",
  gu: "gu-IN",
  bn: "bn-IN",
  sa: "hi-IN",
};

export interface NarrationSection {
  label: string;
  text: string;
}

interface WordToken {
  text: string;
  start: number;
  end: number;
}

interface VoiceNarrationBarProps {
  title: string;
  sections?: NarrationSection[];
  /** Optional CSS selector scoping live DOM reading when a non-English language is active */
  contentSelector?: string;
  headingLabel?: string;
  compact?: boolean;
}

function cleanText(text: string): string {
  return text
    .replace(/^[-•✦✓✗]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeWords(text: string): WordToken[] {
  const tokens: WordToken[] = [];
  const regex = /\S+/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    tokens.push({
      text: match[0],
      start: match.index,
      end: match.index + match[0].length,
    });
  }
  return tokens;
}

function findTokenAtChar(tokens: WordToken[], charIndex: number): number {
  if (tokens.length === 0) return -1;
  for (let i = 0; i < tokens.length; i++) {
    if (charIndex < tokens[i].end) return i;
  }
  return tokens.length - 1;
}

export function rankVoiceForLanguage(voice: SpeechSynthesisVoice, lang: Language): number {
  const vLang = voice.lang.toLowerCase();
  const target = SPEECH_LOCALES[lang].toLowerCase();
  const baseCode = target.split("-")[0];

  if (vLang === target) return 0;
  if (vLang.startsWith(`${baseCode}-`)) return 1;
  if (vLang === baseCode) return 2;
  if (lang === "en" && vLang.startsWith("en-")) return 3;
  if (lang === "sa" && (vLang.startsWith("sa") || vLang.startsWith("hi") || vLang.startsWith("mr"))) return 2;
  if (vLang.includes("-in")) return 4;
  return 5;
}

export function doesVoiceMatchLanguage(voice: SpeechSynthesisVoice, lang: Language): boolean {
  const vLang = voice.lang.toLowerCase();
  if (lang === "sa") {
    return vLang.startsWith("sa") || vLang.startsWith("hi") || vLang.startsWith("mr");
  }
  const baseCode = SPEECH_LOCALES[lang].split("-")[0].toLowerCase();
  return vLang === baseCode || vLang.startsWith(`${baseCode}-`);
}

function extractSectionsFromDOM(selector: string): NarrationSection[] {
  if (typeof document === "undefined") return [];
  const root = document.querySelector<HTMLElement>(selector);
  if (!root) return [];

  const blocks = Array.from(
    root.querySelectorAll<HTMLElement>("h2, h3, p, li")
  ).filter((el) => {
    if (el.closest(".notranslate")) return false;
    const text = cleanText(el.innerText || el.textContent || "");
    return text.length >= 4;
  });

  const grouped: NarrationSection[] = [];
  let currentLabel = "Overview";
  let buffer: string[] = [];

  const flush = () => {
    if (buffer.length > 0) {
      grouped.push({
        label: currentLabel,
        text: buffer.join(". "),
      });
      buffer = [];
    }
  };

  for (const el of blocks) {
    const tag = el.tagName.toLowerCase();
    const text = cleanText(el.innerText || el.textContent || "");
    if (!text) continue;

    if (tag === "h2" || tag === "h3") {
      flush();
      currentLabel = text;
    } else {
      // Split huge groups so chunks stay comfortable & Spotify stage stays readable
      const currentLen = buffer.reduce((acc, s) => acc + s.length, 0);
      if (currentLen > 380) flush();
      buffer.push(text);
    }
  }
  flush();
  return grouped;
}

export default function VoiceNarrationBar({
  title,
  sections = [],
  contentSelector,
  headingLabel = "Listen with Live Word Highlight",
  compact = false,
}: VoiceNarrationBarProps) {
  const { language } = useStore();
  const [mounted, setMounted] = useState(false);
  const [supported, setSupported] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");
  const [rate, setRate] = useState(1);
  const [status, setStatus] = useState<"idle" | "playing" | "paused">("idle");
  const [activeQueue, setActiveQueue] = useState<NarrationSection[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeTokens, setActiveTokens] = useState<WordToken[]>([]);
  const [activeWordIdx, setActiveWordIdx] = useState<number>(-1);
  const [focusMode, setFocusMode] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const sessionRef = useRef(0);
  const startTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gotBoundaryRef = useRef(false);
  const activeWordElRef = useRef<HTMLButtonElement | null>(null);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const activeLang: Language = mounted ? language : "en";
  const activeLangMeta = useMemo(
    () => LANGUAGE_OPTIONS.find((opt) => opt.code === activeLang) ?? LANGUAGE_OPTIONS[0],
    [activeLang]
  );

  const sortedVoices = useMemo(() => {
    return [...voices].sort((a, b) => {
      const diff =
        rankVoiceForLanguage(a, activeLang) - rankVoiceForLanguage(b, activeLang);
      return diff !== 0 ? diff : a.name.localeCompare(b.name);
    });
  }, [voices, activeLang]);

  const hasNativeVoice = useMemo(
    () => sortedVoices.some((v) => doesVoiceMatchLanguage(v, activeLang)),
    [sortedVoices, activeLang]
  );

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    sessionRef.current += 1;
    if (startTimerRef.current) {
      clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }
    clearFallbackTimer();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
    setActiveIndex(null);
    setActiveTokens([]);
    setActiveWordIdx(-1);
  }, [clearFallbackTimer]);

  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    const handleBeforeUnload = () => window.speechSynthesis.cancel();
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.removeEventListener("beforeunload", handleBeforeUnload);
      stopSpeech();
    };
  }, [stopSpeech]);

  useEffect(() => {
    if (focusMode && activeWordElRef.current) {
      activeWordElRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeWordIdx, focusMode]);

  useEffect(() => {
    stopSpeech();
    setErrorMsg(null);
    if (sortedVoices.length > 0) {
      const bestMatch = sortedVoices.find((v) => doesVoiceMatchLanguage(v, activeLang));
      setSelectedVoiceURI(bestMatch?.voiceURI ?? "");
    } else {
      setSelectedVoiceURI("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLang, voices.length]);

  const buildQueue = useCallback((): NarrationSection[] => {
    // Prefer live DOM text when a contentSelector is provided & page may be translated
    if (contentSelector && (activeLang !== "en" || sections.length === 0)) {
      const domSections = extractSectionsFromDOM(contentSelector);
      if (domSections.length > 0) return domSections;
    }
    if (sections.length > 0) {
      return sections
        .map((s) => ({ label: s.label, text: cleanText(s.text) }))
        .filter((s) => s.text.length > 0);
    }
    if (contentSelector) {
      return extractSectionsFromDOM(contentSelector);
    }
    return [];
  }, [activeLang, contentSelector, sections]);

  const startEstimatedHighlighter = useCallback(
    (tokens: WordToken[], startWord: number, mySession: number, playbackRate: number) => {
      clearFallbackTimer();
      let current = startWord;
      const msPerWord = Math.max(170, Math.round(375 / Math.max(0.5, playbackRate)));

      fallbackTimerRef.current = setInterval(() => {
        if (sessionRef.current !== mySession || gotBoundaryRef.current) {
          clearFallbackTimer();
          return;
        }
        if (current + 1 < tokens.length) {
          current += 1;
          setActiveWordIdx(current);
        } else {
          clearFallbackTimer();
        }
      }, msPerWord);
    },
    [clearFallbackTimer]
  );

  const speakQueueFrom = useCallback(
    (queue: NarrationSection[], startIdx: number, announceTitle = false, startWord = 0) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (queue.length === 0) return;

      const clamped = Math.max(0, Math.min(startIdx, queue.length - 1));
      const mySession = sessionRef.current + 1;
      sessionRef.current = mySession;
      setErrorMsg(null);
      setActiveQueue(queue);

      if (startTimerRef.current) clearTimeout(startTimerRef.current);
      clearFallbackTimer();
      window.speechSynthesis.cancel();

      const chosenVoice = selectedVoiceURI
        ? sortedVoices.find((v) => v.voiceURI === selectedVoiceURI)
        : undefined;
      const targetLocale = SPEECH_LOCALES[activeLang] ?? "en-IN";

      const speakStep = (idx: number, prefixTitle: boolean, wordOffset: number) => {
        if (sessionRef.current !== mySession) return;
        if (idx >= queue.length) {
          clearFallbackTimer();
          setStatus("idle");
          setActiveIndex(null);
          setActiveTokens([]);
          setActiveWordIdx(-1);
          return;
        }

        const sec = queue[idx];
        const fullDisplayText = prefixTitle
          ? `${title}. ${sec.text}`
          : sec.text;
        const displayTokens = tokenizeWords(fullDisplayText);
        if (displayTokens.length === 0) {
          speakStep(idx + 1, false, 0);
          return;
        }

        const safeWordOffset = Math.max(
          0,
          Math.min(wordOffset, Math.max(0, displayTokens.length - 1))
        );
        const charStartOffset = displayTokens[safeWordOffset]?.start ?? 0;
        const spokenText =
          safeWordOffset > 0
            ? fullDisplayText.slice(charStartOffset)
            : fullDisplayText;

        const utterance = new SpeechSynthesisUtterance(spokenText);
        utterRef.current = utterance; // prevent Chrome GC killing utterance mid-speech
        utterance.rate = rate;
        utterance.volume = 1;
        // Fall back to a working local English voice if no native voice matches the active language
        const localFallback =
          sortedVoices.find((v) => v.localService && /^en/i.test(v.lang)) ??
          sortedVoices.find((v) => v.localService) ??
          sortedVoices[0];
        const effectiveVoice = chosenVoice ?? localFallback;
        utterance.lang = effectiveVoice?.lang ?? targetLocale;
        if (effectiveVoice) utterance.voice = effectiveVoice;

        try {
          window.speechSynthesis.resume();
        } catch {
          // ignore
        }

        gotBoundaryRef.current = false;

        utterance.onstart = () => {
          if (sessionRef.current !== mySession) return;
          setStatus("playing");
          setActiveIndex(idx);
          setActiveTokens(displayTokens);
          setActiveWordIdx(safeWordOffset);
          startEstimatedHighlighter(displayTokens, safeWordOffset, mySession, rate);
        };

        utterance.onboundary = (event) => {
          if (sessionRef.current !== mySession) return;
          if (event.name === "word" || event.charIndex >= 0) {
            if (!gotBoundaryRef.current) {
              gotBoundaryRef.current = true;
              clearFallbackTimer();
            }
            const tokenIdx = findTokenAtChar(
              displayTokens,
              charStartOffset + event.charIndex
            );
            if (tokenIdx >= 0) setActiveWordIdx(tokenIdx);
          }
        };

        utterance.onend = () => {
          if (sessionRef.current !== mySession) return;
          clearFallbackTimer();
          speakStep(idx + 1, false, 0);
        };

        utterance.onerror = (event) => {
          if (sessionRef.current !== mySession) return;
          clearFallbackTimer();
          if (event.error === "canceled" || event.error === "interrupted") return;
          setErrorMsg(
            `Could not speak in ${activeLangMeta.name} on this browser. Try Microsoft Edge or Android Chrome for built-in Indian language voices.`
          );
          setStatus("idle");
          setActiveIndex(null);
          setActiveTokens([]);
          setActiveWordIdx(-1);
        };

        setStatus("playing");
        setActiveIndex(idx);
        setActiveTokens(displayTokens);
        setActiveWordIdx(safeWordOffset);
        window.speechSynthesis.speak(utterance);
      };

      startTimerRef.current = setTimeout(() => {
        speakStep(clamped, announceTitle, startWord);
      }, 45);
    },
    [
      activeLang,
      activeLangMeta.name,
      clearFallbackTimer,
      rate,
      selectedVoiceURI,
      sortedVoices,
      startEstimatedHighlighter,
      title,
    ]
  );

  const handlePlayPause = () => {
    if (!supported) return;
    if (status === "playing") {
      clearFallbackTimer();
      window.speechSynthesis.pause();
      setStatus("paused");
    } else if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      if (!gotBoundaryRef.current && activeTokens.length > 0 && activeWordIdx >= 0) {
        startEstimatedHighlighter(activeTokens, activeWordIdx, sessionRef.current, rate);
      }
    } else {
      const q = buildQueue();
      speakQueueFrom(q, 0, true, 0);
    }
  };

  const handlePrev = () => {
    const q = activeQueue.length > 0 ? activeQueue : buildQueue();
    const idx = activeIndex ?? 0;
    speakQueueFrom(q, Math.max(0, idx - 1), false, 0);
  };

  const handleNext = () => {
    const q = activeQueue.length > 0 ? activeQueue : buildQueue();
    const idx = activeIndex ?? 0;
    if (idx + 1 < q.length) {
      speakQueueFrom(q, idx + 1, false, 0);
    }
  };

  const totalParts = activeQueue.length || sections.length;
  const activeLabel =
    activeIndex !== null && activeQueue[activeIndex]
      ? activeQueue[activeIndex].label
      : "";
  const progressPct =
    activeIndex !== null && totalParts > 0
      ? Math.round(
          ((activeIndex +
            (activeTokens.length > 0 && activeWordIdx >= 0
              ? (activeWordIdx + 1) / activeTokens.length
              : 0)) /
            totalParts) *
            100
        )
      : 0;

  return (
    <div className={`${compact ? "mb-6" : "mb-8"} notranslate`} translate="no">
      {/* Compact Control Bar */}
      <div className="bg-theme-surface border border-theme-border rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center flex-shrink-0">
              {supported ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </div>
            <div>
              <div className="font-bold text-theme-text text-sm flex items-center gap-2 flex-wrap">
                <span>{headingLabel}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-600">
                  {activeLangMeta.name} ({activeLangMeta.nativeName})
                </span>
              </div>
              <div className="text-xs text-theme-muted mt-0.5">
                {!supported
                  ? "Speech synthesis is not supported in this browser."
                  : status === "playing" && activeIndex !== null
                  ? `Reading: ${activeLabel || `Part ${activeIndex + 1}`} (${activeIndex + 1}/${totalParts})`
                  : status === "paused" && activeIndex !== null
                  ? `Paused at ${activeLabel || `Part ${activeIndex + 1}`}`
                  : "Plays through any speaker or Bluetooth device · Follows site language"}
              </div>
            </div>
          </div>

          {supported && (
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === null || activeIndex === 0}
                className="p-2 rounded-xl border border-theme-border bg-theme-bg text-theme-text hover:opacity-80 disabled:opacity-40 transition-opacity"
                title="Previous section"
                aria-label="Previous section"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handlePlayPause}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-colors shadow"
              >
                {status === "playing" && (
                  <span key="pause" className="inline-flex items-center gap-2">
                    <Pause className="w-4 h-4" /> Pause
                  </span>
                )}
                {status === "paused" && (
                  <span key="resume" className="inline-flex items-center gap-2">
                    <Play className="w-4 h-4" /> Resume
                  </span>
                )}
                {status === "idle" && (
                  <span key="listen" className="inline-flex items-center gap-2">
                    <Play className="w-4 h-4" /> Listen
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex === null || activeIndex >= totalParts - 1}
                className="p-2 rounded-xl border border-theme-border bg-theme-bg text-theme-text hover:opacity-80 disabled:opacity-40 transition-opacity"
                title="Next section"
                aria-label="Next section"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              {status !== "idle" && (
                <button
                  type="button"
                  onClick={stopSpeech}
                  className="p-2 rounded-xl border border-red-300 bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  title="Stop narration"
                  aria-label="Stop narration"
                >
                  <Square className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Speed & Voice Row */}
        {supported && (
          <div className="mt-4 pt-3 border-t border-theme-border flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-theme-muted font-medium">Speed:</span>
              <div className="inline-flex rounded-lg border border-theme-border bg-theme-bg p-0.5">
                {SPEED_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setRate(s);
                      if (status === "playing" && activeIndex !== null && activeQueue.length > 0) {
                        const wordIdx = Math.max(0, activeWordIdx);
                        setTimeout(() => speakQueueFrom(activeQueue, activeIndex, false, wordIdx), 0);
                      }
                    }}
                    className={`px-2 py-1 rounded-md font-semibold transition-colors ${
                      rate === s
                        ? "bg-orange-600 text-white"
                        : "text-theme-text hover:opacity-75"
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>

            {sortedVoices.length > 0 && (
              <div className="flex items-center gap-1.5 min-w-0 flex-1 sm:flex-initial">
                <span className="text-theme-muted font-medium">Voice:</span>
                <select
                  value={selectedVoiceURI}
                  onChange={(e) => {
                    const next = e.target.value;
                    setSelectedVoiceURI(next);
                    if (status === "playing" && activeIndex !== null && activeQueue.length > 0) {
                      const wordIdx = Math.max(0, activeWordIdx);
                      setTimeout(() => speakQueueFrom(activeQueue, activeIndex, false, wordIdx), 0);
                    }
                  }}
                  className="max-w-[260px] px-2.5 py-1.5 rounded-lg border border-theme-border bg-theme-bg text-theme-text text-xs focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="">Auto ({SPEECH_LOCALES[activeLang]})</option>
                  {sortedVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {supported && mounted && !hasNativeVoice && activeLang !== "en" && (
          <div className="mt-3 rounded-xl bg-amber-500/10 border border-amber-500/30 px-3 py-2 text-xs text-theme-text">
            No native <strong>{activeLangMeta.name}</strong> voice found on this device. Try <strong>Microsoft Edge</strong> or <strong>Android Chrome</strong> for built-in Indian-language voices.
          </div>
        )}

        {errorMsg && (
          <div className="mt-3 rounded-xl bg-red-500/10 border border-red-500/30 px-3 py-2 text-xs text-red-600">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Spotify-style Live Word-by-Word Highlight Stage */}
      {activeTokens.length > 0 && (
        <div
          className={`relative overflow-hidden rounded-3xl border border-amber-500/30 shadow-xl mt-4 ${
            focusMode ? "p-8 sm:p-12 min-h-[240px] flex flex-col justify-center" : "p-5 sm:p-7"
          }`}
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(255,107,0,0.22) 0%, transparent 55%), radial-gradient(circle at 82% 80%, rgba(212,175,55,0.20) 0%, transparent 55%), linear-gradient(135deg, #1b1109 0%, #26160b 55%, #160d07 100%)",
          }}
        >
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-end gap-0.5 h-4 w-5 flex-shrink-0" aria-hidden="true">
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-1 rounded-full bg-amber-400 transition-all ${
                      status === "playing" ? "animate-pulse" : "opacity-40"
                    }`}
                    style={{
                      height:
                        status === "playing"
                          ? `${[65, 100, 45, 85][bar]}%`
                          : "25%",
                      animationDelay: `${bar * 140}ms`,
                      animationDuration: "700ms",
                    }}
                  />
                ))}
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-300/90 truncate">
                {activeLabel || `Part ${(activeIndex ?? 0) + 1}`} · {(activeIndex ?? 0) + 1}/{totalParts}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFocusMode((f) => !f)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-amber-100 bg-white/10 hover:bg-white/20 border border-white/15 transition-colors flex-shrink-0"
            >
              {focusMode ? (
                <span key="exit-focus" className="inline-flex items-center gap-1.5">
                  <Minimize2 className="w-3.5 h-3.5" /> Compact
                </span>
              ) : (
                <span key="enter-focus" className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5" /> Focus
                </span>
              )}
            </button>
          </div>

          <div
            className={`flex flex-wrap items-baseline gap-x-2 gap-y-2 font-serif leading-relaxed ${
              focusMode ? "text-2xl sm:text-3xl md:text-4xl" : "text-lg sm:text-xl"
            }`}
          >
            {activeTokens.map((tok, i) => {
              const isCurrent = i === activeWordIdx;
              const isSpoken = activeWordIdx >= 0 && i < activeWordIdx;

              return (
                <button
                  key={`${activeIndex}-${i}-${tok.start}`}
                  ref={isCurrent ? activeWordElRef : null}
                  type="button"
                  onClick={() => {
                    if (activeIndex !== null && activeQueue.length > 0) {
                      speakQueueFrom(activeQueue, activeIndex, false, i);
                    }
                  }}
                  title="Tap word to read from here"
                  className={`rounded-lg px-1.5 py-0.5 text-left transition-all duration-150 ${
                    isCurrent
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-[0_0_20px_rgba(255,140,0,0.45)] scale-[1.06]"
                      : isSpoken
                      ? "text-amber-50/95 hover:text-amber-300"
                      : "text-amber-100/35 hover:text-amber-100/75"
                  }`}
                >
                  {tok.text}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-200/55">
            <span>Tap any word to jump directly there</span>
            {activeIndex !== null && activeIndex + 1 < totalParts && (
              <button
                type="button"
                onClick={handleNext}
                className="text-amber-300/80 hover:text-amber-200 font-medium"
              >
                Next →
              </button>
            )}
          </div>

          <div className="mt-3 w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
