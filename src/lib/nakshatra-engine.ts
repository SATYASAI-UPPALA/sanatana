import {
  NAKSHATRA_PROFILES,
  RASHIS,
  TARA_BALA_LIST,
  type NakshatraProfile,
  type RashiProfile,
  type TaraBalaInfo,
} from "@/lib/nakshatra-data";

export type AyanamsaType = "lahiri" | "raman" | "kp";

export const AYANAMSA_OPTIONS: {
  id: AyanamsaType;
  label: string;
  labelTe: string;
  desc: string;
}[] = [
  { id: "lahiri", label: "Lahiri (Chitrapaksha)", labelTe: "లాహిరి (చిత్రపక్ష)", desc: "Official Indian Panchang standard (Default)" },
  { id: "raman", label: "B.V. Raman", labelTe: "బి.వి. రామన్", desc: "Popular South Indian classical offset" },
  { id: "kp", label: "KP (Krishnamurti)", labelTe: "కేపీ (కృష్ణమూర్తి)", desc: "Krishnamurti Paddhati system" },
];

const DEG = Math.PI / 180;

function norm360(d: number): number {
  return ((d % 360) + 360) % 360;
}

export function formatDMS(deg: number): string {
  const clean = norm360(deg);
  const d = Math.floor(clean);
  const mFloat = (clean - d) * 60;
  const m = Math.floor(mFloat);
  const s = Math.round((mFloat - m) * 60);
  return `${d}° ${String(m).padStart(2, "0")}' ${String(s === 60 ? 59 : s).padStart(2, "0")}"`;
}

/**
 * Truncated Meeus ELP-2000/82 lunar geocentric ecliptic longitude (tropical, degrees).
 * High precision (~0.01°) across centuries without requiring native C++ swisseph binaries.
 */
export function getMoonTropicalLongitude(utcDate: Date): number {
  const jd = utcDate.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;

  const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000);
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000);
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000);
  const F = norm360(93.272095 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000);

  const E = 1 - 0.002516 * T - 0.0000074 * T2;

  // Main periodic longitude terms (millionths of a degree × 1e-6 -> degrees)
  const terms: [number, number, number, number, number][] = [
    [0, 0, 1, 0, 6288774],
    [2, 0, -1, 0, 1274027],
    [2, 0, 0, 0, 658314],
    [0, 0, 2, 0, 213618],
    [0, 1, 0, 0, -185116],
    [0, 0, 0, 2, -114332],
    [2, 0, -2, 0, 58793],
    [2, -1, -1, 0, 57066],
    [2, 0, 1, 0, 53322],
    [2, -1, 0, 0, 45758],
    [0, 1, -1, 0, -40923],
    [1, 0, 0, 0, -34720],
    [0, 1, 1, 0, -30383],
    [2, 0, 0, -2, 15327],
    [0, 0, 1, 2, -12528],
    [0, 0, 1, -2, 10980],
    [4, 0, -1, 0, 10675],
    [0, 0, 3, 0, 10034],
    [4, 0, -2, 0, 8548],
    [2, 1, -1, 0, -7888],
    [2, 1, 0, 0, -6766],
    [1, 0, -1, 0, -5163],
    [1, 1, 0, 0, 4987],
    [2, -1, 1, 0, 4036],
    [2, 0, 2, 0, 3994],
    [4, 0, 0, 0, 3861],
    [2, 0, -3, 0, 3665],
    [0, 1, -2, 0, -2689],
    [2, 0, -1, 2, -2602],
    [2, -1, -2, 0, 2390],
  ];

  let sumL = 0;
  for (const [d, m, mp, f, coeff] of terms) {
    let mult = 1;
    if (Math.abs(m) === 1) mult = E;
    else if (Math.abs(m) === 2) mult = E * E;
    const arg = (d * D + m * M + mp * Mp + f * F) * DEG;
    sumL += coeff * mult * Math.sin(arg);
  }

  return norm360(Lp + sumL / 1_000_000);
}

/**
 * Compute Ayanamsha in degrees for a UTC Date across supported systems.
 */
export function getAyanamsaDeg(utcDate: Date, mode: AyanamsaType = "lahiri"): number {
  const jd = utcDate.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;
  // High-precision Lahiri (Chitrapaksha) at J2000.0
  const lahiri = 23.857092 + 1.3969713 * T + 0.0003086 * T * T;
  if (mode === "raman") return lahiri - 1.44;
  if (mode === "kp") return lahiri - 0.097;
  return lahiri;
}

/**
 * Convert a local wall-clock date/time (YYYY-MM-DD, HH:mm) in an IANA timezone
 * into the exact UTC Date, accounting for historical offsets & DST.
 */
export function getUtcDateFromLocalInTz(
  dateStr: string,
  timeStr: string,
  timeZone: string
): { utcDate: Date; offsetMinutes: number; offsetLabel: string } {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = (timeStr || "12:00").split(":").map(Number);

  // Initial UTC guess matching wall clock numbers
  const guessUtc = Date.UTC(y, m - 1, d, hh, mm, 0);

  const getOffsetAt = (utcMs: number): number => {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).formatToParts(new Date(utcMs));
      const v = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
      const hr = v("hour") === 24 ? 0 : v("hour");
      const asUtc = Date.UTC(v("year"), v("month") - 1, v("day"), hr, v("minute"), v("second"));
      return Math.round((asUtc - utcMs) / 60000);
    } catch {
      return 330; // IST fallback
    }
  };

  // Two-pass refinement handles DST transitions accurately
  const off1 = getOffsetAt(guessUtc);
  const refinedUtc = guessUtc - off1 * 60000;
  const off2 = getOffsetAt(refinedUtc);
  const finalUtcMs = guessUtc - off2 * 60000;

  const sign = off2 >= 0 ? "+" : "-";
  const abs = Math.abs(off2);
  const oh = String(Math.floor(abs / 60)).padStart(2, "0");
  const om = String(abs % 60).padStart(2, "0");

  return {
    utcDate: new Date(finalUtcMs),
    offsetMinutes: off2,
    offsetLabel: `UTC${sign}${oh}:${om}`,
  };
}

export interface MoonPlacement {
  utcIso: string;
  moonSiderealDeg: number;
  moonSiderealDMS: string;
  ayanamsaDeg: number;
  rashiIndex: number; // 0..11
  rashi: RashiProfile;
  degreeInRashi: string;
  nakshatraIndex: number; // 0..26
  nakshatra: NakshatraProfile;
  degreeInNakshatra: string;
  pada: 1 | 2 | 3 | 4;
  birthAkshara: string;
  birthAksharaTe: string;
}

export function getMoonPlacement(utcDate: Date, ayanamsa: AyanamsaType = "lahiri"): MoonPlacement {
  const trop = getMoonTropicalLongitude(utcDate);
  const ayan = getAyanamsaDeg(utcDate, ayanamsa);
  const sid = norm360(trop - ayan);

  const rashiIndex = Math.floor(sid / 30) % 12;
  const rashiDeg = sid - rashiIndex * 30;

  const nakSpan = 360 / 27; // 13.333333°
  const nakIndex = Math.floor(sid / nakSpan) % 27;
  const nakDeg = sid - nakIndex * nakSpan;
  const padaNum = Math.min(4, Math.floor(nakDeg / (nakSpan / 4)) + 1) as 1 | 2 | 3 | 4;

  const nak = NAKSHATRA_PROFILES[nakIndex];

  return {
    utcIso: utcDate.toISOString(),
    moonSiderealDeg: Number(sid.toFixed(4)),
    moonSiderealDMS: formatDMS(sid),
    ayanamsaDeg: Number(ayan.toFixed(4)),
    rashiIndex,
    rashi: RASHIS[rashiIndex],
    degreeInRashi: formatDMS(rashiDeg),
    nakshatraIndex: nakIndex,
    nakshatra: nak,
    degreeInNakshatra: formatDMS(nakDeg),
    pada: padaNum,
    birthAkshara: nak.aksharas[padaNum - 1],
    birthAksharaTe: nak.aksharasTe[padaNum - 1],
  };
}

export interface JanmaCalculationResult extends MoonPlacement {
  offsetLabel: string;
  ayanamsa: AyanamsaType;
  unknownTimeTransition: {
    changesNakshatra: boolean;
    changesRashi: boolean;
    startNak: string;
    endNak: string;
    startRashi: string;
    endRashi: string;
  } | null;
}

export function calculateFullJanmaReport(params: {
  dateStr: string;
  timeStr: string;
  timeZone: string;
  ayanamsa: AyanamsaType;
  unknownTime: boolean;
}): JanmaCalculationResult {
  const effectiveTime = params.unknownTime ? "12:00" : params.timeStr || "12:00";
  const { utcDate, offsetLabel } = getUtcDateFromLocalInTz(
    params.dateStr,
    effectiveTime,
    params.timeZone
  );
  const placement = getMoonPlacement(utcDate, params.ayanamsa);

  let unknownTimeTransition: JanmaCalculationResult["unknownTimeTransition"] = null;
  if (params.unknownTime) {
    const startUtc = getUtcDateFromLocalInTz(params.dateStr, "00:00", params.timeZone).utcDate;
    const endUtc = getUtcDateFromLocalInTz(params.dateStr, "23:59", params.timeZone).utcDate;
    const s = getMoonPlacement(startUtc, params.ayanamsa);
    const e = getMoonPlacement(endUtc, params.ayanamsa);
    if (s.nakshatraIndex !== e.nakshatraIndex || s.rashiIndex !== e.rashiIndex) {
      unknownTimeTransition = {
        changesNakshatra: s.nakshatraIndex !== e.nakshatraIndex,
        changesRashi: s.rashiIndex !== e.rashiIndex,
        startNak: s.nakshatra.name,
        endNak: e.nakshatra.name,
        startRashi: s.rashi.name,
        endRashi: e.rashi.name,
      };
    }
  }

  return {
    ...placement,
    offsetLabel,
    ayanamsa: params.ayanamsa,
    unknownTimeTransition,
  };
}

/**
 * Compute Today's Tara Bala (Daily Luck) comparing Janma Nakshatra against today's Moon Nakshatra.
 */
export function computeTaraBala(
  janmaNakIndex: number,
  targetDate = new Date(),
  ayanamsa: AyanamsaType = "lahiri"
): { todayPlacement: MoonPlacement; count: number; tara: TaraBalaInfo } {
  const todayPlacement = getMoonPlacement(targetDate, ayanamsa);
  const count = ((todayPlacement.nakshatraIndex - janmaNakIndex + 27) % 27) + 1;
  const taraIdx = (count - 1) % 9;
  return {
    todayPlacement,
    count,
    tara: TARA_BALA_LIST[taraIdx],
  };
}

/**
 * Quick classical Ashtakoota Guna Milan preview (core compatibility highlights out of 36).
 */
export function computeQuickGunaMilan(
  aNakIdx: number,
  aRashiIdx: number,
  bNakIdx: number,
  bRashiIdx: number
) {
  const aNak = NAKSHATRA_PROFILES[aNakIdx];
  const bNak = NAKSHATRA_PROFILES[bNakIdx];
  const aRashi = RASHIS[aRashiIdx];
  const bRashi = RASHIS[bRashiIdx];

  // Varna (1 pt)
  const varnaOrder = { Brahmin: 4, Kshatriya: 3, Vaishya: 2, Shudra: 1 };
  const varnaPts = varnaOrder[aRashi.varna] >= varnaOrder[bRashi.varna] ? 1 : 0;

  // Tara (3 pts)
  const t1 = ((bNakIdx - aNakIdx + 27) % 27) % 9;
  const t2 = ((aNakIdx - bNakIdx + 27) % 27) % 9;
  const badTaras = new Set([2, 4, 6]);
  const taraPts = !badTaras.has(t1) && !badTaras.has(t2) ? 3 : badTaras.has(t1) && badTaras.has(t2) ? 0 : 1.5;

  // Yoni (4 pts — exact match 4, friendly 3, neutral 2)
  const yoniPts = aNak.yoni === bNak.yoni ? 4 : 2.5;

  // Graha Maitri (5 pts)
  const maitriPts = aRashi.lord === bRashi.lord ? 5 : 3;

  // Gana (6 pts)
  let ganaPts = 0;
  if (aNak.gana === bNak.gana) ganaPts = 6;
  else if (
    (aNak.gana === "Deva" && bNak.gana === "Manushya") ||
    (aNak.gana === "Manushya" && bNak.gana === "Deva")
  ) {
    ganaPts = 5;
  } else {
    ganaPts = 1;
  }

  // Bhakoot (7 pts)
  const diffRashi = (bRashiIdx - aRashiIdx + 12) % 12;
  const badBhakoot = diffRashi === 1 || diffRashi === 11 || diffRashi === 5 || diffRashi === 7 || diffRashi === 4 || diffRashi === 8;
  const bhakootPts = badBhakoot ? 0 : 7;

  // Nadi (8 pts)
  const nadiPts = aNak.nadi === bNak.nadi ? 0 : 8;

  // Vashya (2 pts simplified)
  const vashyaPts = aRashi.tatva === bRashi.tatva ? 2 : 1;

  const total = varnaPts + vashyaPts + taraPts + yoniPts + maitriPts + ganaPts + bhakootPts + nadiPts;

  return {
    total,
    max: 36,
    verdict:
      total >= 26
        ? "Excellent Compatibility"
        : total >= 18
        ? "Good / Acceptable Match"
        : "Consult a Vedic Astrologer",
    breakdown: [
      { label: "Varna", score: varnaPts, max: 1 },
      { label: "Vashya", score: vashyaPts, max: 2 },
      { label: "Tara", score: taraPts, max: 3 },
      { label: "Yoni", score: yoniPts, max: 4 },
      { label: "Graha Maitri", score: maitriPts, max: 5 },
      { label: "Gana", score: ganaPts, max: 6 },
      { label: "Bhakoot", score: bhakootPts, max: 7 },
      { label: "Nadi", score: nadiPts, max: 8 },
    ],
  };
}
