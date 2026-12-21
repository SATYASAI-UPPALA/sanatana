import { notFound } from "next/navigation";
import Link from "next/link";
import { getScriptureById, SCRIPTURES } from "@/lib/scriptures-data";
import BookmarkButton from "@/components/ui/BookmarkButton";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";
import GitaAudioPlayer from "@/components/audio/GitaAudioPlayer";
import BhagavadGitaExplorer from "@/components/scriptures/BhagavadGitaExplorer";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return SCRIPTURES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const scripture = getScriptureById(id);
  if (!scripture) return {};
  return {
    title: `${scripture.title} | SANATANA`,
    description: scripture.description,
  };
}

export default async function ScripturePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scripture = getScriptureById(id);
  if (!scripture) notFound();

  const categoryColors: Record<string, string> = {
    gita: "from-emerald-800 to-teal-900",
    veda: "from-orange-800 to-amber-900",
    upanishad: "from-violet-800 to-purple-900",
    itihasa: "from-blue-800 to-indigo-900",
    purana: "from-rose-800 to-pink-900",
  };
  const heroBg = categoryColors[scripture.category] || "from-gray-800 to-gray-900";

  const isGita = scripture.id === "bhagavad-gita";

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div className={`bg-gradient-to-br ${heroBg} py-20 px-4 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-8xl mb-6">{scripture.iconEmoji || "📜"}</div>
          <div className="text-amber-300/70 text-sm uppercase tracking-widest mb-3 capitalize">
            {scripture.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">{scripture.title}</h1>
          <div className="flex flex-wrap justify-center gap-3 text-amber-200 mb-4">
            {scripture.titleTelugu && <span>{scripture.titleTelugu}</span>}
            {scripture.titleHindi && <span>· {scripture.titleHindi}</span>}
          </div>
          {(scripture.chapters || scripture.verses) && (
            <div className="flex justify-center gap-6 text-sm text-amber-200/70 mb-5">
              {scripture.chapters && <span>📑 {scripture.chapters} Chapters</span>}
              {scripture.verses && <span>📝 {scripture.verses.toLocaleString()} Verses</span>}
            </div>
          )}
          <BookmarkButton type="scripture" id={scripture.id} label="Bookmark Scripture" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {isGita ? (
          <GitaAudioPlayer />
        ) : (
          <VoiceNarrationBar
            title={scripture.title}
            contentSelector="#scripture-voice-content"
            headingLabel={`Listen to ${scripture.title}`}
          />
        )}
        <div id="scripture-voice-content">
        {/* Introduction */}
        <div className="mb-10">
          <p className="text-theme-text text-base leading-relaxed mb-4">{scripture.description}</p>
          <div className="bg-theme-surface border-l-4 border-theme-accent-secondary pl-5 py-4 rounded-r-xl">
            <div className="font-semibold text-theme-accent mb-1">Significance</div>
            <p className="text-theme-muted text-sm leading-relaxed">{scripture.significance}</p>
          </div>
        </div>

        {/* Bhagavad Gita — Full Authentic 701 Verses Explorer */}
        {isGita && <BhagavadGitaExplorer />}

        {/* Back link */}
        </div>
        <div className="mt-12 pt-8 border-t border-amber-100 flex justify-between items-center">
          <Link href="/scriptures" className="text-emerald-600 hover:text-emerald-800 font-medium">
            ← Back to Scriptures
          </Link>
          <Link href="/stories" className="text-emerald-600 hover:text-emerald-800 font-medium text-sm">
            Hindu Stories →
          </Link>
        </div>
      </div>
    </div>
  );
}
