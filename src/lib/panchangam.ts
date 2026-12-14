/**
 * Hindu Panchangam calculations
 * Based on traditional Drik (observational) Panchangam algorithms
 * Note: For production use, integrate a verified astronomical API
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

export const KARANAS = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garija",
  "Vanija", "Vishti (Bhadra)", "Shakuni", "Chatushpada", "Naga", "Kimstughna",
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

/**
 * Calculate Julian Day Number from Gregorian date
 */
function getJulianDay(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();

  const a = Math.floor((14 - m) / 12);
  const yr = y + 4800 - a;
  const mo = m + 12 * a - 3;

  return d + Math.floor((153 * mo + 2) / 5) + 365 * yr +
    Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400) - 32045;
}

/**
 * Calculate Moon's longitude (simplified)
 */
function getMoonLongitude(julianDay: number): number {
  const T = (julianDay - 2451545.0) / 36525.0;
  const L = 218.3164477 + 481267.88123421 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const F = 93.2720950 + 483202.0175233 * T;

  const dL = 6.288774 * Math.sin((Mp * Math.PI) / 180) +
    1.274027 * Math.sin(((2 * D - Mp) * Math.PI) / 180) +
    0.658314 * Math.sin((2 * D * Math.PI) / 180) +
    0.213618 * Math.sin((2 * Mp * Math.PI) / 180) -
    0.185116 * Math.sin((M * Math.PI) / 180) -
    0.114332 * Math.sin((2 * F * Math.PI) / 180);

  return ((L + dL) % 360 + 360) % 360;
}

/**
 * Calculate Sun's longitude (simplified)
 */
function getSunLongitude(julianDay: number): number {
  const T = (julianDay - 2451545.0) / 36525.0;
  const L0 = 280.46646 + 36000.76983 * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin((M * Math.PI) / 180) +
    (0.019993 - 0.000101 * T) * Math.sin((2 * M * Math.PI) / 180) +
    0.000289 * Math.sin((3 * M * Math.PI) / 180);

  return ((L0 + C) % 360 + 360) % 360;
}

/**
 * Calculate Tithi from moon and sun longitudes
 */
export function calculateTithi(date: Date): { name: string; number: number; paksha: "Shukla" | "Krishna" } {
  const jd = getJulianDay(date);
  const moonLong = getMoonLongitude(jd);
  const sunLong = getSunLongitude(jd);

  let elongation = moonLong - sunLong;
  if (elongation < 0) elongation += 360;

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
 * Calculate Nakshatra from moon longitude
 */
export function calculateNakshatra(date: Date): string {
  const jd = getJulianDay(date);
  const moonLong = getMoonLongitude(jd);
  const nakshatraIndex = Math.floor(moonLong / (360 / 27));
  return NAKSHATRAS[nakshatraIndex % 27] ?? NAKSHATRAS[0];
}

/**
 * Calculate Yoga from sun + moon longitudes
 */
export function calculateYoga(date: Date): string {
  const jd = getJulianDay(date);
  const moonLong = getMoonLongitude(jd);
  const sunLong = getSunLongitude(jd);
  const yogaLong = (moonLong + sunLong) % 360;
  const yogaIndex = Math.floor(yogaLong / (360 / 27));
  return YOGAS[yogaIndex % 27] ?? YOGAS[0];
}

/**
 * Calculate Hindu month from date (approximate)
 */
export function calculateHinduMonth(date: Date): string {
  const jd = getJulianDay(date);
  const sunLong = getSunLongitude(jd);
  const monthIndex = Math.floor(sunLong / 30);
  const hinduMonthMapping = [
    "Chaitra", "Vaishakha", "Jyeshtha", "Ashadha",
    "Shravana", "Bhadrapada", "Ashwin", "Kartika",
    "Margashirsha", "Pausha", "Magha", "Phalguna",
  ];
  return hinduMonthMapping[monthIndex] ?? "Chaitra";
}

/**
 * Calculate Ritu (Season) from Hindu month
 */
export function calculateRitu(hinduMonth: string): string {
  for (const ritu of RITUS) {
    if (ritu.months.includes(hinduMonth)) return ritu.name;
  }
  return "Vasanta (Spring)";
}

/**
 * Calculate Vara (Day of week) with Sanskrit name
 */
export function calculateVara(date: Date): string {
  return VARAS[date.getDay()] ?? VARAS[0];
}

/**
 * Calculate sunrise for a given location and date
 * Simplified calculation — for production use an astronomical API
 */
export function calculateSunrise(date: Date, lat: number, lng: number): string {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );
  const B = (2 * Math.PI * (dayOfYear - 81)) / 364;
  const Et = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  const latRad = (lat * Math.PI) / 180;
  const decl = (23.45 * Math.PI / 180) * Math.sin((2 * Math.PI / 365) * (dayOfYear - 81));
  const hourAngle = Math.acos(-Math.tan(latRad) * Math.tan(decl));
  const sunriseMinutes = 720 - (4 * (lng - (Math.floor(lng / 15) * 15))) - Et -
    (hourAngle * 180 / Math.PI) * 4;
  const hours = Math.floor(sunriseMinutes / 60);
  const mins = Math.round(sunriseMinutes % 60);
  return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")} AM`;
}

/**
 * Calculate sunset for a given location and date
 */
export function calculateSunset(date: Date, lat: number, lng: number): string {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );
  const B = (2 * Math.PI * (dayOfYear - 81)) / 364;
  const Et = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  const latRad = (lat * Math.PI) / 180;
  const decl = (23.45 * Math.PI / 180) * Math.sin((2 * Math.PI / 365) * (dayOfYear - 81));
  const hourAngle = Math.acos(-Math.tan(latRad) * Math.tan(decl));
  const sunsetMinutes = 720 - (4 * (lng - (Math.floor(lng / 15) * 15))) - Et +
    (hourAngle * 180 / Math.PI) * 4;
  const hours = Math.floor(sunsetMinutes / 60);
  const mins = Math.round(sunsetMinutes % 60);
  const displayHours = hours > 12 ? hours - 12 : hours;
  return `${displayHours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")} PM`;
}

/**
 * Calculate Rahu Kalam for a given date
 * Rahu Kalam is 1.5 hours within the day, specific to each day of the week
 */
export function calculateRahuKalam(date: Date, sunrise: string, sunset: string): string {
  const rahuKalamOrder = [8, 2, 7, 5, 6, 4, 3]; // order per weekday (Sun=0)
  const dayOfWeek = date.getDay();
  const position = rahuKalamOrder[dayOfWeek] ?? 8;

  // Parse sunrise and sunset
  const [srH, srM] = sunrise.replace(" AM", "").split(":").map(Number);
  const [ssH, ssM] = sunset.replace(" PM", "").split(":").map(Number);
  const sunriseMin = (srH ?? 6) * 60 + (srM ?? 0);
  const sunsetMin = ((ssH ?? 6) + 12) * 60 + (ssM ?? 0);
  const totalDayMinutes = sunsetMin - sunriseMin;
  const segmentMin = totalDayMinutes / 8;

  const rahuStart = sunriseMin + segmentMin * (position - 1);
  const rahuEnd = rahuStart + segmentMin;

  const formatTime = (mins: number): string => {
    const h = Math.floor(mins / 60);
    const m = Math.round(mins % 60);
    const period = h >= 12 ? "PM" : "AM";
    const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${displayH.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
  };

  return `${formatTime(rahuStart)} - ${formatTime(rahuEnd)}`;
}

/**
 * Get complete Panchangam for a given date and location
 */
export function getPanchangam(date: Date, lat = 17.3850, lng = 78.4867) {
  const tithi = calculateTithi(date);
  const nakshatra = calculateNakshatra(date);
  const yoga = calculateYoga(date);
  const vara = calculateVara(date);
  const hinduMonth = calculateHinduMonth(date);
  const ritu = calculateRitu(hinduMonth);
  const sunrise = calculateSunrise(date, lat, lng);
  const sunset = calculateSunset(date, lat, lng);
  const rahuKalam = calculateRahuKalam(date, sunrise, sunset);

  // Ayana calculation
  const month = date.getMonth();
  const ayana = month >= 0 && month <= 5 ? "Uttarayana (Sun's northward journey)" : "Dakshinayana (Sun's southward journey)";

  // Samvatsara: based on year
  const year = date.getFullYear();
  const kaliyugaYear = year + 3101;
  const samvatsaraIndex = (kaliyugaYear - 1) % 60;
  const samvatsara = SAMVATSARAS[samvatsaraIndex] ?? SAMVATSARAS[0];

  // Karana (half of a Tithi)
  const karanaIndex = Math.floor(((tithi.number - 1) * 2) % 11);
  const karana = KARANAS[karanaIndex] ?? KARANAS[0];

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
    sunrise,
    sunset,
    moonrise: "N/A (requires astronomical API)",
    moonset: "N/A (requires astronomical API)",
    rahuKalam,
    yamagandam: "Varies by location",
    gulikaKalam: "Varies by location",
    abhijitMuhurtham: "12:00 PM - 12:48 PM (approx)",
    festivals: [],
    isEkadashi,
    isPurnima,
    isAmavasya,
    isFestival: false,
  };
}

export const LOCATIONS = [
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
