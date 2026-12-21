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

  const handleSearch = () => {
    const trimmed = query.trim();
    if (trimmed) router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#120904]">
      {/* Ambient blurred full-bleed backdrop for seamless edge-to-edge warmth on wide screens */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-[-24px] bg-cover bg-[50%_20%] scale-105 blur-2xl opacity-55"
        style={{ backgroundImage: "url('/images/hero-sanatana.jpg')" }}
      />

      {/* Mobile / Tablet full-bleed hero image accurately anchored to preserve Om, Shiva, Krishna & Gopuram */}
      <img
        src="/images/hero-sanatana.jpg"
        alt="Sacred Hindu temple beside a river with Om, deities, sages, conch, and the four Vedas"
        className="lg:hidden absolute inset-0 w-full h-full object-cover object-[50%_18%]"
      />

      {/* Layered readability & bottom-blend scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(110deg, rgba(12,6,2,0.88) 0%, rgba(18,9,3,0.72) 48%, rgba(16,8,2,0.34) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(18,9,3,0.35) 55%, var(--bg) 100%)",
        }}
      />

      {/* Subtle golden aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 72% 40%, var(--accent-secondary) 0%, transparent 58%)",
        }}
      />

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-[112px] pb-16 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy, Search & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-amber-400/40 text-amber-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-5">
              <span>🕉️</span>
              <span>Eternal Heritage of Bharat</span>
            </div>

            <h1
              className="notranslate text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-[1.35] md:leading-[1.28] tracking-normal drop-shadow-md"
              translate="no"
            >
              <span
                className="inline-block bg-clip-text text-transparent py-0.5"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #D4AF37, #F6D88E, #FF9F43)",
                }}
              >
                {tr("home.hero.title1")}
              </span>
              <br />
              <span className="inline-block pt-0.5">{tr("home.hero.title2")}</span>
            </h1>

            <p
              className="notranslate text-base md:text-lg text-stone-100/90 mb-8 max-w-xl mx-auto lg:mx-0 leading-[1.7]"
              translate="no"
            >
              {tr("home.hero.subtitle")}
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto lg:mx-0 mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-300 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                placeholder={tr("home.hero.search_placeholder")}
                className="notranslate w-full pl-12 pr-32 py-4 rounded-2xl border border-amber-400/45 bg-black/45 backdrop-blur-md text-white placeholder-stone-200/75 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all text-sm md:text-base"
                translate="no"
              />
              <button
                type="button"
                onClick={handleSearch}
                className="notranslate absolute right-2 top-1/2 -translate-y-1/2 bg-theme-accent text-theme-accent-text px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                translate="no"
              >
                {tr("common.search")}
              </button>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 notranslate" translate="no">
              <Link
                href="/gods"
                className="inline-flex items-center justify-center gap-2 bg-theme-accent text-theme-accent-text font-semibold px-8 py-4 rounded-2xl shadow-lg hover:opacity-90 transition-opacity text-base"
              >
                <span>🛕</span> {tr("home.hero.cta1")}
              </Link>
              <Link
                href="/panchangam"
                className="inline-flex items-center justify-center gap-2 bg-black/40 backdrop-blur-sm border border-amber-400/65 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-black/55 transition-all text-base"
              >
                <Calendar className="w-5 h-5" /> {tr("home.hero.cta2")}
              </Link>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {[
                ["🐘 Ganesha", "/gods/ganesha"],
                ["🎶 Krishna", "/gods/krishna"],
                ["🕉️ Shiva", "/gods/shiva"],
                ["🏹 Rama", "/gods/rama"],
                ["🪔 Deepavali", "/festivals/deepavali"],
                ["📖 Bhagavad Gita", "/scriptures/bhagavad-gita"],
                ["📿 Japa Mala", "/japa"],
                ["⚔️ Navaratri", "/festivals/navaratri"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-xs text-stone-100 bg-black/40 backdrop-blur-sm border border-amber-400/35 px-3 py-1.5 rounded-full hover:bg-black/60 hover:border-amber-300 transition-all"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Complete Uncropped 4:5 Portrait Artwork Frame (Desktop) */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative w-full max-w-[460px] aspect-[4/5] rounded-3xl overflow-hidden border border-amber-400/45 shadow-[0_24px_70px_rgba(0,0,0,0.65)] ring-1 ring-amber-200/20">
              <img
                src="/images/hero-sanatana.jpg"
                alt="Sanatana Dharma artwork showing Lord Shiva, golden Om, Krishna and Rama, grand temple gopuram, sages, Shankha conch, Nandi, and the four Vedas"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle warm inner frame sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-amber-200/25 rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce z-10 hidden sm:block">
        <div className="w-6 h-10 rounded-full border-2 border-amber-300/70 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-amber-300 rounded-full" />
        </div>
      </div>
    </section>
  );
}
