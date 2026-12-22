"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Globe, User, ChevronDown, Bookmark, MapPin, Palette, Check } from "lucide-react";
import { useStore } from "@/store/useStore";
import { LANGUAGE_OPTIONS } from "@/lib/languages";
import { THEME_OPTIONS, getThemeOption } from "@/lib/themes";
import { useT } from "@/lib/translations";
import { translateLocation } from "@/lib/panchangam-translations";
import DailySpecialTicker from "@/components/layout/DailySpecialTicker";
import NearbyTemplesModal from "@/components/layout/NearbyTemplesModal";
import type { Language } from "@/types";

export default function Navbar() {
  const pathname = usePathname();
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    bookmarks,
    selectedLocation,
    setLocationPromptOpen,
  } = useStore();
  const tr = useT(language);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileKey, setExpandedMobileKey] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [nearbyOpen, setNearbyOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const dropTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setExpandedMobileKey(null);
  }, [pathname]);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) setThemeOpen(false);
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

  const activeTheme = getThemeOption(theme);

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
        { label: "🌟 Janma Nakshatra Finder", href: "/nakshatra-finder" },
      ],
    },
    {
      label: tr("nav.scriptures"), href: "/scriptures",
      children: [
        { label: "📚 All Scriptures", href: "/scriptures" },
        { label: "📖 Bhagavad Gita", href: "/scriptures/bhagavad-gita" },
        { label: "🕉️ Vedas", href: "/scriptures?category=veda" },
        { label: "💡 Upanishads", href: "/scriptures?category=upanishad" },
        { label: "🌸 Puranas", href: "/scriptures?category=purana" },
        { label: "🏹 Ramayana", href: "/scriptures/valmiki-ramayana" },
        { label: "⚔️ Mahabharata", href: "/scriptures/mahabharata" },
      ],
    },
    {
      label: tr("nav.stories"), href: "/stories",
      children: [
        { label: "📚 All Stories (18)", href: "/stories" },
        { label: "🎧 Story Audio / Podcast", href: "/story-podcast" },
        { label: "🤝 Devotee Stories", href: "/community" },
        { label: "🏆 Quiz — Dharma Test", href: "/dharma-quiz" },
      ],
    },
    {
      label: tr("nav.puja"), href: "/puja-guides",
      children: [
        { label: "🔱 All Puja Guides", href: "/puja-guides" },
        { label: "🪔 Virtual Pooja Altar", href: "/virtual-pooja" },
        { label: "📿 Digital Japa Mala (WAV)", href: "/japa-mala" },
        { label: "🗣️ Voice Japa Counter", href: "/japa" },
        { label: "🧘‍♂️ AI Guru Chatbot", href: "/ai-guru" },
        { label: "📜 Stotram, Chalisa & 108 Library", href: "/stotrams" },
        { label: "📖 Free E-Books (PDF)", href: "/ebooks" },
      ],
    },
    { label: tr("nav.temples"), href: "/temples" },
    { label: tr("nav.culture"), href: "/culture" },
  ];

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 notranslate" translate="no">
      {/* Scrolling Daily Panchangam & Special Ticker */}
      <DailySpecialTicker />

      {/* Nav bar */}
      <nav
        className={`bg-theme-surface border-b border-theme-border transition-all duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shadow group-hover:scale-105 transition-transform"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-secondary))",
              }}
            >
              <span className="text-lg leading-none">🕉️</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-base font-bold text-theme-accent leading-tight tracking-wide">SANATANA</div>
              <div className="text-[9px] text-theme-muted leading-tight tracking-widest uppercase">Hindu Heritage</div>
            </div>
          </Link>

          {/* Desktop nav — full (2xl+: all 9 items with generous spacing) */}
          <div className="hidden 2xl:flex items-center justify-center gap-1 min-w-0">
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="relative shrink-0"
                onMouseEnter={() => item.children && enterDrop(item.href)}
                onMouseLeave={leaveDrop}
              >
                <Link href={item.href}
                  className={`flex items-center gap-0.5 px-2.5 py-2 rounded-lg text-[13px] min-[1680px]:text-sm font-medium transition-all whitespace-nowrap ${
                    isActive(item.href)
                      ? "text-theme-accent bg-theme-bg"
                      : "text-theme-text hover:text-theme-accent hover:bg-theme-bg"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3 opacity-50 flex-shrink-0" />}
                </Link>
                {item.children && openDropdown === item.href && (
                  <div
                    className="absolute top-full left-0 mt-1 w-56 bg-theme-surface rounded-xl shadow-xl border border-theme-border py-1.5 z-50"
                    onMouseEnter={() => enterDrop(item.href)}
                    onMouseLeave={leaveDrop}
                  >
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-theme-text hover:text-theme-accent hover:bg-theme-bg transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Standard desktop nav (xl to <2xl: 7 core items + More dropdown so links never collide) */}
          <div className="hidden xl:flex 2xl:hidden items-center justify-center gap-0.5 min-w-0">
            {[NAV_ITEMS[0], NAV_ITEMS[1], NAV_ITEMS[2], NAV_ITEMS[3], NAV_ITEMS[4], NAV_ITEMS[7], NAV_ITEMS[8]].map((item) => (
              <div key={item.href} className="relative shrink-0"
                onMouseEnter={() => item.children && enterDrop(`xl-${item.href}`)}
                onMouseLeave={leaveDrop}
              >
                <Link href={item.href}
                  className={`flex items-center gap-0.5 px-2 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap ${
                    isActive(item.href)
                      ? "text-theme-accent bg-theme-bg"
                      : "text-theme-text hover:text-theme-accent hover:bg-theme-bg"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3 opacity-50 flex-shrink-0" />}
                </Link>
                {item.children && openDropdown === `xl-${item.href}` && (
                  <div
                    className="absolute top-full left-0 mt-1 w-56 bg-theme-surface rounded-xl shadow-xl border border-theme-border py-1.5 z-50"
                    onMouseEnter={() => enterDrop(`xl-${item.href}`)}
                    onMouseLeave={leaveDrop}
                  >
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-theme-text hover:text-theme-accent hover:bg-theme-bg transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="relative shrink-0"
              onMouseEnter={() => enterDrop("xl-more")}
              onMouseLeave={leaveDrop}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "xl-more" ? null : "xl-more")}
                aria-expanded={openDropdown === "xl-more"}
                className={`flex items-center gap-0.5 px-2 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap ${
                  isActive("/stories") || isActive("/puja-guides")
                    ? "text-theme-accent bg-theme-bg"
                    : "text-theme-text hover:text-theme-accent hover:bg-theme-bg"
                }`}
              >
                More
                <ChevronDown className="w-3 h-3 opacity-50 flex-shrink-0" />
              </button>
              {openDropdown === "xl-more" && (
                <div
                  className="absolute top-full right-0 mt-1 w-56 bg-theme-surface rounded-xl shadow-xl border border-theme-border py-1.5 z-50"
                  onMouseEnter={() => enterDrop("xl-more")}
                  onMouseLeave={leaveDrop}
                >
                  {[
                    { label: tr("nav.stories"), href: "/stories" },
                    { label: tr("nav.puja"), href: "/puja-guides" },
                    { label: "🧘‍♂️ AI Guru Chatbot", href: "/ai-guru" },
                    { label: "🌟 Nakshatra Finder", href: "/nakshatra-finder" },
                    { label: "🪔 Virtual Pooja Altar", href: "/virtual-pooja" },
                    { label: "📿 Digital Japa Mala", href: "/japa-mala" },
                    { label: "🏆 Dharma Quiz", href: "/dharma-quiz" },
                    { label: "🎧 Story Audio Podcast", href: "/story-podcast" },
                    { label: "🤝 Devotee Stories", href: "/community" },
                    { label: "📜 Stotram & 108 Library", href: "/stotrams" },
                    { label: "📚 Free E-Books (PDF)", href: "/ebooks" },
                  ].map((c) => (
                    <Link key={c.href} href={c.href}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-theme-text hover:text-theme-accent hover:bg-theme-bg transition-colors"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tablet nav (lg to <xl: 5 core items + More dropdown) */}
          <div className="hidden lg:flex xl:hidden items-center justify-center gap-0.5 min-w-0">
            {NAV_ITEMS.slice(0, 5).map((item) => (
              <Link key={item.href} href={item.href}
                className={`px-2 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap shrink-0 ${
                  isActive(item.href)
                    ? "text-theme-accent bg-theme-bg"
                    : "text-theme-text hover:text-theme-accent hover:bg-theme-bg"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="relative shrink-0"
              onMouseEnter={() => enterDrop("lg-more")}
              onMouseLeave={leaveDrop}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "lg-more" ? null : "lg-more")}
                aria-expanded={openDropdown === "lg-more"}
                className={`flex items-center gap-0.5 px-2 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap ${
                  NAV_ITEMS.slice(5).some((i) => isActive(i.href))
                    ? "text-theme-accent bg-theme-bg"
                    : "text-theme-text hover:text-theme-accent hover:bg-theme-bg"
                }`}
              >
                More
                <ChevronDown className="w-3 h-3 opacity-50 flex-shrink-0" />
              </button>
              {openDropdown === "lg-more" && (
                <div
                  className="absolute top-full right-0 mt-1 w-56 bg-theme-surface rounded-xl shadow-xl border border-theme-border py-1.5 z-50"
                  onMouseEnter={() => enterDrop("lg-more")}
                  onMouseLeave={leaveDrop}
                >
                  {[
                    ...NAV_ITEMS.slice(5).map((c) => ({ label: c.label, href: c.href })),
                    { label: "🧘‍♂️ AI Guru Chatbot", href: "/ai-guru" },
                    { label: "🌟 Nakshatra Finder", href: "/nakshatra-finder" },
                    { label: "🪔 Virtual Pooja Altar", href: "/virtual-pooja" },
                    { label: "📿 Digital Japa Mala", href: "/japa-mala" },
                    { label: "🏆 Dharma Quiz", href: "/dharma-quiz" },
                    { label: "🎧 Story Audio Podcast", href: "/story-podcast" },
                    { label: "🤝 Devotee Stories", href: "/community" },
                    { label: "📜 Stotram & 108 Library", href: "/stotrams" },
                    { label: "📚 Free E-Books (PDF)", href: "/ebooks" },
                  ].map((c) => (
                    <Link key={c.href} href={c.href}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-theme-text hover:text-theme-accent hover:bg-theme-bg transition-colors"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0 relative z-10 bg-theme-surface pl-1">
            {/* Nearby Temples & Special Pujas */}
            <button
              onClick={() => {
                setNearbyOpen(true);
                setSearchOpen(false);
                setLangOpen(false);
                setThemeOpen(false);
              }}
              className="p-2 rounded-lg text-theme-text hover:text-theme-accent hover:bg-theme-bg transition-colors flex items-center justify-center shrink-0"
              title="Nearby Temples & Special Pujas (Maps)"
              aria-label="Nearby Temples and Special Pujas"
            >
              <span className="text-base leading-none">🛕</span>
            </button>

            {/* Location */}
            <button
              onClick={() => setLocationPromptOpen(true)}
              className="p-2 rounded-lg text-theme-text hover:text-theme-accent hover:bg-theme-bg transition-colors flex items-center gap-1.5 max-w-[130px] shrink-0"
              title={mounted ? `${selectedLocation.name} — ${tr("location.change")}` : "Set location"}
              aria-label={mounted ? `Location: ${selectedLocation.name}` : "Set location"}
            >
              <MapPin className="w-4 h-4 text-theme-accent shrink-0" />
              <span className="hidden min-[1680px]:inline text-xs font-medium truncate">
                {mounted ? translateLocation(selectedLocation.name, language) : "Location"}
              </span>
            </button>

            {/* Search */}
            <div className="relative" ref={searchRef}>
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setLangOpen(false);
                  setThemeOpen(false);
                }}
                className="p-2 rounded-lg text-theme-muted hover:text-theme-accent hover:bg-theme-bg transition-colors"
                title="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-theme-surface rounded-xl shadow-xl border border-theme-border p-3 z-50">
                  <input
                    type="text"
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    placeholder={tr("home.hero.search_placeholder")}
                    className="w-full px-4 py-2.5 rounded-lg border border-theme-border bg-theme-bg text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent text-sm"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && searchVal.trim()) {
                        window.location.href = `/search?q=${encodeURIComponent(searchVal)}`;
                        setSearchOpen(false);
                      }
                      if (e.key === "Escape") setSearchOpen(false);
                    }}
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {["Ganesha", "Deepavali", "Bhagavad Gita", "Shivaratri"].map((s) => (
                      <button key={s}
                        onClick={() => { window.location.href = `/search?q=${encodeURIComponent(s)}`; setSearchOpen(false); }}
                        className="text-xs bg-theme-bg border border-theme-border text-theme-accent px-2.5 py-1 rounded-full hover:opacity-85 transition-opacity"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-theme-muted mt-2">Press Enter to search</p>
                </div>
              )}
            </div>

            {/* Language picker */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => {
                  setLangOpen(!langOpen);
                  setSearchOpen(false);
                  setThemeOpen(false);
                }}
                className="p-2 rounded-lg text-theme-muted hover:text-theme-accent hover:bg-theme-bg transition-colors flex items-center gap-1"
                title="Language"
              >
                <Globe className="w-5 h-5" />
                <span className="hidden sm:inline text-xs font-semibold uppercase text-theme-text w-5 text-center">
                  {language}
                </span>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-theme-surface rounded-xl shadow-xl border border-theme-border py-1.5 z-50 max-h-72 overflow-y-auto">
                  <div className="px-4 py-2 text-xs font-semibold text-theme-muted uppercase tracking-wider border-b border-theme-border">
                    Select Language
                  </div>
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => { setLanguage(opt.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors ${
                        language === opt.code
                          ? "text-theme-accent bg-theme-bg font-semibold"
                          : "text-theme-text hover:bg-theme-bg hover:text-theme-accent"
                      }`}
                    >
                      <span>{opt.name}</span>
                      <span className={`text-xs ${language === opt.code ? "text-theme-accent" : "text-theme-muted"}`}>
                        {opt.nativeName}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4-Theme Switcher */}
            <div className="relative" ref={themeRef}>
              <button
                onClick={() => {
                  setThemeOpen(!themeOpen);
                  setLangOpen(false);
                  setSearchOpen(false);
                }}
                className="p-2 rounded-lg text-theme-muted hover:text-theme-accent hover:bg-theme-bg transition-colors flex items-center gap-1.5"
                title={mounted ? `Theme: ${activeTheme.name}` : "Switch Theme"}
                aria-label="Switch Theme"
              >
                <Palette className="w-5 h-5" />
                {mounted && (
                  <span
                    className="w-3 h-3 rounded-full border border-theme-border hidden sm:inline-block shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${activeTheme.accent} 50%, ${activeTheme.accentSecondary} 50%)`,
                    }}
                  />
                )}
              </button>
              {themeOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-theme-surface rounded-xl shadow-xl border border-theme-border py-1.5 z-50">
                  <div className="px-4 py-2 text-xs font-semibold text-theme-muted uppercase tracking-wider border-b border-theme-border">
                    Select Theme
                  </div>
                  {THEME_OPTIONS.map((opt) => {
                    const selected = theme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setTheme(opt.id);
                          setThemeOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between gap-3 transition-colors ${
                          selected
                            ? "bg-theme-bg text-theme-accent font-semibold"
                            : "text-theme-text hover:bg-theme-bg hover:text-theme-accent"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="flex items-center rounded-full overflow-hidden border w-7 h-4 shrink-0 shadow-sm"
                            style={{ borderColor: opt.accentSecondary }}
                            aria-hidden="true"
                          >
                            <span className="w-1/2 h-full" style={{ backgroundColor: opt.bg }} />
                            <span className="w-1/2 h-full" style={{ backgroundColor: opt.accent }} />
                          </span>
                          <span className="truncate">{opt.name}</span>
                        </span>
                        {selected && <Check className="w-4 h-4 text-theme-accent shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bookmarks */}
            <Link href="/profile#bookmarks"
              className="p-2 rounded-lg text-theme-muted hover:text-theme-accent hover:bg-theme-bg transition-colors relative hidden sm:flex"
              title="Bookmarks"
            >
              <Bookmark className="w-5 h-5" />
              {bookmarks.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-theme-accent text-theme-accent-text text-[9px] font-bold rounded-full flex items-center justify-center">
                  {bookmarks.length > 9 ? "9+" : bookmarks.length}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link href="/profile"
              className="p-2 rounded-lg text-theme-muted hover:text-theme-accent hover:bg-theme-bg transition-colors hidden sm:flex"
              title="Profile"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-theme-text hover:text-theme-accent hover:bg-theme-bg transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu — single clean row per section, expands into subcategories on click */}
      {mobileOpen && (
        <div className="lg:hidden bg-theme-surface border-b border-theme-border shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpanded = expandedMobileKey === item.href;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setMobileOpen(false);
                      setExpandedMobileKey(null);
                    }}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                      isActive(item.href)
                        ? "text-theme-accent bg-theme-bg"
                        : "text-theme-text hover:text-theme-accent hover:bg-theme-bg"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              }

              return (
                <div key={item.href}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedMobileKey((prev) => (prev === item.href ? null : item.href))
                    }
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-colors text-left ${
                      isExpanded || isActive(item.href)
                        ? "text-theme-accent bg-theme-bg"
                        : "text-theme-text hover:text-theme-accent hover:bg-theme-bg"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-theme-accent" : "opacity-60"
                      }`}
                    />
                  </button>
                  {isExpanded && item.children && (
                    <div className="ml-4 pl-3 border-l-2 border-theme-accent/40 mt-1 mb-1.5 space-y-0.5">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => {
                            setMobileOpen(false);
                            setExpandedMobileKey(null);
                          }}
                          className="block px-3 py-2 text-sm text-theme-muted hover:text-theme-accent hover:bg-theme-bg rounded-lg transition-colors"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {/* Mobile bottom controls */}
          <div className="px-4 pb-4 pt-3 border-t border-theme-border flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-text text-sm font-semibold hover:border-theme-accent hover:text-theme-accent transition-colors"
              >
                🔐 {language === "te" ? "లాగిన్" : "Log In"}
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-theme-accent text-theme-accent-text text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                ✨ {language === "te" ? "సైన్ అప్" : "Sign Up"}
              </Link>
            </div>
            <button
              onClick={() => {
                setMobileOpen(false);
                setNearbyOpen(true);
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-theme-accent text-theme-accent-text text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>🛕</span>
              <span>Nearby Temples &amp; Special Pujas</span>
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                setLocationPromptOpen(true);
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-text text-sm font-medium hover:text-theme-accent transition-colors"
            >
              <MapPin className="w-4 h-4 text-theme-accent" />
              <span>{mounted ? translateLocation(selectedLocation.name, language) : tr("common.location")} — {tr("location.change")}</span>
            </button>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="w-full px-3 py-2.5 rounded-xl border border-theme-border bg-theme-bg text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.name} — {opt.nativeName}
                </option>
              ))}
            </select>

            {/* Mobile Theme Swatches */}
            <div>
              <div className="text-[11px] font-semibold text-theme-muted uppercase tracking-wider mb-2 px-1">
                Theme
              </div>
              <div className="grid grid-cols-2 gap-2">
                {THEME_OPTIONS.map((opt) => {
                  const selected = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setTheme(opt.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                        selected
                          ? "bg-theme-bg border-theme-accent text-theme-accent shadow-sm"
                          : "bg-theme-bg/60 border-theme-border text-theme-text hover:border-theme-accent"
                      }`}
                    >
                      <span
                        className="flex items-center rounded-full overflow-hidden border w-6 h-3.5 shrink-0"
                        style={{ borderColor: opt.accentSecondary }}
                        aria-hidden="true"
                      >
                        <span className="w-1/2 h-full" style={{ backgroundColor: opt.bg }} />
                        <span className="w-1/2 h-full" style={{ backgroundColor: opt.accent }} />
                      </span>
                      <span className="truncate">{opt.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
    <NearbyTemplesModal open={nearbyOpen} onClose={() => setNearbyOpen(false)} />
    </>
  );
}
