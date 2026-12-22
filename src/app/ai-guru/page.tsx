"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Send,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  RotateCcw,
  Lightbulb,
  Loader2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  GURU_QUICK_PROMPTS,
  type GuruResponsePayload,
} from "@/lib/ai-guru-data";

interface ChatMsg {
  id: string;
  role: "user" | "guru";
  text?: string;
  response?: GuruResponsePayload;
}

export default function AiGuruPage() {
  const { language } = useStore();
  const isTe = language === "te";
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastTopic, setLastTopic] = useState<string | undefined>(undefined);
  const [expandedVerses, setExpandedVerses] = useState<Record<string, boolean>>({});
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "welcome",
      role: "guru",
      text: isTe
        ? "నమస్కారం! నేను మీ సనాతన AI గురువును. నేను మొత్తం 701 భగవద్గీత శ్లోకాలు, మహాభారతం మరియు వాల్మీకి రామాయణాన్ని విశ్లేషించి సమాధానం ఇస్తాను. మీ ప్రశ్నలో ఆ గ్రంథాలకు చెందిన పదాలు ఉంటే అవి ఏ గ్రంథంలో ఉన్నాయో ఖచ్చితమైన Hint ఇస్తాను!"
        : "Namaskaram! I am your upgraded Sanatana AI Guru — powered by all 701 authentic Bhagavad Gita verses plus Mahabharata & Valmiki Ramayana references. Ask anything in English, Telugu, or Tanglish (or ask for an exact verse like \"BG 2.47\"). Whenever your question contains words from those sacred books, I will highlight a Scripture Hint showing exactly which books contain them!",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendQuestion = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-guru", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmed,
          language,
          lastTopic,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as GuruResponsePayload;

      if (data.matched) {
        setLastTopic(data.topic.en);
      }

      setMessages((prev) => [
        ...prev,
        { id: `g-${Date.now() + 1}`, role: "guru", response: data },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now() + 1}`,
          role: "guru",
          text: isTe
            ? "క్షమించండి, ప్రస్తుతం సర్వర్ నుండి సమాధానం రాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి."
            : "Sorry, I couldn't reach the scripture search engine right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleExtraVerses = (msgId: string) => {
    setExpandedVerses((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div
        className="py-12 md:py-14 px-4 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #2D1810 0%, #5B2412 55%, #1E2438 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto relative space-y-3">
          <div className="text-5xl">🧘‍♂️</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.35]">
            AI Guru — Scripture Wisdom Guide
          </h1>
          <p className="text-amber-200 text-sm md:text-base leading-relaxed">
            Searches all <strong>701 Bhagavad Gita verses</strong>, <strong>Mahabharata</strong> &amp;{" "}
            <strong>Valmiki Ramayana</strong> — automatically giving Scripture Hints whenever your question mentions words from those sacred books.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1 text-[11px] text-amber-100">
            <span className="px-3 py-1 rounded-full bg-black/25 border border-white/15">📖 701 Authentic Gita Verses</span>
            <span className="px-3 py-1 rounded-full bg-black/25 border border-white/15">⚔️ Mahabharata Cross-Refs</span>
            <span className="px-3 py-1 rounded-full bg-black/25 border border-white/15">🏹 Ramayana Cross-Refs</span>
            <span className="px-3 py-1 rounded-full bg-black/25 border border-white/15">💡 Exact Book Word Hints</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Quick Prompts */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-theme-accent" />
            Try asking:
          </div>
          <div className="flex flex-wrap gap-2">
            {GURU_QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                onClick={() => sendQuestion(q)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-theme-surface border border-theme-border text-theme-text hover:border-theme-accent hover:text-theme-accent transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Container */}
        <div className="bg-theme-surface border border-theme-border rounded-3xl overflow-hidden shadow-sm flex flex-col">
          <div className="px-5 py-3 border-b border-theme-border flex items-center justify-between bg-theme-bg/60">
            <div className="flex items-center gap-2 text-sm font-bold text-theme-text">
              <span>🕉️</span>
              <span>Sanatana AI Guru</span>
              <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-500/15 text-green-700 dark:text-green-300 border border-green-500/30">
                701-Verse Index Live
              </span>
            </div>
            <button
              onClick={() => {
                setLastTopic(undefined);
                setMessages([
                  {
                    id: `w-${Date.now()}`,
                    role: "guru",
                    text: isTe
                      ? "నమస్కారం! కొత్త ప్రశ్న అడగండి — భగవద్గీత, మహాభారతం లేదా రామాయణం నుండి ఖచ్చితమైన సమాధానం ఇస్తాను."
                      : "Namaskaram! Ask a fresh question from the Bhagavad Gita, Mahabharata, or Valmiki Ramayana.",
                  },
                ]);
              }}
              className="text-xs text-theme-muted hover:text-theme-accent inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-5 max-h-[65vh] overflow-y-auto">
            {messages.map((m, msgIdx) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "user" ? (
                  <div className="max-w-[82%] bg-theme-accent text-theme-accent-text px-4 py-2.5 rounded-2xl rounded-br-sm text-sm font-medium shadow-sm">
                    {m.text}
                  </div>
                ) : m.response ? (
                  <div className="max-w-[96%] sm:max-w-[90%] bg-theme-bg border border-theme-border rounded-2xl rounded-bl-sm p-4 sm:p-5 space-y-4 shadow-sm">
                    {/* Topic Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-theme-accent uppercase tracking-wider">
                        {isTe ? m.response.topic.te : m.response.topic.en}
                      </span>
                      {m.response.isExactVerse && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300">
                          Exact Verse Match
                        </span>
                      )}
                    </div>

                    {/* SCRIPTURE BOOK HINTS (Words found in Gita / Mahabharata / Ramayana) */}
                    {m.response.bookHints.length > 0 && (
                      <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3.5 space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                          <Lightbulb className="w-4 h-4 shrink-0" />
                          <span>
                            {isTe
                              ? "గ్రంథ సూచన (Hint): మీ ప్రశ్నలోని పదాలు ఈ పవిత్ర గ్రంథాలలో ఉన్నాయి:"
                              : "Scripture Hint: Words from your question appear in these sacred books:"}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {m.response.bookHints.map((hint) => (
                            <div
                              key={hint.bookId}
                              className="bg-theme-surface/90 border border-theme-border rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                            >
                              <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-theme-text">
                                  <span>{hint.emoji}</span>
                                  <span>{isTe ? hint.bookTitle.te : hint.bookTitle.en}</span>
                                  {hint.matchedWords.map((w) => (
                                    <span
                                      key={w}
                                      className="px-2 py-0.5 rounded-full bg-theme-accent/15 text-theme-accent text-[10px] font-bold"
                                    >
                                      &ldquo;{w}&rdquo;
                                    </span>
                                  ))}
                                </div>
                                <p className="text-[11px] text-theme-muted leading-relaxed">
                                  {isTe ? hint.details.te : hint.details.en}
                                  {hint.verseRefs && hint.verseRefs.length > 0 && (
                                    <span className="font-semibold text-theme-accent-secondary">
                                      {" "}
                                      ({hint.verseRefs.join(", ")})
                                    </span>
                                  )}
                                </p>
                              </div>
                              <Link
                                href={hint.href}
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-theme-accent hover:underline shrink-0"
                              >
                                Open Book <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Main Answer */}
                    <p className="text-sm text-theme-text leading-relaxed whitespace-pre-line">
                      {isTe
                        ? m.response.answer.te || m.response.answer.en
                        : m.response.answer.en}
                    </p>
                    {!isTe && m.response.answer.te && (
                      <p className="text-xs text-theme-muted leading-relaxed border-t border-theme-border/60 pt-2">
                        <strong className="text-theme-accent-secondary">తెలుగు సారాంశం:</strong>{" "}
                        {m.response.answer.te}
                      </p>
                    )}

                    {/* Authentic Matched Gita Verses */}
                    {m.response.gitaVerses.length > 0 && (
                      <div className="space-y-2.5">
                        {(expandedVerses[m.id]
                          ? m.response.gitaVerses
                          : m.response.gitaVerses.slice(0, 1)
                        ).map((gv) => (
                          <div
                            key={`${gv.ch}.${gv.v}`}
                            className="bg-theme-surface border-l-4 border-theme-accent-secondary rounded-r-xl p-3.5 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                              <span className="inline-flex items-center gap-1 font-bold text-theme-accent-secondary">
                                <BookOpen className="w-3.5 h-3.5" />
                                Bhagavad Gita {gv.ch}.{gv.v}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-theme-bg border border-theme-border text-theme-muted font-medium">
                                {gv.tag}
                              </span>
                            </div>
                            <p className="font-serif text-sm text-theme-text whitespace-pre-line leading-loose">
                              {gv.sa}
                            </p>
                            <p className="text-[11px] italic text-theme-accent-secondary whitespace-pre-line">
                              {gv.tr}
                            </p>
                            <p className="text-xs text-theme-text leading-relaxed">
                              &ldquo;{gv.en}&rdquo;
                            </p>
                            {gv.sit && (
                              <p className="text-[11px] text-theme-muted">
                                <strong className="text-theme-text">When to apply:</strong> {gv.sit}
                              </p>
                            )}
                            {gv.ex && (
                              <p className="text-[11px] text-theme-muted">
                                <strong className="text-theme-accent">Real-life example:</strong> {gv.ex}
                              </p>
                            )}
                          </div>
                        ))}

                        {m.response.gitaVerses.length > 1 && (
                          <button
                            onClick={() => toggleExtraVerses(m.id)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-theme-accent hover:underline"
                          >
                            {expandedVerses[m.id] ? (
                              <>
                                Hide extra verse <ChevronUp className="w-3.5 h-3.5" />
                              </>
                            ) : (
                              <>
                                Show {m.response.gitaVerses.length - 1} more matching Gita verse(s){" "}
                                <ChevronDown className="w-3.5 h-3.5" />
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}

                    {/* Daily Practice */}
                    <div className="bg-theme-surface border border-theme-border rounded-xl px-3.5 py-2.5 text-xs text-theme-text">
                      <strong className="text-theme-accent">🪔 Daily Practice:</strong>{" "}
                      {isTe ? m.response.practice.te : m.response.practice.en}
                    </div>

                    {/* Related Links */}
                    {m.response.relatedLinks.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {m.response.relatedLinks.map((lnk) => (
                          <Link
                            key={lnk.href}
                            href={lnk.href}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-theme-surface border border-theme-border text-[11px] font-semibold text-theme-text hover:border-theme-accent hover:text-theme-accent transition-colors"
                          >
                            <span>{lnk.emoji}</span>
                            <span>{lnk.label}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Follow-up suggestions (shown on latest message) */}
                    {msgIdx === messages.length - 1 && m.response.followUps.length > 0 && (
                      <div className="pt-2 border-t border-theme-border/60 space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-theme-muted">
                          Ask next:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {m.response.followUps.map((f) => (
                            <button
                              key={f}
                              onClick={() => sendQuestion(f)}
                              className="px-2.5 py-1 rounded-full bg-theme-surface border border-theme-border text-[11px] text-theme-text hover:border-theme-accent hover:text-theme-accent transition-colors"
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="max-w-[85%] bg-theme-bg border border-theme-border px-4 py-3 rounded-2xl rounded-bl-sm text-sm text-theme-text leading-relaxed">
                    {m.text}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-theme-bg border border-theme-border rounded-2xl rounded-bl-sm px-4 py-3 text-xs text-theme-muted inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-theme-accent" />
                  Searching 701 Gita verses, Mahabharata &amp; Ramayana...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-3 sm:p-4 border-t border-theme-border bg-theme-bg/60 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Ask e.g. "BG 2.47", "Who was Karna?", "Hanuman & Dharma", "kopam"...'
              className="flex-1 px-4 py-3 rounded-xl bg-theme-surface border border-theme-border text-sm text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="px-5 py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm inline-flex items-center gap-1.5 hover:opacity-90 disabled:opacity-40 transition-opacity shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
