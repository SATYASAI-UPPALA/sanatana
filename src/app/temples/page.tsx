"use client";
import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import { TEMPLES_DATA, type TempleInfo } from "@/lib/temples-data";
import { JYOTIRLINGAS_DATA, type SacredShrine } from "@/lib/sacred-circuits-data";
import TempleImage from "@/components/ui/TempleImage";
import DetailModal, { type DetailModalData } from "@/components/ui/DetailModal";
import { MapPin, Landmark, Calendar } from "lucide-react";

function templeToModal(t: TempleInfo): DetailModalData {
  return {
    title: t.name,
    subtitle: t.deity,
    badge: t.state,
    location: t.location,
    imageUrl: t.imageUrl,
    emoji: t.emoji,
    highlightBox: { label: "Presiding Deity", value: t.deity },
    builtBy: t.builtBy,
    year: t.year,
    architecture: t.architecture,
    speciality: t.speciality,
    description: `${t.significance} ${t.history}`,
    legend: t.legend,
    extraList: { label: "Major Festivals", items: t.festivals },
    metaGrid: [{ label: "Darshan Timings", value: t.timings }],
    internalHref: `/temples/${t.id}`,
    internalLabel: "Open dedicated temple page",
    wikiUrl: t.wikiUrl,
  };
}

function shrineToModal(s: SacredShrine): DetailModalData {
  return {
    title: s.name,
    badge: `Jyotirlinga #${s.num}`,
    secondaryBadge: s.state,
    location: `${s.location}, ${s.state}`,
    imageUrl: s.imageUrl,
    emoji: "🕉️",
    builtBy: s.builtBy,
    year: s.year,
    architecture: s.architecture,
    speciality: s.speciality,
    description: s.speciality,
    legend: s.legend,
    internalHref: s.templeId ? `/temples/${s.templeId}` : "/culture/jyotirlingas",
    internalLabel: s.templeId ? "Open dedicated temple page" : "View full Jyotirlingas guide",
    wikiUrl: s.wikiUrl,
  };
}

export default function TemplesPage() {
  const { language } = useStore();
  const tr = useT(language);
  const [activeItem, setActiveItem] = useState<DetailModalData | null>(null);

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div className="bg-gradient-to-br from-stone-800 via-amber-900 to-orange-900 py-20 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }}
        />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🛕</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {tr("temples.title")}
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto">
            {tr("temples.subtitle")}
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Sacred Circuits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {[
            { title: "12 Jyotirlingas", desc: "Sacred Shiva Lingams across India", emoji: "🕉️", href: "/culture/jyotirlingas" },
            { title: "Char Dham", desc: "The four sacred Vishnu abodes", emoji: "🔵", href: "/culture/char-dham" },
            { title: "51 Shakti Peethas", desc: "Sacred goddess temples", emoji: "⚔️", href: "/culture/shakti-peethas" },
            { title: "108 Divya Desams", desc: "Vishnu's sacred 108 temples", emoji: "🌸", href: "/culture/divya-desams" },
          ].map((circuit) => (
            <Link
              key={circuit.href}
              href={circuit.href}
              className="bg-theme-surface border border-theme-border rounded-2xl p-5 text-center hover:shadow-lg hover:border-theme-accent transition-all group"
            >
              <div className="text-3xl mb-2">{circuit.emoji}</div>
              <div className="font-bold text-theme-text text-sm mb-1 group-hover:text-theme-accent transition-colors">
                {circuit.title}
              </div>
              <div className="text-xs text-theme-muted">{circuit.desc}</div>
            </Link>
          ))}
        </div>

        {/* Temple Grid */}
        <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
          <h2 className="text-2xl font-bold text-theme-text">Famous Hindu Temples</h2>
          <p className="text-xs text-theme-muted">
            Click any card to read full details, architecture &amp; Wikipedia article
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {TEMPLES_DATA.map((temple) => (
            <button
              key={temple.id}
              type="button"
              onClick={() => setActiveItem(templeToModal(temple))}
              className="text-left group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-theme-accent transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                <TempleImage
                  src={temple.imageUrl}
                  alt={temple.name}
                  emoji={temple.emoji}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <span className="text-white text-xs font-semibold uppercase tracking-wider bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    {temple.state}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col w-full">
                <h3 className="font-bold text-theme-text text-lg mb-1 group-hover:text-theme-accent transition-colors leading-snug">
                  {temple.name}
                </h3>
                <div className="text-theme-accent text-xs font-medium mb-1.5">{temple.deity}</div>
                <div className="text-theme-muted text-xs mb-3 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{temple.location}</span>
                </div>

                <div className="bg-theme-bg border border-theme-border rounded-xl p-2.5 space-y-1 text-[11px] mb-3 w-full">
                  <div className="flex items-start gap-1.5">
                    <Landmark className="w-3 h-3 text-theme-accent-secondary shrink-0 mt-0.5" />
                    <span className="line-clamp-1 text-theme-muted">
                      <strong className="text-theme-text">Built by:</strong> {temple.builtBy}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Calendar className="w-3 h-3 text-theme-accent shrink-0 mt-0.5" />
                    <span className="line-clamp-1 text-theme-muted">
                      <strong className="text-theme-text">Era:</strong> {temple.year}
                    </span>
                  </div>
                </div>

                <p className="text-theme-muted text-xs leading-relaxed line-clamp-3 mb-3">
                  {temple.speciality}
                </p>

                <div className="pt-2 mt-auto text-xs font-semibold text-theme-accent group-hover:underline">
                  Read full details &amp; architecture →
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* 12 Jyotirlingas with real photos */}
        <div className="bg-theme-surface border border-theme-border rounded-3xl p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🕉️</div>
            <h2 className="text-2xl font-bold text-theme-text mb-2">12 Jyotirlingas</h2>
            <p className="text-theme-muted text-sm max-w-xl mx-auto">
              The 12 sacred manifestations of Lord Shiva as pillars of cosmic light, spread across India. Click any shrine for full details.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {JYOTIRLINGAS_DATA.map((jl) => (
              <button
                key={jl.num}
                type="button"
                onClick={() => setActiveItem(shrineToModal(jl))}
                className="group bg-theme-bg border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-md transition-all flex flex-col text-left"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                  <TempleImage
                    src={jl.imageUrl}
                    alt={jl.name}
                    emoji="🕉️"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 bg-black/65 text-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    #{jl.num}
                  </span>
                </div>
                <div className="p-3 w-full text-center">
                  <div className="text-theme-text text-sm font-semibold leading-tight group-hover:text-theme-accent transition-colors">
                    {jl.name.replace(" Temple", "").replace(" Jyotirlinga", "")}
                  </div>
                  <div className="text-theme-muted text-[11px] mt-0.5">{jl.state}</div>
                </div>
              </button>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/culture/jyotirlingas"
              className="inline-flex items-center gap-2 bg-theme-accent text-theme-accent-text text-sm font-semibold px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              View Full Jyotirlingas Guide →
            </Link>
          </div>
        </div>
      </div>

      <DetailModal item={activeItem} onClose={() => setActiveItem(null)} />
    </div>
  );
}
