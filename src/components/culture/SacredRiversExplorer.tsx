"use client";
import { useState } from "react";
import { MapPin, Navigation, Ruler, Waves } from "lucide-react";
import { SACRED_RIVERS, type SacredRiver } from "@/lib/sacred-rivers-data";
import TempleImage from "@/components/ui/TempleImage";
import DetailModal, { type DetailModalData } from "@/components/ui/DetailModal";

export default function SacredRiversExplorer() {
  const [filter, setFilter] = useState<"all" | "sapta">("all");
  const [active, setActive] = useState<DetailModalData | null>(null);

  const visible =
    filter === "sapta" ? SACRED_RIVERS.filter((r) => r.isSaptaNadi) : SACRED_RIVERS;

  const openRiver = (river: SacredRiver) => {
    setActive({
      title: river.name,
      subtitle: river.sanskritName,
      badge: river.isSaptaNadi ? "Sapta Nadi" : "Sacred River",
      secondaryBadge: river.length,
      location: river.flowsThrough,
      imageUrl: river.imageUrl,
      emoji: river.emoji,
      highlightBox: { label: "Where It Starts (Origin)", value: river.origin },
      metaGrid: [
        { label: "Length", value: river.length },
        { label: "Merges Into / Destination", value: river.mouth },
      ],
      description: river.significance,
      extraList: { label: "Sacred Pilgrimage Places & Ghats", items: river.sacredPlaces },
      wikiUrl: river.wikiUrl,
    });
  };

  return (
    <div className="space-y-8">
      {/* Intro & Filter */}
      <div className="bg-theme-surface border border-theme-border rounded-2xl p-6 md:p-8">
        <p className="text-theme-text text-sm md:text-base leading-relaxed mb-4">
          In Hindu tradition, rivers are living goddesses — nurturers of dharma, agriculture, and spiritual awakening. The classic Sanskrit invocation calls upon the <strong>Sapta Nadi</strong> (<em>Gange cha Yamune chaiva Godavari Saraswati Narmade Sindhu Kaveri</em>) to purify sacred waters during every puja and ritual. Click any river card for full details &amp; Wikipedia article.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              filter === "all"
                ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                : "bg-theme-bg text-theme-text border-theme-border hover:border-theme-accent"
            }`}
          >
            All Sacred Rivers ({SACRED_RIVERS.length})
          </button>
          <button
            onClick={() => setFilter("sapta")}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              filter === "sapta"
                ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                : "bg-theme-bg text-theme-text border-theme-border hover:border-theme-accent"
            }`}
          >
            Sapta Nadi — 7 Vedic Rivers
          </button>
        </div>
      </div>

      {/* River Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visible.map((river) => (
          <button
            key={river.id}
            type="button"
            onClick={() => openRiver(river)}
            className="text-left group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-theme-accent transition-all flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
              <TempleImage
                src={river.imageUrl}
                alt={river.name}
                emoji={river.emoji}
                className="w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                {river.isSaptaNadi && (
                  <span className="bg-theme-accent text-theme-accent-text text-[11px] font-bold px-2.5 py-1 rounded-full">
                    Sapta Nadi
                  </span>
                )}
                <span className="bg-black/60 backdrop-blur-sm text-amber-100 text-[11px] font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                  <Ruler className="w-3 h-3" /> {river.length}
                </span>
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <h3 className="text-white font-bold text-2xl drop-shadow leading-tight">
                  {river.name}
                </h3>
                <div className="text-amber-200 text-xs mt-0.5">{river.sanskritName}</div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col space-y-4 w-full">
              {/* Origin Box (with optional origin thumbnail) */}
              <div className="bg-theme-bg border border-theme-border rounded-xl p-3.5 flex gap-3 items-start w-full">
                {river.originImageUrl && (
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-theme-border">
                    <TempleImage
                      src={river.originImageUrl}
                      alt={`Origin of ${river.name}`}
                      emoji="🏔️"
                      className="w-full h-full"
                    />
                  </div>
                )}
                <div className="text-xs leading-relaxed min-w-0">
                  <div className="font-bold text-theme-accent flex items-center gap-1 mb-0.5">
                    <Navigation className="w-3.5 h-3.5" /> Where It Starts (Origin)
                  </div>
                  <p className="text-theme-text line-clamp-2">{river.origin}</p>
                </div>
              </div>

              {/* Route & Mouth */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs w-full">
                <div>
                  <div className="font-semibold text-theme-text flex items-center gap-1 mb-0.5">
                    <Waves className="w-3.5 h-3.5 text-theme-accent-secondary" /> Flows Through
                  </div>
                  <p className="text-theme-muted line-clamp-2">{river.flowsThrough}</p>
                </div>
                <div>
                  <div className="font-semibold text-theme-text flex items-center gap-1 mb-0.5">
                    <MapPin className="w-3.5 h-3.5 text-theme-accent" /> Merges Into
                  </div>
                  <p className="text-theme-muted line-clamp-2">{river.mouth}</p>
                </div>
              </div>

              <p className="text-xs text-theme-muted leading-relaxed line-clamp-2">
                {river.significance}
              </p>

              <div className="pt-1 mt-auto text-xs font-semibold text-theme-accent group-hover:underline">
                Read full details &amp; Wikipedia article →
              </div>
            </div>
          </button>
        ))}
      </div>

      <DetailModal item={active} onClose={() => setActive(null)} />
    </div>
  );
}
