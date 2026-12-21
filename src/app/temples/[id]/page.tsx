import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { TEMPLES_DATA, getTempleById } from "@/lib/temples-data";
import TempleImage from "@/components/ui/TempleImage";
import BookmarkButton from "@/components/ui/BookmarkButton";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";
import { MapPin, Landmark } from "lucide-react";

export async function generateStaticParams() {
  return TEMPLES_DATA.map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const temple = getTempleById(id);
  if (!temple) return {};
  return {
    title: `${temple.name} | SANATANA`,
    description: temple.significance,
  };
}

export default async function TemplePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const temple = getTempleById(id);
  if (!temple) notFound();

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero Banner with Real Photo */}
      <div className="relative h-[420px] md:h-[480px] w-full overflow-hidden">
        <TempleImage
          src={temple.imageUrl}
          alt={temple.name}
          emoji={temple.emoji}
          className="w-full h-full"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,5,0,0.92) 0%, rgba(10,5,0,0.45) 55%, rgba(10,5,0,0.25) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-10">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block bg-black/50 backdrop-blur-sm text-amber-200 border border-amber-300/30 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
              {temple.state}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 drop-shadow">
              {temple.name}
            </h1>
            <p className="text-amber-200 text-base md:text-lg font-medium">
              {temple.deity}
            </p>
            <p className="text-amber-100/80 text-sm mt-1 flex items-center gap-1.5 mb-4">
              <MapPin className="w-4 h-4 shrink-0" />
              {temple.location}
            </p>
            <BookmarkButton type="temple" id={temple.id} label="Bookmark Temple" />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <VoiceNarrationBar
          title={temple.name}
          contentSelector="#temple-voice-content"
          headingLabel={`Listen to ${temple.name} Guide`}
        />
        <div id="temple-voice-content">
        {/* Highlight Cards: Built By & Speciality */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          <div className="bg-theme-surface border border-theme-border rounded-2xl p-6">
            <div className="flex items-center gap-2 text-theme-accent font-semibold text-sm mb-2">
              <Landmark className="w-4 h-4" /> Who Built It
            </div>
            <p className="text-theme-text text-sm leading-relaxed">
              {temple.builtBy}
            </p>
          </div>
          <div className="bg-theme-surface border border-theme-border rounded-2xl p-6">
            <div className="flex items-center gap-2 text-theme-accent-secondary font-semibold text-sm mb-2">
              <span>✨</span> Speciality
            </div>
            <p className="text-theme-text text-sm leading-relaxed">
              {temple.speciality}
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <Section title="Architecture" icon="🏛️">
            <p className="text-theme-text leading-relaxed">{temple.architecture}</p>
          </Section>

          <Section title="Significance" icon="🕉️">
            <p className="text-theme-text leading-relaxed">{temple.significance}</p>
          </Section>

          <Section title="History" icon="📜">
            <p className="text-theme-text leading-relaxed">{temple.history}</p>
          </Section>

          <Section title="Temple Legend" icon="✨">
            <div className="bg-theme-surface border-l-4 border-theme-accent-secondary pl-5 py-4 pr-4 rounded-r-xl">
              <p className="text-theme-text leading-relaxed text-sm">{temple.legend}</p>
            </div>
          </Section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Section title="Major Festivals" icon="🎊">
              <ul className="space-y-2">
                {temple.festivals.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-theme-text">
                    <span className="text-theme-accent">🪔</span> {f}
                  </li>
                ))}
              </ul>
            </Section>
            <Section title="Darshan Timings" icon="⏰">
              <p className="text-theme-text text-sm leading-relaxed">{temple.timings}</p>
              <p className="text-xs text-theme-muted mt-2">
                Please verify current timings before visiting.
              </p>
            </Section>
          </div>
        </div>
        </div>

        <div className="mt-10 pt-8 border-t border-theme-border flex flex-wrap justify-between gap-4">
          <Link href="/temples" className="text-theme-accent hover:opacity-80 font-medium">
            ← All Temples
          </Link>
          <Link href="/culture/divya-desams" className="text-theme-accent-secondary hover:opacity-80 font-medium text-sm">
            Explore 108 Divya Desams →
          </Link>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-theme-surface border border-theme-border rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xl">{icon}</span>
        <h2 className="text-xl font-bold text-theme-text">{title}</h2>
      </div>
      {children}
    </div>
  );
}
