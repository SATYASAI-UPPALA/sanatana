import { notFound } from "next/navigation";
import Link from "next/link";
import { getScriptureById, SCRIPTURES } from "@/lib/scriptures-data";
import {
  GitaProgressBanner,
  GitaChapterToggle,
  CopyVerseButton,
} from "@/components/scriptures/GitaChapterProgress";
import BookmarkButton from "@/components/ui/BookmarkButton";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";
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
    <div className="min-h-screen bg-cream">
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

      <div className="max-w-4xl mx-auto px-4 py-12">
        <VoiceNarrationBar
          title={scripture.title}
          contentSelector="#scripture-voice-content"
          headingLabel={`Listen to ${scripture.title}`}
        />
        <div id="scripture-voice-content">
        {/* Introduction */}
        <div className="mb-10">
          <p className="text-gray-700 text-base leading-relaxed mb-4">{scripture.description}</p>
          <div className="bg-amber-50 border-l-4 border-amber-500 pl-5 py-4 rounded-r-xl">
            <div className="font-semibold text-amber-700 mb-1">Significance</div>
            <p className="text-gray-700 text-sm leading-relaxed">{scripture.significance}</p>
          </div>
        </div>

        {/* Bhagavad Gita — Chapters */}
        {isGita && scripture.content && scripture.content.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">📖</span>
              <h2 className="text-2xl font-bold text-gray-900">All 18 Chapters</h2>
            </div>
            <GitaProgressBanner totalChapters={scripture.content.length} />
            <div className="space-y-6">
              {scripture.content.map((chapter) => (
                <div key={chapter.number} className="bg-white border border-amber-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 px-6 py-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">
                      {chapter.number}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900">{chapter.title}</h3>
                      {chapter.titleSanskrit && (
                        <div className="text-amber-600 text-sm">{chapter.titleSanskrit}</div>
                      )}
                    </div>
                    <GitaChapterToggle chapterNumber={chapter.number} />
                  </div>
                  <div className="px-6 py-4">
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{chapter.summary}</p>

                    {/* Key Teachings */}
                    {chapter.keyTeachings && chapter.keyTeachings.length > 0 && (
                      <div className="mb-4">
                        <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wide mb-2">
                          Key Teachings
                        </div>
                        <ul className="space-y-1">
                          {chapter.keyTeachings.map((teaching, i) => (
                            <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                              <span className="text-amber-400 mt-0.5">✦</span>
                              {teaching}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Featured Verses (show all included verses — previously sliced out BG 2.47!) */}
                    {chapter.verses && chapter.verses.map((verse) => (
                      <div key={verse.number} className="mt-4 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="text-xs text-amber-600 font-semibold">
                            Chapter {chapter.number}, Verse {verse.number}
                          </div>
                          <CopyVerseButton
                            sanskrit={verse.sanskrit}
                            transliteration={verse.transliteration}
                            englishMeaning={verse.englishMeaning}
                            reference={`Bhagavad Gita ${chapter.number}.${verse.number}`}
                          />
                        </div>
                        <div className="text-base text-gray-800 leading-loose mb-3 font-serif" style={{ fontFamily: "Georgia, serif" }}>
                          {verse.sanskrit}
                        </div>
                        <div className="text-xs text-gray-500 italic mb-3">
                          {verse.transliteration}
                        </div>
                        <div className="border-t border-amber-100 pt-3">
                          <div className="text-xs font-semibold text-gray-700 mb-1">English</div>
                          <p className="text-sm text-gray-700 leading-relaxed mb-2">{verse.englishMeaning}</p>
                          {verse.teluguMeaning && (
                            <>
                              <div className="text-xs font-semibold text-gray-700 mb-1">తెలుగు</div>
                              <p className="text-sm text-gray-600 leading-relaxed mb-2">{verse.teluguMeaning}</p>
                            </>
                          )}
                          {verse.hindiMeaning && (
                            <>
                              <div className="text-xs font-semibold text-gray-700 mb-1">हिन्दी</div>
                              <p className="text-sm text-gray-600 leading-relaxed mb-2">{verse.hindiMeaning}</p>
                            </>
                          )}
                          {verse.explanation && (
                            <div className="mt-3 bg-white/70 rounded-lg p-3">
                              <div className="text-xs font-semibold text-emerald-700 mb-1">Explanation</div>
                              <p className="text-xs text-gray-600 leading-relaxed">{verse.explanation}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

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
