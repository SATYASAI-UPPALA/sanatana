"use client";
import { useState } from "react";
import { MapPin, Landmark, Calendar } from "lucide-react";
import type { SacredShrine } from "@/lib/sacred-circuits-data";
import TempleImage from "@/components/ui/TempleImage";
import DetailModal, { type DetailModalData } from "@/components/ui/DetailModal";

export default function SacredShrinesGallery({
  shrines,
  introTitle,
  introText,
}: {
  shrines: SacredShrine[];
  introTitle: string;
  introText: string;
}) {
  const [active, setActive] = useState<DetailModalData | null>(null);

  const openModal = (shrine: SacredShrine) => {
    const fullLoc = shrine.location.toLowerCase().includes(shrine.state.toLowerCase())
      ? shrine.location
      : `${shrine.location}, ${shrine.state}`;
    setActive({
      title: shrine.name,
      badge: `#${shrine.num}`,
      secondaryBadge: shrine.direction || shrine.state,
      location: fullLoc,
      imageUrl: shrine.imageUrl,
      emoji: "🕉️",
      builtBy: shrine.builtBy,
      year: shrine.year,
      architecture: shrine.architecture,
      speciality: shrine.speciality,
      description: `${shrine.speciality} Located in ${shrine.location}, ${shrine.state}, this revered pilgrimage shrine exemplifies enduring devotion and classical temple craftsmanship.`,
      legend: shrine.legend,
      internalHref: shrine.templeId ? `/temples/${shrine.templeId}` : undefined,
      internalLabel: "Open dedicated temple page",
      wikiUrl: shrine.wikiUrl,
    });
  };

  return (
    <div className="space-y-10">
      <div className="bg-theme-surface border border-theme-border rounded-2xl p-6 md:p-8">
        <h2 className="text-xl font-bold text-theme-text mb-2">{introTitle}</h2>
        <p className="text-theme-muted text-sm md:text-base leading-relaxed">
          {introText} Click any shrine card below to read full details, architecture, legend, and Wikipedia article.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shrines.map((shrine) => (
          <button
            key={shrine.num}
            type="button"
            onClick={() => openModal(shrine)}
            className="text-left group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-theme-accent transition-all flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
              <TempleImage
                src={shrine.imageUrl}
                alt={shrine.name}
                emoji="🕉️"
                className="w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-theme-accent text-theme-accent-text text-xs font-bold px-2.5 py-1 rounded-full shadow">
                  #{shrine.num}
                </span>
                {shrine.direction && (
                  <span className="bg-black/60 backdrop-blur-sm text-amber-200 text-xs font-medium px-2.5 py-1 rounded-full">
                    {shrine.direction}
                  </span>
                )}
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-amber-200 text-xs font-medium uppercase tracking-wide">
                  {shrine.state}
                </span>
                <h3 className="text-white font-bold text-xl leading-tight drop-shadow">
                  {shrine.name}
                </h3>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col space-y-3 text-sm w-full">
              <div className="flex items-center gap-1.5 text-theme-muted text-xs">
                <MapPin className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                <span>
                  {shrine.location.toLowerCase().includes(shrine.state.toLowerCase())
                    ? shrine.location
                    : `${shrine.location}, ${shrine.state}`}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 bg-theme-bg border border-theme-border rounded-xl p-3.5 text-xs">
                <div className="flex items-start gap-2">
                  <Landmark className="w-3.5 h-3.5 text-theme-accent shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-theme-text">Built by:</strong>{" "}
                    <span className="text-theme-muted">{shrine.builtBy}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="w-3.5 h-3.5 text-theme-accent-secondary shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-theme-text">Built / Era:</strong>{" "}
                    <span className="text-theme-muted">{shrine.year}</span>
                  </div>
                </div>
              </div>

              <div className="text-xs leading-relaxed line-clamp-2">
                <strong className="text-theme-text">Architecture: </strong>
                <span className="text-theme-muted">{shrine.architecture}</span>
              </div>

              <div className="text-xs leading-relaxed line-clamp-2">
                <strong className="text-theme-accent-secondary">Speciality: </strong>
                <span className="text-theme-muted">{shrine.speciality}</span>
              </div>

              <div className="pt-2 mt-auto text-xs font-semibold text-theme-accent group-hover:underline">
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
