"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Sparkles,
  Landmark,
  Calendar,
  ExternalLink,
  X,
  Building2,
} from "lucide-react";
import {
  DIVYA_DESAMS,
  DIVYA_DESAM_REGIONS,
  type DivyaDesam,
} from "@/lib/divya-desams-data";
import { TEMPLES_DATA } from "@/lib/temples-data";
import TempleImage from "@/components/ui/TempleImage";

const FEATURED_LINKS: Array<{
  id: string;
  label: string;
  divyaNum: number;
}> = [
  { id: "srirangam", label: "#1 Srirangam", divyaNum: 1 },
  { id: "badrinath", label: "#100 Badrinath", divyaNum: 100 },
  { id: "tirumala", label: "#106 Tirumala", divyaNum: 106 },
];

export default function DivyaDesamsExplorer() {
  const [selectedRegion, setSelectedRegion] = useState<"all" | DivyaDesam["region"]>("all");
  const [query, setQuery] = useState("");
  const [activeTemple, setActiveTemple] = useState<DivyaDesam | null>(null);

  useEffect(() => {
    if (!activeTemple) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTemple(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTemple]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIVYA_DESAMS.filter((dd) => {
      const matchRegion = selectedRegion === "all" || dd.region === selectedRegion;
      const matchQuery =
        !q ||
        dd.name.toLowerCase().includes(q) ||
        dd.location.toLowerCase().includes(q) ||
        dd.deity.toLowerCase().includes(q) ||
        dd.description.toLowerCase().includes(q) ||
        dd.builtBy.toLowerCase().includes(q) ||
        dd.architecture.toLowerCase().includes(q) ||
        String(dd.num) === q;
      return matchRegion && matchQuery;
    });
  }, [selectedRegion, query]);

  const featuredTemples = FEATURED_LINKS.map((f) => ({
    ...f,
    temple: TEMPLES_DATA.find((t) => t.id === f.id),
  })).filter((f) => f.temple);

  return (
    <div className="space-y-10">
      {/* Intro & Overview */}
      <div className="bg-theme-surface border border-theme-border rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-2 text-theme-accent font-semibold text-sm mb-2">
          <Sparkles className="w-4 h-4" /> About the 108 Divya Desams
        </div>
        <p className="text-theme-text leading-relaxed text-sm md:text-base mb-4">
          The <strong>108 Divya Desams</strong> (Divya Deshalu) are the sacred abodes of Lord Vishnu glorified in the <em>Nalayira Divya Prabandham</em> — the 4,000 divine Tamil hymns composed by the 12 Alvar saints between the 6th and 9th centuries CE. Of these 108 holy sites, <strong>106</strong> lie on Earth across India and Nepal, and <strong>2</strong> (<em>Tirupparkatal</em> — the Ocean of Milk, and <em>Paramapadam</em> — Vaikuntha) exist in the celestial realm. Every card below includes Wikipedia-referenced details on who built it, its era, architecture, and heritage — click any temple to read its full profile.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mt-4">
          {DIVYA_DESAM_REGIONS.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedRegion(selectedRegion === r.id ? "all" : r.id)}
              className={`rounded-xl border p-3 text-center transition-all ${
                selectedRegion === r.id
                  ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow"
                  : "bg-theme-bg border-theme-border text-theme-text hover:border-theme-accent"
              }`}
            >
              <div className="text-lg font-bold">{r.count}</div>
              <div className="text-[11px] font-medium leading-tight mt-0.5">{r.id}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Photographed Divya Desams */}
      <div>
        <h2 className="text-xl font-bold text-theme-text mb-4">
          Featured Divya Desam Shrines
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredTemples.map(({ id, label, temple }) =>
            temple ? (
              <Link
                key={id}
                href={`/temples/${temple.id}`}
                className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-theme-accent transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                  <TempleImage
                    src={temple.imageUrl}
                    alt={temple.name}
                    emoji={temple.emoji}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-black/65 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {label}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-theme-text text-base group-hover:text-theme-accent transition-colors">
                    {temple.name}
                  </h3>
                  <p className="text-xs text-theme-muted mt-1 line-clamp-2">
                    {temple.speciality}
                  </p>
                </div>
              </Link>
            ) : null
          )}
        </div>
      </div>

      {/* Search & Region Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-theme-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by temple, city, builder, deity, or number (1–108)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-theme-border bg-theme-surface text-theme-text placeholder:text-theme-muted text-sm focus:outline-none focus:ring-2 focus:ring-theme-accent"
          />
        </div>
        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value as "all" | DivyaDesam["region"])}
          className="px-4 py-2.5 rounded-xl border border-theme-border bg-theme-surface text-theme-text text-sm focus:outline-none focus:ring-2 focus:ring-theme-accent"
        >
          <option value="all">All 7 Regions (108)</option>
          {DIVYA_DESAM_REGIONS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title} ({r.count})
            </option>
          ))}
        </select>
      </div>

      {/* Count line */}
      <div className="text-xs text-theme-muted">
        Showing <strong className="text-theme-text">{filtered.length}</strong> of 108 Divya Desams
        {selectedRegion !== "all" ? ` in ${selectedRegion}` : ""} · Click any card for full history, architecture &amp; builder details
      </div>

      {/* Complete 108 List */}
      {filtered.length === 0 ? (
        <div className="bg-theme-surface border border-theme-border rounded-2xl p-10 text-center text-theme-muted text-sm">
          No Divya Desam matched your search. Try clearing the search or selecting &ldquo;All 7 Regions&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((dd) => (
            <button
              key={dd.num}
              type="button"
              onClick={() => setActiveTemple(dd)}
              className="text-left group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                <TempleImage
                  src={dd.imageUrl || ""}
                  alt={dd.name}
                  emoji="🌸"
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-theme-accent text-theme-accent-text font-bold text-xs px-2.5 py-1 rounded-full shadow">
                    #{dd.num}
                  </span>
                  <span className="bg-black/60 backdrop-blur-sm text-amber-200 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full">
                    {dd.region}
                  </span>
                </div>
                <h3 className="absolute bottom-2.5 left-3 right-3 font-bold text-white text-base leading-snug drop-shadow line-clamp-2">
                  {dd.name}
                </h3>
              </div>

              <div className="p-4 flex-1 flex flex-col space-y-2 w-full">
                <div className="text-xs text-theme-accent font-medium line-clamp-1">
                  🙏 {dd.deity}
                </div>
                <div className="text-xs text-theme-muted flex items-center gap-1">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{dd.location}</span>
                </div>

                {/* Builder & Era Metadata */}
                <div className="bg-theme-bg border border-theme-border rounded-xl p-2.5 space-y-1 text-[11px] w-full">
                  <div className="flex items-start gap-1.5">
                    <Landmark className="w-3 h-3 text-theme-accent-secondary shrink-0 mt-0.5" />
                    <span className="line-clamp-1 text-theme-muted">
                      <strong className="text-theme-text">Built by:</strong> {dd.builtBy}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Calendar className="w-3 h-3 text-theme-accent shrink-0 mt-0.5" />
                    <span className="line-clamp-1 text-theme-muted">
                      <strong className="text-theme-text">Era:</strong> {dd.year}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-theme-muted leading-relaxed line-clamp-3">
                  {dd.description}
                </p>

                <div className="pt-1 mt-auto text-[11px] font-semibold text-theme-accent group-hover:underline">
                  Read full details &amp; architecture →
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Full Encyclopedic Detail Modal */}
      {activeTemple && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveTemple(null);
          }}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-theme-surface border border-theme-border rounded-3xl shadow-2xl">
            <div className="relative h-56 sm:h-64 w-full overflow-hidden">
              <TempleImage
                src={activeTemple.imageUrl || ""}
                alt={activeTemple.name}
                emoji="🌸"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <button
                onClick={() => setActiveTemple(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/55 hover:bg-black/75 text-white transition-colors"
                aria-label="Close temple details"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="bg-theme-accent text-theme-accent-text text-xs font-bold px-2.5 py-0.5 rounded-full">
                    Divya Desam #{activeTemple.num}
                  </span>
                  <span className="bg-black/60 text-amber-200 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {activeTemple.region}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white leading-tight">
                  {activeTemple.name}
                </h2>
                <p className="text-amber-200 text-xs mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {activeTemple.location}
                </p>
              </div>
            </div>

            <div className="p-6 space-y-5 text-sm">
              <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-theme-accent mb-1">
                  Presiding Deity &amp; Consort
                </div>
                <div className="text-theme-text font-medium">{activeTemple.deity}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-theme-accent-secondary mb-1">
                    <Landmark className="w-3.5 h-3.5" /> Built By / Patronage
                  </div>
                  <div className="text-xs text-theme-text leading-relaxed">
                    {activeTemple.builtBy}
                  </div>
                </div>
                <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-theme-accent mb-1">
                    <Calendar className="w-3.5 h-3.5" /> Built / Era
                  </div>
                  <div className="text-xs text-theme-text leading-relaxed">
                    {activeTemple.year}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-theme-text mb-1.5">
                  <Building2 className="w-4 h-4 text-theme-accent-secondary" /> Architecture
                </div>
                <p className="text-theme-muted text-sm leading-relaxed">
                  {activeTemple.architecture}
                </p>
              </div>

              <div>
                <div className="text-sm font-bold text-theme-text mb-1.5">
                  About This Sacred Temple
                </div>
                <p className="text-theme-muted text-sm leading-relaxed">
                  {activeTemple.description}
                </p>
              </div>

              <div className="pt-3 border-t border-theme-border flex flex-wrap items-center justify-between gap-3">
                {activeTemple.wikiUrl ? (
                  <a
                    href={activeTemple.wikiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-theme-accent-secondary hover:underline"
                  >
                    Read full Wikipedia article <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span />
                )}
                <button
                  onClick={() => setActiveTemple(null)}
                  className="px-4 py-2 rounded-xl bg-theme-accent text-theme-accent-text text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
