"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Send, Sparkles, BookOpen, ArrowUpRight, RotateCcw } from "lucide-react";
import { useStore } from "@/store/useStore";
import { askAiGuru, GURU_QUICK_PROMPTS, type GuruAnswer } from "@/lib/ai-guru-data";

interface ChatMsg {
  id: string;
  role: "user" | "guru";
  text?: string;
  entry?: GuruAnswer;
}

export default function AiGuruPage() {
  const { language } = useStore();
  const isTe = language === "te";
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "welcome",
      role: "guru",
      text: isTe
        ? "నమస్కారం! నేను మీ సనాతన AI గురువు. కర్మ, ధర్మం, ఒత్తిడి, కోపం, ధ్యానం, మోక్షం లేదా జీవితంలోని ఏ ప్రశ్నైనా అడగండి — భగవద్గీత శ్లోకాలతో సమాధానం ఇస్తాను."
        : "Namaskaram! I am your Sanatana AI Guru. Ask me anything in English, Telugu, or Tanglish — like \"Karma ante enti?\", \"How to control anger?\", or \"What is Dharma?\" — and I will answer with wisdom from the Bhagavad Gita.",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendQuestion = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const { entry } = askAiGuru(trimmed, language);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: trimmed },
      { id: `g-${Date.now() + 1}`, role: "guru", entry },
    ]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div
        className="py-14 md:py-16 px-4 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #2D1810 0%, #5B2412 55%, #1E2438 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto relative">
          <div className="text-5xl mb-3">🧘‍♂️</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-[1.4]">
            AI Guru — Gita Wisdom Guide
          </h1>
          <p className="text-amber-200 text-sm md:text-base leading-relaxed">
            Ask &quot;Karma ante enti?&quot;, stress, anger, dharma, death, meditation, or purpose — get timeless answers directly from the Bhagavad Gita in English &amp; Telugu.
          </p>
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
              <span>Sri Krishna &amp; Gita Companion</span>
            </div>
            <button
              onClick={() =>
                setMessages([
                  {
                    id: `w-${Date.now()}`,
                    role: "guru",
                    text: "Namaskaram! Ask a fresh question from the Bhagavad Gita.",
                  },
                ])
              }
              className="text-xs text-theme-muted hover:text-theme-accent inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-4 max-h-[55vh] overflow-y-auto">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "user" ? (
                  <div className="max-w-[82%] bg-theme-accent text-theme-accent-text px-4 py-2.5 rounded-2xl rounded-br-sm text-sm font-medium shadow-sm">
                    {m.text}
                  </div>
                ) : m.entry ? (
                  <div className="max-w-[92%] sm:max-w-[85%] bg-theme-bg border border-theme-border rounded-2xl rounded-bl-sm p-4 sm:p-5 space-y-3 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-theme-accent uppercase tracking-wider">
                        {isTe ? m.entry.topic.te : m.entry.topic.en}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-theme-surface border border-theme-border text-theme-accent-secondary">
                        <BookOpen className="w-3 h-3" /> {m.entry.verseRef}
                      </span>
                    </div>

                    <div className="bg-theme-surface border-l-4 border-theme-accent-secondary rounded-r-xl px-4 py-2.5 font-serif text-sm text-theme-text leading-loose">
                      {m.entry.sanskrit}
                    </div>

                    <p className="text-sm text-theme-text leading-relaxed">
                      {isTe ? m.entry.answer.te : m.entry.answer.en}
                    </p>
                    {!isTe && (
                      <p className="text-xs text-theme-muted leading-relaxed border-t border-theme-border/60 pt-2">
                        <strong className="text-theme-accent-secondary">తెలుగు సారాంశం:</strong>{" "}
                        {m.entry.answer.te}
                      </p>
                    )}

                    <div className="bg-theme-surface border border-theme-border rounded-xl px-3.5 py-2.5 text-xs text-theme-text">
                      <strong className="text-theme-accent">🪔 Daily Practice:</strong>{" "}
                      {isTe ? m.entry.practice.te : m.entry.practice.en}
                    </div>

                    {m.entry.relatedHref && (
                      <Link
                        href={m.entry.relatedHref}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-theme-accent hover:underline"
                      >
                        {m.entry.relatedLabel || "Learn More"} <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="max-w-[85%] bg-theme-bg border border-theme-border px-4 py-3 rounded-2xl rounded-bl-sm text-sm text-theme-text leading-relaxed">
                    {m.text}
                  </div>
                )}
              </div>
            ))}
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
              placeholder='Ask e.g. "Karma ante enti?", "How to control anger?"...'
              className="flex-1 px-4 py-3 rounded-xl bg-theme-surface border border-theme-border text-sm text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent"
            />
            <button
              type="submit"
              disabled={!input.trim()}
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
