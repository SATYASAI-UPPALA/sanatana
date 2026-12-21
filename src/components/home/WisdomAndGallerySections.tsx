"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search, BookOpen, Flame, Sparkles, Camera } from "lucide-react";
import TempleImage from "@/components/ui/TempleImage";

const DAILY_PRACTICES = [
  {
    emoji: "🪔",
    title: "Daily Puja Vidhanam",
    href: "/puja-guides/daily-puja",
    description: "Simple morning & evening home worship routine: lighting a lamp, achamanam, offering flowers, incense, naivedyam, and aarti.",
    accent: "15–30 mins daily",
  },
  {
    emoji: "🕉️",
    title: "Mantras & Shlokas (Telugu + English)",
    href: "/culture/daily-wisdom",
    telugu: "శుక్లాంబరధరం విష్ణుం శశివర్ణం చతుర్భుజమ్ | ప్రసన్నవదనం ధ్యాయేత్ సర్వ విఘ్నోపశాంతయే ||",
    english: "Shuklambaradharam Vishnum Shashivarnam Chaturbhujam | Prasanna Vadanam Dhyayet Sarva Vighnopashantaye",
    meaning: "We meditate upon the all-pervading Lord dressed in white, radiant as the moon with a serene face, to remove all obstacles.",
    accent: "Daily Opening Prayer",
  },
  {
    emoji: "🧘",
    title: "Dhyana & Meditation",
    href: "/culture/yoga-paths",
    description: "Quiet breath awareness (Pranayama), Om chanting, and mindful stillness during Brahma Muhurtam to cultivate clarity and calm.",
    accent: "Mind & Breath",
  },
  {
    emoji: "🌙",
    title: "Vratam & Fasting Rules",
    href: "/festivals?category=vaishnava",
    description: "Ekadashi, Pradosham, and festival fasting guidelines — light sattvic meals, hydration, prayer, kindness, and breaking fast cleanly.",
    accent: "Self-Discipline",
  },
];

const PHILOSOPHY_CONCEPTS = [
  {
    term: "Karma",
    sanskrit: "कर्म",
    href: "/culture/philosophy",
    summary: "The universal law of action and consequence. Every intentional thought, word, and deed plants a seed that shapes our future growth and character.",
  },
  {
    term: "Dharma",
    sanskrit: "धर्म",
    href: "/culture/philosophy",
    summary: "Righteous living, ethical responsibility, and harmony with the cosmos. Practicing truth, fairness, and compassion according to one's stage in life.",
  },
  {
    term: "Moksha",
    sanskrit: "मोक्ष",
    href: "/culture/philosophy",
    summary: "Spiritual liberation from ignorance and the cycle of rebirth — realizing one's true infinite, peaceful nature in unity with the Divine.",
  },
  {
    term: "Samsara",
    sanskrit: "संसार",
    href: "/culture/hinduism-basics",
    summary: "The continuous cycle of birth, growth, death, and rebirth through which the soul evolves, learns lessons, and matures toward liberation.",
  },
  {
    term: "Atma (Atman)",
    sanskrit: "आत्मन्",
    href: "/scriptures?category=upanishad",
    summary: "The eternal, indestructible inner Self beyond body and mind — pure witnessing consciousness identical in essence with Brahman.",
  },
];

const TRADITIONS = [
  {
    emoji: "🔴",
    title: "Why We Apply Tilak",
    href: "/culture/symbols",
    explanation: "Placed at the Ajna Chakra (center between the eyebrows) to focus awareness, cool the mind, protect vital energy, and remind us of the Divine.",
  },
  {
    emoji: "🙏",
    title: "Why We Do Namaskar",
    href: "/culture",
    explanation: "Joining both palms unites left and right hemispheres and honours the sacred Atman residing within the other person — 'The Divine in me bows to the Divine in you.'",
  },
  {
    emoji: "🔥",
    title: "Why We Perform Aarti",
    href: "/puja-guides",
    explanation: "Circling a camphor or ghee flame removes darkness (ignorance) before the deity; warming our palms over the flame reminds us to carry divine light into daily life.",
  },
  {
    emoji: "🍚",
    title: "Why We Share Prasadam",
    href: "/puja-guides",
    explanation: "Food first offered to God with gratitude transforms into sanctified 'grace' (Prasadam) — cultivating humility, thankfulness, and shared community warmth.",
  },
  {
    emoji: "🪔",
    title: "Why We Light a Diya",
    href: "/culture/symbols",
    explanation: "The lamp symbolizes wisdom dispelling darkness. Lighting a diya at dawn and dusk invokes auspiciousness, peace, and steady awareness at home.",
  },
  {
    emoji: "🪷",
    title: "Why We Offer Flowers & Touch Feet",
    href: "/culture",
    explanation: "Flowers reflect impermanence and blossoming devotion; touching elders' feet expresses humility, gratitude, and openness to their earned wisdom and blessings.",
  },
];

const ARTICLES = [
  {
    title: "Understanding Hinduism & Sanatana Dharma",
    category: "Foundations",
    readTime: "5 min read",
    summary: "Core beliefs, sacred scriptures, diversity of sampradayas, and why Sanatana Dharma is a timeless way of life.",
    href: "/culture/hinduism-basics",
  },
  {
    title: "The Six Schools of Hindu Philosophy (Shad Darshanas)",
    category: "Philosophy",
    readTime: "6 min read",
    summary: "Explore Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, and Vedanta in clear, approachable language.",
    href: "/culture/philosophy",
  },
  {
    title: "Four Paths of Yoga to Liberation",
    category: "Daily Practice",
    readTime: "4 min read",
    summary: "Karma Yoga, Bhakti Yoga, Jnana Yoga, and Raja Yoga — how different temperaments reach the same summit.",
    href: "/culture/yoga-paths",
  },
  {
    title: "Hidden Meanings of Sacred Hindu Symbols",
    category: "Culture",
    readTime: "5 min read",
    summary: "Deep symbolism behind Om, Swastika, Lotus, Trishula, and Shankha explained respectfully.",
    href: "/culture/symbols",
  },
  {
    title: "The Sacred Journey of the 12 Jyotirlingas",
    category: "Pilgrimage",
    readTime: "7 min read",
    summary: "Stories, architecture, builders, and historical eras of Lord Shiva's twelve radiant pillars of light.",
    href: "/culture/jyotirlingas",
  },
  {
    title: "Exploring All 108 Divya Desams",
    category: "Pilgrimage",
    readTime: "10 min read",
    summary: "Complete visual guide to the 108 Vishnu shrines celebrated by the 12 Alvar saints.",
    href: "/culture/divya-desams",
  },
  {
    title: "51 Shakti Peethas: Power & Devotion",
    category: "Devi Tradition",
    readTime: "8 min read",
    summary: "History, sacred relics, builders, and photos of the Divine Mother's sacred seats across South Asia.",
    href: "/culture/shakti-peethas",
  },
  {
    title: "Sacred Rivers of Bharat & Their Origins",
    category: "Heritage",
    readTime: "6 min read",
    summary: "From Gomukh to Talakaveri — where India's revered Sapta Nadi begin and why they are worshipped.",
    href: "/culture/sacred-rivers",
  },
  {
    title: "Samudra Manthan — Churning of the Cosmic Ocean",
    category: "Stories",
    readTime: "5 min read",
    summary: "How Devas and Asuras churned the ocean of milk, yielding Lakshmi, Amrita, and timeless lessons.",
    href: "/stories/samudra-manthan",
  },
];

const GALLERY_ITEMS = [
  {
    title: "Tirumala Venkateswara",
    tag: "Temple",
    href: "/temples/tirumala",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/960px-Tirumala_090615.jpg",
  },
  {
    title: "Meenakshi Amman, Madurai",
    tag: "Temple",
    href: "/temples/meenakshi",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg/960px-An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg",
  },
  {
    title: "Deepavali Lights",
    tag: "Festival",
    href: "/festivals/deepavali",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/The_Rangoli_of_Lights.jpg/960px-The_Rangoli_of_Lights.jpg",
  },
  {
    title: "Kedarnath, Himalayas",
    tag: "Jyotirlinga",
    href: "/temples/kedarnath",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/960px-Kedarnath_Temple_in_Rainy_season.jpg",
  },
  {
    title: "Ganga Ghats, Varanasi",
    tag: "Sacred River",
    href: "/culture/sacred-rivers",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Varanasiganga.jpg/960px-Varanasiganga.jpg",
  },
  {
    title: "Navaratri Celebration",
    tag: "Festival",
    href: "/festivals/navaratri",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Shardiya_Navratri_Festival_in_Pune_2020.jpg/960px-Shardiya_Navratri_Festival_in_Pune_2020.jpg",
  },
  {
    title: "Srirangam Gopuram",
    tag: "Divya Desam",
    href: "/temples/srirangam",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Ranganathaswamy_temple_tiruchirappalli.jpg/960px-Ranganathaswamy_temple_tiruchirappalli.jpg",
  },
  {
    title: "Ugadi Puja",
    tag: "Festival",
    href: "/festivals/ugadi",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg/960px-A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg",
  },
];

export default function WisdomAndGallerySections() {
  const [articleQuery, setArticleQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = articleQuery.trim().toLowerCase();
    if (!q) return ARTICLES;
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    );
  }, [articleQuery]);

  return (
    <div className="bg-theme-bg transition-colors duration-300">
      {/* 5. Daily Practices */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-theme-surface border border-theme-border text-theme-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
                <Flame className="w-3.5 h-3.5" /> Everyday Sadhana
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-theme-text">
                Daily Practices
              </h2>
              <p className="text-theme-muted text-sm md:text-base mt-1.5">
                Puja Vidhanam, mantras &amp; shlokas in Telugu + English with meaning, meditation, and fasting rules.
              </p>
            </div>
            <Link
              href="/puja-guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-accent hover:underline whitespace-nowrap"
            >
              All Puja Guides <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DAILY_PRACTICES.map((dp) => (
              <Link
                key={dp.title}
                href={dp.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl p-6 hover:border-theme-accent hover:shadow-lg transition-all flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{dp.emoji}</span>
                    <h3 className="font-bold text-theme-text text-lg group-hover:text-theme-accent transition-colors">
                      {dp.title}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-wide bg-theme-bg border border-theme-border text-theme-accent-secondary px-2.5 py-1 rounded-full shrink-0">
                    {dp.accent}
                  </span>
                </div>

                {dp.telugu ? (
                  <div className="space-y-2 text-xs bg-theme-bg border border-theme-border rounded-xl p-4">
                    <p className="text-theme-text font-semibold leading-relaxed notranslate" translate="no">
                      {dp.telugu}
                    </p>
                    <p className="text-theme-accent-secondary italic leading-relaxed notranslate" translate="no">
                      {dp.english}
                    </p>
                    <p className="text-theme-muted leading-relaxed">
                      <strong className="text-theme-text">Meaning:</strong> {dp.meaning}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-theme-muted leading-relaxed">{dp.description}</p>
                )}

                <div className="pt-4 mt-auto text-xs font-semibold text-theme-accent inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore practice <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Philosophy */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-theme-surface border border-theme-border text-theme-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Simple Wisdom
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-theme-text">
                Core Philosophy
              </h2>
              <p className="text-theme-muted text-sm md:text-base mt-1.5">
                Karma, Dharma, Moksha, Samsara, and Atma explained in clear, everyday language.
              </p>
            </div>
            <Link
              href="/culture/philosophy"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-accent hover:underline whitespace-nowrap"
            >
              Read Philosophy Guide <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PHILOSOPHY_CONCEPTS.map((c) => (
              <Link
                key={c.term}
                href={c.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl p-5 hover:border-theme-accent hover:shadow-lg transition-all flex flex-col"
              >
                <div className="text-2xl text-theme-accent-secondary font-serif mb-1 notranslate" translate="no">
                  {c.sanskrit}
                </div>
                <h3 className="font-bold text-theme-text text-lg mb-2 group-hover:text-theme-accent transition-colors">
                  {c.term}
                </h3>
                <p className="text-xs text-theme-muted leading-relaxed flex-1">
                  {c.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Culture & Traditions */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block bg-theme-surface border border-theme-border text-theme-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
                🏺 Living Customs
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-theme-text">
                Culture &amp; Traditions
              </h2>
              <p className="text-theme-muted text-sm md:text-base mt-1.5">
                Discover the timeless meaning behind Tilak, Namaskar, Aarti, Prasadam, and daily Hindu customs.
              </p>
            </div>
            <Link
              href="/culture"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-accent hover:underline whitespace-nowrap"
            >
              Explore Culture <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRADITIONS.map((tr) => (
              <Link
                key={tr.title}
                href={tr.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl p-6 hover:border-theme-accent hover:shadow-lg transition-all"
              >
                <div className="text-3xl mb-3">{tr.emoji}</div>
                <h3 className="font-bold text-theme-text text-base mb-2 group-hover:text-theme-accent transition-colors">
                  {tr.title}
                </h3>
                <p className="text-xs text-theme-muted leading-relaxed">
                  {tr.explanation}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Blog / Articles (with live search) */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-theme-surface border border-theme-border text-theme-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
                <BookOpen className="w-3.5 h-3.5" /> Read &amp; Reflect
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-theme-text">
                Blog &amp; Articles
              </h2>
              <p className="text-theme-muted text-sm md:text-base mt-1.5">
                Curated guides across philosophy, pilgrimage, festivals, and sacred stories.
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-theme-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={articleQuery}
                onChange={(e) => setArticleQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-theme-border bg-theme-surface text-theme-text placeholder:text-theme-muted text-sm focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-theme-surface border border-theme-border rounded-2xl p-8 text-center text-sm text-theme-muted">
              No articles matched &ldquo;{articleQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredArticles.map((art) => (
                <Link
                  key={art.title}
                  href={art.href}
                  className="group bg-theme-surface border border-theme-border rounded-2xl p-5 hover:border-theme-accent hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px]">
                    <span className="bg-theme-bg border border-theme-border text-theme-accent-secondary font-semibold px-2.5 py-0.5 rounded-full">
                      {art.category}
                    </span>
                    <span className="text-theme-muted">{art.readTime}</span>
                  </div>
                  <h3 className="font-bold text-theme-text text-base mb-2 group-hover:text-theme-accent transition-colors leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-theme-muted leading-relaxed line-clamp-3 mb-3">
                    {art.summary}
                  </p>
                  <div className="mt-auto text-xs font-semibold text-theme-accent inline-flex items-center gap-1">
                    Read article <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 9. Photo Gallery */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-theme-surface border border-theme-border text-theme-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
                <Camera className="w-3.5 h-3.5" /> Visual Heritage
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-theme-text">
                Temple &amp; Festival Gallery
              </h2>
              <p className="text-theme-muted text-sm md:text-base mt-1.5">
                Click any photograph to explore the sacred temple, river, or festival.
              </p>
            </div>
            <Link
              href="/temples"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-accent hover:underline whitespace-nowrap"
            >
              View All Temples <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-theme-border hover:border-theme-accent shadow-sm hover:shadow-xl transition-all bg-theme-surface"
              >
                <TempleImage
                  src={item.imageUrl}
                  alt={item.title}
                  emoji="🛕"
                  position="upper"
                  className="w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-sm text-amber-200 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full">
                  {item.tag}
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 text-white font-bold text-sm leading-snug drop-shadow">
                  {item.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
