"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { DEITIES } from "@/lib/deities-data";
import { FESTIVALS } from "@/lib/festivals-data";
import { STORIES } from "@/lib/stories-data";
import { SCRIPTURES } from "@/lib/scriptures-data";
import { TEMPLES } from "@/lib/temples-data";
import { PUJA_GUIDES } from "@/lib/puja-data";
import { CULTURE_TOPICS } from "@/lib/culture-data";

function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const initialQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [submitted, setSubmitted] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
    setSubmitted(initialQuery);
  }, [initialQuery]);

  const runSearch = (term: string) => {
    const trimmed = term.trim();
    setQuery(term);
    setSubmitted(trimmed);
    if (trimmed) {
      router.replace(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.replace("/search");
    }
  };

  const q = submitted.toLowerCase().trim();

  const deityResults = !q ? [] : DEITIES.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      (d.nameHindi?.toLowerCase().includes(q) ?? false) ||
      (d.nameTelugu?.toLowerCase().includes(q) ?? false) ||
      (d.nameSanskrit?.toLowerCase().includes(q) ?? false) ||
      d.description.toLowerCase().includes(q) ||
      (d.tags?.some((t) => t.toLowerCase().includes(q)) ?? false)
  );

  const festivalResults = !q ? [] : FESTIVALS.filter(
    (f) =>
      f.name.toLowerCase().includes(q) ||
      (f.nameHindi?.toLowerCase().includes(q) ?? false) ||
      (f.nameTelugu?.toLowerCase().includes(q) ?? false) ||
      (f.nameSanskrit?.toLowerCase().includes(q) ?? false) ||
      f.description.toLowerCase().includes(q) ||
      f.tithiInfo.toLowerCase().includes(q) ||
      (f.tags?.some((t) => t.toLowerCase().includes(q)) ?? false)
  );

  const storyResults = !q ? [] : STORIES.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.story.toLowerCase().includes(q) ||
      (s.deity?.toLowerCase().includes(q) ?? false) ||
      (s.tags?.some((t) => t.toLowerCase().includes(q)) ?? false)
  );

  const scriptureResults = !q ? [] : SCRIPTURES.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      (s.titleHindi?.toLowerCase().includes(q) ?? false) ||
      (s.titleTelugu?.toLowerCase().includes(q) ?? false) ||
      s.description.toLowerCase().includes(q) ||
      s.significance.toLowerCase().includes(q)
  );

  const templeResults = !q ? [] : TEMPLES.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.deity.toLowerCase().includes(q) ||
      t.location.toLowerCase().includes(q) ||
      t.state.toLowerCase().includes(q) ||
      t.significance.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q))
  );

  const pujaResults = !q ? [] : PUJA_GUIDES.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.deity.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.purpose.toLowerCase().includes(q)
  );

  const cultureResults = !q ? [] : CULTURE_TOPICS.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.content.some(
        (sec) => sec.heading.toLowerCase().includes(q) || sec.body.toLowerCase().includes(q)
      )
  );

  const totalResults =
    deityResults.length +
    festivalResults.length +
    storyResults.length +
    scriptureResults.length +
    templeResults.length +
    pujaResults.length +
    cultureResults.length;

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Search Bar */}
      <div className="bg-gradient-to-br from-orange-900 to-amber-800 py-14 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-6 text-center">🔍 Search Sanatana</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runSearch(query)}
              placeholder="Search gods, festivals, temples, pujas, scriptures, culture..."
              className="w-full pl-12 pr-28 py-4 rounded-2xl bg-white/10 border border-amber-400/30 text-white placeholder-amber-200/60 focus:outline-none focus:ring-2 focus:ring-amber-400 text-base"
            />
            <button
              onClick={() => runSearch(query)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-xl font-medium text-sm transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {submitted && (
          <p className="text-gray-500 text-sm mb-8">
            {totalResults > 0
              ? `${totalResults} result${totalResults !== 1 ? "s" : ""} for "${submitted}"`
              : `No results found for "${submitted}"`}
          </p>
        )}

        {!submitted && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🕉️</div>
            <p className="text-gray-500 text-lg">
              Search across deities, festivals, stories, scriptures, temples, pujas, and culture
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {["Ganesha", "Deepavali", "Bhagavad Gita", "Tirumala", "Jyotirlinga", "Abhishekam", "Ayurveda"].map((s) => (
                <button
                  key={s}
                  onClick={() => runSearch(s)}
                  className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm hover:bg-orange-200 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {deityResults.length > 0 && (
          <ResultSection title="Gods & Goddesses" count={deityResults.length}>
            {deityResults.map((d) => (
              <ResultCard
                key={d.id}
                href={`/gods/${d.id}`}
                emoji={d.iconEmoji ?? "🕉️"}
                title={d.name}
                subtitle={[d.nameTelugu, d.nameHindi].filter(Boolean).join(" · ")}
                description={d.description}
                badge="Deity"
                badgeColor="bg-orange-100 text-orange-700"
              />
            ))}
          </ResultSection>
        )}

        {festivalResults.length > 0 && (
          <ResultSection title="Festivals" count={festivalResults.length}>
            {festivalResults.map((f) => (
              <ResultCard
                key={f.id}
                href={`/festivals/${f.id}`}
                emoji={f.iconEmoji ?? "🎊"}
                title={f.name}
                subtitle={[f.nameTelugu, f.month].filter(Boolean).join(" · ")}
                description={f.description}
                badge="Festival"
                badgeColor="bg-red-100 text-red-700"
              />
            ))}
          </ResultSection>
        )}

        {templeResults.length > 0 && (
          <ResultSection title="Temples & Pilgrimage" count={templeResults.length}>
            {templeResults.map((t) => (
              <ResultCard
                key={t.id}
                href={`/temples/${t.id}`}
                emoji={t.emoji}
                title={t.name}
                subtitle={`${t.deity} · ${t.location}`}
                description={t.significance}
                badge="Temple"
                badgeColor="bg-amber-100 text-amber-800"
              />
            ))}
          </ResultSection>
        )}

        {pujaResults.length > 0 && (
          <ResultSection title="Puja Guides" count={pujaResults.length}>
            {pujaResults.map((p) => (
              <ResultCard
                key={p.id}
                href={`/puja-guides/${p.id}`}
                emoji={p.emoji}
                title={p.title}
                subtitle={`${p.deity} · ${p.duration}`}
                description={p.description}
                badge="Puja Guide"
                badgeColor="bg-yellow-100 text-yellow-800"
              />
            ))}
          </ResultSection>
        )}

        {storyResults.length > 0 && (
          <ResultSection title="Stories" count={storyResults.length}>
            {storyResults.map((s) => (
              <ResultCard
                key={s.id}
                href={`/stories/${s.id}`}
                emoji={s.iconEmoji ?? "📖"}
                title={s.title}
                subtitle={s.category}
                description={s.description}
                badge="Story"
                badgeColor="bg-purple-100 text-purple-700"
              />
            ))}
          </ResultSection>
        )}

        {scriptureResults.length > 0 && (
          <ResultSection title="Scriptures" count={scriptureResults.length}>
            {scriptureResults.map((s) => (
              <ResultCard
                key={s.id}
                href={`/scriptures/${s.id}`}
                emoji={s.iconEmoji ?? "📜"}
                title={s.title}
                subtitle={[s.titleTelugu, s.category].filter(Boolean).join(" · ")}
                description={s.description}
                badge="Scripture"
                badgeColor="bg-emerald-100 text-emerald-700"
              />
            ))}
          </ResultSection>
        )}

        {cultureResults.length > 0 && (
          <ResultSection title="Culture & Traditions" count={cultureResults.length}>
            {cultureResults.map((c) => (
              <ResultCard
                key={c.id}
                href={c.dedicatedRoute ?? `/culture/${c.id}`}
                emoji={c.emoji}
                title={c.title}
                subtitle="Culture & Heritage"
                description={c.description}
                badge="Culture"
                badgeColor="bg-blue-100 text-blue-700"
              />
            ))}
          </ResultSection>
        )}

        {submitted && totalResults === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-600 text-lg mb-2">No results for &quot;{submitted}&quot;</p>
            <p className="text-gray-400 text-sm">
              Try searching for &quot;Ganesha&quot;, &quot;Deepavali&quot;, &quot;Tirumala&quot;, &quot;Abhishekam&quot;, or &quot;Jyotirlinga&quot;
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ResultSection({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        {title}
        <span className="text-sm font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{count}</span>
      </h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function ResultCard({
  href, emoji, title, subtitle, description, badge, badgeColor,
}: {
  href: string; emoji: string; title: string; subtitle: string;
  description: string; badge: string; badgeColor: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-start gap-4 bg-white border border-amber-100 rounded-2xl p-5 hover:shadow-md hover:border-orange-200 transition-all group"
    >
      <div className="text-3xl flex-shrink-0">{emoji}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
          <h3 className="font-semibold text-gray-900 group-hover:text-orange-700 transition-colors">{title}</h3>
          <span className={`text-xs px-2 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>
        </div>
        <div className="text-amber-600 text-xs mb-1">{subtitle}</div>
        <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{description}</p>
      </div>
      <div className="text-orange-400 text-lg flex-shrink-0 group-hover:translate-x-1 transition-transform">→</div>
    </Link>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-amber-50 flex items-center justify-center"><div className="text-4xl animate-pulse">🕉️</div></div>}>
      <SearchResults />
    </Suspense>
  );
}
