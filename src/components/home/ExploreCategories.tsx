"use client";
import Link from "next/link";

const CATEGORIES = [
  {
    emoji: "🙏",
    title: "Hindu Gods & Goddesses",
    description: "Brahma, Vishnu, Shiva, Ganesha, Lakshmi, Durga, and 300 million manifestations of the Divine.",
    href: "/gods",
    color: "from-orange-500 to-amber-600",
    bg: "from-orange-50 to-amber-50",
    border: "border-orange-200",
  },
  {
    emoji: "🪔",
    title: "Hindu Festivals",
    description: "Complete guides for every festival — why, how, and the deeper meaning behind our celebrations.",
    href: "/festivals",
    color: "from-red-500 to-orange-600",
    bg: "from-red-50 to-orange-50",
    border: "border-red-200",
  },
  {
    emoji: "📅",
    title: "Hindu Calendar & Panchangam",
    description: "Daily Tithi, Nakshatra, Yoga, Karana, and auspicious timings for your location.",
    href: "/panchangam",
    color: "from-blue-500 to-indigo-600",
    bg: "from-blue-50 to-indigo-50",
    border: "border-blue-200",
  },
  {
    emoji: "📖",
    title: "Bhagavad Gita",
    description: "All 18 chapters with summaries, key teachings, and featured verses in Sanskrit, Telugu, Hindi, and English.",
    href: "/scriptures/bhagavad-gita",
    color: "from-emerald-500 to-teal-600",
    bg: "from-emerald-50 to-teal-50",
    border: "border-emerald-200",
  },
  {
    emoji: "🕉️",
    title: "Vedas & Upanishads",
    description: "The oldest scriptures in the world — Rigveda, Yajurveda, Samaveda, Atharvaveda, and principal Upanishads.",
    href: "/scriptures?category=veda",
    color: "from-violet-500 to-purple-600",
    bg: "from-violet-50 to-purple-50",
    border: "border-violet-200",
  },
  {
    emoji: "🏹",
    title: "Ramayana",
    description: "The life and journey of Lord Rama — the ideal of Dharma, devotion, and righteous living.",
    href: "/scriptures/valmiki-ramayana",
    color: "from-cyan-500 to-blue-600",
    bg: "from-cyan-50 to-blue-50",
    border: "border-cyan-200",
  },
  {
    emoji: "⚔️",
    title: "Mahabharata",
    description: "The greatest epic — Pandavas, Kauravas, the Kurukshetra War, and profound human truths.",
    href: "/scriptures/mahabharata",
    color: "from-rose-500 to-red-600",
    bg: "from-rose-50 to-red-50",
    border: "border-rose-200",
  },
  {
    emoji: "🌸",
    title: "Puranas & Ancient Stories",
    description: "18 Mahapuranas — Bhagavata, Vishnu, Shiva, Devi Bhagavata, and the stories within.",
    href: "/scriptures?category=purana",
    color: "from-pink-500 to-rose-600",
    bg: "from-pink-50 to-rose-50",
    border: "border-pink-200",
  },
  {
    emoji: "🔥",
    title: "Hindu Rituals & Pujas",
    description: "Step-by-step guides for daily puja, Abhishekam, Vratam, and all major Hindu rituals.",
    href: "/puja-guides",
    color: "from-amber-500 to-yellow-600",
    bg: "from-amber-50 to-yellow-50",
    border: "border-amber-200",
  },
  {
    emoji: "⛪",
    title: "Temples & Pilgrimage",
    description: "Tirupati, Kashi, Kedarnath, Somnath, Meenakshi, and India's most sacred destinations.",
    href: "/temples",
    color: "from-stone-500 to-amber-700",
    bg: "from-stone-50 to-amber-50",
    border: "border-stone-200",
  },
  {
    emoji: "🎭",
    title: "Hindu Traditions & Culture",
    description: "Symbols, philosophy, classical arts, sacred rivers, and India's ancient heritage.",
    href: "/culture",
    color: "from-green-500 to-emerald-600",
    bg: "from-green-50 to-emerald-50",
    border: "border-green-200",
  },
  {
    emoji: "✨",
    title: "Spiritual Wisdom",
    description: "Daily shloka, Gita quotes, teachings on Dharma, Karma, Bhakti, and Moksha.",
    href: "/culture/daily-wisdom",
    color: "from-yellow-500 to-amber-500",
    bg: "from-yellow-50 to-amber-50",
    border: "border-yellow-200",
  },
];

export default function ExploreCategories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <span>🗺️</span>
            Explore All Categories
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Your Gateway to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
              Sanatana Dharma
            </span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            From ancient scriptures to living traditions — discover every dimension of Hindu culture and spirituality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`group bg-gradient-to-br ${cat.bg} border ${cat.border} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 text-2xl shadow-md group-hover:scale-110 transition-transform`}
              >
                {cat.emoji}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-orange-700 transition-colors">
                {cat.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                {cat.description}
              </p>
              <div className="mt-4 text-xs text-orange-600 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
