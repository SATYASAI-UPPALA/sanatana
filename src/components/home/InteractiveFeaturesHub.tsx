"use client";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const FEATURES = [
  {
    emoji: "🧘‍♂️",
    badge: "AI Wisdom",
    title: "AI Guru Chatbot",
    desc: "Ask \"Karma ante enti?\", stress, anger, or dharma — get answers directly from the Bhagavad Gita.",
    href: "/ai-guru",
  },
  {
    emoji: "🌟",
    badge: "Vedic Tool",
    title: "Janma Nakshatra Finder",
    desc: "Enter Date of Birth to discover Nakshatra, Pada, Rashi, Ishta Daivam, lucky colour & day.",
    href: "/nakshatra-finder",
  },
  {
    emoji: "🛕",
    badge: "Live Maps",
    title: "Temples Near Me",
    desc: "Find nearby Hindu temples, distance, timings, directions, and today's special pujas.",
    href: "/nearby-temples",
  },
  {
    emoji: "🪔",
    badge: "Interactive",
    title: "Virtual Pooja Altar",
    desc: "Light a diya, offer flowers, ring the bell, blow shankham, and perform Aarti online.",
    href: "/virtual-pooja",
  },
  {
    emoji: "📿",
    badge: "Audio Chanting",
    title: "Digital Japa Mala",
    desc: "20 deity mantras, 108-bead ring, temple bell, and real Indian voiceover with Auto-Chant.",
    href: "/japa-mala",
  },
  {
    emoji: "🏆",
    badge: "Certificate",
    title: "Quiz — Dharma Test",
    desc: "Test your Gita, Ramayana & Mahabharata wisdom in 10 questions and download a certificate.",
    href: "/dharma-quiz",
  },
  {
    emoji: "🎧",
    badge: "Audio Stories",
    title: "Story Audio / Podcast",
    desc: "Listen to narrated Ramayana, Mahabharata, Upanishad & Purana episodes on the go.",
    href: "/story-podcast",
  },
  {
    emoji: "🤝",
    badge: "Community",
    title: "Devotee Stories",
    desc: "Share your temple visit experiences, festival memories, and photos with fellow devotees.",
    href: "/community",
  },
  {
    emoji: "📚",
    badge: "Free PDF",
    title: "Sacred E-Book Downloads",
    desc: "Download Bhagavad Gita Essentials, Hanuman Chalisa, Daily Shlokas & Yatra Guide PDFs.",
    href: "/ebooks",
  },
];

export default function InteractiveFeaturesHub() {
  return (
    <section className="py-20 bg-theme-bg transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-theme-surface border border-theme-border text-theme-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Interactive, Learning &amp; Community
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-theme-text mb-3 leading-[1.42]">
            Explore Unique <span className="gradient-text">Spiritual Experiences</span>
          </h2>
          <p className="text-theme-muted text-sm md:text-base leading-relaxed">
            Practice daily devotion, discover Vedic wisdom, test your knowledge, listen to sacred stories, and connect with devotees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className="group bg-theme-surface border border-theme-border rounded-2xl p-6 hover:border-theme-accent hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{f.emoji}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-theme-bg border border-theme-border text-[11px] font-bold text-theme-accent uppercase tracking-wider">
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-theme-text group-hover:text-theme-accent transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-theme-muted leading-relaxed">{f.desc}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-theme-accent">
                Open Now <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
