"use client";
import Link from "next/link";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

const CULTURE_TOPICS = [
  {
    id: "philosophy",
    title: "Hindu Philosophy",
    desc: "Dharma, Karma, Moksha, Artha, Kama — the six schools of philosophy and core concepts of Sanatana Dharma.",
    emoji: "🧘",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "symbols",
    title: "Hindu Symbols & Their Meanings",
    desc: "Om, Swastika, Lotus, Trishula, Shankha, Sudarshana Chakra — the deep symbolism behind sacred Hindu symbols.",
    emoji: "🔱",
    color: "from-orange-500 to-amber-600",
  },
  {
    id: "daily-wisdom",
    title: "Daily Spiritual Wisdom",
    desc: "Bhagavad Gita quotes, shlokas, teachings on living a dharmic life, and daily inspiration.",
    emoji: "☀️",
    color: "from-yellow-500 to-amber-500",
  },
  {
    id: "jyotirlingas",
    title: "12 Jyotirlingas",
    desc: "The 12 sacred abodes of Lord Shiva as pillars of cosmic light across the Indian subcontinent.",
    emoji: "🕉️",
    color: "from-gray-600 to-gray-700",
  },
  {
    id: "char-dham",
    title: "Char Dham",
    desc: "The four sacred abodes — Badrinath, Dwarka, Puri, and Rameswaram — the most important Hindu pilgrimage circuit.",
    emoji: "🏔️",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "shakti-peethas",
    title: "51 Shakti Peethas",
    desc: "The 51 sacred goddess temples where parts of Sati's body fell — the most sacred Devi temples in Hinduism.",
    emoji: "⚔️",
    color: "from-red-500 to-rose-600",
  },
  {
    id: "divya-desams",
    title: "108 Divya Desams",
    desc: "The 108 Vishnu temples glorified by the Alvars — the most sacred Vaishnava pilgrimage sites.",
    emoji: "🌸",
    color: "from-blue-600 to-cyan-700",
  },
  {
    id: "sacred-rivers",
    title: "Sacred Rivers of India",
    desc: "Ganga, Yamuna, Godavari, Saraswati, Narmada, Krishna, Kaveri — the seven sacred rivers of Hinduism.",
    emoji: "🌊",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "yoga-paths",
    title: "Four Paths of Yoga",
    desc: "Karma Yoga (action), Bhakti Yoga (devotion), Jnana Yoga (knowledge), Raja Yoga (meditation) — the four paths to moksha.",
    emoji: "🧘",
    color: "from-green-500 to-emerald-600",
  },
  {
    id: "hinduism-basics",
    title: "Understanding Hinduism",
    desc: "What is Sanatana Dharma? The basic concepts, beliefs, and practices of Hinduism for beginners.",
    emoji: "📚",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "classical-arts",
    title: "Classical Indian Arts",
    desc: "Bharatanatyam, Kuchipudi, Carnatic Music, Hindustani Music — the sacred arts born from Hindu tradition.",
    emoji: "🎭",
    color: "from-pink-500 to-rose-600",
  },
  {
    id: "ayurveda",
    title: "Ayurveda & Dharmic Living",
    desc: "The science of life rooted in Vedic tradition — diet, lifestyle, and wellness based on Hindu philosophy.",
    emoji: "🌿",
    color: "from-green-600 to-teal-700",
  },
];

const WISDOM_QUOTES = [
  { text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन", source: "Bhagavad Gita 2.47", meaning: "You have a right to perform your duty but not to the fruits of your actions." },
  { text: "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः", source: "Upanishads", meaning: "May all beings be happy. May all beings be free from illness." },
  { text: "अहं ब्रह्मास्मि", source: "Brihadaranyaka Upanishad", meaning: "I am Brahman (the universal consciousness)." },
  { text: "तत् त्वम् असि", source: "Chandogya Upanishad", meaning: "That Thou Art — the individual soul is the universal soul." },
];

export default function CulturePage() {
  const { language } = useStore();
  const tr = useT(language);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-800 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🏺</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {tr("culture.title")}
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto">
            {tr("culture.subtitle")}
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Culture Topics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-14">
          {CULTURE_TOPICS.map((topic) => (
            <Link
              key={topic.id}
              href={`/culture/${topic.id}`}
              className="group bg-white border border-amber-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center mb-4 text-2xl shadow-md group-hover:scale-110 transition-transform`}>
                {topic.emoji}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-orange-700 transition-colors">
                {topic.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                {topic.desc}
              </p>
            </Link>
          ))}
        </div>

        {/* Wisdom Quotes */}
        <div className="bg-gradient-to-br from-amber-900 to-orange-950 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">💡</div>
            <h2 className="text-2xl font-bold text-white">Wisdom of the Ages</h2>
            <p className="text-amber-300/60 text-sm mt-1">Great Mahavakyas and teachings from Hindu scriptures</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WISDOM_QUOTES.map((quote, i) => (
              <div key={i} className="bg-white/10 border border-amber-700/30 rounded-2xl p-6">
                <div className="text-amber-200 text-lg font-serif mb-2 leading-relaxed">{quote.text}</div>
                <div className="text-amber-400 text-xs font-semibold mb-2">{quote.source}</div>
                <div className="text-amber-100/70 text-sm italic">{quote.meaning}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
