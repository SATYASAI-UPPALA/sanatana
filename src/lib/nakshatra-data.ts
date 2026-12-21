export interface NakshatraProfile {
  name: string;
  telugu: string;
  rulingPlanet: string;
  deity: string;
  deityId: string;
  symbol: string;
  luckyColor: string;
  luckyColorHex: string;
  luckyDay: string;
  luckyNumber: string;
  sacredTree: string;
  mantra: string;
  traits: string;
}

export const RASHIS = [
  { name: "Mesha (Aries)", telugu: "మేష రాశి", lord: "Mars (Mangala)" },
  { name: "Vrishabha (Taurus)", telugu: "వృషభ రాశి", lord: "Venus (Shukra)" },
  { name: "Mithuna (Gemini)", telugu: "మిథున రాశి", lord: "Mercury (Budha)" },
  { name: "Karka (Cancer)", telugu: "కర్కాటక రాశి", lord: "Moon (Chandra)" },
  { name: "Simha (Leo)", telugu: "సింహ రాశి", lord: "Sun (Surya)" },
  { name: "Kanya (Virgo)", telugu: "కన్యా రాశి", lord: "Mercury (Budha)" },
  { name: "Tula (Libra)", telugu: "తులా రాశి", lord: "Venus (Shukra)" },
  { name: "Vrishchika (Scorpio)", telugu: "వృశ్చిక రాశి", lord: "Mars (Mangala)" },
  { name: "Dhanu (Sagittarius)", telugu: "ధనుస్సు రాశి", lord: "Jupiter (Guru)" },
  { name: "Makara (Capricorn)", telugu: "మకర రాశి", lord: "Saturn (Shani)" },
  { name: "Kumbha (Aquarius)", telugu: "కుంభ రాశి", lord: "Saturn (Shani)" },
  { name: "Meena (Pisces)", telugu: "మీన రాశి", lord: "Jupiter (Guru)" },
];

export const NAKSHATRA_PROFILES: NakshatraProfile[] = [
  { name: "Ashwini", telugu: "అశ్విని", rulingPlanet: "Ketu", deity: "Ashwini Kumaras / Ganesha", deityId: "ganesha", symbol: "Horse Head", luckyColor: "Red & Saffron", luckyColorHex: "#C2412D", luckyDay: "Tuesday", luckyNumber: "7, 9", sacredTree: "Strychnine (Kuchala)", mantra: "Om Gam Ganapataye Namaha", traits: "Swift, energetic, natural healer, pioneering spirit." },
  { name: "Bharani", telugu: "భరణి", rulingPlanet: "Venus", deity: "Yama / Goddess Durga", deityId: "durga", symbol: "Yoni (Womb)", luckyColor: "Red & White", luckyColorHex: "#A8241C", luckyDay: "Friday", luckyNumber: "6, 9", sacredTree: "Amla (Indian Gooseberry)", mantra: "Om Dum Durgayai Namaha", traits: "Determined, creative, deeply responsible and transformative." },
  { name: "Krittika", telugu: "కృత్తిక", rulingPlanet: "Sun", deity: "Agni / Lord Kartikeya", deityId: "kartikeya", symbol: "Flame / Razor", luckyColor: "White & Gold", luckyColorHex: "#D4AF37", luckyDay: "Sunday", luckyNumber: "1, 3", sacredTree: "Cluster Fig (Atti)", mantra: "Om Sharavana Bhava", traits: "Radiant, sharp mind, protective, truthful leadership." },
  { name: "Rohini", telugu: "రోహిణి", rulingPlanet: "Moon", deity: "Brahma / Lord Krishna", deityId: "krishna", symbol: "Chariot / Ox Cart", luckyColor: "Pearl White", luckyColorHex: "#E8E2D4", luckyDay: "Monday", luckyNumber: "2, 6", sacredTree: "Jamun (Black Plum)", mantra: "Om Namo Bhagavate Vasudevaya", traits: "Artistic, charming, nurturing, abundant creativity." },
  { name: "Mrigashira", telugu: "మృగశిర", rulingPlanet: "Mars", deity: "Soma / Lord Shiva", deityId: "shiva", symbol: "Deer Head", luckyColor: "Silver & Green", luckyColorHex: "#2E8B78", luckyDay: "Tuesday", luckyNumber: "3, 9", sacredTree: "Khair (Cutch Tree)", mantra: "Om Namah Shivaya", traits: "Curious seeker, gentle heart, witty and observant." },
  { name: "Ardra", telugu: "ఆర్ద్ర", rulingPlanet: "Rahu", deity: "Rudra (Lord Shiva)", deityId: "shiva", symbol: "Teardrop / Diamond", luckyColor: "Sky Blue & Green", luckyColorHex: "#3B82A6", luckyDay: "Wednesday", luckyNumber: "4, 5", sacredTree: "Agarwood (Krishnagaru)", mantra: "Om Namah Shivaya", traits: "Intense intellect, resilient after storms, compassionate reformer." },
  { name: "Punarvasu", telugu: "పునర్వసు", rulingPlanet: "Jupiter", deity: "Aditi / Lord Sri Rama", deityId: "rama", symbol: "Bow & Quiver", luckyColor: "Golden Yellow", luckyColorHex: "#D49B27", luckyDay: "Thursday", luckyNumber: "3, 9", sacredTree: "Bamboo", mantra: "Sri Rama Jaya Rama Jaya Jaya Rama", traits: "Optimistic, renewing, hospitable, wise and forgiving." },
  { name: "Pushya", telugu: "పుష్యమి", rulingPlanet: "Saturn", deity: "Brihaspati / Lord Vishnu", deityId: "vishnu", symbol: "Lotus / Udder", luckyColor: "Saffron & Yellow", luckyColorHex: "#C89B54", luckyDay: "Thursday & Saturday", luckyNumber: "3, 8", sacredTree: "Peepal (Ashvattha)", mantra: "Om Namo Narayanaya", traits: "Nourishing, disciplined, spiritually inclined, highly auspicious." },
  { name: "Ashlesha", telugu: "ఆశ్లేష", rulingPlanet: "Mercury", deity: "Nagas / Lord Shiva", deityId: "shiva", symbol: "Coiled Serpent", luckyColor: "Emerald Green", luckyColorHex: "#1B6B6B", luckyDay: "Wednesday", luckyNumber: "5, 6", sacredTree: "Nagkesar", mantra: "Om Namah Shivaya", traits: "Deeply intuitive, perceptive, hypnotic focus and wisdom." },
  { name: "Magha", telugu: "మఘ", rulingPlanet: "Ketu", deity: "Pitris / Lord Ganesha", deityId: "ganesha", symbol: "Royal Throne", luckyColor: "Ivory & Gold", luckyColorHex: "#B08438", luckyDay: "Sunday", luckyNumber: "1, 7", sacredTree: "Banyan (Vata)", mantra: "Om Gam Ganapataye Namaha", traits: "Noble, proud of heritage, natural leader, generous." },
  { name: "Purva Phalguni", telugu: "పుబ్బ (పూర్వ ఫల్గుణి)", rulingPlanet: "Venus", deity: "Bhaga / Goddess Lakshmi", deityId: "lakshmi", symbol: "Hammock / Couch", luckyColor: "Light Cream & Pink", luckyColorHex: "#C96A7A", luckyDay: "Friday", luckyNumber: "6, 9", sacredTree: "Palasha (Flame of Forest)", mantra: "Om Shrim Mahalakshmyai Namaha", traits: "Warm-hearted, artistic, loves beauty, loyal companion." },
  { name: "Uttara Phalguni", telugu: "ఉత్తర ఫల్గుణి", rulingPlanet: "Sun", deity: "Aryaman / Lord Surya", deityId: "surya", symbol: "Bedpost / Fig", luckyColor: "Bright Yellow & Orange", luckyColorHex: "#D97706", luckyDay: "Sunday", luckyNumber: "1, 5", sacredTree: "Indian Fig (Pakar)", mantra: "Om Suryaya Namaha", traits: "Helpful, honorable, reliable friend, steady achiever." },
  { name: "Hasta", telugu: "హస్త", rulingPlanet: "Moon", deity: "Savitr / Lord Ganesha", deityId: "ganesha", symbol: "Open Hand", luckyColor: "Light Green & White", luckyColorHex: "#4D9078", luckyDay: "Monday & Wednesday", luckyNumber: "2, 5", sacredTree: "Reetha (Soapnut)", mantra: "Om Gam Ganapataye Namaha", traits: "Skillful hands, clever, cheerful, detail-oriented healer." },
  { name: "Chitra", telugu: "చిత్త", rulingPlanet: "Mars", deity: "Vishvakarma / Goddess Durga", deityId: "durga", symbol: "Bright Jewel", luckyColor: "Coral & Multi-Color", luckyColorHex: "#B84A39", luckyDay: "Tuesday", luckyNumber: "9, 6", sacredTree: "Bilva (Bael)", mantra: "Om Dum Durgayai Namaha", traits: "Brilliant designer, magnetic, brave, perfection-driven." },
  { name: "Swati", telugu: "స్వాతి", rulingPlanet: "Rahu", deity: "Vayu / Lord Hanuman", deityId: "hanuman", symbol: "Young Shoot in Wind", luckyColor: "Royal Blue & White", luckyColorHex: "#2F6690", luckyDay: "Saturday", luckyNumber: "4, 6", sacredTree: "Arjuna Tree", mantra: "Om Sri Hanumate Namaha", traits: "Independent, flexible, diplomatic, loves freedom and learning." },
  { name: "Vishakha", telugu: "విశాఖ", rulingPlanet: "Jupiter", deity: "Indra-Agni / Lord Kartikeya", deityId: "kartikeya", symbol: "Triumphal Arch", luckyColor: "Golden & Saffron", luckyColorHex: "#C87D20", luckyDay: "Thursday", luckyNumber: "3, 9", sacredTree: "Wood Apple", mantra: "Om Sharavana Bhava", traits: "Goal-focused, ambitious, passionate about righteous victory." },
  { name: "Anuradha", telugu: "అనురాధ", rulingPlanet: "Saturn", deity: "Mitra / Lord Vishnu", deityId: "vishnu", symbol: "Lotus Flower", luckyColor: "Red-Brown & Teal", luckyColorHex: "#7A3B2E", luckyDay: "Saturday", luckyNumber: "8, 9", sacredTree: "Bakul (Bullet Wood)", mantra: "Om Namo Narayanaya", traits: "Devoted friend, balances work and spirituality, resilient." },
  { name: "Jyeshtha", telugu: "జ్యేష్ఠ", rulingPlanet: "Mercury", deity: "Indra / Lord Vishnu", deityId: "vishnu", symbol: "Protective Amulet", luckyColor: "Cream & Saffron", luckyColorHex: "#B08438", luckyDay: "Wednesday", luckyNumber: "5, 9", sacredTree: "Pine / Chir", mantra: "Om Namo Narayanaya", traits: "Protective elder, courageous, strategic, deeply loyal." },
  { name: "Mula", telugu: "మూల", rulingPlanet: "Ketu", deity: "Nirriti / Lord Hanuman", deityId: "hanuman", symbol: "Bundle of Roots", luckyColor: "Mustard Yellow", luckyColorHex: "#B8941E", luckyDay: "Thursday", luckyNumber: "3, 7", sacredTree: "Sal Tree", mantra: "Om Sri Hanumate Namaha", traits: "Truth-seeker going to the root of things, fearless explorer." },
  { name: "Purva Ashadha", telugu: "పూర్వాషాఢ", rulingPlanet: "Venus", deity: "Apas (Water) / Goddess Saraswati", deityId: "saraswati", symbol: "Winnowing Fan", luckyColor: "White & Sea Blue", luckyColorHex: "#4682B4", luckyDay: "Friday", luckyNumber: "6, 3", sacredTree: "Cane / Vetasa", mantra: "Om Aim Saraswatyai Namaha", traits: "Invincible spirit, inspiring speaker, loves purity and wisdom." },
  { name: "Uttara Ashadha", telugu: "ఉత్తరాషాఢ", rulingPlanet: "Sun", deity: "Vishvedevas / Lord Venkateswara", deityId: "venkateswara", symbol: "Elephant Tusk", luckyColor: "Copper & Gold", luckyColorHex: "#B87333", luckyDay: "Sunday & Thursday", luckyNumber: "1, 3", sacredTree: "Jackfruit", mantra: "Om Namo Venkatesaya", traits: "Integrity, lasting achievements, noble and deeply trustworthy." },
  { name: "Shravana", telugu: "శ్రవణం", rulingPlanet: "Moon", deity: "Lord Vishnu / Venkateswara", deityId: "venkateswara", symbol: "Ear / Three Footprints", luckyColor: "Light Blue & White", luckyColorHex: "#5B8FB9", luckyDay: "Monday & Saturday", luckyNumber: "2, 8", sacredTree: "Calotropis (Jilledu)", mantra: "Om Namo Venkatesaya", traits: "Wise listener, devoted learner, musical and deeply spiritual." },
  { name: "Dhanishtha", telugu: "ధనిష్ఠ", rulingPlanet: "Mars", deity: "Eight Vasus / Lord Shiva", deityId: "shiva", symbol: "Drum (Mridangam)", luckyColor: "Silver Grey & Blue", luckyColorHex: "#64748B", luckyDay: "Tuesday", luckyNumber: "8, 9", sacredTree: "Shami (Jammi)", mantra: "Om Namah Shivaya", traits: "Rhythmic, resourceful, charitable, shines in teamwork." },
  { name: "Shatabhisha", telugu: "శతభిషం", rulingPlanet: "Rahu", deity: "Varuna / Lord Shiva", deityId: "shiva", symbol: "Empty Circle / 100 Stars", luckyColor: "Ocean Blue & Teal", luckyColorHex: "#1E6091", luckyDay: "Saturday", luckyNumber: "4, 8", sacredTree: "Kadamba", mantra: "Om Tryambakam Yajamahe", traits: "Philosophical healer, independent thinker, draws inner peace." },
  { name: "Purva Bhadrapada", telugu: "పూర్వాభాద్ర", rulingPlanet: "Jupiter", deity: "Aja Ekapada / Lord Dattatreya", deityId: "dattatreya", symbol: "Two-Faced / Sword", luckyColor: "Yellow & Silver", luckyColorHex: "#C9A227", luckyDay: "Thursday", luckyNumber: "3, 8", sacredTree: "Mango", mantra: "Om Sri Gurudeva Datta", traits: "Idealistic, passionate seeker, compassionate visionary." },
  { name: "Uttara Bhadrapada", telugu: "ఉత్తరాభాద్ర", rulingPlanet: "Saturn", deity: "Ahirbudhnya / Lord Lakshmi Narasimha", deityId: "narasimha", symbol: "Twins / Rain Clouds", luckyColor: "Violet & Deep Blue", luckyColorHex: "#4A4E91", luckyDay: "Saturday & Thursday", luckyNumber: "3, 8", sacredTree: "Neem", mantra: "Om Namo Narayanaya", traits: "Deep serenity, steady wisdom, selfless protector of loved ones." },
  { name: "Revati", telugu: "రేవతి", rulingPlanet: "Mercury", deity: "Pushan / Lord Vishnu", deityId: "vishnu", symbol: "Pair of Fish", luckyColor: "Soft Cream & Saffron", luckyColorHex: "#B8860B", luckyDay: "Wednesday & Thursday", luckyNumber: "5, 3", sacredTree: "Mahua", mantra: "Om Namo Narayanaya", traits: "Gentle guide, imaginative, empathetic, naturally fortunate." },
];

function norm360(d: number) {
  return ((d % 360) + 360) % 360;
}

/**
 * Compute sidereal (Lahiri Nirayana) Moon longitude for any birth Date/Time
 * to accurately find Janma Nakshatra, Pada (1-4), and Janma Rashi.
 */
export function calculateJanmaNakshatra(birthDate: Date) {
  const DEG = Math.PI / 180;
  const jd = birthDate.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;

  const L = 218.3164477 + 481267.88123421 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const F = 93.2720950 + 483202.0175233 * T;

  const dL =
    6.288774 * Math.sin(Mp * DEG) +
    1.274027 * Math.sin((2 * D - Mp) * DEG) +
    0.658314 * Math.sin(2 * D * DEG) +
    0.213618 * Math.sin(2 * Mp * DEG) -
    0.185116 * Math.sin(M * DEG) -
    0.114332 * Math.sin(2 * F * DEG) +
    0.058793 * Math.sin((2 * D - 2 * Mp) * DEG) +
    0.057066 * Math.sin((2 * D - M - Mp) * DEG) +
    0.053322 * Math.sin((2 * D + Mp) * DEG) +
    0.045758 * Math.sin((2 * D - M) * DEG);

  const moonTrop = norm360(L + dL);
  const ayanamsha = 23.857092 + 1.3969713 * T + 0.0003086 * T * T;
  const moonSid = norm360(moonTrop - ayanamsha);

  const nakshatraSpan = 360 / 27; // 13.3333°
  const nakIndex = Math.floor(moonSid / nakshatraSpan) % 27;
  const degInside = moonSid - nakIndex * nakshatraSpan;
  const pada = Math.min(4, Math.floor(degInside / (nakshatraSpan / 4)) + 1);
  const rashiIndex = Math.floor(moonSid / 30) % 12;

  return {
    moonLongitude: Number(moonSid.toFixed(2)),
    nakshatra: NAKSHATRA_PROFILES[nakIndex],
    nakshatraIndex: nakIndex + 1,
    pada,
    rashi: RASHIS[rashiIndex],
  };
}
