"use client";
import { useState } from "react";
import NearbyTemplesModal from "@/components/layout/NearbyTemplesModal";
import { MapPin, Navigation, Sparkles } from "lucide-react";
import { useStore } from "@/store/useStore";
import { translateLocation } from "@/lib/panchangam-translations";

export default function NearbyTemplesPage() {
  const { selectedLocation, language, setLocationPromptOpen } = useStore();
  const [open, setOpen] = useState(true);

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text py-16 px-4">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <div className="text-6xl">🛕</div>
        <h1 className="text-3xl md:text-5xl font-bold text-theme-text leading-[1.4]">
          Temples Near Me &amp; Special Pujas
        </h1>
        <p className="text-theme-muted text-base md:text-lg leading-relaxed">
          Discover real nearby Hindu temples around <strong className="text-theme-accent">{translateLocation(selectedLocation.name, language)}</strong> with distance, live map preview, directions, timings, and today&apos;s special pujas based on Tithi &amp; Vara.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity shadow-md"
          >
            <Navigation className="w-4 h-4" /> Open Live Temple Map
          </button>
          <button
            onClick={() => setLocationPromptOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-theme-surface border border-theme-border text-theme-text font-semibold text-sm hover:border-theme-accent transition-colors"
          >
            <MapPin className="w-4 h-4 text-theme-accent" /> Change Location
          </button>
        </div>
        <div className="bg-theme-surface border border-theme-border rounded-2xl p-6 text-left text-sm text-theme-muted space-y-2">
          <div className="font-bold text-theme-text flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-theme-accent" /> Tip
          </div>
          <p>
            You can open this live Nearby Temples finder anytime from any page by clicking the <strong>🛕</strong> icon in the top navigation bar!
          </p>
        </div>
      </div>

      <NearbyTemplesModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
