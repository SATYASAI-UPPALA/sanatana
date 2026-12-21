"use client";
import Link from "next/link";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

const CATEGORIES = [
  {
    emoji: "🙏",
    title: "Hindu Gods & Goddesses",
    description: "Brahma, Vishnu, Shiva, Ganesha, Lakshmi, Durga, and 300 million manifestations of the Divine.",
    href: "/gods",
    color: "from-orange-500 to-amber-600",
  },
  {
    emoji: "🪔",
    title: "Hindu Festivals",
    description: "Complete guides for every festival — why, how, and the deeper meaning behind our celebrations.",
    href: "/festivals",
    color: "from-red-500 to-orange-600",
  },
  {
    emoji: "📅",
    title: "Hindu Calendar & Panchangam",
    description: "Daily Tithi, Nakshatra, Yoga, Karana, and auspicious timings for your location.",
    href: "/panchangam",
    color: "from-blue-500 to-indigo-600",
  },
  {
    emoji: "📖",
    title: "Bhagavad Gita",
    description: "All 18 chapters with summaries, key teachings, and featured verses in Sanskrit, Telugu, Hindi, and English.",
    href: "/scriptures/bhagavad-gita",
    color: "from-emerald-500 to-teal-600",
  },
  {
    emoji: "🕉️",
    title: "Vedas & Upanishads",
    description: "The oldest scriptures in the world — Rigveda, Yajurveda, Samaveda, Atharvaveda, and principal Upanishads.",
    href: "/scriptures?category=veda",
    color: "from-violet-500 to-purple-600",
  },
  {
    emoji: "🏹",
    title: "Ramayana",
    description: "The life and journey of Lord Rama — the ideal of Dharma, devotion, and righteous living.",
    href: "/scriptures/valmiki-ramayana",
    color: "from-cyan-500 to-blue-600",
  },
  {
    emoji: "⚔️",
    title: "Mahabharata",
    description: "The greatest epic — Pandavas, Kauravas, the Kurukshetra War, and profound human truths.",
    href: "/scriptures/mahabharata",
    color: "from-rose-500 to-red-600",
  },
  {
    emoji: "🌸",
    title: "Puranas & Ancient Stories",
    description: "18 Mahapuranas — Bhagavata, Vishnu, Shiva, Devi Bhagavata, and the stories within.",
    href: "/scriptures?category=purana",
    color: "from-pink-500 to-rose-600",
  },
  {
    emoji: "🔥",
    title: "Hindu Rituals & Pujas",
    description: "Step-by-step guides for daily puja, Abhishekam, Vratam, and all major Hindu rituals.",
    href: "/puja-guides",
    color: "from-amber-500 to-yellow-600",
  },
  {
    emoji: "⛪",
    title: "Temples & Pilgrimage",
    description: "Tirupati, Kashi, Kedarnath, Somnath, Meenakshi, and India's most sacred destinations.",
    href: "/temples",
    color: "from-stone-500 to-amber-700",
  },
  {
    emoji: "🎭",
    title: "Hindu Traditions & Culture",
    description: "Symbols, philosophy, classical arts, sacred rivers, and India's ancient heritage.",
    href: "/culture",
    color: "from-green-500 to-emerald-600",
  },
  {
    emoji: "✨",
    title: "Spiritual Wisdom",
    description: "Daily shloka, Gita quotes, teachings on Dharma, Karma, Bhakti, and Moksha.",
    href: "/culture/daily-wisdom",
    color: "from-yellow-500 to-amber-500",
  },
];

export default function ExploreCategories() {
  const { language } = useStore();
  const tr = useT(language);

  return (
    <section className="py-20 bg-theme-bg transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-theme-surface border border-theme-border text-theme-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <span>🗺️</span>
            {tr("home.categories.badge")}
          </div>
          <h2 className="text-4xl font-bold text-theme-text mb-3">
            {tr("home.categories.title")}
          </h2>
          <p className="text-theme-muted max-w-xl mx-auto">
            {tr("home.categories.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group bg-theme-surface border border-theme-border rounded-2xl p-6 hover:shadow-lg hover:border-theme-accent transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 text-2xl shadow-md group-hover:scale-110 transition-transform`}
              >
                {cat.emoji}
              </div>
              <h3 className="font-bold text-theme-text mb-2 group-hover:text-theme-accent transition-colors">
                {cat.title}
              </h3>
              <p className="text-sm text-theme-muted leading-relaxed line-clamp-2">
                {cat.description}
              </p>
              <div className="mt-4 text-xs text-theme-accent font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                {tr("common.explore")} →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
