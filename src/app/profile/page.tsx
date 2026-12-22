"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { User, BookOpen, Heart, Bell, BellOff, Moon, Sun, Globe, Trash2, Sparkles, LogIn, UserPlus, LogOut, Mail, Phone } from "lucide-react";
import { useStore, parseBookmarkKey } from "@/store/useStore";
import { LANGUAGE_OPTIONS } from "@/lib/languages";
import { useT } from "@/lib/translations";
import { translateLocation } from "@/lib/panchangam-translations";
import { LOCATIONS } from "@/lib/panchangam";
import { getDailySpecialReport, buildNotificationPayload } from "@/lib/daily-specials";

export default function ProfilePage() {
  const {
    language, setLanguage,
    darkMode, toggleDarkMode,
    selectedLocation, setLocation, setLocationPromptOpen,
    bookmarks, removeBookmark,
    recentlyViewed,
    completedGitaChapters,
    japaTotalBeads,
    japaTotalMalas,
    notificationsEnabled, setNotificationsEnabled,
    setLastNotifiedDate,
  } = useStore();
  const tr = useT(language);
  const [activeTab, setActiveTab] = useState<"settings" | "bookmarks" | "recent">("settings");
  const [mounted, setMounted] = useState(false);
  const [permState, setPermState] = useState<NotificationPermission | "unsupported">("default");
  const [notifMsg, setNotifMsg] = useState<string | null>(null);
  const [accountUser, setAccountUser] = useState<{
    id: string;
    name: string;
    age: number;
    email: string;
    phone: string;
  } | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d: { user?: { id: string; name: string; age: number; email: string; phone: string } | null }) => {
        setAccountUser(d.user ?? null);
      })
      .catch(() => {})
      .finally(() => setAuthLoaded(true));
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAccountUser(null);
  };

  useEffect(() => {
    setMounted(true);
    const syncHash = () => {
      if (window.location.hash === "#bookmarks") setActiveTab("bookmarks");
      else if (window.location.hash === "#recent") setActiveTab("recent");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    if ("Notification" in window) {
      setPermState(Notification.permission);
    } else {
      setPermState("unsupported");
    }
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const handleNotifToggle = async () => {
    setNotifMsg(null);
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPermState("unsupported");
      setNotifMsg("Browser notifications are not supported on this device.");
      return;
    }
    if (notificationsEnabled && Notification.permission === "granted") {
      setNotificationsEnabled(false);
      setNotifMsg("Daily special notifications turned off.");
      return;
    }
    let perm = Notification.permission;
    if (perm === "default") {
      try {
        perm = await Notification.requestPermission();
      } catch {
        perm = "denied";
      }
    }
    setPermState(perm);
    if (perm === "granted") {
      setNotificationsEnabled(true);
      const report = getDailySpecialReport(
        new Date(),
        selectedLocation.lat,
        selectedLocation.lng,
        selectedLocation.timezone,
        language
      );
      const { title, body } = buildNotificationPayload(report, language);
      try {
        new Notification(title, { body, tag: `sanatana-daily-${report.dateKey}-profile` });
        setLastNotifiedDate(report.dateKey);
      } catch {
        // ignore
      }
      setNotifMsg("Daily special notifications enabled!");
    } else {
      setNotificationsEnabled(false);
      setNotifMsg("Notifications are blocked in your browser. Please allow them in site settings.");
    }
  };

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-900 to-amber-800 py-14 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-white bg-opacity-20 flex items-center justify-center mx-auto mb-4 border-2 border-amber-400 border-opacity-50">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            {accountUser ? accountUser.name : tr("profile.title")}
          </h1>
          <p className="text-amber-200 text-sm">📍 {translateLocation(selectedLocation.name, language)} · 🌐 {LANGUAGE_OPTIONS.find(l => l.code === language)?.nativeName}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Account Card (Logged In Details OR Login / Sign Up CTAs) */}
        {authLoaded && (
          <div className="bg-white border border-amber-200 rounded-2xl p-5 mb-6 shadow-sm">
            {accountUser ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full">
                      Signed In
                    </span>
                    <span className="text-xs text-gray-500">Age: {accountUser.age}</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900">{accountUser.name}</div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-orange-600" /> {accountUser.email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-orange-600" /> {accountUser.phone}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-bold hover:bg-red-100 shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" /> Log Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-bold text-gray-900 text-sm">
                    {language === "te" ? "ఖాతాలో లాగిన్ అవ్వండి" : "Sign In to Your Sanatana Account"}
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {language === "te"
                      ? "కొత్త యూజర్లు ముందుగా సైన్ అప్ చేయాలి (పేరు, వయస్సు, ఇమెయిల్, ఫోన్)."
                      : "New users must sign up first (Name, Age, Email & Phone) before logging in."}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-700 text-white text-xs font-bold hover:opacity-90"
                  >
                    <LogIn className="w-3.5 h-3.5" /> Log In
                  </Link>
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-100"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Sign Up
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <StatCard icon={<Heart className="w-5 h-5 text-red-500" />} label="Bookmarks" count={mounted ? bookmarks.length : 0} onClick={() => setActiveTab("bookmarks")} />
          <StatCard icon={<BookOpen className="w-5 h-5 text-blue-500" />} label="Recently Viewed" count={mounted ? recentlyViewed.length : 0} onClick={() => setActiveTab("recent")} />
          <StatCard icon={<Bell className="w-5 h-5 text-amber-500" />} label="Reminders" count={mounted && notificationsEnabled && permState === "granted" ? 1 : 0} onClick={() => setActiveTab("settings")} />
          <Link href="/japa-mala" className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md hover:border-orange-200 transition-all block w-full">
            <div className="flex justify-center mb-2"><Sparkles className="w-5 h-5 text-amber-500" /></div>
            <div className="text-xl font-bold text-gray-900">{mounted ? japaTotalMalas : 0}</div>
            <div className="text-xs text-gray-500">Malas ({mounted ? japaTotalBeads : 0})</div>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-amber-100 rounded-2xl p-1 mb-6">
          {(["settings","bookmarks","recent"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all capitalize ${
                activeTab === tab ? "bg-orange-600 text-white shadow" : "text-gray-600 hover:text-orange-600"
              }`}
            >
              {tab === "settings" ? `⚙️ ${tr("profile.settings")}` : tab === "bookmarks" ? `🔖 ${tr("profile.bookmarks")}` : `🕐 ${tr("profile.recent")}`}
            </button>
          ))}
        </div>

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-5">
            {/* Language */}
            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-orange-500" />
                <h3 className="font-bold text-gray-900">{tr("profile.language")} / भाषा / భాష</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button key={opt.code} onClick={() => setLanguage(opt.code)}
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

            {/* Dark mode */}
            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {darkMode ? <Moon className="w-5 h-5 text-indigo-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{darkMode ? tr("profile.dark_mode") : tr("profile.light_mode")}</div>
                    <div className="text-xs text-gray-500">Change website appearance</div>
                  </div>
                </div>
                <button onClick={toggleDarkMode}
                  className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? "bg-orange-600" : "bg-gray-200"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${darkMode ? "translate-x-7" : "translate-x-1"}`} />
                </button>
              </div>
            </div>

            {/* Daily Special Notifications */}
            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {notificationsEnabled && permState === "granted" ? (
                    <Bell className="w-5 h-5 text-orange-500 shrink-0" />
                  ) : (
                    <BellOff className="w-5 h-5 text-gray-400 shrink-0" />
                  )}
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Daily Special &amp; Tithi Notifications</div>
                    <div className="text-xs text-gray-500">
                      Get daily alerts for special dates, tithi, why it&apos;s special, which temple to visit, and what to do.
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleNotifToggle}
                  aria-label="Toggle daily notifications"
                  className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${
                    notificationsEnabled && permState === "granted" ? "bg-orange-600" : "bg-gray-200"
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      notificationsEnabled && permState === "granted" ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
              {notifMsg && (
                <p className="text-xs mt-3 text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  {notifMsg}
                </p>
              )}
            </div>

            {/* Location */}
            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span>📍</span>
                  <h3 className="font-bold text-gray-900">{tr("profile.location")}</h3>
                </div>
                <button
                  onClick={() => setLocationPromptOpen(true)}
                  className="text-xs font-semibold text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-full transition-colors"
                >
                  Auto-detect / Search
                </button>
              </div>
              <select
                value={selectedLocation.name}
                onChange={(e) => {
                  const loc = LOCATIONS.find(l => l.name === e.target.value);
                  if (loc) setLocation(loc, "manual");
                }}
                className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-amber-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              >
                {!LOCATIONS.some((l) => l.name === selectedLocation.name) && (
                  <option value={selectedLocation.name}>
                    📍 {selectedLocation.name}{selectedLocation.region ? ` (${selectedLocation.region})` : ""}
                  </option>
                )}
                {LOCATIONS.map((loc) => (
                  <option key={loc.name} value={loc.name}>📍 {loc.name}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-2">
                Used for sunrise/sunset, Tithi, Nakshatra, and Rahu Kalam calculations ({selectedLocation.timezone}).
              </p>
            </div>
          </div>
        )}

        {/* Bookmarks Tab */}
        {activeTab === "bookmarks" && (
          <div>
            {bookmarks.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-amber-100">
                <div className="text-5xl mb-4">🔖</div>
                <p className="text-gray-500 mb-4">No bookmarks yet</p>
                <p className="text-sm text-gray-400">Click the bookmark icon on any deity, festival, or story to save it here.</p>
                <Link href="/gods" className="mt-4 inline-flex items-center gap-2 bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-orange-700 transition-colors">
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
                      <button onClick={() => removeBookmark(bk)}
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
          <div>
            {recentlyViewed.length === 0 ? (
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
                    <Link key={item} href={parsed.href}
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
    <button onClick={onClick} className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md hover:border-orange-200 transition-all w-full">
      <div className="flex justify-center mb-2">{icon}</div>
      <div className="text-xl font-bold text-gray-900">{count}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </button>
  );
}
