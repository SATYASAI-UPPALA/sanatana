"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { User, BookOpen, Heart, Moon, Sun, Globe, Trash2, Sparkles } from "lucide-react";
import { useStore, parseBookmarkKey } from "@/store/useStore";
import { LANGUAGE_OPTIONS } from "@/lib/languages";
import { LOCATIONS } from "@/lib/panchangam";

export default function ProfilePage() {
  const {
    language, setLanguage,
    darkMode, toggleDarkMode,
    selectedLocation, setLocation,
    bookmarks, removeBookmark,
    recentlyViewed,
    completedGitaChapters,
    japaTotalBeads,
    japaTotalMalas,
  } = useStore();
  const [activeTab, setActiveTab] = useState<"settings" | "bookmarks" | "recent">("settings");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const syncHash = () => {
      if (window.location.hash === "#bookmarks") setActiveTab("bookmarks");
      else if (window.location.hash === "#recent") setActiveTab("recent");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const bookmarkCount = mounted ? bookmarks.length : 0;
  const recentCount = mounted ? recentlyViewed.length : 0;
  const gitaCount = mounted ? completedGitaChapters.length : 0;
  const malaCount = mounted ? japaTotalMalas : 0;
  const beadCount = mounted ? japaTotalBeads : 0;

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-900 to-amber-800 py-14 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-white bg-opacity-20 flex items-center justify-center mx-auto mb-4 border-2 border-amber-400 border-opacity-50">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">My Sanatana Profile</h1>
          <p className="text-amber-200 text-sm">
            📍 {selectedLocation.name} · 🌐 {LANGUAGE_OPTIONS.find((l) => l.code === language)?.nativeName}
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <StatCard
            icon={<Heart className="w-5 h-5 text-red-500" />}
            label="Bookmarks"
            count={bookmarkCount}
            onClick={() => setActiveTab("bookmarks")}
          />
          <StatCard
            icon={<BookOpen className="w-5 h-5 text-blue-500" />}
            label="Recent"
            count={recentCount}
            onClick={() => setActiveTab("recent")}
          />
          <Link
            href="/scriptures/bhagavad-gita"
            className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md hover:border-orange-200 transition-all block"
          >
            <div className="flex justify-center mb-2 text-lg">📖</div>
            <div className="text-xl font-bold text-gray-900">{gitaCount}/18</div>
            <div className="text-xs text-gray-500">Gita Chapters</div>
          </Link>
          <Link
            href="/japa"
            className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md hover:border-orange-200 transition-all block"
          >
            <div className="flex justify-center mb-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-xl font-bold text-gray-900">{malaCount}</div>
            <div className="text-xs text-gray-500">Malas ({beadCount})</div>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-amber-100 rounded-2xl p-1 mb-6">
          {(["settings", "bookmarks", "recent"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all capitalize ${
                activeTab === tab
                  ? "bg-orange-600 text-white shadow"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              {tab === "settings" ? "⚙️ Settings" : tab === "bookmarks" ? "🔖 Bookmarks" : "🕐 Recent"}
            </button>
          ))}
        </div>

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-5">
            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-orange-500" />
                <h3 className="font-bold text-gray-900">Language / भाषा / భాష</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => setLanguage(opt.code)}
                    className={`flex flex-col items-center py-3 px-2 rounded-xl border-2 transition-all text-sm ${
                      language === opt.code
                        ? "border-orange-500 bg-orange-50 text-orange-700 font-semibold"
                        : "border-gray-100 bg-gray-50 text-gray-700 hover:border-orange-200 hover:bg-orange-50"
                    }`}
                  >
                    <span className="font-bold text-base mb-0.5">{opt.nativeName}</span>
                    <span className="text-xs opacity-70">{opt.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {darkMode ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{darkMode ? "Dark Mode" : "Light Mode"}</div>
                    <div className="text-xs text-gray-500">Toggle warm temple-night appearance</div>
                  </div>
                </div>
                <button
                  onClick={toggleDarkMode}
                  aria-label="Toggle dark mode"
                  className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? "bg-orange-600" : "bg-gray-200"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${darkMode ? "translate-x-7" : "translate-x-1"}`} />
                </button>
              </div>
            </div>

            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span>📍</span>
                <h3 className="font-bold text-gray-900">Panchangam Location</h3>
              </div>
              <select
                value={selectedLocation.name}
                onChange={(e) => {
                  const loc = LOCATIONS.find((l) => l.name === e.target.value);
                  if (loc) setLocation(loc);
                }}
                className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-amber-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc.name} value={loc.name}>📍 {loc.name}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-2">
                Used for sidereal Panchangam, sunrise/sunset, Rahu Kalam, and calendar exports.
              </p>
            </div>
          </div>
        )}

        {/* Bookmarks Tab */}
        {activeTab === "bookmarks" && (
          <div id="bookmarks">
            {bookmarkCount === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-amber-100">
                <div className="text-5xl mb-4">🔖</div>
                <p className="text-gray-500 mb-4">No bookmarks yet</p>
                <p className="text-sm text-gray-400">
                  Click the bookmark icon on any deity, festival, or story to save it here.
                </p>
                <Link
                  href="/gods"
                  className="mt-4 inline-flex items-center gap-2 bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-orange-700 transition-colors"
                >
                  Browse Deities
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {bookmarks.map((bk) => {
                  const parsed = parseBookmarkKey(bk);
                  if (!parsed) return null;
                  return (
                    <div key={bk} className="bg-white border border-amber-100 rounded-xl p-4 flex items-center justify-between gap-3">
                      <Link href={parsed.href} className="flex items-center gap-3 flex-1 hover:text-orange-600 transition-colors">
                        <span className="text-2xl">{parsed.emoji}</span>
                        <div>
                          <div className="font-medium text-gray-800 capitalize">{parsed.id.replace(/-/g, " ")}</div>
                          <div className="text-xs text-gray-500">{parsed.label}</div>
                        </div>
                      </Link>
                      <button
                        onClick={() => removeBookmark(bk)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Recently Viewed Tab */}
        {activeTab === "recent" && (
          <div id="recent">
            {recentCount === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-amber-100">
                <div className="text-5xl mb-4">🕐</div>
                <p className="text-gray-500">No recently viewed items</p>
                <p className="text-sm text-gray-400 mt-2">Pages you visit will appear here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentlyViewed.map((item) => {
                  const parsed = parseBookmarkKey(item);
                  if (!parsed) return null;
                  return (
                    <Link
                      key={item}
                      href={parsed.href}
                      className="flex items-center gap-3 bg-white border border-amber-100 rounded-xl p-4 hover:border-orange-200 hover:shadow-sm transition-all"
                    >
                      <span className="text-2xl">{parsed.emoji}</span>
                      <div>
                        <div className="font-medium text-gray-800 capitalize">{parsed.id.replace(/-/g, " ")}</div>
                        <div className="text-xs text-gray-500">{parsed.label}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, count, onClick }: {
  icon: React.ReactNode; label: string; count: number; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md hover:border-orange-200 transition-all w-full"
    >
      <div className="flex justify-center mb-2">{icon}</div>
      <div className="text-xl font-bold text-gray-900">{count}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </button>
  );
}
