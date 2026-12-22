"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  BookOpen,
  Clock,
  Calendar,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Globe2,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  STOTRAM_CATEGORIES,
  STOTRAM_DEITIES,
  pickLocalized,
  type StotramCategory,
  type StotramDeityId,
  type StotramEntry,
} from "@/types/stotram";

export type StotramSummary = Omit<StotramEntry, "verses">;

interface Props {
  items: StotramSummary[];
}

export default function StotramsHubClient({ items }: Props) {
  const { language } = useStore();
  const searchParams = useSearchParams();
  const initialDeity = (searchParams.get("deity") as StotramDeityId | "all") || "all";
  const initialCat = (searchParams.get("category") as StotramCategory | "all") || "all";
  const initialDay = searchParams.get("day") || "all";

  const [selectedDeity, setSelectedDeity] = useState<StotramDeityId | "all">(initialDeity);
  const [selectedCategory, setSelectedCategory] = useState<StotramCategory | "all">(initialCat);
  const [selectedDay, setSelectedDay] = useState<string>(initialDay);
  const [query, setQuery] = useState("");

  const isTe = language === "te";
  const isHi = language === "hi" || language === "sa";

  const totalVerses = useMemo(
    () => items.reduce((acc, item) => acc + item.totalCount, 0),
    [items]
  );

  // Only highlight deities present (plus show others as clearly disabled/coming soon or selectable)
  const deityCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of items) {
      map[item.deity] = (map[item.deity] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedDeity !== "all" && item.deity !== selectedDeity) return false;
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (
        selectedDay !== "all" &&
        !item.recommended_day.some((d) => d.toLowerCase() === selectedDay.toLowerCase())
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.title.en,
        item.title.te,
        item.title.hi,
        item.subtitle?.en,
        item.subtitle?.te,
        item.deityName.en,
        item.deityName.te,
        item.category,
        item.significance.en,
        item.recommended_day.join(" "),
        item.tags.join(" "),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, selectedDeity, selectedCategory, selectedDay, query]);

  const resetFilters = () => {
    setSelectedDeity("all");
    setSelectedCategory("all");
    setSelectedDay("all");
    setQuery("");
  };

  const hasFilters =
    selectedDeity !== "all" ||
    selectedCategory !== "all" ||
    selectedDay !== "all" ||
    query.trim() !== "";

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <section
        className="py-14 md:py-16 px-4 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #2B1D14 0%, #6D230E 55%, #171F38 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-amber-300/30 text-amber-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            {isTe
              ? "స్తోత్ర, చాలీసా & అష్టోత్తర గ్రంథాలయం"
              : isHi
              ? "स्तोत्र, चालीसा एवं अष्टोत्तरम पुस्तकालय"
              : "Stotram, Chalisa & Ashtottaram Library"}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.35]">
            {isTe
              ? "పవిత్ర స్తోత్రాలు & 108 నామావళులు"
              : isHi
              ? "पावन स्तोत्र, चालीसा एवं 108 नामावली"
              : "Sacred Stotrams, Chalisas & 108 Names"}
          </h1>
          <p className="text-amber-100/90 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {isTe
              ? "తెలుగు, దేవనాగరి మరియు IAST లిపుల్లో — ఫాంట్ సైజ్ మార్పు, 108-నామ కౌంటర్, స్క్రీన్ వేక్ లాక్, వాట్సాప్ షేర్ మరియు ప్రింట్ సదుపాయంతో ప్రశాంతంగా పారాయణం చేయండి."
              : isHi
              ? "देवनागरी, तेलुगु और IAST लिपियों में — फ़ॉन्ट आकार नियंत्रण, 108-नाम ट्रैकर, स्क्रीन वेक लॉक और प्रिंट सुविधा के साथ सरल पाठ करें।"
              : "Open-licensed devotional hymns in Telugu, Devanagari & IAST — with A-/A+ reading comfort, an interactive 108-name chanting tracker, Screen Wake Lock, WhatsApp sharing, and print-ready PDF views."}
          </p>

          {/* Compact stats */}
          <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs text-amber-100">
            <span className="px-3 py-1.5 rounded-full bg-black/25 border border-white/15">
              📚 <strong>{items.length}</strong>{" "}
              {isTe ? "పవిత్ర గ్రంథాలు" : isHi ? "पाठ" : "Curated Texts"}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-black/25 border border-white/15">
              📿 <strong>{totalVerses}</strong>{" "}
              {isTe ? "శ్లోకాలు & నామాలు" : isHi ? "श्लोक एवं नाम" : "Verses & Sacred Names"}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-black/25 border border-white/15">
              🌐 {isTe ? "తెలుగు • దేవనాగరి • IAST" : "Telugu • Devanagari • IAST"}
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 py-8 md:py-10 space-y-7">
        {/* Search & Filter Controls */}
        <div className="bg-theme-surface border border-theme-border rounded-3xl p-5 md:p-6 shadow-sm space-y-5">
          {/* Search input */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-theme-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isTe
                    ? "హనుమాన్ చాలీసా, వేంకటేశ్వర, శివ, నవగ్రహ వెతకండి..."
                    : isHi
                    ? "हनुमान चालीसा, वेंकटेश्वर, शिव, नवग्रह खोजें..."
                    : "Search by hymn, deity, day, or keyword (e.g., Hanuman, 108, Shiva, Monday)..."
                }
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-theme-bg border border-theme-border text-sm text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>

            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              aria-label="Filter by recommended day"
              className="px-4 py-3 rounded-2xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
            >
              <option value="all">
                {isTe ? "అన్ని వారాలు" : isHi ? "सभी दिन" : "All Days"}
              </option>
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(
                (day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                )
              )}
            </select>

            {hasFilters && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-theme-bg border border-theme-border text-xs font-semibold text-theme-accent hover:border-theme-accent transition-colors shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isTe ? "రీసెట్" : "Reset"}
              </button>
            )}
          </div>

          {/* Deity Filter Pills */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted">
              {isTe ? "దేవతల వారీగా" : isHi ? "देवता अनुसार चुनें" : "Filter by Deity"}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedDeity("all")}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                  selectedDeity === "all"
                    ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-sm"
                    : "bg-theme-bg text-theme-text border-theme-border hover:border-theme-accent"
                }`}
              >
                🕉️ {isTe ? "అందరు" : isHi ? "सभी" : "All Deities"} ({items.length})
              </button>
              {STOTRAM_DEITIES.map((d) => {
                const count = deityCounts[d.id] ?? 0;
                if (count === 0 && selectedDeity !== d.id) return null;
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDeity(d.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                      selectedDeity === d.id
                        ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-sm"
                        : "bg-theme-bg text-theme-text border-theme-border hover:border-theme-accent"
                    }`}
                  >
                    {d.emoji} {pickLocalized(d.label, language)} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-theme-muted">
              {isTe ? "విభాగం" : isHi ? "श्रेणी" : "Category"}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  selectedCategory === "all"
                    ? "bg-theme-accent-secondary text-white border-theme-accent-secondary"
                    : "bg-theme-bg text-theme-text border-theme-border hover:border-theme-accent-secondary"
                }`}
              >
                {isTe ? "అన్నీ" : isHi ? "सभी" : "All Categories"}
              </button>
              {STOTRAM_CATEGORIES.map((c) => {
                const active = selectedCategory === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCategory(c.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      active
                        ? "bg-theme-accent-secondary text-white border-theme-accent-secondary"
                        : "bg-theme-bg text-theme-text border-theme-border hover:border-theme-accent-secondary"
                    }`}
                  >
                    {c.emoji} {pickLocalized(c.label, language)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="bg-theme-surface border border-theme-border rounded-3xl p-10 text-center space-y-3">
            <div className="text-4xl">🙏</div>
            <h2 className="text-lg font-bold text-theme-text">
              {isTe ? "ఎటువంటి స్తోత్రాలు కనుగొనబడలేదు" : "No matching devotional texts found"}
            </h2>
            <p className="text-sm text-theme-muted max-w-md mx-auto">
              {isTe
                ? "మరిన్ని సహస్రనామాలు మరియు హారతులు త్వరలో చేర్చబడతాయి. దయచేసి ఫిల్టర్లను మార్చి ప్రయత్నించండి."
                : "More Sahasranamams, Aartis, and deity Ashtottarams can be seeded via our Wikisource ingestion script. Try resetting your filters."}
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-theme-accent text-theme-accent-text text-sm font-semibold hover:opacity-90"
            >
              Show All Texts
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const deityMeta = STOTRAM_DEITIES.find((d) => d.id === item.deity);
              const catMeta = STOTRAM_CATEGORIES.find((c) => c.id === item.category);
              const isAshtottaram = item.category === "ashtottaram";
              return (
                <Link
                  key={item.id}
                  href={`/stotrams/${item.slug}`}
                  className="group bg-theme-surface border border-theme-border hover:border-theme-accent rounded-3xl p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-12 h-12 rounded-2xl bg-theme-bg border border-theme-border flex items-center justify-center text-2xl shrink-0">
                        {deityMeta?.emoji ?? "🕉️"}
                      </div>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-theme-bg border border-theme-border text-theme-accent">
                          {catMeta ? pickLocalized(catMeta.label, language) : item.category}
                        </span>
                        {isAshtottaram && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300">
                            108 Tracker
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-theme-text group-hover:text-theme-accent transition-colors leading-[1.4]">
                        {pickLocalized(item.title, language)}
                      </h2>
                      {item.subtitle && (
                        <p className="text-xs font-semibold text-theme-accent-secondary mt-1">
                          {pickLocalized(item.subtitle, language)}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-theme-muted leading-relaxed line-clamp-3">
                      {pickLocalized(item.significance, language)}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-theme-border/70">
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-theme-muted font-medium">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-theme-accent" />
                        {item.totalCount} {isAshtottaram ? "Names" : "Verses"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-theme-accent-secondary" />~
                        {item.estimatedMinutes} min
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-theme-accent" />
                        {pickLocalized(item.recommended_day_label, language)}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-sm font-bold text-theme-accent group-hover:translate-x-1 transition-transform">
                      {isTe
                        ? "పారాయణం ప్రారంభించండి"
                        : isHi
                        ? "पाठ आरंभ करें"
                        : "Open Chanting Reader"}
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Open-Source Attribution + Back to E-Books / Nakshatra Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="bg-theme-surface border border-theme-border rounded-2xl p-5 flex items-start gap-3">
            <Globe2 className="w-5 h-5 text-theme-accent-secondary shrink-0 mt-0.5" />
            <div className="text-xs text-theme-muted leading-relaxed space-y-1">
              <div className="font-bold text-theme-text">Open-Licensed Public-Domain Sources</div>
              <p>
                Traditional devotional texts in this library are seeded from{" "}
                <a
                  href="https://te.wikisource.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-theme-accent underline"
                >
                  Telugu Wikisource
                </a>
                ,{" "}
                <a
                  href="https://sa.wikisource.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-theme-accent underline"
                >
                  Sanskrit Wikisource
                </a>
                , and public-domain classical traditions under CC BY-SA / Public Domain guidelines.
              </p>
            </div>
          </div>

          <div className="bg-theme-surface border border-theme-border rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-theme-text">
                {isTe ? "మీ నక్షత్రం ప్రకారం స్తోత్రం చూడండి" : "Find Your Ideal Day & Deity"}
              </div>
              <p className="text-xs text-theme-muted">
                Check your Janma Rashi &amp; Nakshatra to find your Ishta Daivam.
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href="/nakshatra-finder"
                className="px-3.5 py-2 rounded-xl bg-theme-accent text-theme-accent-text text-xs font-semibold hover:opacity-90"
              >
                🌟 Nakshatra Finder
              </Link>
              <Link
                href="/ebooks"
                className="px-3.5 py-2 rounded-xl bg-theme-bg border border-theme-border text-theme-text text-xs font-semibold hover:border-theme-accent"
              >
                📚 E-Books
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
