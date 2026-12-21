import { notFound } from "next/navigation";
import Link from "next/link";
import { getStoryById, STORIES } from "@/lib/stories-data";
import StoryDetailClient from "./StoryDetailClient";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return STORIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const story = getStoryById(id);
  if (!story) return {};
  return {
    title: `${story.title} | Hindu Stories | SANATANA`,
    description: story.description,
  };
}

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = getStoryById(id);
  if (!story) notFound();

  const categoryColors: Record<string, string> = {
    "Ganesha Stories": "from-orange-700 to-amber-800",
    "Vishnu Stories": "from-blue-700 to-indigo-800",
    "Shiva Stories": "from-gray-700 to-gray-800",
    "Krishna Stories": "from-blue-700 to-purple-800",
    "Hanuman Stories": "from-red-700 to-orange-800",
    "Stories from Mahabharata": "from-indigo-700 to-blue-800",
  };
  const heroBg = categoryColors[story.category] || "from-purple-700 to-indigo-800";

  // Format story into paragraphs
  const paragraphs = story.story.split("\n\n").filter(Boolean);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className={`bg-gradient-to-br ${heroBg} py-20 px-4 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-8xl mb-6">{story.iconEmoji || "📖"}</div>
          <div className="text-amber-300/70 text-sm uppercase tracking-widest mb-3">{story.category}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{story.title}</h1>
          {(story.titleTelugu || story.titleHindi) && (
            <div className="flex flex-wrap justify-center gap-3 text-amber-200 text-base mb-4">
              {story.titleTelugu && <span>{story.titleTelugu}</span>}
              {story.titleHindi && <span>· {story.titleHindi}</span>}
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            {story.isChildFriendly && (
              <span className="bg-white/10 text-amber-200 px-3 py-1 rounded-full text-sm">
                👶 Child-Friendly
              </span>
            )}
            {story.sourceScripture && (
              <span className="bg-white/10 text-amber-200 px-3 py-1 rounded-full text-sm">
                📚 {story.sourceScripture}
              </span>
            )}
          </div>
          <div className="mt-4"><StoryDetailClient id={story.id} /></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Characters */}
        {story.characters && story.characters.length > 0 && (
          <div className="mb-8 bg-white border border-amber-100 rounded-2xl p-6">
            <div className="text-sm font-semibold text-amber-700 uppercase tracking-wide mb-3">Characters in This Story</div>
            <div className="flex flex-wrap gap-2">
              {story.characters.map((char, i) => (
                <span key={i} className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-full text-sm">
                  {char}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Story Text */}
        <div className="bg-white border border-amber-100 rounded-2xl p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <div className="space-y-5">
              {paragraphs.map((para, i) => {
                const lines = para.split("\n").map((l) => l.trim()).filter(Boolean);
                const isBulletList = lines.length > 0 && lines.every((l) => l.startsWith("- "));
                if (isBulletList) {
                  return (
                    <ul key={i} className="list-disc pl-6 space-y-2 text-gray-700 text-base leading-relaxed">
                      {lines.map((line, li) => (
                        <li key={li}>{line.slice(2)}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} className="text-gray-700 leading-relaxed text-base whitespace-pre-line">
                    {para.trim()}
                  </p>
                );
              })}
            </div>
          </div>
        </div>

        {/* Moral & Significance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {story.moral && (
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
              <div className="text-lg mb-3">💡</div>
              <div className="font-bold text-amber-800 mb-2">Moral Lesson</div>
              <p className="text-gray-700 text-sm leading-relaxed">{story.moral}</p>
            </div>
          )}
          {story.spiritualSignificance && (
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-2xl p-6">
              <div className="text-lg mb-3">🕉️</div>
              <div className="font-bold text-purple-800 mb-2">Spiritual Significance</div>
              <p className="text-gray-700 text-sm leading-relaxed">{story.spiritualSignificance}</p>
            </div>
          )}
        </div>

        {/* Source */}
        {story.sourceScripture && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-8">
            <span className="text-sm text-emerald-700">
              <strong>Source Scripture:</strong> {story.sourceScripture}
            </span>
          </div>
        )}

        {/* Tags */}
        {story.tags && story.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {story.tags.map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Back link */}
        <div className="border-t border-amber-100 pt-8 flex justify-between items-center">
          <Link href="/stories" className="text-purple-600 hover:text-purple-800 font-medium">
            ← Back to Stories
          </Link>
          {story.deity && (
            <Link href={`/gods/${story.deity}`} className="text-orange-600 hover:text-orange-800 font-medium text-sm">
              Learn about this deity →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
