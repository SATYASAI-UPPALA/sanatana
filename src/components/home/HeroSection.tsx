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
      {/* Subtle blurred ambient backdrop for seamless full-bleed warmth */}
      <div
        aria-hidden="true"
        className="absolute inset-[-24px] bg-cover bg-center scale-105 blur-3xl opacity-45 pointer-events-none"
        style={{ backgroundImage: "url('/images/hero-sanatana.jpg')" }}
      />

      {/* Readability gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(110deg, rgba(14,7,3,0.92) 0%, rgba(20,10,4,0.82) 48%, rgba(16,8,2,0.45) 100%)",
        }}
      />

      {/* Bottom smooth blend into active page theme */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(18,9,3,0.35) 55%, var(--bg) 100%)",
        }}
      />

      {/* Golden aura behind artwork */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 72% 45%, var(--accent-secondary) 0%, transparent 55%)",
        }}
      />

      {/* Main Content Container (exact clearance below 36px ticker + 64px navbar = 100px) */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 pt-[124px] pb-16 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Artwork Column (Mobile/Tablet: full uncropped artwork on top so Om & Temple are always clear; Desktop: Right column) */}
          <div className="order-1 lg:order-2 lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[470px] rounded-3xl overflow-hidden border border-amber-400/45 shadow-[0_24px_70px_rgba(0,0,0,0.65)] ring-1 ring-amber-200/20 bg-[#1B0E06]"
              style={{ aspectRatio: "1283 / 1600" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-sanatana.jpg"
                alt="Sanatana Dharma artwork showing Lord Shiva, golden Om symbol, Krishna and Rama, grand golden temple gopuram, sages, conch, Nandi, and the four Vedas"
                className="w-full h-full object-contain object-center block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-amber-200/25 rounded-3xl"
              />
            </div>
          </div>

          {/* Copy, Search & Actions Column */}
          <div className="order-2 lg:order-1 lg:col-span-7 xl:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/45 backdrop-blur-sm border border-amber-400/40 text-amber-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-5">
              <span>ॐ</span>
              <span>Eternal Heritage of Bharat</span>
            </div>

            <h1
              className="notranslate text-3xl sm:text-5xl xl:text-6xl font-bold text-white mb-5 leading-[1.48] md:leading-[1.42] tracking-normal drop-shadow-md"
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
              className="notranslate text-base md:text-lg text-stone-100 mb-7 max-w-2xl mx-auto lg:mx-0 leading-[1.78] opacity-90"
              translate="no"
            >
              {tr("home.hero.subtitle")}
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto lg:mx-0 mb-7">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-theme-accent-secondary pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                placeholder={tr("home.hero.search_placeholder")}
                className="notranslate w-full pl-12 pr-32 py-4 rounded-2xl border border-theme-accent-secondary/50 bg-black/45 backdrop-blur-sm text-white placeholder-stone-200/80 focus:outline-none focus:ring-2 focus:ring-theme-accent-secondary transition-all text-sm md:text-base"
                translate="no"
              />
              <button
                onClick={handleSearch}
                className="notranslate absolute right-2 top-1/2 -translate-y-1/2 bg-theme-accent text-theme-accent-text px-4 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                translate="no"
              >
                {tr("common.search")}
              </button>
            </div>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start mb-8 notranslate"
              translate="no"
            >
              <Link
                href="/gods"
                className="inline-flex items-center justify-center gap-2 bg-theme-accent text-theme-accent-text font-semibold px-7 py-3.5 rounded-2xl shadow-lg hover:opacity-90 transition-opacity text-base"
              >
                <span>🛕</span> {tr("home.hero.cta1")}
              </Link>
              <Link
                href="/panchangam"
                className="inline-flex items-center justify-center gap-2 bg-black/40 backdrop-blur-sm border border-amber-400/65 text-white font-semibold px-7 py-3.5 rounded-2xl hover:bg-black/55 transition-all text-base"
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
                ["📿 Japa Mala", "/japa-mala"],
                ["⚔️ Navaratri", "/festivals/navaratri"],
                ["🌸 Ramayana", "/scriptures/valmiki-ramayana"],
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
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce z-10 hidden sm:block">
        <div className="w-6 h-10 rounded-full border-2 border-amber-300/70 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-amber-300 rounded-full" />
        </div>
      </div>
    </section>
  );
}
