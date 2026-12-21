import { notFound } from "next/navigation";
import Link from "next/link";
import { getDeityById, DEITIES } from "@/lib/deities-data";
import DeityDetailClient from "./DeityDetailClient";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";
import TempleImage from "@/components/ui/TempleImage";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return DEITIES.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const deity = getDeityById(id);
  if (!deity) return {};
  return {
    title: `${deity.name} — ${deity.nameTelugu} | SANATANA`,
    description: deity.description,
  };
}

export default async function DeityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deity = getDeityById(id);
  if (!deity) notFound();

  const bgColors: Record<string, string> = {
    trimurti: "from-orange-800 to-amber-900",
    tridevi: "from-rose-800 to-pink-900",
    major: "from-blue-800 to-indigo-900",
  };
  const heroBg = bgColors[deity.category] || "from-gray-800 to-gray-900";

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className={`bg-gradient-to-br ${heroBg} py-20 px-4 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          {deity.imageUrl ? (
            <div className="w-40 sm:w-48 aspect-[4/5] mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-amber-300/60 shadow-2xl bg-black/20">
              <TempleImage
                src={deity.imageUrl}
                alt={deity.name}
                emoji={deity.iconEmoji || "🕉️"}
                position="top"
                className="w-full h-full"
              />
            </div>
          ) : (
            <div className="text-8xl mb-6">{deity.iconEmoji || "🕉️"}</div>
          )}
          <div className="text-amber-300 text-sm uppercase tracking-widest mb-3 capitalize">
            {deity.category}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-3">{deity.name}</h1>
          <div className="flex flex-wrap justify-center gap-3 text-amber-200 text-lg mb-6">
            {deity.nameTelugu && <span>{deity.nameTelugu}</span>}
            {deity.nameHindi && <span>· {deity.nameHindi}</span>}
            {deity.nameSanskrit && <span>· {deity.nameSanskrit}</span>}
          </div>
          <p className="text-amber-100/80 text-lg max-w-2xl mx-auto leading-relaxed">
            {deity.significance}
          </p>
          <DeityDetailClient deity={deity} />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <VoiceNarrationBar
          title={deity.name}
          contentSelector="#deity-voice-content"
          headingLabel={`Listen About ${deity.name}`}
        />
        <div id="deity-voice-content" className="space-y-10">
          {/* Introduction */}
          <Section title="Introduction" icon="🌟">
            <p className="text-gray-700 leading-relaxed text-base">{deity.description}</p>
            {deity.origin && (
              <div className="mt-4 bg-amber-50 border-l-4 border-amber-500 pl-4 py-3 rounded-r-lg">
                <div className="text-sm font-semibold text-amber-700 mb-1">Origin & Birth</div>
                <p className="text-gray-700 text-sm leading-relaxed">{deity.origin}</p>
              </div>
            )}
          </Section>

          {/* Family */}
          {deity.family && Object.keys(deity.family).length > 0 && (
            <Section title="Family & Relationships" icon="👨‍👩‍👧‍👦">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {deity.family.consort && (
                  <InfoCard label="Consort" value={deity.family.consort} />
                )}
                {deity.family.parents && deity.family.parents.length > 0 && (
                  <InfoCard label="Parents" value={deity.family.parents.join(", ")} />
                )}
                {deity.family.children && deity.family.children.length > 0 && (
                  <InfoCard label="Children" value={deity.family.children.join(", ")} />
                )}
                {deity.family.siblings && deity.family.siblings.length > 0 && (
                  <InfoCard label="Siblings" value={deity.family.siblings.join(", ")} />
                )}
              </div>
            </Section>
          )}

          {/* Avatars */}
          {deity.avatars && deity.avatars.length > 0 && (
            <Section title="Avatars & Incarnations" icon="✨">
              <div className="flex flex-wrap gap-2">
                {deity.avatars.map((avatar, i) => (
                  <span key={i} className="bg-orange-100 text-orange-800 px-3 py-1.5 rounded-full text-sm font-medium">
                    {avatar}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {/* Symbols */}
          {deity.symbols && deity.symbols.length > 0 && (
            <Section title="Sacred Symbols & Their Meanings" icon="🔱">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {deity.symbols.map((sym, i) => (
                  <div key={i} className="bg-white border border-amber-100 rounded-xl p-4">
                    <div className="font-semibold text-gray-900 mb-1">{sym.symbol}</div>
                    <div className="text-gray-600 text-sm">{sym.meaning}</div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Mantras */}
          {deity.mantras && deity.mantras.length > 0 && (
            <Section title="Sacred Mantras & Stotras" icon="🕉️">
              <div className="space-y-6">
                {deity.mantras.map((mantra, i) => (
                  <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
                    <div className="text-lg text-gray-800 leading-loose mb-3 font-serif" style={{ fontFamily: "Georgia, serif" }}>
                      {mantra.text}
                    </div>
                    <div className="text-amber-700 text-sm font-medium">
                      Meaning: {mantra.meaning}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Teachings */}
          {deity.teachings && deity.teachings.length > 0 && (
            <Section title="Spiritual Teachings & Lessons" icon="💡">
              <ul className="space-y-3">
                {deity.teachings.map((teaching, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-amber-500 mt-0.5">✦</span>
                    <span className="text-gray-700">{teaching}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Festivals */}
          {deity.festivals && deity.festivals.length > 0 && (
            <Section title="Associated Festivals" icon="🎊">
              <div className="flex flex-wrap gap-2">
                {deity.festivals.map((festival, i) => (
                  <span key={i} className="bg-red-50 text-red-700 border border-red-200 px-3 py-1.5 rounded-full text-sm font-medium">
                    🪔 {festival}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {/* Temples */}
          {deity.temples && deity.temples.length > 0 && (
            <Section title="Important Temples" icon="⛪">
              <ul className="space-y-2">
                {deity.temples.map((temple, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-orange-500 mt-0.5">🛕</span>
                    <span className="text-gray-700">{temple}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Offerings */}
          {deity.offerings && deity.offerings.length > 0 && (
            <Section title="Traditional Offerings" icon="🌸">
              <div className="flex flex-wrap gap-2">
                {deity.offerings.map((offering, i) => (
                  <span key={i} className="bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1.5 rounded-full text-sm">
                    {offering}
                  </span>
                ))}
              </div>
            </Section>
          )}
        </div>

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-amber-100 flex justify-between items-center">
          <Link
            href="/gods"
            className="text-orange-600 hover:text-orange-800 font-medium flex items-center gap-2"
          >
            ← Back to All Deities
          </Link>
          <div className="text-sm text-gray-500">
            Explore more →{" "}
            <Link href="/stories" className="text-orange-600 hover:underline">
              Stories
            </Link>{" "}
            ·{" "}
            <Link href="/scriptures" className="text-orange-600 hover:underline">
              Scriptures
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="text-2xl">{icon}</span>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-amber-100 rounded-xl p-4">
      <div className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1">{label}</div>
      <div className="text-gray-800 text-sm">{value}</div>
    </div>
  );
}
