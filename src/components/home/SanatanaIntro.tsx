"use client";
import { Compass, Sparkles, BookOpen } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "What It Is & Its Importance",
    body: "Sanatana Dharma literally means \"the eternal law\" or \"the timeless way of living in harmony with cosmic truth (Rta).\" It guides humanity through universal values — Satya (truth), Ahimsa (non-violence), Karuna (compassion), Seva (selfless service), and inner balance — offering practical wisdom for mental peace, ethical living, and spiritual awakening in every age.",
  },
  {
    icon: <Compass className="w-5 h-5" />,
    title: "Origin & Ancient Roots",
    body: "Unlike traditions founded by a single person or bound to a single scripture, Sanatana Dharma evolved organically over millennia along the sacred rivers of Bharat — beginning with the visionary Rishis who revealed the Vedas, followed by the Upanishads, Itihasas (Ramayana & Mahabharata), Bhagavad Gita, and Puranas. It honours continuous inquiry, debate, and direct spiritual experience.",
  },
];

export default function SanatanaIntro() {
  return (
    <section className="py-20 bg-theme-bg transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-theme-surface border border-theme-border text-theme-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4" />
            The Eternal Way of Living
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-theme-text mb-5 leading-[1.48] md:leading-[1.42]">
            Understanding{" "}
            <span className="gradient-text inline-block pb-1">Sanatana Dharma</span>
          </h2>
          <p className="text-theme-muted text-base md:text-lg leading-[1.8]">
            More than a set of beliefs, Sanatana Dharma is the living heritage of Bharat — a profound spiritual civilization inviting every seeker to explore truth, live righteously, and recognize the Divine within all beings.
          </p>
        </div>

        {/* Importance & Origin */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="bg-theme-surface border border-theme-border rounded-2xl p-6 md:p-8 hover:border-theme-accent transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-theme-accent text-theme-accent-text flex items-center justify-center mb-4 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-theme-text mb-3">
                {item.title}
              </h3>
              <p className="text-theme-muted text-sm md:text-base leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
