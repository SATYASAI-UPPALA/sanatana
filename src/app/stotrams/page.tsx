import { Suspense } from "react";
import type { Metadata } from "next";
import { getStotramSummaries } from "@/lib/stotrams-loader";
import StotramsHubClient from "@/components/stotrams/StotramsHubClient";

export const metadata: Metadata = {
  title: "Stotram, Chalisa & Ashtottaram Library | Sanatana Heritage",
  description:
    "Read and chant Hanuman Chalisa, Sri Venkateswara Ashtottara Shatanamavali (108 Names), Shiva Panchakshara Stotram, Ganesha Pancharatnam & Navagraha Stotram in Telugu, Devanagari & IAST with 108 tracker, Wake Lock & print support.",
  keywords: [
    "Hanuman Chalisa",
    "Venkateswara Ashtottara Shatanamavali",
    "108 names",
    "Shiva Panchakshara Stotram",
    "Ganesha Pancharatnam",
    "Navagraha Stotram",
    "Telugu stotrams",
    "Sanskrit stotrams",
  ],
  openGraph: {
    title: "Stotram, Chalisa & Ashtottaram Library — Sanatana Heritage",
    description:
      "Open-licensed devotional hymns organized by deity with multi-script support, 108-name counter, Wake Lock, WhatsApp share, and print-ready views.",
  },
};

export default function StotramsPage() {
  const summaries = getStotramSummaries();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Stotram, Chalisa & Ashtottaram Library",
    description:
      "Deity-wise Hindu devotional texts library featuring Chalisas, Ashtottarams (108 Names), and Stotrams in Telugu, Devanagari, and IAST.",
    numberOfItems: summaries.length,
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by-sa/4.0/",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-theme-bg flex items-center justify-center text-theme-muted text-sm">
            Loading Stotram Library...
          </div>
        }
      >
        <StotramsHubClient items={summaries} />
      </Suspense>
    </>
  );
}
