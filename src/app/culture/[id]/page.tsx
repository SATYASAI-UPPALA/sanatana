import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CULTURE_TOPICS, getCultureTopicById } from "@/lib/culture-data";
import BookmarkButton from "@/components/ui/BookmarkButton";

export async function generateStaticParams() {
  return CULTURE_TOPICS.filter((c) => !c.dedicatedRoute).map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const page = getCultureTopicById(id);
  if (!page) return {};
  return { title: page.title, description: page.description };
}

export default async function CultureSubPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = getCultureTopicById(id);
  if (!page) notFound();

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-amber-800 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-7xl mb-5">{page.emoji}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{page.title}</h1>
          <p className="text-amber-200 max-w-xl mx-auto mb-5">{page.description}</p>
          <BookmarkButton type="culture" id={page.id} label="Bookmark Topic" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {page.content.map((section, i) => (
            <div key={i} className="bg-white border border-amber-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-bold text-gray-900 mb-4">{section.heading}</h2>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">{section.body}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-amber-100 flex justify-between">
          <Link href="/culture" className="text-orange-600 hover:text-orange-800 font-medium">
            ← Culture & Traditions
          </Link>
          <Link href="/scriptures" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            Sacred Scriptures →
          </Link>
        </div>
      </div>
    </div>
  );
}
