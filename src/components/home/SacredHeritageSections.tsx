"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TempleImage from "@/components/ui/TempleImage";

const SCRIPTURES_CARDS = [
  {
    title: "The Four Vedas",
    href: "/scriptures?category=veda",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/1500-1200_BCE_Rigveda%2C_manuscript_page_sample_i%2C_Mandala_1%2C_Hymn_1_%28Sukta_1%29%2C_Adhyaya_1%2C_lines_1.1.1_to_1.1.9%2C_Sanskrit%2C_Devanagari.jpg/960px-1500-1200_BCE_Rigveda%2C_manuscript_page_sample_i%2C_Mandala_1%2C_Hymn_1_%28Sukta_1%29%2C_Adhyaya_1%2C_lines_1.1.1_to_1.1.9%2C_Sanskrit%2C_Devanagari.jpg",
    summary: "Rigveda, Yajurveda, Samaveda, and Atharvaveda — humanity's oldest revealed hymns celebrating cosmic order, nature, and sacred ritual.",
    teaching: "Truth is One; the wise express it in many ways (Ekam Sat Vipra Bahudha Vadanti).",
  },
  {
    title: "Upanishads",
    href: "/scriptures?category=upanishad",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Guru_and_DiscipleI.jpg/960px-Guru_and_DiscipleI.jpg",
    summary: "Philosophical dialogues at the heart of Vedanta inquiring deeply into consciousness, the Self (Atman), and ultimate reality (Brahman).",
    teaching: "Tat Tvam Asi (That Thou Art) — the divine essence shines within every being.",
  },
  {
    title: "Bhagavad Gita",
    href: "/scriptures/bhagavad-gita",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/BhagavadGita-19th-century-Illustrated-Sanskrit-Chapter_1.20.21.jpg/960px-BhagavadGita-19th-century-Illustrated-Sanskrit-Chapter_1.20.21.jpg",
    summary: "700 timeless verses spoken by Lord Krishna to Arjuna on the battlefield of Kurukshetra — a practical manual for dharma and inner equanimity.",
    teaching: "Perform your righteous duty without selfish attachment to its fruits.",
  },
  {
    title: "Ramayana",
    href: "/scriptures/valmiki-ramayana",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/R%C4%81ma_slays_R%C4%81va%E1%B9%87a.png/960px-R%C4%81ma_slays_R%C4%81va%E1%B9%87a.png",
    summary: "Sage Valmiki's eternal epic chronicling the life of Sri Rama, Mata Sita, Lakshmana, and Hanuman — illustrating ideal conduct and devotion.",
    teaching: "Righteousness (Dharma) always triumphs over arrogance and falsehood.",
  },
  {
    title: "Mahabharata",
    href: "/scriptures/mahabharata",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/81/Kurukshetra.jpg",
    summary: "The world's longest epic by Sage Vyasa, weaving the Pandava–Kaurava saga with deep reflections on justice, ethics, statecraft, and human nature.",
    teaching: "Yato Dharmastato Jayah — where there is Dharma, there is victory.",
  },
  {
    title: "The 18 Puranas",
    href: "/scriptures?category=purana",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Page_of_Text%2C_Folio_from_a_Bhagavata_Purana_%28Ancient_Stories_of_the_Lord%29_LACMA_M.82.62.1_%281_of_2%29.jpg/960px-Page_of_Text%2C_Folio_from_a_Bhagavata_Purana_%28Ancient_Stories_of_the_Lord%29_LACMA_M.82.62.1_%281_of_2%29.jpg",
    summary: "Vivid sacred narratives (Bhagavata, Vishnu, Shiva, Devi Bhagavata & more) teaching cosmology, devotion, ethics, and pilgrimage traditions.",
    teaching: "Loving devotion (Bhakti), humility, and remembrance purify the heart.",
  },
];

function SectionHeader({
  badge,
  title,
  subtitle,
  href,
  cta,
}: {
  badge: string;
  title: string;
  subtitle: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
      <div>
        <span className="inline-block bg-theme-surface border border-theme-border text-theme-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-theme-text leading-[1.45]">
          {title}
        </h2>
        <p className="text-theme-muted text-sm md:text-base mt-1.5 max-w-2xl">
          {subtitle}
        </p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-accent hover:underline whitespace-nowrap"
      >
        {cta} <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export default function SacredHeritageSections() {
  return (
    <div className="bg-theme-bg transition-colors duration-300">
      {/* 1. Scriptures */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <SectionHeader
            badge="📜 Sacred Texts"
            title="Scriptures of Sanatana Dharma"
            subtitle="Vedas, Upanishads, Bhagavad Gita, Ramayana, Mahabharata, and Puranas — each with summary and key teachings."
            href="/scriptures"
            cta="Explore All Scriptures"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCRIPTURES_CARDS.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                  <TempleImage
                    src={s.imageUrl}
                    alt={s.title}
                    emoji="📜"
                    position="center"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold text-xl drop-shadow">
                    {s.title}
                  </h3>
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-3">
                  <p className="text-xs text-theme-muted leading-relaxed">{s.summary}</p>
                  <div className="bg-theme-bg border-l-4 border-theme-accent-secondary pl-3 py-2 pr-2 rounded-r-lg text-xs text-theme-text mt-auto">
                    <strong className="text-theme-accent-secondary block mb-0.5">Key Teaching</strong>
                    {s.teaching}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
