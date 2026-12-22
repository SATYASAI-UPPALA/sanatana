"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Download, Mail, CheckCircle2, Lock, Sparkles, ArrowRight } from "lucide-react";

const EBOOKS = [
  {
    id: "gita",
    title: "Bhagavad Gita — Essential Teachings",
    subtitle: "7 Timeless Verses with Transliteration & Meaning",
    pages: "Printable PDF",
    emoji: "📖",
    file: "/ebooks/bhagavad-gita-essentials.pdf",
    desc: "Core teachings on Karma Yoga, Equanimity, Atman, Mind Mastery, Bhakti, and Surrender.",
  },
  {
    id: "hanuman-chalisa",
    title: "Sri Hanuman Chalisa — Guide & Meaning",
    subtitle: "Opening Dohas, Key Chaupais & Daily Practice Notes",
    pages: "Printable PDF",
    emoji: "🙏",
    file: "/ebooks/hanuman-chalisa-guide.pdf",
    desc: "A clean, easy-to-carry companion for Tuesday, Saturday, and daily Hanuman Chalisa recitation.",
  },
  {
    id: "daily-shlokas",
    title: "Daily Shlokas & Sacred Mantras",
    subtitle: "Morning to Night Prayers & Deity Beej Mantras",
    pages: "Printable PDF",
    emoji: "🪔",
    file: "/ebooks/daily-shlokas-mantras.pdf",
    desc: "Includes Karagre Vasate, Deepa Shloka, Annapoorna prayer, Gayatri, and Shanti Mantra.",
  },
  {
    id: "temple-yatra",
    title: "Sacred Temple & Yatra Companion",
    subtitle: "12 Jyotirlingas, 4 Char Dham & Temple Etiquette",
    pages: "Printable PDF",
    emoji: "🛕",
    file: "/ebooks/temple-yatra-checklist.pdf",
    desc: "Handy printable reference for planning sacred pilgrimages across Bharat with respect and clarity.",
  },
];

export default function EbooksPage() {
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [savedEmail, setSavedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("sanatana-ebook-email");
      if (stored) {
        setSavedEmail(stored);
        setUnlocked(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Please enter a valid email address.");
      return;
    }
    try {
      localStorage.setItem("sanatana-ebook-email", cleaned);
    } catch {
      // ignore
    }
    setSavedEmail(cleaned);
    setUnlocked(true);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div
        className="py-16 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #2B1D14 0%, #6D230E 55%, #171F38 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-3">📚</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-[1.4]">
            Free Sacred E-Books (PDF)
          </h1>
          <p className="text-amber-200 text-sm md:text-base">
            Enter your email once to unlock instant free PDF downloads — Bhagavad Gita Essentials, Hanuman Chalisa, Daily Shlokas &amp; Temple Yatra Guide.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10 space-y-10">
        {/* Email Unlock Card */}
        <div className="max-w-2xl mx-auto bg-theme-surface border border-theme-border rounded-3xl p-6 md:p-8 shadow-sm">
          {unlocked ? (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0" />
                <div>
                  <h2 className="font-bold text-theme-text">All PDF Downloads Unlocked!</h2>
                  <p className="text-xs text-theme-muted">
                    Unlocked for <strong className="text-theme-accent">{savedEmail}</strong>. Click any Download button below.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  localStorage.removeItem("sanatana-ebook-email");
                  setUnlocked(false);
                  setSavedEmail(null);
                  setEmail("");
                }}
                className="text-xs text-theme-muted hover:text-theme-accent underline shrink-0"
              >
                Change email
              </button>
            </div>
          ) : (
            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-theme-text">
                <Mail className="w-5 h-5 text-theme-accent" />
                <span>Unlock Free PDF Library with Your Email</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity shrink-0"
                >
                  Unlock Downloads
                </button>
              </div>
              {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
              <p className="text-[11px] text-theme-muted">
                Saved locally in your browser to unlock direct PDF downloads. Free forever, zero spam.
              </p>
            </form>
          )}
        </div>

        {/* E-Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* FIRST CARD: Stotram, Chalisa & Ashtottaram Library */}
          <Link
            href="/stotrams"
            className="md:col-span-2 group bg-theme-surface border-2 border-theme-accent rounded-3xl p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md hover:shadow-lg transition-all"
          >
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-theme-accent text-theme-accent-text text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> New Interactive Library
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-theme-bg border border-theme-border text-[11px] font-semibold text-theme-accent-secondary">
                  Telugu • Devanagari • IAST
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-5xl shrink-0">📿</span>
                <div>
                  <h3 className="text-2xl font-bold text-theme-text group-hover:text-theme-accent transition-colors leading-[1.35]">
                    Stotram, Chalisa &amp; Ashtottaram Library
                  </h3>
                  <div className="text-xs font-semibold text-theme-accent-secondary mt-0.5">
                    Hanuman Chalisa (43) • Sri Venkateswara Ashtottaram (108 Names) • Shiva Panchakshara • Ganesha • Navagraha
                  </div>
                </div>
              </div>
              <p className="text-sm text-theme-muted leading-relaxed">
                Organized by deity with instant search, A-/A+ font sizing, tap-to-advance 108-name chanting tracker, Screen Wake Lock, WhatsApp share, and clean Print / PDF reader mode. No email needed — open instantly!
              </p>
            </div>
            <div className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-theme-accent text-theme-accent-text font-bold text-sm shadow-sm group-hover:opacity-95 shrink-0 w-full md:w-auto">
              Open Stotram Library
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {EBOOKS.map((book) => (
            <div
              key={book.id}
              className="bg-theme-surface border border-theme-border rounded-3xl p-6 flex flex-col justify-between gap-4 shadow-sm hover:border-theme-accent transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-5xl">{book.emoji}</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-theme-bg border border-theme-border text-[11px] font-semibold text-theme-accent">
                    <BookOpen className="w-3 h-3" /> {book.pages}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-theme-text">{book.title}</h3>
                  <div className="text-xs font-semibold text-theme-accent-secondary mt-0.5">
                    {book.subtitle}
                  </div>
                </div>
                <p className="text-sm text-theme-muted leading-relaxed">{book.desc}</p>
              </div>

              {unlocked ? (
                <a
                  href={book.file}
                  download
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm"
                >
                  <Download className="w-4 h-4" /> Download Free PDF
                </a>
              ) : (
                <div className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-theme-bg border border-theme-border text-theme-muted font-semibold text-sm">
                  <Lock className="w-4 h-4" /> Enter Email Above to Download
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
