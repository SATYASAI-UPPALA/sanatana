import { notFound } from "next/navigation";
import Link from "next/link";
import { getFestivalById, FESTIVALS } from "@/lib/festivals-data";
import FestivalDetailClient from "./FestivalDetailClient";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";
import TempleImage from "@/components/ui/TempleImage";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return FESTIVALS.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const festival = getFestivalById(id);
  if (!festival) return {};
  return {
    title: `${festival.name} — ${festival.nameTelugu} | SANATANA`,
    description: festival.description,
  };
}

export default async function FestivalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const festival = getFestivalById(id);
  if (!festival) notFound();

  const categoryColors: Record<string, string> = {
    major: "from-orange-800 to-red-900",
    vaishnava: "from-blue-800 to-indigo-900",
    solar: "from-yellow-700 to-amber-800",
    "new-year": "from-green-800 to-teal-900",
    spring: "from-pink-800 to-rose-900",
  };
  const heroBg = categoryColors[festival.category ?? "major"] || "from-orange-800 to-amber-900";

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div className={`bg-gradient-to-br ${heroBg} py-14 md:py-20 px-4 relative overflow-hidden`}>
        {festival.imageUrl && (
          <div className="absolute inset-0">
            <TempleImage
              src={festival.imageUrl}
              alt={festival.name}
              emoji={festival.iconEmoji || "🎊"}
              position="upper"
              className="w-full h-full opacity-30 blur-[2px] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-black/80" />
          </div>
        )}
        <div className="max-w-4xl mx-auto text-center relative">
          {festival.imageUrl ? (
            <div className="max-w-2xl mx-auto mb-7 rounded-2xl overflow-hidden shadow-2xl border border-amber-300/30 aspect-[16/10] bg-stone-900">
              <TempleImage
                src={festival.imageUrl}
                alt={festival.name}
                emoji={festival.iconEmoji || "🎊"}
                position="upper"
                className="w-full h-full"
              />
            </div>
          ) : (
            <div className="text-8xl mb-6">{festival.iconEmoji || "🎊"}</div>
          )}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 drop-shadow">{festival.name}</h1>
          <div className="flex flex-wrap justify-center gap-3 text-amber-200 text-lg mb-4">
            {festival.nameTelugu && <span>{festival.nameTelugu}</span>}
            {festival.nameHindi && <span>· {festival.nameHindi}</span>}
            {festival.nameSanskrit && <span>· {festival.nameSanskrit}</span>}
          </div>
          <div className="flex justify-center mb-4">
            <FestivalDetailClient id={festival.id} name={festival.name} />
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-2">
            <span className="bg-black/35 backdrop-blur-sm border border-amber-300/25 text-amber-100 px-4 py-1.5 rounded-full text-sm">
              📅 {festival.month}
            </span>
            <span className="bg-black/35 backdrop-blur-sm border border-amber-300/25 text-amber-100 px-4 py-1.5 rounded-full text-sm">
              🌙 {festival.tithiInfo}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <VoiceNarrationBar
          title={festival.name}
          contentSelector="#festival-voice-content"
          headingLabel={`Listen to ${festival.name} Guide`}
        />
        <div id="festival-voice-content" className="space-y-10">
          {/* Introduction */}
          <Section title="About This Festival" icon="🎊">
            <p className="text-theme-text leading-relaxed text-base">{festival.description}</p>
          </Section>

          {/* Significance */}
          <Section title="Religious & Spiritual Significance" icon="🕉️">
            <p className="text-theme-text leading-relaxed">{festival.significance}</p>
          </Section>

          {/* When & Tithi */}
          <Section title="When Is It Celebrated?" icon="📅">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard label="Month" value={festival.month} />
              <InfoCard label="Tithi / Date" value={festival.tithiInfo} />
              {festival.season && <InfoCard label="Season" value={festival.season} />}
            </div>
            <div className="mt-4 bg-theme-surface border border-theme-border rounded-xl p-4">
              <p className="text-sm text-theme-muted">
                ⚠️ <strong className="text-theme-accent">Important:</strong> Exact festival dates change every year based on the Hindu lunar calendar. Please consult your local Panchangam or the Panchangam section of this website for the precise date in the current year.
              </p>
            </div>
          </Section>

          {/* Associated Deities */}
          {festival.deities && festival.deities.length > 0 && (
            <Section title="Associated Gods & Goddesses" icon="🙏">
              <div className="flex flex-wrap gap-3">
                {festival.deities.map((deity) => (
                  <Link
                    key={deity}
                    href={`/gods/${deity}`}
                    className="bg-theme-surface text-theme-accent border border-theme-border hover:border-theme-accent px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors"
                  >
                    {deity} ↗
                  </Link>
                ))}
              </div>
            </Section>
          )}

          {/* Puja Steps */}
          {festival.pujaSteps && festival.pujaSteps.length > 0 && (
            <Section title="Puja Procedure — Step by Step" icon="🔱">
              <div className="space-y-3">
                {festival.pujaSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 bg-theme-surface border border-theme-border rounded-xl p-4">
                    <div className="w-7 h-7 rounded-full bg-theme-accent text-theme-accent-text text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-theme-text text-sm leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Puja Items */}
          {festival.pujaItems && festival.pujaItems.length > 0 && (
            <Section title="Required Puja Items (Puja Samagri)" icon="🌸">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {festival.pujaItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-theme-accent-secondary text-sm mt-0.5">✦</span>
                    <span className="text-theme-text text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Traditional Foods */}
          {festival.foods && festival.foods.length > 0 && (
            <Section title="Traditional Foods & Prasad" icon="🍽️">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {festival.foods.map((food, i) => (
                  <div key={i} className="bg-theme-surface border border-theme-border rounded-xl p-3 text-sm text-theme-text">
                    🍛 {food}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Regional Celebrations */}
          {festival.regions && festival.regions.length > 0 && (
            <Section title="Regional Celebrations Across India" icon="🗺️">
              <div className="space-y-3">
                {festival.regions.map((region, i) => (
                  <div key={i} className="bg-theme-surface border border-theme-border rounded-xl p-4 text-sm text-theme-text">
                    📍 {region}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Dos and Don'ts */}
          {festival.dosDonts && (
            <Section title="Do's and Don'ts" icon="📋">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {festival.dosDonts.dos.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-green-500/15 flex items-center justify-center text-xs">✓</span>
                      Do&apos;s
                    </h3>
                    <ul className="space-y-2">
                      {festival.dosDonts.dos.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-theme-text">
                          <span className="text-green-500 mt-0.5">✦</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {festival.dosDonts.donts.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-red-500 mb-3 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-red-500/15 flex items-center justify-center text-xs">✗</span>
                      Don&apos;ts
                    </h3>
                    <ul className="space-y-2">
                      {festival.dosDonts.donts.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-theme-text">
                          <span className="text-red-400 mt-0.5">●</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <p className="mt-4 text-xs text-theme-muted bg-theme-surface border border-theme-border rounded-lg p-3">
                Note: Customs and practices vary significantly between families, regions, and sampradayas. The guidelines above represent common traditions. Please follow your family traditions and consult a knowledgeable priest for specific guidance.
              </p>
            </Section>
          )}

          {/* Mantras */}
          {festival.mantras && festival.mantras.length > 0 && (
            <Section title="Mantras & Prayers" icon="🕉️">
              <div className="space-y-4">
                {festival.mantras.map((mantra, i) => (
                  <div key={i} className="bg-theme-surface border border-theme-border rounded-2xl p-6">
                    <p className="text-theme-text leading-loose font-serif">{mantra}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Stories */}
          {festival.stories && festival.stories.length > 0 && (
            <Section title="Stories & Mythology" icon="📚">
              <div className="space-y-3">
                {festival.stories.map((story, i) => (
                  <div key={i} className="bg-theme-surface border border-theme-border rounded-xl p-4 text-sm text-theme-text">
                    📖 {story}
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Link
                  href="/stories"
                  className="inline-flex items-center gap-2 text-theme-accent font-medium text-sm hover:opacity-80"
                >
                  Read Complete Stories Library →
                </Link>
              </div>
            </Section>
          )}
        </div>

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-theme-border flex justify-between items-center">
          <Link
            href="/festivals"
            className="text-theme-accent hover:opacity-80 font-medium flex items-center gap-2"
          >
            ← Back to All Festivals
          </Link>
          <Link
            href="/panchangam"
            className="text-theme-accent hover:opacity-80 font-medium text-sm"
          >
            Check Panchangam →
          </Link>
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
        <h2 className="text-xl md:text-2xl font-bold text-theme-text">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-theme-surface border border-theme-border rounded-xl p-4">
      <div className="text-xs font-semibold text-theme-accent uppercase tracking-wide mb-1">{label}</div>
      <div className="text-theme-text text-sm">{value}</div>
    </div>
  );
}
