"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search, Sun, Moon, Globe, User, ChevronDown, Bookmark } from "lucide-react";
import { useStore } from "@/store/useStore";
import { LANGUAGE_OPTIONS } from "@/lib/languages";
import { useT } from "@/lib/translations";
import type { Language } from "@/types";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { darkMode, toggleDarkMode, language, setLanguage, bookmarks } = useStore();
  const tr = useT(language);

  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const dropTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]);

  const enterDrop = (key: string) => {
    if (dropTimer.current) clearTimeout(dropTimer.current);
    setOpenDropdown(key);
  };
  const leaveDrop = () => {
    dropTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const NAV_ITEMS = [
    { label: tr("nav.home"), href: "/" },
    {
      label: tr("nav.gods"), href: "/gods",
      children: [
        { label: `🌟 ${tr("gods.trimurti").split("—")[0].trim()}`, href: "/gods?category=trimurti" },
        { label: `🌺 ${tr("gods.tridevi").split("—")[0].trim()}`, href: "/gods?category=tridevi" },
        { label: `⭐ ${tr("gods.major")}`, href: "/gods?category=major" },
        { label: `🕉️ All Deities`, href: "/gods" },
      ],
    },
    {
      label: tr("nav.festivals"), href: "/festivals",
      children: [
        { label: "🎊 All Festivals", href: "/festivals" },
        { label: "⭐ Major Festivals", href: "/festivals?category=major" },
        { label: "🔵 Vrat & Ekadashi", href: "/festivals?category=vaishnava" },
        { label: "☀️ Harvest Festivals", href: "/festivals?category=solar" },
      ],
    },
    {
      label: tr("nav.panchangam"), href: "/panchangam",
      children: [
        { label: `📅 ${tr("common.today")}`, href: "/panchangam" },
        { label: "🗓️ Hindu Calendar", href: "/panchangam/calendar" },
        { label: "✨ Muhurtam Guide", href: "/panchangam/muhurtam" },
      ],
    },
    {
      label: tr("nav.scriptures"), href: "/scriptures",
      children: [
        { label: "📖 Bhagavad Gita", href: "/scriptures/bhagavad-gita" },
        { label: "🕉️ Vedas", href: "/scriptures?category=veda" },
        { label: "💡 Upanishads", href: "/scriptures?category=upanishad" },
        { label: "🌸 Puranas", href: "/scriptures?category=purana" },
        { label: "🏹 Ramayana", href: "/scriptures/valmiki-ramayana" },
        { label: "⚔️ Mahabharata", href: "/scriptures/mahabharata" },
      ],
    },
    { label: tr("nav.stories"), href: "/stories" },
    { label: tr("nav.puja"), href: "/puja-guides" },
    { label: "Japa Mala", href: "/japa" },
    { label: tr("nav.temples"), href: "/temples" },
    { label: tr("nav.culture"), href: "/culture" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement bar */}
      <div className="bg-gradient-to-r from-orange-700 via-amber-600 to-orange-700 text-white text-xs text-center py-1.5 px-4 hidden sm:block select-none">
        🕉️&nbsp;
        <span className="font-medium tracking-wide">
          Sanatana Dharma — Explore Hindu Culture, Wisdom &amp; Heritage
        </span>
        &nbsp;🕉️
      </div>

      {/* Nav bar */}
      <nav className={`bg-white border-b transition-shadow duration-300 ${scrolled ? "shadow-md border-amber-200" : "shadow-sm border-amber-100"}`}>
        <div className="max-w-screen-xl mx-auto px-4 h-16 flex items-center gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group mr-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow group-hover:scale-105 transition-transform">
              <span className="text-lg leading-none">🕉️</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-base font-bold text-orange-700 leading-tight tracking-wide">SANATANA</div>
              <div className="text-[9px] text-amber-600 leading-tight tracking-widest uppercase">Hindu Heritage</div>
            </div>
          </Link>

          {/* Desktop nav — full */}
          <div className="hidden xl:flex items-center gap-0.5 flex-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="relative"
                onMouseEnter={() => item.children && enterDrop(item.href)}
                onMouseLeave={leaveDrop}
              >
                <Link href={item.href}
                  className={`flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    isActive(item.href)
                      ? "text-orange-600 bg-orange-50"
                      : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3 opacity-40 flex-shrink-0" />}
                </Link>
                {item.children && openDropdown === item.href && (
                  <div
                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-amber-100 py-1.5 z-50"
                    onMouseEnter={() => enterDrop(item.href)}
                    onMouseLeave={leaveDrop}
                  >
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tablet nav — show all items compactly with horizontal overflow protection */}
          <div className="hidden lg:flex xl:hidden items-center gap-0.5 flex-1 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}
                className={`px-2 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  isActive(item.href) ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex-1 hidden xl:block" />

          {/* Right controls */}
          <div className="flex items-center gap-1 ml-auto">
            {/* Search */}
            <div className="relative" ref={searchRef}>
              <button
                onClick={() => { setSearchOpen(!searchOpen); setLangOpen(false); }}
                className="p-2 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                title="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-amber-100 p-3 z-50">
                  <input
                    type="text"
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    placeholder={tr("home.hero.search_placeholder")}
                    className="w-full px-4 py-2.5 rounded-lg border border-amber-200 bg-amber-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && searchVal.trim()) {
                        router.push(`/search?q=${encodeURIComponent(searchVal.trim())}`);
                        setSearchOpen(false);
                      }
                      if (e.key === "Escape") setSearchOpen(false);
                    }}
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {["Ganesha", "Deepavali", "Bhagavad Gita", "Tirumala"].map((s) => (
                      <button key={s}
                        onClick={() => { router.push(`/search?q=${encodeURIComponent(s)}`); setSearchOpen(false); }}
                        className="text-xs bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full hover:bg-orange-100 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Press Enter to search</p>
                </div>
              )}
            </div>

            {/* Language picker */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => { setLangOpen(!langOpen); setSearchOpen(false); }}
                className="p-2 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-colors flex items-center gap-1"
                title="Language"
              >
                <Globe className="w-5 h-5" />
                <span className="hidden sm:inline text-xs font-semibold uppercase text-gray-600 w-5 text-center">
                  {language}
                </span>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-amber-100 py-1.5 z-50 max-h-72 overflow-y-auto">
                  <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-amber-50">
                    Select Language
                  </div>
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => { setLanguage(opt.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors ${
                        language === opt.code
                          ? "text-orange-600 bg-orange-50 font-semibold"
                          : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                      }`}
                    >
                      <span>{opt.name}</span>
                      <span className={`text-xs ${language === opt.code ? "text-orange-400" : "text-gray-400"}`}>
                        {opt.nativeName}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-colors"
              title={darkMode ? "Light Mode" : "Dark Mode"}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Bookmarks */}
            <Link href="/profile#bookmarks"
              className="p-2 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-colors relative hidden sm:flex"
              title="Bookmarks"
            >
              <Bookmark className="w-5 h-5" />
              {mounted && bookmarks.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {bookmarks.length > 9 ? "9+" : bookmarks.length}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link href="/profile"
              className="p-2 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-colors hidden sm:flex"
              title="Profile"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-amber-100 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link href={item.href} onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                    isActive(item.href) ? "text-orange-600 bg-orange-50" : "text-gray-800 hover:text-orange-600 hover:bg-orange-50"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.children && <ChevronDown className="w-4 h-4 opacity-40" />}
                </Link>
                {item.children && (
                  <div className="ml-4 pl-3 border-l-2 border-amber-100 mt-0.5 mb-1 space-y-0.5">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Mobile bottom controls */}
          <div className="px-4 pb-4 pt-2 border-t border-amber-100 flex flex-col gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="w-full px-3 py-2.5 rounded-xl border border-amber-200 bg-amber-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.name} — {opt.nativeName}
                </option>
              ))}
            </select>
            <button
              onClick={toggleDarkMode}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 text-sm font-medium hover:bg-orange-50 hover:border-orange-200 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
