"use client";
import { useEffect, useRef, useState, useMemo } from "react";
import { MapPin, Navigation, Search, X, Loader2, Sun, Moon, AlertCircle, CheckCircle2 } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";
import { translateLocation } from "@/lib/panchangam-translations";
import { translateTithi } from "@/lib/panchangam-translations";
import { LOCATIONS, PanchangLocation, getPanchangam } from "@/lib/panchangam";
import { requestBrowserLocation, searchCities } from "@/lib/location";

const DISMISSED_KEY = "sanatana-location-dismissed";

export default function LocationPrompt() {
  const {
    selectedLocation,
    setLocation,
    locationStatus,
    setLocationStatus,
    locationError,
    setLocationError,
    locationPromptOpen,
    setLocationPromptOpen,
    language,
  } = useStore();
  const tr = useT(language);

  const didInit = useRef(false);
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<PanchangLocation[]>([]);
  const [searching, setSearching] = useState(false);
  const [toastInfo, setToastInfo] = useState<PanchangLocation | null>(null);

  const showUpdatedToast = (loc: PanchangLocation) => {
    setToastInfo(loc);
  };

  useEffect(() => {
    if (!toastInfo) return;
    const t = setTimeout(() => setToastInfo(null), 5000);
    return () => clearTimeout(t);
  }, [toastInfo]);

  // Run once when the website is opened (layout persists across internal navigation)
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;

    const init = async () => {
      if (typeof window === "undefined") return;

      const dismissedInSession = (() => {
        try {
          return sessionStorage.getItem(DISMISSED_KEY) === "1";
        } catch {
          return false;
        }
      })();

      // Check browser geolocation permission state if supported
      if ("permissions" in navigator && typeof navigator.permissions.query === "function") {
        try {
          const status = await navigator.permissions.query({ name: "geolocation" as PermissionName });
          if (status.state === "granted") {
            // Permission already granted: silently update coordinates on website open
            setLocationStatus("detecting");
            try {
              const loc = await requestBrowserLocation();
              setLocation(loc, "gps");
              setLocationStatus("granted");
              showUpdatedToast(loc);
            } catch {
              setLocationStatus("error");
            }
            return;
          }
          if (status.state === "denied") {
            setLocationStatus("denied");
            if (!dismissedInSession) {
              setLocationError("Location permission is blocked in your browser. Please search or select your city below.");
              setLocationPromptOpen(true);
            }
            return;
          }
        } catch {
          // Permissions API not supported for geolocation; fall through to prompt
        }
      }

      // Default ("prompt"): ask the user for their location when opening the website
      setLocationPromptOpen(true);
    };

    const timer = setTimeout(init, 250);
    return () => clearTimeout(timer);
  }, [setLocation, setLocationError, setLocationPromptOpen, setLocationStatus]);

  // Debounced city search
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSearchResults([]);
      setSearching(false);
      return;
    }

    let cancelled = false;
    setSearching(true);
    const timer = setTimeout(async () => {
      const results = await searchCities(trimmed);
      if (!cancelled) {
        setSearchResults(results);
        setSearching(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  // Close on Escape
  useEffect(() => {
    if (!locationPromptOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleDismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const handleDetectLocation = async () => {
    setLocationError(null);
    setLocationStatus("detecting");
    try {
      const loc = await requestBrowserLocation();
      setLocation(loc, "gps");
      setLocationStatus("granted");
      setLocationPromptOpen(false);
      setQuery("");
      showUpdatedToast(loc);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unable to detect location.";
      setLocationStatus(msg.toLowerCase().includes("denied") ? "denied" : "error");
      setLocationError(msg);
    }
  };

  const handleSelectCity = (loc: PanchangLocation) => {
    setLocation(loc, "manual");
    setLocationError(null);
    setLocationPromptOpen(false);
    setQuery("");
    showUpdatedToast(loc);
  };

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setLocationPromptOpen(false);
  };

  const toastPanchang = useMemo(() => {
    if (!toastInfo) return null;
    return getPanchangam(new Date(), toastInfo.lat, toastInfo.lng, toastInfo.timezone);
  }, [toastInfo]);

  const filteredPresets = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return LOCATIONS;
    return LOCATIONS.filter((l) => l.name.toLowerCase().includes(trimmed));
  }, [query]);

  const isDetecting = locationStatus === "detecting";

  return (
    <>
      {locationPromptOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 notranslate"
          translate="no"
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-prompt-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleDismiss();
          }}
        >
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-amber-200 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 px-6 py-5 text-white relative">
              <button
                onClick={handleDismiss}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
                aria-label="Close location prompt"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-amber-100" />
                </div>
                <div>
                  <h2 id="location-prompt-title" className="text-xl font-bold leading-tight">
                    {tr("location.title")}
                  </h2>
                  <p className="text-amber-100 text-xs mt-0.5">
                    {tr("location.subtitle")}
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              <p className="text-sm text-gray-600 leading-relaxed">
                {tr("location.description")}
              </p>

              {/* Primary GPS Button */}
              <button
                onClick={handleDetectLocation}
                disabled={isDetecting}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 disabled:opacity-70 text-white font-semibold py-3.5 px-5 rounded-2xl shadow-md hover:shadow-lg transition-all"
              >
                {isDetecting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {tr("location.detecting")}
                  </>
                ) : (
                  <>
                    <Navigation className="w-5 h-5" />
                    {tr("location.use_current")}
                  </>
                )}
              </button>

              {locationError && (
                <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl p-3">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{locationError}</span>
                </div>
              )}

              {/* Search Divider */}
              <div className="relative flex items-center">
                <div className="flex-grow border-t border-amber-100" />
                <span className="shrink mx-3 text-xs font-medium text-gray-400 uppercase tracking-wide">
                  {tr("location.or_city")}
                </span>
                <div className="flex-grow border-t border-amber-100" />
              </div>

              {/* Search Box */}
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={tr("location.search_placeholder")}
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-amber-200 bg-amber-50/50 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                {searching && (
                  <Loader2 className="w-4 h-4 text-orange-500 animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
                )}
                {!searching && query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Search Results */}
              {query.trim().length >= 2 && (
                <div className="max-h-44 overflow-y-auto border border-amber-100 rounded-xl divide-y divide-amber-50">
                  {searching && searchResults.length === 0 ? (
                    <div className="px-4 py-3 text-xs text-gray-500 text-center">Searching cities...</div>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((city) => (
                      <button
                        key={`${city.name}-${city.lat.toFixed(3)}-${city.lng.toFixed(3)}`}
                        onClick={() => handleSelectCity(city)}
                        className="w-full text-left px-4 py-2.5 hover:bg-orange-50 transition-colors flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-gray-800 truncate">{city.name}</div>
                          {city.region && (
                            <div className="text-xs text-gray-500 truncate">{city.region}</div>
                          )}
                        </div>
                        <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full shrink-0">
                          {city.timezone}
                        </span>
                      </button>
                    ))
                  ) : (
                    filteredPresets.length === 0 && (
                      <div className="px-4 py-3 text-xs text-gray-500 text-center">
                        No cities found for &ldquo;{query}&rdquo;.
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Quick Preset Cities */}
              {filteredPresets.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {tr("location.popular")}
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                    {filteredPresets.map((loc) => {
                      const isSelected = selectedLocation.name === loc.name && !selectedLocation.isAutoDetected;
                      return (
                        <button
                          key={loc.name}
                          onClick={() => handleSelectCity(loc)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            isSelected
                              ? "bg-orange-100 text-orange-700 border-orange-300"
                              : "bg-amber-50 text-gray-700 border-amber-200 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300"
                          }`}
                        >
                          {translateLocation(loc.name, language)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Footer Skip */}
              <div className="pt-1 flex justify-center">
                <button
                  onClick={handleDismiss}
                  className="text-xs text-gray-500 hover:text-orange-600 transition-colors underline underline-offset-2"
                >
                  {tr("location.continue_with")} {translateLocation(selectedLocation.name, language)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Toast with Sunrise & Sunset */}
      {toastInfo && toastPanchang && (
        <div translate="no" className="notranslate fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] w-[calc(100%-2rem)] max-w-md bg-gray-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-amber-500/30 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
          <div className="flex-1 min-w-0 text-xs">
            <div className="font-semibold text-sm truncate">
              {toastInfo.name}
              {toastInfo.region ? (
                <span className="text-gray-400 font-normal"> · {toastInfo.region}</span>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-amber-200 mt-0.5">
              <span className="inline-flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-orange-400" /> {toastPanchang.sunrise}
              </span>
              <span className="inline-flex items-center gap-1">
                <Moon className="w-3.5 h-3.5 text-indigo-300" /> {toastPanchang.sunset}
              </span>
              <span className="text-gray-300 truncate">{translateTithi(toastPanchang.tithi, language)}</span>
            </div>
          </div>
          <button
            onClick={() => setToastInfo(null)}
            className="p-1 text-gray-400 hover:text-white shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
