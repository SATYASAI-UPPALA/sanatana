"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Calendar } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const { language } = useStore();
  const tr = useT(language);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-theme-bg">
      {/* BG */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: [
            "linear-gradient(to bottom, rgba(10,5,0,0.38) 0%, rgba(15,8,0,0.52) 55%, var(--bg) 100%)",
            "url('/images/hero-sanatana.jpg')",
          ].join(", "),
        }}
      />
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, var(--accent-secondary) 0%, transparent 70%)",
        }}
      />
      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {["✦", "✧", "⟡", "✦", "✧"].map((s, i) => (
          <span
            key={i}
            className="absolute text-theme-accent-secondary opacity-40 animate-pulse"
            style={{
              left: `${8 + i * 20}%`,
              top: `${18 + (i % 3) * 22}%`,
              animationDelay: `${i * 0.9}s`,
              fontSize: `${0.9 + (i % 3) * 0.4}rem`,
            }}
          >
            {s}
          </span>
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-24 pb-16">
        <div className="mb-5 animate-float">
          <span className="text-7xl md:text-8xl drop-shadow-2xl">🕉️</span>
        </div>

        <h1
          className="notranslate text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.48] md:leading-[1.42] tracking-normal drop-shadow-md"
          translate="no"
        >
          <span
            className="inline-block bg-clip-text text-transparent py-1"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--accent-secondary), #F6D88E, var(--accent-secondary))",
            }}
          >
            {tr("home.hero.title1")}
          </span>
          <br />
          <span className="inline-block pt-1">{tr("home.hero.title2")}</span>
        </h1>

        <p
          className="notranslate text-base md:text-xl text-stone-100 mb-8 max-w-2xl mx-auto leading-[1.75] opacity-90"
          translate="no"
        >
          {tr("home.hero.subtitle")}
        </p>

        {/* Search */}
        <div className="relative max-w-xl mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-theme-accent-secondary pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim())
                window.location.href = `/search?q=${encodeURIComponent(query)}`;
            }}
            placeholder={tr("home.hero.search_placeholder")}
            className="notranslate w-full pl-12 pr-32 py-4 rounded-2xl border border-theme-accent-secondary/50 bg-black/35 backdrop-blur-sm text-white placeholder-stone-200/80 focus:outline-none focus:ring-2 focus:ring-theme-accent-secondary transition-all text-sm md:text-base"
            translate="no"
          />
          <button
            onClick={() => query.trim() && (window.location.href = `/search?q=${encodeURIComponent(query)}`)}
            className="notranslate absolute right-2 top-1/2 -translate-y-1/2 bg-theme-accent text-theme-accent-text px-4 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
            translate="no"
          >
            {tr("common.search")}
          </button>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10 notranslate" translate="no">
          <Link
            href="/gods"
            className="inline-flex items-center justify-center gap-2 bg-theme-accent text-theme-accent-text font-semibold px-8 py-4 rounded-2xl shadow-lg hover:opacity-90 transition-opacity text-base"
          >
            <span>🛕</span> {tr("home.hero.cta1")}
          </Link>
          <Link
            href="/panchangam"
            className="inline-flex items-center justify-center gap-2 bg-black/30 backdrop-blur-sm border border-theme-accent-secondary/70 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-black/45 transition-all text-base"
          >
            <Calendar className="w-5 h-5" /> {tr("home.hero.cta2")}
          </Link>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            ["🐘 Ganesha", "/gods/ganesha"],
            ["🎶 Krishna", "/gods/krishna"],
            ["🕉️ Shiva", "/gods/shiva"],
            ["🏹 Rama", "/gods/rama"],
            ["🪔 Deepavali", "/festivals/deepavali"],
            ["📖 Bhagavad Gita", "/scriptures/bhagavad-gita"],
            ["⚔️ Navaratri", "/festivals/navaratri"],
            ["🌸 Ramayana", "/scriptures/valmiki-ramayana"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-xs text-stone-100 bg-black/35 backdrop-blur-sm border border-theme-accent-secondary/40 px-3 py-1.5 rounded-full hover:bg-black/55 hover:border-theme-accent-secondary transition-all"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-theme-accent-secondary/70 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-theme-accent-secondary rounded-full" />
        </div>
      </div>
    </section>
  );
}
