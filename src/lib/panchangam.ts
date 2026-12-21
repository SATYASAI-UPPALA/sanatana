/**
 * Hindu Panchangam calculations
 * Based on traditional Drik (observational) Nirayana Panchangam algorithms
 * and the NOAA solar position algorithm for location-accurate sunrise/sunset.
 */

export interface PanchangLocation {
  name: string;
  lat: number;
  lng: number;
  timezone: string;
  region?: string;
  isAutoDetected?: boolean;
}

export interface SunTimes {
  sunrise: string;
  sunset: string;
  sunriseDate: Date | null;
  sunsetDate: Date | null;
  dayLength: string;
  solarNoonDate: Date | null;
  polarState: "normal" | "midnight-sun" | "polar-night";
  timezone: string;
}

export const TITHIS = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima/Amavasya",
];

export const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira",
  "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha",
  "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati",
  "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha",
  "Uttara Ashadha", "Shravana", "Dhanishtha", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];

export const YOGAS = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana",
  "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda",
  "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra",
  "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva",
  "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma",
  "Indra", "Vaidhriti",
];

export const KARANAS = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garija",
  "Vanija", "Vishti (Bhadra)", "Shakuni", "Chatushpada", "Naga", "Kimstughna",
];

const MOVABLE_KARANAS = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garija",
  "Vanija", "Vishti (Bhadra)",
];

export const VARAS = [
  "Ravivara (Sunday)", "Somavara (Monday)", "Mangalavara (Tuesday)",
  "Budhavara (Wednesday)", "Guruvara (Thursday)",
  "Shukravara (Friday)", "Shanivara (Saturday)",
];

export const HINDU_MONTHS = [
  "Chaitra", "Vaishakha", "Jyeshtha", "Ashadha",
  "Shravana", "Bhadrapada", "Ashwin", "Kartika",
  "Margashirsha", "Pausha", "Magha", "Phalguna",
];

export const RITUS = [
  { name: "Vasanta (Spring)", months: ["Chaitra", "Vaishakha"] },
  { name: "Grishma (Summer)", months: ["Jyeshtha", "Ashadha"] },
  { name: "Varsha (Monsoon)", months: ["Shravana", "Bhadrapada"] },
  { name: "Sharad (Autumn)", months: ["Ashwin", "Kartika"] },
  { name: "Hemanta (Pre-Winter)", months: ["Margashirsha", "Pausha"] },
  { name: "Shishira (Winter)", months: ["Magha", "Phalguna"] },
];

export const SAMVATSARAS = [
  "Prabhava", "Vibhava", "Shukla", "Pramodoota", "Prajotpatti",
  "Angirasa", "Shrimukha", "Bhava", "Yuva", "Dhaatu",
  "Ishvara", "Bahudhanya", "Pramathi", "Vikrama", "Vrusha",
  "Chitrabhanu", "Svabhanu", "Tarana", "Parthiva", "Vyaya",
  "Sarvajeeth", "Sarvadharin", "Virodhin", "Vikruth", "Khara",
  "Nandana", "Vijaya", "Jaya", "Manmatha", "Durmukhi",
  "Hevilambi", "Vilambi", "Vikari", "Sharvari", "Plava",
  "Shubhakruth", "Shobhakruth", "Krodhi", "Vishwavasu", "Parabhava",
  "Plavanga", "Keelaka", "Saumya", "Sadharana", "Virodhikruth",
  "Paridhavi", "Pramadeecha", "Ananda", "Rakshasa", "Nala",
  "Pingala", "Kalayukthi", "Siddharthi", "Roudra", "Durmathi",
  "Dundubhi", "Rudhirodgari", "Raktakshi", "Krodhana", "Akshaya",
];

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
const DEFAULT_TIMEZONE = "Asia/Kolkata";

function normalize360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/**
 * Safely validate an IANA timezone string, falling back to browser timezone or IST.
 */
export function resolveTimeZone(timeZone?: string): string {
  if (timeZone) {
    try {
      new Intl.DateTimeFormat("en-US", { timeZone });
      return timeZone;
    } catch {
      // fall through
    }
  }
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (resolved) return resolved;
  } catch {
    // fall through
  }
  return DEFAULT_TIMEZONE;
}

/**
 * Format a UTC Date as hh:mm AM/PM in the target IANA timezone.
 */
export function formatTimeInZone(date: Date, timeZone: string): string {
  const tz = resolveTimeZone(timeZone);
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: tz,
  }).format(date);
}

/**
 * Format a time range between two Dates in the target IANA timezone.
 */
function formatRange(start: Date, end: Date, timeZone: string): string {
  return `${formatTimeInZone(start, timeZone)} - ${formatTimeInZone(end, timeZone)}`;
}

/**
 * Compute fractional Julian Day (UT) from a JS Date object.
 */
function getJulianDay(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

/**
 * Approximate Lahiri (Chitrapaksha) Ayanamsha in degrees.
 */
function getLahiriAyanamsha(julianDay: number): number {
  const T = (julianDay - 2451545.0) / 36525.0;
  return 23.857092 + 1.3969713 * T + 0.0003086 * T * T;
}

/**
 * Calculate Moon's tropical ecliptic longitude (degrees).
 */
function getMoonLongitude(julianDay: number): number {
  const T = (julianDay - 2451545.0) / 36525.0;
  const L = 218.3164477 + 481267.88123421 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const F = 93.2720950 + 483202.0175233 * T;

  const dL =
    6.288774 * Math.sin(Mp * DEG_TO_RAD) +
    1.274027 * Math.sin((2 * D - Mp) * DEG_TO_RAD) +
    0.658314 * Math.sin(2 * D * DEG_TO_RAD) +
    0.213618 * Math.sin(2 * Mp * DEG_TO_RAD) -
    0.185116 * Math.sin(M * DEG_TO_RAD) -
    0.114332 * Math.sin(2 * F * DEG_TO_RAD) +
    0.058793 * Math.sin((2 * D - 2 * Mp) * DEG_TO_RAD) +
    0.057066 * Math.sin((2 * D - M - Mp) * DEG_TO_RAD) +
    0.053322 * Math.sin((2 * D + Mp) * DEG_TO_RAD) +
    0.045758 * Math.sin((2 * D - M) * DEG_TO_RAD);

  return normalize360(L + dL);
}

/**
 * Calculate Sun's tropical ecliptic longitude (degrees).
 */
function getSunLongitude(julianDay: number): number {
  const T = (julianDay - 2451545.0) / 36525.0;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M * DEG_TO_RAD) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M * DEG_TO_RAD) +
    0.000289 * Math.sin(3 * M * DEG_TO_RAD);

  return normalize360(L0 + C);
}

/**
 * Compute NOAA equation of time (minutes) and solar declination (radians)
 * for a given fractional year angle gamma (radians).
 */
function solarParams(year: number, dayOfYear: number, utcHour: number) {
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInYear = isLeap ? 366 : 365;
  const gamma = ((2 * Math.PI) / daysInYear) * (dayOfYear - 1 + (utcHour - 12) / 24);

  const eqtime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  return { eqtime, decl };
}

/**
 * Calculate accurate sunrise, sunset, solar noon, and day length for any location & timezone
 * using the NOAA solar position algorithm (90.833° zenith angle with atmospheric refraction).
 */
export function calculateSunTimes(
  date: Date,
  lat: number,
  lng: number,
  timeZone?: string
): SunTimes {
  const tz = resolveTimeZone(timeZone);
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  const baseUtcMs = Date.UTC(year, month, day, 0, 0, 0);
  const startOfYearMs = Date.UTC(year, 0, 0, 0, 0, 0);
  const dayOfYear = Math.round((baseUtcMs - startOfYearMs) / 86400000);

  const latRad = lat * DEG_TO_RAD;
  const zenithRad = 90.833 * DEG_TO_RAD;

  const computeEventUtcMinutes = (isSunrise: boolean, approxUtcHour: number): number | "midnight-sun" | "polar-night" => {
    const { eqtime, decl } = solarParams(year, dayOfYear, approxUtcHour);
    const cosHa =
      Math.cos(zenithRad) / (Math.cos(latRad) * Math.cos(decl)) -
      Math.tan(latRad) * Math.tan(decl);

    if (cosHa > 1) return "polar-night";
    if (cosHa < -1) return "midnight-sun";

    const haDeg = Math.acos(cosHa) * RAD_TO_DEG;
    return isSunrise
      ? 720 - 4 * (lng + haDeg) - eqtime
      : 720 - 4 * (lng - haDeg) - eqtime;
  };

  // Approximate local solar noon in UTC hours
  const approxNoonUtcHour = 12 - lng / 15;
  const { eqtime: noonEq } = solarParams(year, dayOfYear, approxNoonUtcHour);
  const solarNoonUtcMin = 720 - 4 * lng - noonEq;
  const solarNoonDate = new Date(baseUtcMs + solarNoonUtcMin * 60000);

  // Two-pass refinement for sunrise and sunset (~1 min accuracy globally)
  const sr1 = computeEventUtcMinutes(true, approxNoonUtcHour - 6);
  const ss1 = computeEventUtcMinutes(false, approxNoonUtcHour + 6);

  if (sr1 === "polar-night" || ss1 === "polar-night") {
    return {
      sunrise: "No sunrise",
      sunset: "No sunset",
      sunriseDate: null,
      sunsetDate: null,
      dayLength: "0h 00m",
      solarNoonDate,
      polarState: "polar-night",
      timezone: tz,
    };
  }
  if (sr1 === "midnight-sun" || ss1 === "midnight-sun") {
    return {
      sunrise: "All day",
      sunset: "No sunset",
      sunriseDate: null,
      sunsetDate: null,
      dayLength: "24h 00m",
      solarNoonDate,
      polarState: "midnight-sun",
      timezone: tz,
    };
  }

  const sr2 = computeEventUtcMinutes(true, sr1 / 60);
  const ss2 = computeEventUtcMinutes(false, ss1 / 60);

  const sunriseUtcMin = typeof sr2 === "number" ? sr2 : sr1;
  const sunsetUtcMin = typeof ss2 === "number" ? ss2 : ss1;

  const sunriseDate = new Date(baseUtcMs + sunriseUtcMin * 60000);
  const sunsetDate = new Date(baseUtcMs + sunsetUtcMin * 60000);

  const durationMins = Math.max(0, Math.round(sunsetUtcMin - sunriseUtcMin));
  const durH = Math.floor(durationMins / 60);
  const durM = durationMins % 60;
  const dayLength = `${durH}h ${durM.toString().padStart(2, "0")}m`;

  return {
    sunrise: formatTimeInZone(sunriseDate, tz),
    sunset: formatTimeInZone(sunsetDate, tz),
    sunriseDate,
    sunsetDate,
    dayLength,
    solarNoonDate,
    polarState: "normal",
    timezone: tz,
  };
}

/**
 * Calculate Tithi from moon and sun longitudes at the given moment/date.
 */
export function calculateTithi(date: Date): { name: string; number: number; paksha: "Shukla" | "Krishna" } {
  const jd = getJulianDay(date);
  const moonLong = getMoonLongitude(jd);
  const sunLong = getSunLongitude(jd);

  const elongation = normalize360(moonLong - sunLong);
  const tithiNum = Math.floor(elongation / 12) + 1;
  const paksha: "Shukla" | "Krishna" = tithiNum <= 15 ? "Shukla" : "Krishna";

  const tithiIndex = tithiNum <= 15 ? tithiNum - 1 : tithiNum - 16;
  const tithiNames = [
    "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
    "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
    "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi",
    tithiNum === 15 ? "Purnima" : "Amavasya",
  ];

  return {
    name: tithiNames[tithiIndex] ?? "Purnima",
    number: tithiNum,
    paksha,
  };
}

/**
 * Calculate Karana from moon and sun elongation (60 half-tithis per lunar month).
 */
export function calculateKarana(date: Date): string {
  const jd = getJulianDay(date);
  const elongation = normalize360(getMoonLongitude(jd) - getSunLongitude(jd));
  const halfTithi = Math.floor(elongation / 6); // 0..59
  if (halfTithi === 0) return "Kimstughna";
  if (halfTithi === 57) return "Shakuni";
  if (halfTithi === 58) return "Chatushpada";
  if (halfTithi === 59) return "Naga";
  return MOVABLE_KARANAS[(halfTithi - 1) % 7] ?? "Bava";
}

/**
 * Calculate sidereal (Nirayana) Nakshatra using Lahiri Ayanamsha.
 */
export function calculateNakshatra(date: Date): string {
  const jd = getJulianDay(date);
  const moonSid = normalize360(getMoonLongitude(jd) - getLahiriAyanamsha(jd));
  const nakshatraIndex = Math.floor(moonSid / (360 / 27));
  return NAKSHATRAS[nakshatraIndex % 27] ?? NAKSHATRAS[0];
}

/**
 * Calculate sidereal Yoga from sun + moon longitudes (Lahiri Ayanamsha).
 */
export function calculateYoga(date: Date): string {
  const jd = getJulianDay(date);
  const ayanamsha = getLahiriAyanamsha(jd);
  const moonSid = normalize360(getMoonLongitude(jd) - ayanamsha);
  const sunSid = normalize360(getSunLongitude(jd) - ayanamsha);
  const yogaLong = normalize360(moonSid + sunSid);
  const yogaIndex = Math.floor(yogaLong / (360 / 27));
  return YOGAS[yogaIndex % 27] ?? YOGAS[0];
}

/**
 * Calculate approximate Hindu lunar month (Amanta convention) from sidereal longitudes.
 */
export function calculateHinduMonth(date: Date): string {
  const jd = getJulianDay(date);
  const ayanamsha = getLahiriAyanamsha(jd);
  const moonTrop = getMoonLongitude(jd);
  const sunTrop = getSunLongitude(jd);
  const elongation = normalize360(moonTrop - sunTrop);

  // Estimate Sun's sidereal longitude at the preceding Amavasya
  const daysSinceNewMoon = elongation / 12.19075;
  const sunAtNewMoonSid = normalize360(sunTrop - ayanamsha - daysSinceNewMoon * 0.9856);
  const rashiAtNewMoon = Math.floor(sunAtNewMoonSid / 30); // 0=Mesha .. 11=Meena
  const masaIndex = (rashiAtNewMoon + 1) % 12; // Pisces -> Chaitra (0), Aries -> Vaishakha (1), ...
  return HINDU_MONTHS[masaIndex] ?? "Chaitra";
}

/**
 * Calculate Ritu (Season) from Hindu month.
 */
export function calculateRitu(hinduMonth: string): string {
  for (const ritu of RITUS) {
    if (ritu.months.includes(hinduMonth)) return ritu.name;
  }
  return "Vasanta (Spring)";
}

/**
 * Calculate Vara (Day of week) with Sanskrit name.
 */
export function calculateVara(date: Date): string {
  return VARAS[date.getDay()] ?? VARAS[0];
}

/**
 * Calculate sunrise time string for a given location, date, and optional timezone.
 */
export function calculateSunrise(
  date: Date,
  lat: number,
  lng: number,
  timeZone?: string
): string {
  return calculateSunTimes(date, lat, lng, timeZone).sunrise;
}

/**
 * Calculate sunset time string for a given location, date, and optional timezone.
 */
export function calculateSunset(
  date: Date,
  lat: number,
  lng: number,
  timeZone?: string
): string {
  return calculateSunTimes(date, lat, lng, timeZone).sunset;
}

/**
 * Parse a 12-hour time string (e.g., "06:41 AM") into minutes from midnight.
 */
function parseTimeToMinutes(str: string): number | null {
  const match = str.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let h = Number(match[1]);
  const m = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return h * 60 + m;
}

function formatMinutesAsTime(totalMins: number): string {
  const wrapped = ((Math.round(totalMins) % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  const period = h >= 12 ? "PM" : "AM";
  const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${displayH.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
}

/**
 * Compute an 8th-of-daytime segment (used for Rahu Kalam, Yamagandam, Gulika Kalam).
 */
function getEighthSegment(
  sunriseDate: Date,
  sunsetDate: Date,
  segmentNumber: number,
  timeZone: string
): string {
  const dayMs = sunsetDate.getTime() - sunriseDate.getTime();
  const segMs = dayMs / 8;
  const start = new Date(sunriseDate.getTime() + segMs * (segmentNumber - 1));
  const end = new Date(start.getTime() + segMs);
  return formatRange(start, end, timeZone);
}

/**
 * Calculate Rahu Kalam for a given date and sunrise/sunset strings (backwards-compatible).
 */
export function calculateRahuKalam(date: Date, sunrise: string, sunset: string): string {
  const rahuKalamOrder = [8, 2, 7, 5, 6, 4, 3]; // Sun=0 .. Sat=6
  const position = rahuKalamOrder[date.getDay()] ?? 8;

  const sunriseMin = parseTimeToMinutes(sunrise);
  const sunsetMin = parseTimeToMinutes(sunset);
  if (sunriseMin === null || sunsetMin === null || sunsetMin <= sunriseMin) {
    return "Varies by location";
  }

  const segmentMin = (sunsetMin - sunriseMin) / 8;
  const rahuStart = sunriseMin + segmentMin * (position - 1);
  const rahuEnd = rahuStart + segmentMin;
  return `${formatMinutesAsTime(rahuStart)} - ${formatMinutesAsTime(rahuEnd)}`;
}

/**
 * Get complete location-accurate Panchangam for a given date, coordinates, and timezone.
 */
export function getPanchangam(
  date: Date,
  lat = 17.3850,
  lng = 78.4867,
  timeZone?: string
) {
  const tz = resolveTimeZone(timeZone);
  const sunTimes = calculateSunTimes(date, lat, lng, tz);

  // Use local sunrise moment (Udaya Tithi convention) when available; otherwise noon UTC
  const referenceDate =
    sunTimes.sunriseDate ??
    sunTimes.solarNoonDate ??
    new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 6, 0, 0));

  const tithi = calculateTithi(referenceDate);
  const nakshatra = calculateNakshatra(referenceDate);
  const yoga = calculateYoga(referenceDate);
  const karana = calculateKarana(referenceDate);
  const vara = calculateVara(date);
  const hinduMonth = calculateHinduMonth(referenceDate);
  const ritu = calculateRitu(hinduMonth);

  const dayOfWeek = date.getDay();
  const rahuOrder = [8, 2, 7, 5, 6, 4, 3];
  const yamaOrder = [5, 4, 3, 2, 1, 7, 6];
  const gulikaOrder = [7, 6, 5, 4, 3, 2, 1];

  let rahuKalam = "Varies by location";
  let yamagandam = "Varies by location";
  let gulikaKalam = "Varies by location";
  let abhijitMuhurtham = "Varies by location";
  let brahmaMuhurtham = "Varies by location";

  if (sunTimes.sunriseDate && sunTimes.sunsetDate) {
    const sr = sunTimes.sunriseDate;
    const ss = sunTimes.sunsetDate;
    rahuKalam = getEighthSegment(sr, ss, rahuOrder[dayOfWeek] ?? 8, tz);
    yamagandam = getEighthSegment(sr, ss, yamaOrder[dayOfWeek] ?? 5, tz);
    gulikaKalam = getEighthSegment(sr, ss, gulikaOrder[dayOfWeek] ?? 7, tz);

    // Abhijit Muhurtham: 8th of 15 muhurtas of daylight (midpoint ± 1/30 of daylight)
    const dayMs = ss.getTime() - sr.getTime();
    const middayMs = sr.getTime() + dayMs / 2;
    const halfMuhurtaMs = dayMs / 30;
    abhijitMuhurtham = formatRange(
      new Date(middayMs - halfMuhurtaMs),
      new Date(middayMs + halfMuhurtaMs),
      tz
    );

    // Brahma Muhurtham: 96 min to 48 min before sunrise
    brahmaMuhurtham = formatRange(
      new Date(sr.getTime() - 96 * 60000),
      new Date(sr.getTime() - 48 * 60000),
      tz
    );
  }

  // Ayana based on tropical solar longitude (solstice to solstice)
  const sunTrop = getSunLongitude(getJulianDay(referenceDate));
  const ayana =
    sunTrop >= 270 || sunTrop < 90
      ? "Uttarayana (Sun's northward journey)"
      : "Dakshinayana (Sun's southward journey)";

  // Samvatsara: based on year (approximate Telugu/South Indian cycle)
  const year = date.getFullYear();
  const kaliyugaYear = year + 3101;
  const samvatsaraIndex = (kaliyugaYear - 1) % 60;
  const samvatsara = SAMVATSARAS[samvatsaraIndex] ?? SAMVATSARAS[0];

  const isEkadashi = tithi.name === "Ekadashi";
  const isPurnima = tithi.name === "Purnima";
  const isAmavasya = tithi.name === "Amavasya";

  return {
    date,
    tithi: `${tithi.paksha} ${tithi.name}`,
    tithiNumber: tithi.number,
    paksha: tithi.paksha,
    vara,
    nakshatra,
    yoga,
    karana,
    masa: hinduMonth,
    ritu,
    ayana,
    samvatsara,
    sunrise: sunTimes.sunrise,
    sunset: sunTimes.sunset,
    dayLength: sunTimes.dayLength,
    timezone: sunTimes.timezone,
    moonrise: "N/A (requires astronomical API)",
    moonset: "N/A (requires astronomical API)",
    rahuKalam,
    yamagandam,
    gulikaKalam,
    abhijitMuhurtham,
    brahmaMuhurtham,
    festivals: [],
    isEkadashi,
    isPurnima,
    isAmavasya,
    isFestival: false,
  };
}

export const LOCATIONS: PanchangLocation[] = [
  { name: "Hyderabad", lat: 17.3850, lng: 78.4867, timezone: "Asia/Kolkata" },
  { name: "Chennai", lat: 13.0827, lng: 80.2707, timezone: "Asia/Kolkata" },
  { name: "Mumbai", lat: 19.0760, lng: 72.8777, timezone: "Asia/Kolkata" },
  { name: "Delhi", lat: 28.7041, lng: 77.1025, timezone: "Asia/Kolkata" },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946, timezone: "Asia/Kolkata" },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639, timezone: "Asia/Kolkata" },
  { name: "Pune", lat: 18.5204, lng: 73.8567, timezone: "Asia/Kolkata" },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714, timezone: "Asia/Kolkata" },
  { name: "Tirupati", lat: 13.6288, lng: 79.4192, timezone: "Asia/Kolkata" },
  { name: "Varanasi", lat: 25.3176, lng: 82.9739, timezone: "Asia/Kolkata" },
  { name: "Prayagraj", lat: 25.4358, lng: 81.8463, timezone: "Asia/Kolkata" },
  { name: "Mathura", lat: 27.4924, lng: 77.6737, timezone: "Asia/Kolkata" },
  { name: "Ayodhya", lat: 26.7956, lng: 82.1949, timezone: "Asia/Kolkata" },
];

/** Format a Date as YYYY-MM-DD in local time (avoids UTC shift before 05:30 IST). */
export function formatLocalDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parse YYYY-MM-DD strictly as a local calendar date. */
export function parseLocalDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

/** Generate an RFC 5545 .ics calendar file with monthly Ekadashi, Purnima, and Amavasya dates. */
export function generateObservancesIcs(
  year: number,
  monthZeroIndexed: number,
  location: PanchangLocation
): string {
  const daysInMonth = new Date(year, monthZeroIndexed + 1, 0).getDate();
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SANATANA//Hindu Panchangam//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:Sanatana Observances (${location.name})`,
  ];

  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(year, monthZeroIndexed, d);
    const p = getPanchangam(dt, location.lat, location.lng, location.timezone);
    const events: string[] = [];
    if (p.isEkadashi) events.push("Ekadashi Vrat");
    if (p.isPurnima) events.push("Purnima");
    if (p.isAmavasya) events.push("Amavasya");
    if (events.length === 0) continue;

    const dtStart = `${year}${String(monthZeroIndexed + 1).padStart(2, "0")}${String(d).padStart(2, "0")}`;
    const nextDt = new Date(year, monthZeroIndexed, d + 1);
    const dtEnd = `${nextDt.getFullYear()}${String(nextDt.getMonth() + 1).padStart(2, "0")}${String(nextDt.getDate()).padStart(2, "0")}`;

    lines.push(
      "BEGIN:VEVENT",
      `UID:sanatana-${dtStart}-${location.name.toLowerCase().replace(/\s+/g, "-")}@sanatana`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      `SUMMARY:${events.join(" & ")} (${p.tithi})`,
      `DESCRIPTION:Tithi: ${p.tithi}\\nNakshatra: ${p.nakshatra}\\nLocation: ${location.name}\\nApproximate sidereal Panchangam — verify locally.`,
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
