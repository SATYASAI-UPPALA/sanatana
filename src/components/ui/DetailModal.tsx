"use client";
import { useEffect } from "react";
import Link from "next/link";
import {
  X,
  MapPin,
  Landmark,
  Calendar,
  Building2,
  ExternalLink,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import TempleImage from "@/components/ui/TempleImage";

export interface DetailModalData {
  title: string;
  subtitle?: string;
  badge?: string;
  secondaryBadge?: string;
  location?: string;
  imageUrl?: string;
  emoji?: string;
  highlightBox?: { label: string; value: string };
  builtBy?: string;
  year?: string;
  architecture?: string;
  speciality?: string;
  description: string;
  legend?: string;
  extraList?: { label: string; items: string[] };
  metaGrid?: Array<{ label: string; value: string }>;
  internalHref?: string;
  internalLabel?: string;
  wikiUrl?: string;
}

export default function DetailModal({
  item,
  onClose,
}: {
  item: DetailModalData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-theme-surface border border-theme-border rounded-3xl shadow-2xl">
        {/* Hero Image */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-theme-bg">
          <TempleImage
            src={item.imageUrl || ""}
            alt={item.title}
            emoji={item.emoji || "🛕"}
            position="upper"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/55 hover:bg-black/75 text-white transition-colors"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            {(item.badge || item.secondaryBadge) && (
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                {item.badge && (
                  <span className="bg-theme-accent text-theme-accent-text text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
                {item.secondaryBadge && (
                  <span className="bg-black/60 text-amber-200 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {item.secondaryBadge}
                  </span>
                )}
              </div>
            )}
            <h2
              id="detail-modal-title"
              className="text-2xl font-bold text-white leading-tight drop-shadow"
            >
              {item.title}
            </h2>
            {item.subtitle && (
              <p className="text-amber-200/90 text-xs mt-0.5">{item.subtitle}</p>
            )}
            {item.location && (
              <p className="text-amber-100/85 text-xs mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {item.location}
              </p>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-sm">
          {item.highlightBox && (
            <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-theme-accent mb-1">
                {item.highlightBox.label}
              </div>
              <div className="text-theme-text font-medium leading-relaxed">
                {item.highlightBox.value}
              </div>
            </div>
          )}

          {(item.builtBy || item.year) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.builtBy && (
                <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-theme-accent-secondary mb-1">
                    <Landmark className="w-3.5 h-3.5" /> Built By / Patronage
                  </div>
                  <div className="text-xs text-theme-text leading-relaxed">
                    {item.builtBy}
                  </div>
                </div>
              )}
              {item.year && (
                <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-theme-accent mb-1">
                    <Calendar className="w-3.5 h-3.5" /> Built / Era
                  </div>
                  <div className="text-xs text-theme-text leading-relaxed">
                    {item.year}
                  </div>
                </div>
              )}
            </div>
          )}

          {item.metaGrid && item.metaGrid.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.metaGrid.map((m) => (
                <div
                  key={m.label}
                  className="bg-theme-bg border border-theme-border rounded-2xl p-4"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-theme-accent-secondary mb-1">
                    {m.label}
                  </div>
                  <div className="text-xs text-theme-text leading-relaxed">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {item.architecture && (
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-theme-text mb-1.5">
                <Building2 className="w-4 h-4 text-theme-accent-secondary" /> Architecture
              </div>
              <p className="text-theme-muted text-sm leading-relaxed">
                {item.architecture}
              </p>
            </div>
          )}

          {item.speciality && (
            <div>
              <div className="text-sm font-bold text-theme-text mb-1.5">
                Speciality &amp; Significance
              </div>
              <p className="text-theme-muted text-sm leading-relaxed">
                {item.speciality}
              </p>
            </div>
          )}

          <div>
            <div className="text-sm font-bold text-theme-text mb-1.5">
              About This Sacred Place
            </div>
            <p className="text-theme-muted text-sm leading-relaxed">
              {item.description}
            </p>
          </div>

          {item.legend && (
            <div className="bg-theme-bg border-l-4 border-theme-accent-secondary pl-4 py-3 pr-4 rounded-r-xl">
              <div className="text-xs font-semibold text-theme-accent-secondary mb-1">
                Sacred Legend
              </div>
              <p className="text-theme-muted text-xs leading-relaxed">
                {item.legend}
              </p>
            </div>
          )}

          {item.extraList && item.extraList.items.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-theme-text mb-2">
                {item.extraList.label}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.extraList.items.map((val) => (
                  <span
                    key={val}
                    className="text-[11px] bg-theme-bg border border-theme-border text-theme-accent-secondary px-2.5 py-1 rounded-full"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Ask user if they want to read the full Wikipedia article */}
          {item.wikiUrl && (
            <div className="bg-theme-bg border border-theme-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <BookOpen className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                <div className="text-xs">
                  <div className="font-semibold text-theme-text">
                    Want to read more?
                  </div>
                  <div className="text-theme-muted">
                    Open the full encyclopedia article on Wikipedia.
                  </div>
                </div>
              </div>
              <a
                href={item.wikiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-theme-accent text-theme-accent-text text-xs font-semibold hover:opacity-90 transition-opacity shrink-0"
              >
                Read Wikipedia Article <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-2 border-t border-theme-border flex flex-wrap items-center justify-between gap-3">
            {item.internalHref ? (
              <Link
                href={item.internalHref}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-theme-accent hover:underline"
              >
                {item.internalLabel || "Open full temple page"} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <span />
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-theme-border bg-theme-bg text-theme-text text-xs font-semibold hover:border-theme-accent transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
