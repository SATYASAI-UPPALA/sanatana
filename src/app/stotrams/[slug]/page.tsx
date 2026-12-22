import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllStotrams, getStotramBySlug } from "@/lib/stotrams-loader";
import StotramReaderClient from "@/components/stotrams/StotramReaderClient";

export function generateStaticParams() {
  return getAllStotrams().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getStotramBySlug(slug);
  if (!entry) {
    return { title: "Stotram Not Found | Sanatana Heritage" };
  }
  return {
    title: `${entry.title.en} (${entry.title.te ?? ""}) | Sanatana Heritage`,
    description: entry.significance.en,
    keywords: entry.tags,
    openGraph: {
      title: entry.title.en,
      description: entry.subtitle?.en ?? entry.significance.en,
      type: "article",
    },
  };
}

export default async function StotramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getStotramBySlug(slug);
  if (!entry) notFound();

  const related = getAllStotrams()
    .filter((item) => item.slug !== entry.slug)
    .slice(0, 4)
    .map(({ slug: s, title, deity, category, totalCount }) => ({
      slug: s,
      title,
      deity,
      category,
      totalCount,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.title.en,
    alternativeHeadline: entry.title.te || entry.title.hi,
    description: entry.significance.en,
    author: { "@type": "Person", name: entry.composer?.en ?? "Traditional" },
    isAccessibleForFree: true,
    inLanguage: ["te", "hi", "sa", "en"],
    license: entry.source.license,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StotramReaderClient entry={entry} related={related} />
    </>
  );
}
