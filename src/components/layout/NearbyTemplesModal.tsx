"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MapPin,
  Navigation,
  ExternalLink,
  X,
  Loader2,
  Sparkles,
  RefreshCw,
  Clock,
  LocateFixed,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { getDailySpecialReport, pickText } from "@/lib/daily-specials";
import { translateLocation } from "@/lib/panchangam-translations";
import { fetchNearbyHinduTemples, type NearbyTemple } from "@/lib/nearby-temples";
import type { Language } from "@/types";

const RADIUS_OPTIONS = [
  { label: "3 km", meters: 3000 },
  { label: "5 km", meters: 5000 },
  { label: "10 km", meters: 10000 },
  { label: "20 km", meters: 20000 },
];

function getLabels(lang: Language) {
  if (lang === "te") {
    return {
      title: "మీ దగ్గరలోని దేవాలయాలు & ప్రత్యేక పూజలు",
      subtitle: "మీ ప్రాంతం మరియు మ్యాప్స్ ఆధారంగా సమీప ఆలయాలు & నేటి తిథి ప్రకారం ప్రత్యేక పూజలు",
      useGps: "నా GPS లొకేషన్",
      changeCity: "నగరం మార్చు",
      radius: "దూరం",
      loading: "మ్యాప్స్‌లో సమీప దేవాలయాలను వెతుకుతున్నాము...",
      directions: "దారి (Maps)",
      timings: "సమయాలు & పూజలు",
      preview: "మ్యాప్‌లో చూపు",
      specialPujas: "నేటి ప్రత్యేక పూజలు / సేవలు",
      openAllMaps: "Google Maps లో అన్ని ఆలయాలు చూడండి",
      osmNote: "OpenStreetMap లైవ్ డేటా ఆధారంగా",
      fallbackNote: "లైవ్ మ్యాప్ డేటా అందుబాటులో లేదు — ప్రసిద్ధ దేవాలయాలను దూరం వారీగా చూపుతున్నాము.",
      close: "మూసివేయి",
      todayBadge: "నేటి విశేషం",
    };
  }
  if (lang === "hi") {
    return {
      title: "निकटतम मंदिर और विशेष पूजाएँ",
      subtitle: "आपके स्थान और मैप्स के आधार पर समीपस्थ मंदिर एवं आज की तिथि के अनुसार विशेष पूजा",
      useGps: "मेरी GPS लोकेशन",
      changeCity: "शहर बदलें",
      radius: "दूरी",
      loading: "मैप्स पर निकटतम मंदिर खोज रहे हैं...",
      directions: "दिशा-निर्देश",
      timings: "समय एवं पूजा",
      preview: "मैप पर देखें",
      specialPujas: "आज की विशेष पूजाएँ / सेवाएँ",
      openAllMaps: "Google Maps पर सभी मंदिर देखें",
      osmNote: "OpenStreetMap लाइव डेटा पर आधारित",
      fallbackNote: "लाइव मैप डेटा धीमा है — प्रसिद्ध मंदिर दूरी के क्रम में दिखाए जा रहे हैं।",
      close: "बंद करें",
      todayBadge: "आज का विशेष",
    };
  }
  return {
    title: "Nearby Temples & Special Pujas",
    subtitle: "Live temples around your location via Maps, with today's special pujas based on tithi & vara",
    useGps: "Use My GPS",
    changeCity: "Change City",
    radius: "Radius",
    loading: "Finding nearby Hindu temples on Maps...",
    directions: "Directions",
    timings: "Timings & Pujas",
    preview: "Show on Map",
    specialPujas: "Today's Special Pujas / Sevas",
    openAllMaps: "Search All Temples on Google Maps",
    osmNote: "Live data via OpenStreetMap",
    fallbackNote: "Live map search timed out — showing sacred temples sorted by distance from you.",
    close: "Close",
    todayBadge: "Today",
  };
}

export default function NearbyTemplesModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { language, selectedLocation, setLocation, setLocationPromptOpen } = useStore();
  const L = getLabels(language);

  const [radiusMeters, setRadiusMeters] = useState(5000);
  const [loading, setLoading] = useState(false);
  const [temples, setTemples] = useState<NearbyTemple[]>([]);
  const [dataSource, setDataSource] = useState<"osm" | "curated">("osm");
  const [focusCoords, setFocusCoords] = useState<{ lat: number; lng: number; name: string } | null>(null);
  const [gpsBusy, setGpsBusy] = useState(false);

  const report = useMemo(() => {
    if (!open) return null;
    return getDailySpecialReport(
      new Date(),
      selectedLocation.lat,
      selectedLocation.lng,
      selectedLocation.timezone,
      language
    );
  }, [open, selectedLocation.lat, selectedLocation.lng, selectedLocation.timezone, language]);

  const loadTemples = useCallback(async () => {
    if (!open || !report) return;
    setLoading(true);
    setFocusCoords(null);
    const res = await fetchNearbyHinduTemples(
      selectedLocation.lat,
      selectedLocation.lng,
      radiusMeters,
      report,
      language
    );
    setTemples(res.temples);
    setDataSource(res.source);
    setLoading(false);
  }, [open, report, selectedLocation.lat, selectedLocation.lng, radiusMeters, language]);

  useEffect(() => {
    if (open) loadTemples();
  }, [open, loadTemples]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleUseGps = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) return;
    setGpsBusy(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        let name = "My Location";
        try {
          const r = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
          );
          if (r.ok) {
            const j = await r.json();
            name = j.city || j.locality || j.principalSubdivision || "My Location";
          }
        } catch {
          // keep fallback name
        }
        const tz =
          Intl.DateTimeFormat().resolvedOptions().timeZone || selectedLocation.timezone;
        setLocation({ name, lat, lng, timezone: tz, isAutoDetected: true }, "gps");
        setGpsBusy(false);
      },
      () => {
        setGpsBusy(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  if (!open) return null;

  const mapCenterLat = focusCoords?.lat ?? selectedLocation.lat;
  const mapCenterLng = focusCoords?.lng ?? selectedLocation.lng;
  const delta = focusCoords ? 0.008 : radiusMeters >= 15000 ? 0.09 : radiusMeters >= 10000 ? 0.06 : 0.032;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${mapCenterLng - delta}%2C${mapCenterLat - delta}%2C${mapCenterLng + delta}%2C${mapCenterLat + delta}&layer=mapnik&marker=${mapCenterLat}%2C${mapCenterLng}`;
  const googleSearchAllUrl = `https://www.google.com/maps/search/Hindu+temples/@${selectedLocation.lat},${selectedLocation.lng},14z`;

  return (
    <div
      className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={L.title}
    >
      <div
        className="bg-theme-surface border border-theme-border text-theme-text rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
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
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold opacity-90 mb-0.5">
              <span>🛕</span>
              <span>{translateLocation(selectedLocation.name, language)}</span>
              {report && (
                <span className="bg-black/20 px-2 py-0.5 rounded-full text-[10px]">
                  {L.todayBadge}: {report.tithiLabel}
                </span>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-bold leading-snug">{L.title}</h2>
            <p className="text-xs opacity-90 mt-0.5">{L.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/20 hover:bg-black/35 transition-colors shrink-0"
            aria-label={L.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls Bar */}
        <div className="px-5 py-3 border-b border-theme-border bg-theme-bg flex flex-wrap items-center justify-between gap-2.5 shrink-0 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-theme-muted">{L.radius}:</span>
            {RADIUS_OPTIONS.map((opt) => (
              <button
                key={opt.meters}
                onClick={() => setRadiusMeters(opt.meters)}
                className={`px-3 py-1 rounded-full border font-semibold transition-all ${
                  radiusMeters === opt.meters
                    ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                    : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleUseGps}
              disabled={gpsBusy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme-border bg-theme-surface text-theme-text hover:border-theme-accent hover:text-theme-accent font-medium transition-colors"
            >
              {gpsBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LocateFixed className="w-3.5 h-3.5 text-theme-accent" />}
              <span>{L.useGps}</span>
            </button>
            <button
              onClick={() => {
                onClose();
                setLocationPromptOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme-border bg-theme-surface text-theme-text hover:border-theme-accent hover:text-theme-accent font-medium transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-theme-accent-secondary" />
              <span>{L.changeCity}</span>
            </button>
            <button
              onClick={loadTemples}
              disabled={loading}
              className="p-1.5 rounded-full border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-accent transition-colors"
              title="Refresh"
              aria-label="Refresh"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 space-y-5">
          {/* Interactive Map Embed */}
          <div className="rounded-2xl overflow-hidden border border-theme-border bg-theme-bg">
            <div className="flex items-center justify-between px-3.5 py-2 bg-theme-surface border-b border-theme-border text-[11px]">
              <span className="font-semibold text-theme-text flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                {focusCoords ? focusCoords.name : `${translateLocation(selectedLocation.name, language)} (${selectedLocation.lat.toFixed(3)}, ${selectedLocation.lng.toFixed(3)})`}
              </span>
              <a
                href={googleSearchAllUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-theme-accent font-semibold hover:underline inline-flex items-center gap-1 shrink-0 ml-2"
              >
                Google Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <iframe
              title="Nearby Hindu Temples Map"
              src={osmEmbedUrl}
              className="w-full h-52 sm:h-60 border-0 block"
              loading="lazy"
            />
          </div>

          {/* Today's Primary Puja Banner */}
          {report && (
            <div className="bg-theme-bg border border-theme-border rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-theme-accent">{pickText(report.primary.title, language)}:</span>{" "}
                  <span className="text-theme-text">{pickText(report.primary.whatToDo, language)}</span>
                </div>
              </div>
              <span className="text-theme-muted whitespace-nowrap shrink-0">
                {report.masaLabel} · {report.tithiLabel}
              </span>
            </div>
          )}

          {/* Data source note */}
          {!loading && (
            <div className="text-[11px] text-theme-muted flex items-center justify-between">
              <span>{dataSource === "osm" ? `✓ ${L.osmNote}` : `ℹ️ ${L.fallbackNote}`}</span>
              <span>{temples.length} temples</span>
            </div>
          )}

          {/* Temples List */}
          {loading ? (
            <div className="py-14 flex flex-col items-center justify-center gap-3 text-theme-muted">
              <Loader2 className="w-8 h-8 animate-spin text-theme-accent" />
              <p className="text-sm">{L.loading}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {temples.map((t) => {
                const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}`;
                const searchPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${t.name} ${t.address ?? selectedLocation.name}`
                )}`;
                return (
                  <div
                    key={t.id}
                    className="bg-theme-bg border border-theme-border rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-theme-accent transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="text-2xl leading-none mt-0.5 shrink-0">{t.emoji}</span>
                          <div className="min-w-0">
                            <h3 className="font-bold text-sm text-theme-text leading-snug">
                              {t.name}
                            </h3>
                            <div className="text-[11px] text-theme-muted mt-0.5">
                              {t.deityLabel}
                              {t.address ? ` · ${t.address}` : ""}
                            </div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-theme-surface border border-theme-border text-[11px] font-bold text-theme-accent whitespace-nowrap shrink-0">
                          {t.distanceKm < 1 ? `${Math.round(t.distanceKm * 1000)} m` : `${t.distanceKm} km`}
                        </span>
                      </div>

                      {/* Special Pujas Today */}
                      <div className="bg-theme-surface border border-theme-border rounded-xl p-2.5 space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-theme-accent-secondary">
                          {L.specialPujas}
                        </div>
                        <ul className="space-y-0.5 text-xs text-theme-text">
                          {t.specialPujas.map((p, idx) => (
                            <li key={idx} className="leading-snug">
                              • {p}
                            </li>
                          ))}
                        </ul>
                        <div className="text-[10px] text-theme-muted flex items-center gap-1 pt-1">
                          <Clock className="w-3 h-3 shrink-0" />
                          <span>{t.timingsHint}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-theme-accent text-theme-accent-text font-semibold hover:opacity-90 transition-opacity"
                      >
                        <Navigation className="w-3 h-3" />
                        {L.directions}
                      </a>
                      <a
                        href={searchPlaceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-theme-surface border border-theme-border text-theme-text hover:border-theme-accent font-medium transition-colors"
                      >
                        {L.timings} <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setFocusCoords({ lat: t.lat, lng: t.lng, name: t.name })}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-theme-accent hover:underline font-medium"
                      >
                        {L.preview}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-theme-border bg-theme-surface flex flex-wrap items-center justify-between gap-2 shrink-0">
          <a
            href={googleSearchAllUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-theme-accent hover:underline inline-flex items-center gap-1"
          >
            {L.openAllMaps} <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-theme-bg border border-theme-border text-theme-text hover:border-theme-accent transition-colors"
          >
            {L.close}
          </button>
        </div>
      </div>
    </div>
  );
}
