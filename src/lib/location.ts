import { LOCATIONS, PanchangLocation, resolveTimeZone } from "@/lib/panchangam";

/**
 * Haversine distance in kilometers between two coordinates.
 */
function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatCoords(lat: number, lng: number): string {
  const latLabel = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"}`;
  const lngLabel = `${Math.abs(lng).toFixed(2)}°${lng >= 0 ? "E" : "W"}`;
  return `${latLabel}, ${lngLabel}`;
}

/**
 * Find the closest preset city if within maxDistanceKm.
 */
export function findNearestPresetLocation(
  lat: number,
  lng: number,
  maxDistanceKm = 80
): PanchangLocation | null {
  let closest: PanchangLocation | null = null;
  let minDist = maxDistanceKm;
  for (const loc of LOCATIONS) {
    const dist = haversineKm(lat, lng, loc.lat, loc.lng);
    if (dist <= minDist) {
      minDist = dist;
      closest = loc;
    }
  }
  return closest;
}

/**
 * Reverse-geocode coordinates to a friendly place name using BigDataCloud's
 * free client-side endpoint, with graceful offline fallback.
 */
export async function reverseGeocode(lat: number, lng: number): Promise<{ name: string; region?: string }> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
      lat
    )}&longitude=${encodeURIComponent(lng)}&localityLanguage=en`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const city =
        data.city ||
        data.locality ||
        data.principalSubdivision ||
        data.countryName;
      const regionParts = [
        data.principalSubdivision && data.principalSubdivision !== city
          ? data.principalSubdivision
          : null,
        data.countryName && data.countryName !== city ? data.countryName : null,
      ].filter(Boolean);

      if (city) {
        return {
          name: String(city),
          region: regionParts.length > 0 ? regionParts.join(", ") : undefined,
        };
      }
    }
  } catch {
    // Fallback below
  }

  const nearest = findNearestPresetLocation(lat, lng, 80);
  if (nearest) {
    return { name: nearest.name, region: "Near preset city" };
  }

  return { name: formatCoords(lat, lng), region: "Current coordinates" };
}

/**
 * Search cities globally via Open-Meteo's free Geocoding API (returns lat, lng, and IANA timezone).
 */
export async function searchCities(query: string): Promise<PanchangLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      trimmed
    )}&count=6&language=en&format=json`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (!res.ok) return [];
    const data = await res.json();
    const results: Array<{
      name: string;
      latitude: number;
      longitude: number;
      timezone?: string;
      admin1?: string;
      country?: string;
    }> = Array.isArray(data?.results) ? data.results : [];

    return results.map((r) => ({
      name: r.name,
      lat: Number(r.latitude),
      lng: Number(r.longitude),
      timezone: resolveTimeZone(r.timezone),
      region: [r.admin1, r.country].filter(Boolean).join(", ") || undefined,
      isAutoDetected: false,
    }));
  } catch {
    return [];
  }
}

/**
 * Request the browser's current GPS location and resolve its display name and timezone.
 */
export function requestBrowserLocation(): Promise<PanchangLocation> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      reject(new Error("Geolocation is not supported by your browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const timezone = resolveTimeZone();
        const place = await reverseGeocode(lat, lng);

        resolve({
          name: place.name,
          lat,
          lng,
          timezone,
          region: place.region,
          isAutoDetected: true,
        });
      },
      (err) => {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            reject(new Error("Location access was denied. Please allow location permission or select a city below."));
            break;
          case err.POSITION_UNAVAILABLE:
            reject(new Error("Unable to determine your location right now. Please select a city below."));
            break;
          case err.TIMEOUT:
            reject(new Error("Location request timed out. Please try again or select a city below."));
            break;
          default:
            reject(new Error("Could not get your location. Please select a city below."));
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000, // reuse cached fix up to 5 minutes
      }
    );
  });
}
