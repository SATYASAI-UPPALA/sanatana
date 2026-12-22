"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  BellOff,
  Calendar,
  MapPin,
  Sparkles,
  Sun,
  Sunset,
  X,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { getDailySpecialReport, pickText, buildNotificationPayload } from "@/lib/daily-specials";
import { translateLocation } from "@/lib/panchangam-translations";
import type { Language } from "@/types";

function getLabels(lang: Language) {
  if (lang === "te") {
    return {
      pill: "నేటి విశేషం",
      why: "ఎందుకు ప్రత్యేకత",
      temple: "వెళ్లాల్సిన ఆలయం",
      whatToDo: "చేయాల్సినవి",
      mantra: "మంత్రం",
      clickHint: "పూర్తి వివరాలకు క్లిక్ చేయండి",
      modalTitle: "నేటి పంచాంగ విశేషాలు",
      sunrise: "సూర్యోదయం",
      sunset: "సూర్యాస్తమయం",
      brahma: "బ్రహ్మ ముహూర్తం",
      abhijit: "అభిజిత్ ముహూర్తం",
      rahu: "రాహు కాలం",
      notifHeading: "రోజువారీ ప్రత్యేక నోటిఫికేషన్లు",
      notifDesc: "తిథి, పండుగలు, ఏ ఆలయానికి వెళ్లాలి, ఏం చేయాలి అనే వివరాలు ప్రతి రోజు నోటిఫికేషన్‌గా వస్తాయి.",
      enable: "నోటిఫికేషన్లు ఆన్ చేయండి",
      disable: "ఆఫ్ చేయండి",
      enabled: "ఆన్‌లో ఉంది",
      testBtn: "టెస్ట్ నోటిఫికేషన్ పంపండి",
      deniedMsg: "బ్రౌజర్‌లో నోటిఫికేషన్లు బ్లాక్ అయ్యాయి. దయచేసి బ్రౌజర్ సైట్ సెట్టింగ్‌లలో Allow చేయండి.",
      unsupportedMsg: "ఈ బ్రౌజర్‌లో నోటిఫికేషన్ సపోర్ట్ లేదు.",
      enabledToast: "రోజువారీ విశేష నోటిఫికేషన్లు ఆన్ అయ్యాయి!",
      disabledToast: "నోటిఫికేషన్లు ఆఫ్ చేయబడ్డాయి.",
      testToast: "టెస్ట్ నోటిఫికేషన్ పంపబడింది!",
      close: "మూసివేయి",
      viewPanchangam: "పూర్తి పంచాంగం చూడండి",
    };
  }
  if (lang === "hi") {
    return {
      pill: "आज का विशेष",
      why: "क्यों है विशेष",
      temple: "किस मंदिर जाएँ",
      whatToDo: "क्या करें",
      mantra: "मंत्र",
      clickHint: "पूरे विवरण के लिए क्लिक करें",
      modalTitle: "आज का पंचांग विशेष",
      sunrise: "सूर्योदय",
      sunset: "सूर्यास्त",
      brahma: "ब्रह्म मुहूर्त",
      abhijit: "अभिजित मुहूर्त",
      rahu: "राहु काल",
      notifHeading: "दैनिक विशेष नोटिफिकेशन",
      notifDesc: "तिथि, पर्व, मंदिर दर्शन और पूजा की जानकारी प्रतिदिन नोटिफिकेशन द्वारा प्राप्त करें।",
      enable: "नोटिफिकेशन चालू करें",
      disable: "बंद करें",
      enabled: "चालू है",
      testBtn: "टेस्ट नोटिफिकेशन भेजें",
      deniedMsg: "ब्राउज़र में नोटिफिकेशन अवरुद्ध हैं। कृपया साइट सेटिंग्स में अनुमति दें।",
      unsupportedMsg: "इस ब्राउज़र में नोटिफिकेशन समर्थित नहीं हैं।",
      enabledToast: "दैनिक विशेष नोटिफिकेशन चालू हो गए!",
      disabledToast: "नोटिफिकेशन बंद कर दिए गए।",
      testToast: "टेस्ट नोटिफिकेशन भेजा गया!",
      close: "बंद करें",
      viewPanchangam: "पूरा पंचांग देखें",
    };
  }
  return {
    pill: "Today's Special",
    why: "Why Special",
    temple: "Temple to Visit",
    whatToDo: "What to Do",
    mantra: "Mantra",
    clickHint: "Tap for full details",
    modalTitle: "Today's Panchangam & Special",
    sunrise: "Sunrise",
    sunset: "Sunset",
    brahma: "Brahma Muhurtham",
    abhijit: "Abhijit Muhurtham",
    rahu: "Rahu Kalam",
    notifHeading: "Daily Special Notifications",
    notifDesc: "Receive a daily alert with today's tithi, why it is special, which temple to visit, and what to do.",
    enable: "Enable Notifications",
    disable: "Turn Off",
    enabled: "Enabled",
    testBtn: "Send Test Alert",
    deniedMsg: "Notifications are blocked in your browser. Please allow them in site settings.",
    unsupportedMsg: "Browser notifications are not supported on this device.",
    enabledToast: "Daily special notifications enabled!",
    disabledToast: "Notifications turned off.",
    testToast: "Test notification sent!",
    close: "Close",
    viewPanchangam: "View Full Panchangam",
  };
}

export default function DailySpecialTicker() {
  const {
    language,
    selectedLocation,
    notificationsEnabled,
    setNotificationsEnabled,
    lastNotifiedDate,
    setLastNotifiedDate,
  } = useStore();

  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [permState, setPermState] = useState<NotificationPermission | "unsupported">("default");
  const [toast, setToast] = useState<{ msg: string; kind: "ok" | "warn" } | null>(null);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && "Notification" in window) {
      setPermState(Notification.permission);
    } else {
      setPermState("unsupported");
    }
  }, []);

  // Re-compute whenever location or language changes (using current date)
  const report = useMemo(() => {
    if (!mounted) return null;
    return getDailySpecialReport(
      new Date(),
      selectedLocation.lat,
      selectedLocation.lng,
      selectedLocation.timezone,
      language
    );
  }, [mounted, selectedLocation.lat, selectedLocation.lng, selectedLocation.timezone, language]);

  const L = getLabels(language);

  const showToast = (msg: string, kind: "ok" | "warn" = "ok") => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 4000);
  };

  const fireBrowserNotification = (tagSuffix: string) => {
    if (!report || typeof window === "undefined" || !("Notification" in window)) return false;
    if (Notification.permission !== "granted") return false;
    const { title, body } = buildNotificationPayload(report, language);
    try {
      const notif = new Notification(title, {
        body,
        tag: `sanatana-daily-${report.dateKey}-${tagSuffix}`,
        requireInteraction: false,
      });
      notif.onclick = () => {
        try {
          window.focus();
        } catch {
          // ignore
        }
        setModalOpen(true);
        notif.close();
      };
      return true;
    } catch {
      return false;
    }
  };

  // Auto-send once per day on site open when user has notifications enabled
  useEffect(() => {
    if (!mounted || !report || !notificationsEnabled) return;
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted") {
      setPermState(Notification.permission);
      return;
    }
    if (lastNotifiedDate === report.dateKey) return;

    const sent = fireBrowserNotification("auto");
    if (sent) {
      setLastNotifiedDate(report.dateKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, report?.dateKey, notificationsEnabled, lastNotifiedDate]);

  // Close modal on Escape
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const handleToggleNotifications = async (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPermState("unsupported");
      showToast(L.unsupportedMsg, "warn");
      return;
    }

    if (notificationsEnabled && Notification.permission === "granted") {
      setNotificationsEnabled(false);
      showToast(L.disabledToast, "ok");
      return;
    }

    let permission = Notification.permission;
    if (permission === "default") {
      try {
        permission = await Notification.requestPermission();
      } catch {
        permission = "denied";
      }
    }
    setPermState(permission);

    if (permission === "granted") {
      setNotificationsEnabled(true);
      const sent = fireBrowserNotification("welcome");
      if (sent && report) setLastNotifiedDate(report.dateKey);
      showToast(L.enabledToast, "ok");
    } else if (permission === "denied") {
      setNotificationsEnabled(false);
      showToast(L.deniedMsg, "warn");
    }
  };

  const handleSendTest = () => {
    if (!report) return;
    if (typeof window === "undefined" || !("Notification" in window)) {
      showToast(L.unsupportedMsg, "warn");
      return;
    }
    if (Notification.permission !== "granted") {
      handleToggleNotifications();
      return;
    }
    const ok = fireBrowserNotification(`test-${Date.now()}`);
    if (ok) showToast(L.testToast, "ok");
  };

  const isNotifActive = mounted && notificationsEnabled && permState === "granted";

  // Build marquee items cleanly
  const marqueeItems = useMemo(() => {
    if (!report) return [];
    const items: string[] = [];
    const cityLabel = translateLocation(selectedLocation.name, language);
    items.push(
      `📅 ${report.formattedDate} · ${cityLabel} · ${report.masaLabel} ${report.tithiLabel} (${report.varaLabel}) · ${report.nakshatraLabel}`
    );
    for (const s of report.specials) {
      items.push(
        `${s.emoji} ${pickText(s.title, language)} — ${L.why}: ${pickText(s.whySpecial, language)}`
      );
      items.push(`🛕 ${L.temple}: ${pickText(s.templeToVisit, language)}`);
      items.push(`🪔 ${L.whatToDo}: ${pickText(s.whatToDo, language)}`);
      if (s.mantra) items.push(`🕉️ ${L.mantra}: ${s.mantra}`);
    }
    items.push(`✨ ${L.clickHint}`);
    return items;
  }, [report, selectedLocation.name, language, L]);

  return (
    <>
      {/* Top Scrolling Ticker Bar */}
      <div
        className="h-9 w-full flex items-center relative overflow-hidden select-none transition-colors duration-300 border-b border-black/10"
        style={{
          background: "linear-gradient(to right, var(--accent), var(--accent-secondary), var(--accent))",
          color: "var(--accent-text)",
        }}
      >
        {/* Left fixed pill */}
        <button
          onClick={() => setModalOpen(true)}
          className="h-full px-2.5 sm:px-3.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider shrink-0 z-10 shadow-sm hover:opacity-90 transition-opacity"
          style={{
            backgroundColor: "rgba(0,0,0,0.22)",
            color: "var(--accent-text)",
          }}
          title={L.clickHint}
        >
          <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse shrink-0" />
          <span className="whitespace-nowrap">{L.pill}</span>
        </button>

        {/* Scrolling marquee */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="sanatana-ticker-wrap flex-1 min-w-0 h-full flex items-center overflow-hidden text-left cursor-pointer focus:outline-none relative"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)",
          }}
          aria-label={L.modalTitle}
        >
          {report ? (
            <div className="sanatana-ticker-track items-center text-xs font-medium tracking-wide leading-relaxed">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
                  {marqueeItems.map((text, idx) => (
                    <span key={`${dup}-${idx}`} className="inline-flex items-center whitespace-nowrap">
                      <span className="px-3">{text}</span>
                      <span className="opacity-60 text-[10px]">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="px-3 text-xs font-medium truncate opacity-90">
              🕉️ Loading today&apos;s Tithi &amp; Panchangam specials...
            </div>
          )}
        </button>

        {/* Right pinned notification bell */}
        <button
          type="button"
          onClick={handleToggleNotifications}
          className="h-full px-2.5 sm:px-3 flex items-center gap-1.5 shrink-0 z-10 text-[11px] font-semibold hover:opacity-90 transition-opacity"
          style={{
            backgroundColor: "rgba(0,0,0,0.22)",
            color: "var(--accent-text)",
          }}
          title={isNotifActive ? L.disable : L.enable}
          aria-label={isNotifActive ? L.disable : L.enable}
        >
          <span className="relative flex items-center">
            {isNotifActive ? (
              <Bell className="w-3.5 h-3.5" />
            ) : (
              <BellOff className="w-3.5 h-3.5 opacity-85" />
            )}
            {isNotifActive && (
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-green-300 ring-1 ring-black/30" />
            )}
          </span>
          <span className="hidden md:inline whitespace-nowrap">
            {isNotifActive ? L.enabled : L.enable}
          </span>
        </button>
      </div>

      {/* Transient toast for notification status */}
      {toast && (
        <div
          className={`fixed top-24 right-4 z-[110] max-w-sm flex items-start gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-xs font-medium transition-all ${
            toast.kind === "ok"
              ? "bg-theme-surface border-theme-accent text-theme-text"
              : "bg-red-950 border-red-500/50 text-red-100"
          }`}
        >
          {toast.kind === "ok" ? (
            <CheckCircle2 className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Full Today's Special Modal */}
      {modalOpen && report && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={L.modalTitle}
        >
          <div
            className="bg-theme-surface border border-theme-border text-theme-text rounded-2xl shadow-2xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="px-5 py-4 flex items-start justify-between gap-3 shrink-0"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-secondary))",
                color: "var(--accent-text)",
              }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold opacity-90 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{L.modalTitle}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold leading-snug">
                  {report.primary.emoji} {pickText(report.primary.title, language)}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs opacity-90 mt-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {report.formattedDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {translateLocation(selectedLocation.name, language)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-full bg-black/20 hover:bg-black/35 transition-colors shrink-0"
                aria-label={L.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 space-y-5">
              {/* Quick Panchangam Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="bg-theme-bg border border-theme-border rounded-xl p-3">
                  <div className="text-theme-muted text-[10px] uppercase tracking-wider">Tithi · Masa</div>
                  <div className="font-bold text-theme-text mt-0.5">
                    {report.masaLabel} · {report.tithiLabel}
                  </div>
                </div>
                <div className="bg-theme-bg border border-theme-border rounded-xl p-3">
                  <div className="text-theme-muted text-[10px] uppercase tracking-wider">Vara · Nakshatra</div>
                  <div className="font-bold text-theme-text mt-0.5">
                    {report.varaLabel} · {report.nakshatraLabel}
                  </div>
                </div>
                <div className="bg-theme-bg border border-theme-border rounded-xl p-3 col-span-2 sm:col-span-1">
                  <div className="text-theme-muted text-[10px] uppercase tracking-wider flex items-center gap-1">
                    <Sun className="w-3 h-3 text-theme-accent-secondary" /> {L.sunrise} / <Sunset className="w-3 h-3 text-theme-accent" /> {L.sunset}
                  </div>
                  <div className="font-bold text-theme-text mt-0.5">
                    {report.sunrise} / {report.sunset}
                  </div>
                </div>
              </div>

              {/* Auspicious Timings */}
              <div className="flex flex-wrap gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-theme-bg border border-theme-border text-theme-text">
                  <Clock className="w-3 h-3 text-theme-accent-secondary" />
                  <strong>{L.brahma}:</strong> {report.brahmaMuhurtham}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-theme-bg border border-theme-border text-theme-text">
                  <Clock className="w-3 h-3 text-theme-accent" />
                  <strong>{L.abhijit}:</strong> {report.abhijitMuhurtham}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-theme-bg border border-theme-border text-theme-muted">
                  <strong>{L.rahu}:</strong> {report.rahuKalam}
                </span>
              </div>

              {/* Special Cards */}
              <div className="space-y-4">
                {report.specials.map((s) => (
                  <div
                    key={s.id}
                    className="bg-theme-bg border border-theme-border rounded-2xl p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{s.emoji}</span>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-theme-surface border border-theme-border text-theme-accent">
                            {pickText(s.badge, language)}
                          </span>
                          <h3 className="font-bold text-theme-text text-base mt-1">
                            {pickText(s.title, language)}
                          </h3>
                        </div>
                      </div>
                      {s.href && (
                        <Link
                          href={s.href}
                          onClick={() => setModalOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-theme-accent hover:underline"
                        >
                          {s.hrefLabel ? pickText(s.hrefLabel, language) : "Read More"}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div>
                        <div className="text-xs font-bold text-theme-accent mb-0.5">✨ {L.why}</div>
                        <p className="text-theme-text leading-relaxed">{pickText(s.whySpecial, language)}</p>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-theme-accent-secondary mb-0.5">🛕 {L.temple}</div>
                        <p className="text-theme-text leading-relaxed">{pickText(s.templeToVisit, language)}</p>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-theme-accent mb-0.5">🪔 {L.whatToDo}</div>
                        <p className="text-theme-text leading-relaxed">{pickText(s.whatToDo, language)}</p>
                      </div>
                      {s.mantra && (
                        <div className="bg-theme-surface border border-theme-border rounded-xl px-3.5 py-2 text-xs">
                          <span className="font-bold text-theme-muted mr-2">🕉️ {L.mantra}:</span>
                          <span className="font-serif text-theme-text font-semibold">{s.mantra}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Daily Notifications Box */}
              <div className="bg-theme-bg border border-theme-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-bold text-sm text-theme-text">
                    {isNotifActive ? (
                      <Bell className="w-4 h-4 text-theme-accent" />
                    ) : (
                      <BellOff className="w-4 h-4 text-theme-muted" />
                    )}
                    <span>{L.notifHeading}</span>
                  </div>
                  <p className="text-xs text-theme-muted leading-relaxed">{L.notifDesc}</p>
                  {permState === "denied" && (
                    <p className="text-[11px] text-red-500 font-medium">{L.deniedMsg}</p>
                  )}
                  {permState === "unsupported" && (
                    <p className="text-[11px] text-amber-600 font-medium">{L.unsupportedMsg}</p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    onClick={handleToggleNotifications}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isNotifActive
                        ? "bg-theme-surface border border-theme-border text-theme-text hover:border-theme-accent"
                        : "bg-theme-accent text-theme-accent-text hover:opacity-90 shadow-sm"
                    }`}
                  >
                    {isNotifActive ? L.disable : L.enable}
                  </button>
                  {isNotifActive && (
                    <button
                      onClick={handleSendTest}
                      className="px-3 py-2 rounded-xl text-xs font-semibold border border-theme-border bg-theme-surface text-theme-accent hover:border-theme-accent transition-all"
                    >
                      {L.testBtn}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-theme-border bg-theme-surface flex items-center justify-between shrink-0">
              <Link
                href="/panchangam"
                onClick={() => setModalOpen(false)}
                className="text-xs font-semibold text-theme-accent hover:underline"
              >
                {L.viewPanchangam} →
              </Link>
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-theme-bg border border-theme-border text-theme-text hover:border-theme-accent transition-colors"
              >
                {L.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
