import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { TEMPLES, getTempleById } from "@/lib/temples-data";
import BookmarkButton from "@/components/ui/BookmarkButton";

export async function generateStaticParams() {
  return TEMPLES.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const temple = getTempleById(id);
  if (!temple) return {};
  return { title: temple.name, description: temple.significance };
}

export default async function TemplePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const temple = getTempleById(id);
  if (!temple) notFound();

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-stone-800 via-amber-900 to-orange-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-7xl mb-5">{temple.emoji}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{temple.name}</h1>
          <p className="text-amber-200 text-base">{temple.deity}</p>
          <p className="text-amber-300/70 text-sm mt-1 mb-5">📍 {temple.location}</p>
          <BookmarkButton type="temple" id={temple.id} label="Bookmark Temple" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          <Section title="Significance" icon="🕉️">
            <p className="text-gray-700 leading-relaxed">{temple.significance}</p>
          </Section>
          <Section title="History" icon="📜">
            <p className="text-gray-700 leading-relaxed">{temple.history}</p>
          </Section>
          <Section title="Temple Legend" icon="✨">
            <div className="bg-amber-50 border-l-4 border-amber-400 pl-5 py-4 rounded-r-xl">
              <p className="text-gray-700 leading-relaxed text-sm">{temple.legend}</p>
            </div>
          </Section>
          <Section title="Architecture" icon="🏛️">
            <p className="text-gray-700 leading-relaxed">{temple.architecture}</p>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Section title="Major Festivals" icon="🎊">
              <ul className="space-y-2">
                {temple.festivals.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-orange-500">🪔</span> {f}
                  </li>
                ))}
              </ul>
            </Section>
            <Section title="Darshan Timings" icon="⏰">
              <p className="text-gray-700 text-sm leading-relaxed">{temple.timings}</p>
              <p className="text-xs text-amber-600 mt-2">Please verify current timings before visiting.</p>
            </Section>
          </div>
          {temple.coordinates && (
            <Section title="Location Coordinates" icon="🗺️">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${temple.coordinates.lat},${temple.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border border-amber-200 px-4 py-2.5 rounded-xl text-sm text-orange-700 hover:bg-orange-50 transition-colors"
              >
                📍 Open in Google Maps ({temple.coordinates.lat.toFixed(4)}°N, {temple.coordinates.lng.toFixed(4)}°E) ↗
              </a>
            </Section>
          )}
        </div>

        <div className="mt-10 pt-8 border-t border-amber-100 flex justify-between">
          <Link href="/temples" className="text-orange-600 hover:text-orange-800 font-medium">
            ← All Temples
          </Link>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xl">{icon}</span>
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      </div>
      {children}
    </div>
  );
}
