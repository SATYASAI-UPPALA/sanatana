"use client";
import Link from "next/link";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

const PUJA_GUIDES = [
  {
    id: "daily-puja",
    title: "Daily Home Puja",
    description: "The essential daily worship routine — morning and evening puja with Panchopachara and Shodashopachara rituals.",
    duration: "15–30 minutes",
    difficulty: "Beginner",
    emoji: "🌅",
    color: "from-orange-500 to-amber-600",
  },
  {
    id: "ganesh-puja",
    title: "Ganesh Puja",
    description: "Complete Vinayaka puja procedure — from Prana Pratishtha to Visarjan, with all mantras and offerings.",
    duration: "30–60 minutes",
    difficulty: "Intermediate",
    emoji: "🐘",
    color: "from-orange-600 to-red-700",
  },
  {
    id: "lakshmi-puja",
    title: "Lakshmi Puja",
    description: "Friday Lakshmi puja, Deepavali Lakshmi puja, and Varalakshmi Vratam complete procedure.",
    duration: "45–90 minutes",
    difficulty: "Intermediate",
    emoji: "🌼",
    color: "from-yellow-500 to-amber-600",
  },
  {
    id: "shiva-abhishekam",
    title: "Shiva Abhishekam",
    description: "Rudrabhishekam procedure — bathing Lord Shiva with 11 sacred substances while chanting Sri Rudram.",
    duration: "60–120 minutes",
    difficulty: "Advanced",
    emoji: "🕉️",
    color: "from-gray-600 to-gray-700",
  },
  {
    id: "satyanarayana-vratam",
    title: "Satyanarayana Vratam",
    description: "Complete Satyanarayana Puja — the most popular household puja in Andhra Pradesh and Telangana.",
    duration: "2–3 hours",
    difficulty: "Intermediate",
    emoji: "🔵",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "navagraha-puja",
    title: "Navagraha Puja",
    description: "Worship of the nine celestial bodies — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, and Ketu.",
    duration: "60–90 minutes",
    difficulty: "Intermediate",
    emoji: "⭐",
    color: "from-indigo-500 to-violet-600",
  },
  {
    id: "durga-puja",
    title: "Durga Puja",
    description: "Navaratri Durga Puja with Durga Saptashati path, Kanya Puja, and Havan procedure.",
    duration: "2–4 hours",
    difficulty: "Advanced",
    emoji: "⚔️",
    color: "from-red-600 to-rose-700",
  },
  {
    id: "saraswati-puja",
    title: "Saraswati Puja",
    description: "Complete Saraswati puja for Vasant Panchami and Navaratri — Ayudha Puja and Vidya Arambham.",
    duration: "30–60 minutes",
    difficulty: "Beginner",
    emoji: "🎵",
    color: "from-cyan-500 to-blue-600",
  },
];

const LIFECYCLE_RITUALS = [
  { title: "Gruhapravesam", desc: "House warming ceremony", emoji: "🏠" },
  { title: "Upanayanam", desc: "Sacred thread ceremony", emoji: "🧵" },
  { title: "Vivah (Wedding)", desc: "Hindu wedding rituals", emoji: "💍" },
  { title: "Annaprasana", desc: "First rice feeding ceremony", emoji: "🍚" },
  { title: "Namakaran", desc: "Naming ceremony", emoji: "👶" },
  { title: "Shraddha", desc: "Ancestor remembrance rituals", emoji: "🙏" },
];

export default function PujaGuidesPage() {
  const { language } = useStore();
  const tr = useT(language);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🔱</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {tr("puja.title")}
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto mb-6">
            {tr("puja.subtitle")}
          </p>
          <Link
            href="/japa"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            📿 Open 108-Bead Japa Mala Counter
          </Link>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Digital Japa Mala Featured Banner */}
        <Link
          href="/japa-mala"
          className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl p-6 border border-theme-border bg-theme-surface hover:border-theme-accent shadow-sm hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow shrink-0"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-secondary))",
              }}
            >
              📿
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-theme-accent mb-0.5">
                Interactive Mantra Counter &amp; Voiceover
              </div>
              <h2 className="text-xl font-bold text-theme-text group-hover:text-theme-accent transition-colors">
                Digital Japa Mala (20 Sacred Mantras)
              </h2>
              <p className="text-sm text-theme-muted mt-0.5">
                Chant with a 27/54/108 bead ring, temple bell chime, auto-chant voiceover, and automatic saved progress.
              </p>
            </div>
          </div>
          <span className="px-5 py-2.5 rounded-xl bg-theme-accent text-theme-accent-text text-sm font-semibold whitespace-nowrap shrink-0 group-hover:opacity-90 transition-opacity">
            Start Chanting →
          </span>
        </Link>

        {/* Important Disclaimer */}
        <div className="mb-10 bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
            <span>📌</span> Important Note on Puja Procedures
          </h3>
          <p className="text-sm text-amber-700 leading-relaxed">
            Hindu puja procedures vary significantly between regions, families, and sampradayas (traditions). The procedures shared here represent widely observed practices. However, your family may follow different customs, and some rituals require the guidance of a qualified priest (purohit). We encourage you to follow your family traditions first, and consult a knowledgeable priest for important ceremonies. These guides are for educational purposes.
          </p>
        </div>

        {/* Puja Guides Grid */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Worship & Puja Guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-14">
          {PUJA_GUIDES.map((puja) => (
            <Link
              key={puja.id}
              href={`/puja-guides/${puja.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`bg-gradient-to-br ${puja.color} p-8 text-center relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">{puja.emoji}</div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-orange-700 transition-colors">
                  {puja.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">
                  {puja.description}
                </p>
                <div className="flex gap-2 text-xs">
                  <span className="bg-orange-50 text-orange-700 px-2 py-1 rounded-full">⏱️ {puja.duration}</span>
                  <span className={`px-2 py-1 rounded-full ${
                    puja.difficulty === "Beginner"
                      ? "bg-green-50 text-green-700"
                      : puja.difficulty === "Intermediate"
                      ? "bg-yellow-50 text-yellow-700"
                      : "bg-red-50 text-red-700"
                  }`}>
                    {puja.difficulty}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Lifecycle Rituals */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Hindu Lifecycle Rituals (Samskaras)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {LIFECYCLE_RITUALS.map((ritual) => (
              <div
                key={ritual.title}
                className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-2">{ritual.emoji}</div>
                <div className="font-semibold text-gray-800 text-sm">{ritual.title}</div>
                <div className="text-gray-500 text-xs mt-1">{ritual.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Consult Note */}
        <div className="bg-gradient-to-br from-orange-900 to-amber-900 rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">🙏</div>
          <h3 className="text-xl font-bold text-white mb-3">Consult Your Family Traditions</h3>
          <p className="text-amber-200/80 text-sm max-w-xl mx-auto">
            For important ceremonies like weddings, Upanayanam, Griha Pravesh, and Shraddha rituals, we strongly recommend consulting a qualified purohit (priest) who is familiar with your regional and family traditions. These guides serve as references, not replacements for proper priestly guidance.
          </p>
        </div>
      </div>
    </div>
  );
}
