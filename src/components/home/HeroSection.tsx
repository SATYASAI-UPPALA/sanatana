"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Calendar } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { language } = useStore();
  const tr = useT(language);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: [
            "linear-gradient(to bottom, rgba(10,5,0,0.70) 0%, rgba(20,10,0,0.78) 50%, rgba(10,5,0,0.92) 100%)",
            "url('https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1920&q=80')",
          ].join(", "),
        }}
      />
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at center, rgba(212,175,55,0.5) 0%, transparent 70%)" }}
      />
      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {["✦","✧","⟡","✦","✧"].map((s, i) => (
          <span key={i} className="absolute text-amber-400 opacity-25 animate-pulse"
            style={{ left:`${8+i*20}%`, top:`${18+(i%3)*22}%`, animationDelay:`${i*0.9}s`, fontSize:`${0.9+(i%3)*0.4}rem` }}
          >{s}</span>
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-24 pb-16">
        <div className="mb-5 animate-float">
          <span className="text-7xl md:text-8xl drop-shadow-2xl">🕉️</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight">
          <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-300 bg-clip-text text-transparent">
            {tr("home.hero.title1")}
          </span>
          <br />
          {tr("home.hero.title2")}
        </h1>

        <p className="text-base md:text-xl text-amber-100 mb-8 max-w-2xl mx-auto leading-relaxed opacity-90">
          {tr("home.hero.subtitle")}
        </p>

        {/* Search */}
        <div className="relative max-w-xl mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim())
                router.push(`/search?q=${encodeURIComponent(query.trim())}`);
            }}
            placeholder={tr("home.hero.search_placeholder")}
            className="w-full pl-12 pr-24 py-4 rounded-2xl border border-amber-400 border-opacity-40 bg-white bg-opacity-10 text-white placeholder-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all text-sm md:text-base"
          />
          <button
            onClick={() => query.trim() && router.push(`/search?q=${encodeURIComponent(query.trim())}`)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-600 to-amber-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:from-orange-700 hover:to-amber-700 transition-all"
          >
            {tr("common.search")}
          </button>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link href="/gods"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:from-orange-700 hover:to-amber-700 transition-all text-base"
          >
            <span>🛕</span> {tr("home.hero.cta1")}
          </Link>
          <Link href="/panchangam"
            className="inline-flex items-center justify-center gap-2 bg-white bg-opacity-10 border border-amber-400 border-opacity-50 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-opacity-20 transition-all text-base"
          >
            <Calendar className="w-5 h-5" /> {tr("home.hero.cta2")}
          </Link>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            ["🐘 Ganesha","/gods/ganesha"],["🎶 Krishna","/gods/krishna"],
            ["🕉️ Shiva","/gods/shiva"],["🏹 Rama","/gods/rama"],
            ["🪔 Deepavali","/festivals/deepavali"],["📖 Bhagavad Gita","/scriptures/bhagavad-gita"],
            ["⚔️ Navaratri","/festivals/navaratri"],["🌸 Ramayana","/scriptures/valmiki-ramayana"],
          ].map(([label, href]) => (
            <Link key={href} href={href}
              className="text-xs text-amber-200 bg-white bg-opacity-10 border border-amber-400 border-opacity-25 px-3 py-1.5 rounded-full hover:bg-opacity-20 hover:border-opacity-50 transition-all"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-amber-400 border-opacity-60 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-amber-400 bg-opacity-80 rounded-full" />
        </div>
      </div>
    </section>
  );
}
