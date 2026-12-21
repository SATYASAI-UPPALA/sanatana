import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { PUJA_GUIDES, getPujaGuideById } from "@/lib/puja-data";
import InteractivePujaChecklist from "@/components/puja/InteractivePujaChecklist";
import BookmarkButton from "@/components/ui/BookmarkButton";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";

export async function generateStaticParams() {
  return PUJA_GUIDES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const guide = getPujaGuideById(id);
  if (!guide) return {};
  return { title: `${guide.title} | Puja Guides`, description: guide.purpose };
}

export default async function PujaGuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const guide = getPujaGuideById(id);
  if (!guide) notFound();

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-7xl mb-5">{guide.emoji}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{guide.title}</h1>
          <p className="text-amber-200 text-base">{guide.deity}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-4 mb-5">
            <span className="bg-white/10 text-amber-200 px-4 py-1.5 rounded-full text-sm">⏱️ {guide.duration}</span>
            <span className="bg-white/10 text-amber-200 px-4 py-1.5 rounded-full text-sm">📊 {guide.difficulty}</span>
          </div>
          <BookmarkButton type="puja" id={guide.id} label="Bookmark Guide" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <VoiceNarrationBar
          title={guide.title}
          contentSelector="#puja-voice-content"
          headingLabel={`Hands-Free ${guide.title} Instructions`}
        />
        <div id="puja-voice-content" className="space-y-10">
          <Section title="Purpose" icon="🎯">
            <p className="text-gray-700 leading-relaxed">{guide.purpose}</p>
          </Section>
          <Section title="Significance" icon="🕉️">
            <p className="text-gray-700 leading-relaxed">{guide.significance}</p>
          </Section>

          {/* Interactive Samagri + Step-by-Step Checklist */}
          <InteractivePujaChecklist items={guide.items} steps={guide.steps} />

          <Section title="Mantras & Prayers" icon="🕉️">
            <div className="space-y-3">
              {guide.mantras.map((mantra, i) => (
                <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
                  <p className="text-gray-800 text-sm leading-relaxed font-serif">{mantra}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Practical Tips" icon="💡">
            <ul className="space-y-2">
              {guide.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <div className="mt-10 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-sm text-amber-700">
            <strong>📌 Note:</strong> Puja procedures vary between families, regions, and sampradayas. Always follow your family traditions and consult a qualified purohit for important ceremonies.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-amber-100 flex justify-between items-center flex-wrap gap-3">
          <Link href="/puja-guides" className="text-orange-600 hover:text-orange-800 font-medium">
            ← All Puja Guides
          </Link>
          <Link href="/japa" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            Open Japa Mala Counter →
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
