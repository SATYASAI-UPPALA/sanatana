/**
 * Hindu Panchangam calculations
 * Based on sidereal (Nirayana / Lahiri Ayanamsa) Drik Panchangam algorithms.
 * Note: Approximations are suitable for educational/daily reference.
 * For marriage, Griha Pravesh, or exact regional muhurtams, consult a local Panchangam/Jyotishi.
 */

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

const MOVABLE_KARANAS = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garija", "Vanija", "Vishti (Bhadra)",
];

export const KARANAS = [
  ...MOVABLE_KARANAS, "Shakuni", "Chatushpada", "Naga", "Kimstughna",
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

export interface PanchangamLocation {
  name: string;
  lat: number;
  lng: number;
  timezone: string;
  utcOffsetMinutes: number;
}

export const LOCATIONS: PanchangamLocation[] = [
  { name: "Hyderabad", lat: 17.3850, lng: 78.4867, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Mumbai", lat: 19.0760, lng: 72.8777, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Delhi", lat: 28.7041, lng: 77.1025, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Pune", lat: 18.5204, lng: 73.8567, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Tirupati", lat: 13.6288, lng: 79.4192, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Varanasi", lat: 25.3176, lng: 82.9739, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Prayagraj", lat: 25.4358, lng: 81.8463, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Mathura", lat: 27.4924, lng: 77.6737, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "Ayodhya", lat: 26.7956, lng: 82.1949, timezone: "Asia/Kolkata", utcOffsetMinutes: 330 },
  { name: "London", lat: 51.5072, lng: -0.1276, timezone: "Europe/London", utcOffsetMinutes: 0 },
  { name: "New York", lat: 40.7128, lng: -74.0060, timezone: "America/New_York", utcOffsetMinutes: -300 },
  { name: "San Jose", lat: 37.3382, lng: -121.8863, timezone: "America/Los_Angeles", utcOffsetMinutes: -480 },
  { name: "Singapore", lat: 1.3521, lng: 103.8198, timezone: "Asia/Singapore", utcOffsetMinutes: 480 },
  { name: "Sydney", lat: -33.8688, lng: 151.2093, timezone: "Australia/Sydney", utcOffsetMinutes: 600 },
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

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/** Julian Day at local sunrise reference (~06:00 local time converted to UTC). */
function getJulianDay(date: Date, utcOffsetMinutes = 330): number {
  const localRefMs = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 6, 0, 0);
  const utcRefMs = localRefMs - utcOffsetMinutes * 60000;
  return utcRefMs / 86400000 + 2440587.5;
}

/** Approximate Lahiri (Chitrapaksha) Ayanamsa in degrees. */
function getLahiriAyanamsa(julianDay: number): number {
  const yearsSince2000 = (julianDay - 2451545.0) / 365.25;
  return 23.85709 + yearsSince2000 * 0.013969;
}

/** Tropical Moon longitude (simplified Meeus terms). */
function getMoonLongitude(julianDay: number): number {
  const T = (julianDay - 2451545.0) / 36525.0;
  const L = 218.3164477 + 481267.88123421 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const F = 93.2720950 + 483202.0175233 * T;

  const toRad = Math.PI / 180;
  const dL =
    6.288774 * Math.sin(Mp * toRad) +
    1.274027 * Math.sin((2 * D - Mp) * toRad) +
    0.658314 * Math.sin(2 * D * toRad) +
    0.213618 * Math.sin(2 * Mp * toRad) -
    0.185116 * Math.sin(M * toRad) -
    0.114332 * Math.sin(2 * F * toRad);

  return normalizeDeg(L + dL);
}

/** Tropical Sun longitude (simplified equation of center). */
function getSunLongitude(julianDay: number): number {
  const T = (julianDay - 2451545.0) / 36525.0;
  const L0 = 280.46646 + 36000.76983 * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const toRad = Math.PI / 180;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M * toRad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M * toRad) +
    0.000289 * Math.sin(3 * M * toRad);

  return normalizeDeg(L0 + C);
}

/** Format minutes from midnight cleanly with rounding rollover (never produces :60). */
function formatMinutesTo12H(totalMinutes: number): string {
  const rounded = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(rounded / 60);
  const m = rounded % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
}

/** Compute sunrise and sunset minutes from local midnight using timezone offset (82.5°E for IST). */
function getSunTimesMinutes(
  date: Date,
  lat: number,
  lng: number,
  utcOffsetMinutes = 330
): { sunriseMin: number; sunsetMin: number } {
  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / 86400000) + 1;
  const B = (2 * Math.PI * (dayOfYear - 81)) / 365;
  const eqTime = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);

  const declRad = ((23.45 * Math.PI) / 180) * Math.sin((2 * Math.PI * (dayOfYear - 81)) / 365);
  const latRad = (lat * Math.PI) / 180;
  const cosHa = Math.max(-1, Math.min(1, -Math.tan(latRad) * Math.tan(declRad)));
  const haDeg = (Math.acos(cosHa) * 180) / Math.PI;

  const tzMeridian = utcOffsetMinutes / 4; // 82.5° for IST (330 min)
  const solarNoonMin = 720 - 4 * (lng - tzMeridian) - eqTime;

  return {
    sunriseMin: solarNoonMin - haDeg * 4,
    sunsetMin: solarNoonMin + haDeg * 4,
  };
}

/** Calculate Tithi from moon and sun longitudes (tropical difference equals sidereal difference). */
export function calculateTithi(
  date: Date,
  utcOffsetMinutes = 330
): { name: string; number: number; paksha: "Shukla" | "Krishna"; halfTithiIndex: number } {
  const jd = getJulianDay(date, utcOffsetMinutes);
  const moonLong = getMoonLongitude(jd);
  const sunLong = getSunLongitude(jd);
  const elongation = normalizeDeg(moonLong - sunLong);

  const tithiNum = Math.floor(elongation / 12) + 1;
  const halfTithiIndex = Math.floor(elongation / 6); // 0..59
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
    halfTithiIndex,
  };
}

/** Calculate Karana accurately using the 4 fixed + 7 movable Karana cycle (60 half-tithis). */
function calculateKarana(halfTithiIndex: number): string {
  if (halfTithiIndex === 0) return "Kimstughna";
  if (halfTithiIndex === 57) return "Shakuni";
  if (halfTithiIndex === 58) return "Chatushpada";
  if (halfTithiIndex === 59) return "Naga";
  return MOVABLE_KARANAS[(halfTithiIndex - 1) % 7] ?? "Bava";
}

/** Calculate sidereal (Nirayana) Nakshatra using Lahiri Ayanamsa. */
export function calculateNakshatra(date: Date, utcOffsetMinutes = 330): string {
  const jd = getJulianDay(date, utcOffsetMinutes);
  const siderealMoon = normalizeDeg(getMoonLongitude(jd) - getLahiriAyanamsa(jd));
  const nakshatraIndex = Math.floor(siderealMoon / (360 / 27));
  return NAKSHATRAS[nakshatraIndex % 27] ?? NAKSHATRAS[0];
}

/** Calculate sidereal Yoga from sidereal Sun + Moon longitudes. */
export function calculateYoga(date: Date, utcOffsetMinutes = 330): string {
  const jd = getJulianDay(date, utcOffsetMinutes);
  const ayanamsa = getLahiriAyanamsa(jd);
  const siderealMoon = normalizeDeg(getMoonLongitude(jd) - ayanamsa);
  const siderealSun = normalizeDeg(getSunLongitude(jd) - ayanamsa);
  const yogaLong = normalizeDeg(siderealMoon + siderealSun);
  const yogaIndex = Math.floor(yogaLong / (360 / 27));
  return YOGAS[yogaIndex % 27] ?? YOGAS[0];
}

/** Calculate sidereal solar-linked Hindu month name (approximate). */
export function calculateHinduMonth(date: Date, utcOffsetMinutes = 330): string {
  const jd = getJulianDay(date, utcOffsetMinutes);
  const siderealSun = normalizeDeg(getSunLongitude(jd) - getLahiriAyanamsa(jd));
  // Sidereal Pisces (330°-360°) corresponds roughly to Chaitra, Aries (0°-30°) to Vaishakha
  const monthIndex = Math.floor(normalizeDeg(siderealSun + 30) / 30);
  return HINDU_MONTHS[monthIndex % 12] ?? "Chaitra";
}

export function calculateRitu(hinduMonth: string): string {
  for (const ritu of RITUS) {
    if (ritu.months.includes(hinduMonth)) return ritu.name;
  }
  return "Vasanta (Spring)";
}

export function calculateVara(date: Date): string {
  return VARAS[date.getDay()] ?? VARAS[0];
}

export function calculateSunrise(date: Date, lat: number, lng: number, utcOffsetMinutes = 330): string {
  return formatMinutesTo12H(getSunTimesMinutes(date, lat, lng, utcOffsetMinutes).sunriseMin);
}

export function calculateSunset(date: Date, lat: number, lng: number, utcOffsetMinutes = 330): string {
  return formatMinutesTo12H(getSunTimesMinutes(date, lat, lng, utcOffsetMinutes).sunsetMin);
}

function getEighthSegment(
  sunriseMin: number,
  sunsetMin: number,
  segmentOrder1Indexed: number
): string {
  const seg = (sunsetMin - sunriseMin) / 8;
  const start = sunriseMin + seg * (segmentOrder1Indexed - 1);
  const end = start + seg;
  return `${formatMinutesTo12H(start)} - ${formatMinutesTo12H(end)}`;
}

/** Standard Rahu Kalam, Yamagandam, Gulika Kalam positions (Sun=0..Sat=6). */
const RAHU_ORDER = [8, 2, 7, 5, 6, 4, 3];
const YAMAGANDA_ORDER = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_ORDER = [7, 6, 5, 4, 3, 2, 1];

export function calculateRahuKalam(
  date: Date,
  lat = 17.3850,
  lng = 78.4867,
  utcOffsetMinutes = 330
): string {
  const { sunriseMin, sunsetMin } = getSunTimesMinutes(date, lat, lng, utcOffsetMinutes);
  return getEighthSegment(sunriseMin, sunsetMin, RAHU_ORDER[date.getDay()] ?? 8);
}

/** Get complete Panchangam for a given date and location. */
export function getPanchangam(
  date: Date,
  lat = 17.3850,
  lng = 78.4867,
  utcOffsetMinutes = 330
) {
  const jd = getJulianDay(date, utcOffsetMinutes);
  const ayanamsa = getLahiriAyanamsa(jd);
  const siderealSun = normalizeDeg(getSunLongitude(jd) - ayanamsa);

  const tithi = calculateTithi(date, utcOffsetMinutes);
  const nakshatra = calculateNakshatra(date, utcOffsetMinutes);
  const yoga = calculateYoga(date, utcOffsetMinutes);
  const vara = calculateVara(date);
  const hinduMonth = calculateHinduMonth(date, utcOffsetMinutes);
  const ritu = calculateRitu(hinduMonth);

  const { sunriseMin, sunsetMin } = getSunTimesMinutes(date, lat, lng, utcOffsetMinutes);
  const sunrise = formatMinutesTo12H(sunriseMin);
  const sunset = formatMinutesTo12H(sunsetMin);

  const day = date.getDay();
  const rahuKalam = getEighthSegment(sunriseMin, sunsetMin, RAHU_ORDER[day] ?? 8);
  const yamagandam = getEighthSegment(sunriseMin, sunsetMin, YAMAGANDA_ORDER[day] ?? 5);
  const gulikaKalam = getEighthSegment(sunriseMin, sunsetMin, GULIKA_ORDER[day] ?? 7);

  // Abhijit Muhurtham: 8th of 15 daytime Muhurtas centered on local solar noon
  const muhurtaLen = (sunsetMin - sunriseMin) / 15;
  const abhijitStart = sunriseMin + muhurtaLen * 7;
  const abhijitEnd = abhijitStart + muhurtaLen;
  const abhijitMuhurtham = `${formatMinutesTo12H(abhijitStart)} - ${formatMinutesTo12H(abhijitEnd)}`;

  // Ayana based on sidereal Sun entering Makara (270°) to Mithuna end (90°)
  const isUttarayana = siderealSun >= 270 || siderealSun < 90;
  const ayana = isUttarayana
    ? "Uttarayana (Sun's northward journey)"
    : "Dakshinayana (Sun's southward journey)";

  // Telugu/Kannada/Marathi 60-year Samvatsara anchor: 1987 = Prabhava (0), 2026 (from Ugadi) = Parabhava (39)
  const isBeforeUgadiApprox = date.getMonth() < 2 || (date.getMonth() === 2 && date.getDate() < 20);
  const samvatsaraYear = isBeforeUgadiApprox ? date.getFullYear() - 1 : date.getFullYear();
  const samvatsaraIndex = (((samvatsaraYear - 1987) % 60) + 60) % 60;
  const samvatsara = SAMVATSARAS[samvatsaraIndex] ?? SAMVATSARAS[0];

  const karana = calculateKarana(tithi.halfTithiIndex);

  const isEkadashi = tithi.name === "Ekadashi";
  const isPurnima = tithi.name === "Purnima";
  const isAmavasya = tithi.name === "Amavasya";
  const isPradosham = tithi.name === "Trayodashi";
  const isSankashti = tithi.paksha === "Krishna" && tithi.name === "Chaturthi";

  const specialEvents: string[] = [];
  if (isEkadashi) specialEvents.push("Ekadashi Vrat");
  if (isPurnima) specialEvents.push("Purnima");
  if (isAmavasya) specialEvents.push("Amavasya");
  if (isPradosham) specialEvents.push("Pradosham");
  if (isSankashti) specialEvents.push("Sankashti Chaturthi");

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
    sunrise,
    sunset,
    moonrise: "Varies (API)",
    moonset: "Varies (API)",
    rahuKalam,
    yamagandam,
    gulikaKalam,
    abhijitMuhurtham,
    festivals: specialEvents,
    isEkadashi,
    isPurnima,
    isAmavasya,
    isPradosham,
    isSankashti,
    isFestival: specialEvents.length > 0,
  };
}

/** Generate an RFC 5545 .ics calendar file containing monthly Ekadashi, Purnima, Amavasya, Pradosham, and Sankashti dates. */
export function generateObservancesIcs(
  year: number,
  monthZeroIndexed: number,
  location: PanchangamLocation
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
    const p = getPanchangam(dt, location.lat, location.lng, location.utcOffsetMinutes);
    if (p.festivals.length === 0) continue;

    const dtStart = `${year}${String(monthZeroIndexed + 1).padStart(2, "0")}${String(d).padStart(2, "0")}`;
    const nextDt = new Date(year, monthZeroIndexed, d + 1);
    const dtEnd = `${nextDt.getFullYear()}${String(nextDt.getMonth() + 1).padStart(2, "0")}${String(nextDt.getDate()).padStart(2, "0")}`;
    const title = p.festivals.join(" & ");

    lines.push(
      "BEGIN:VEVENT",
      `UID:sanatana-${dtStart}-${location.name.toLowerCase().replace(/\s+/g, "-")}@sanatana`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      `SUMMARY:${title} (${p.tithi})`,
      `DESCRIPTION:Tithi: ${p.tithi}\\nNakshatra: ${p.nakshatra}\\nLocation: ${location.name}\\nApproximate sidereal Panchangam — verify locally.`,
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
