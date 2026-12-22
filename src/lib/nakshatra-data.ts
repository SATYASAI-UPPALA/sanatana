export type AstroLang = "en" | "te";

export interface RashiProfile {
  index: number;
  name: string;
  english: string;
  telugu: string;
  icon: string;
  lord: string;
  lordTe: string;
  tatva: "Fire" | "Earth" | "Air" | "Water";
  tatvaTe: string;
  varna: "Kshatriya" | "Vaishya" | "Shudra" | "Brahmin";
  varnaTe: string;
  luckyStone: string;
  luckyStoneTe: string;
}

export interface NakshatraProfile {
  name: string;
  telugu: string;
  rulingPlanet: string;
  rulingPlanetTe: string;
  deity: string;
  deityId: string;
  symbol: string;
  symbolTe: string;
  gana: "Deva" | "Manushya" | "Rakshasa";
  ganaTe: string;
  yoni: string;
  yoniTe: string;
  nadi: "Adi" | "Madhya" | "Antya";
  nadiTe: string;
  aksharas: [string, string, string, string];
  aksharasTe: [string, string, string, string];
  luckyStone: string;
  luckyStoneTe: string;
  luckyColor: string;
  luckyColorTe: string;
  luckyColorHex: string;
  luckyDay: string;
  luckyDayTe: string;
  luckyNumber: string;
  sacredTree: string;
  mantra: string;
  traits: string;
  traitsTe: string;
}

export interface TaraBalaInfo {
  taraNumber: number; // 1..9
  name: string;
  telugu: string;
  auspicious: "favorable" | "neutral" | "caution";
  meaning: string;
  meaningTe: string;
}

export const RASHIS: RashiProfile[] = [
  { index: 0, name: "Mesha", english: "Aries", telugu: "మేష రాశి", icon: "♈", lord: "Mars (Mangala)", lordTe: "కుజుడు", tatva: "Fire", tatvaTe: "అగ్ని", varna: "Kshatriya", varnaTe: "క్షత్రియ", luckyStone: "Red Coral (Moonga)", luckyStoneTe: "పగడం" },
  { index: 1, name: "Vrishabha", english: "Taurus", telugu: "వృషభ రాశి", icon: "♉", lord: "Venus (Shukra)", lordTe: "శుక్రుడు", tatva: "Earth", tatvaTe: "పృథ్వి", varna: "Vaishya", varnaTe: "వైశ్య", luckyStone: "Diamond / Opal", luckyStoneTe: "వజ్రం / ఒపల్" },
  { index: 2, name: "Mithuna", english: "Gemini", telugu: "మిథున రాశి", icon: "♊", lord: "Mercury (Budha)", lordTe: "బుధుడు", tatva: "Air", tatvaTe: "వాయు", varna: "Shudra", varnaTe: "శూద్ర", luckyStone: "Emerald (Panna)", luckyStoneTe: "పచ్చ" },
  { index: 3, name: "Karka", english: "Cancer", telugu: "కర్కాటక రాశి", icon: "♋", lord: "Moon (Chandra)", lordTe: "చంద్రుడు", tatva: "Water", tatvaTe: "జల", varna: "Brahmin", varnaTe: "బ్రాహ్మణ", luckyStone: "Natural Pearl (Moti)", luckyStoneTe: "ముత్యం" },
  { index: 4, name: "Simha", english: "Leo", telugu: "సింహ రాశి", icon: "♌", lord: "Sun (Surya)", lordTe: "సూర్యుడు", tatva: "Fire", tatvaTe: "అగ్ని", varna: "Kshatriya", varnaTe: "క్షత్రియ", luckyStone: "Ruby (Manikya)", luckyStoneTe: "మాణిక్యం" },
  { index: 5, name: "Kanya", english: "Virgo", telugu: "కన్యా రాశి", icon: "♍", lord: "Mercury (Budha)", lordTe: "బుధుడు", tatva: "Earth", tatvaTe: "పృథ్వి", varna: "Vaishya", varnaTe: "వైశ్య", luckyStone: "Emerald (Panna)", luckyStoneTe: "పచ్చ" },
  { index: 6, name: "Tula", english: "Libra", telugu: "తులా రాశి", icon: "♎", lord: "Venus (Shukra)", lordTe: "శుక్రుడు", tatva: "Air", tatvaTe: "వాయు", varna: "Shudra", varnaTe: "శూద్ర", luckyStone: "Diamond / White Sapphire", luckyStoneTe: "వజ్రం / తెల్ల పుష్యరాగం" },
  { index: 7, name: "Vrishchika", english: "Scorpio", telugu: "వృశ్చిక రాశి", icon: "♏", lord: "Mars (Mangala)", lordTe: "కుజుడు", tatva: "Water", tatvaTe: "జల", varna: "Brahmin", varnaTe: "బ్రాహ్మణ", luckyStone: "Red Coral (Moonga)", luckyStoneTe: "పగడం" },
  { index: 8, name: "Dhanu", english: "Sagittarius", telugu: "ధనుస్సు రాశి", icon: "♐", lord: "Jupiter (Guru)", lordTe: "గురుడు", tatva: "Fire", tatvaTe: "అగ్ని", varna: "Kshatriya", varnaTe: "క్షత్రియ", luckyStone: "Yellow Sapphire (Pukhraj)", luckyStoneTe: "కనక పుష్యరాగం" },
  { index: 9, name: "Makara", english: "Capricorn", telugu: "మకర రాశి", icon: "♑", lord: "Saturn (Shani)", lordTe: "శని", tatva: "Earth", tatvaTe: "పృథ్వి", varna: "Vaishya", varnaTe: "వైశ్య", luckyStone: "Blue Sapphire (Neelam)", luckyStoneTe: "నీలం" },
  { index: 10, name: "Kumbha", english: "Aquarius", telugu: "కుంభ రాశి", icon: "♒", lord: "Saturn (Shani)", lordTe: "శని", tatva: "Air", tatvaTe: "వాయు", varna: "Shudra", varnaTe: "శూద్ర", luckyStone: "Blue Sapphire (Neelam)", luckyStoneTe: "నీలం" },
  { index: 11, name: "Meena", english: "Pisces", telugu: "మీన రాశి", icon: "♓", lord: "Jupiter (Guru)", lordTe: "గురుడు", tatva: "Water", tatvaTe: "జల", varna: "Brahmin", varnaTe: "బ్రాహ్మణ", luckyStone: "Yellow Sapphire (Pukhraj)", luckyStoneTe: "కనక పుష్యరాగం" },
];

export const NAKSHATRA_PROFILES: NakshatraProfile[] = [
  {
    name: "Ashwini", telugu: "అశ్విని", rulingPlanet: "Ketu", rulingPlanetTe: "కేతువు", deity: "Ashwini Kumaras / Ganesha", deityId: "ganesha",
    symbol: "Horse Head", symbolTe: "అశ్వ ముఖం", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Horse (Ashwa)", yoniTe: "అశ్వం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Chu", "Che", "Cho", "La"], aksharasTe: ["చు", "చే", "చో", "లా"],
    luckyStone: "Cat's Eye (Vaidurya)", luckyStoneTe: "వైఢూర్యం", luckyColor: "Red & Saffron", luckyColorTe: "ఎరుపు & కాషాయం", luckyColorHex: "#C2412D",
    luckyDay: "Tuesday", luckyDayTe: "మంగళవారం", luckyNumber: "7, 9", sacredTree: "Kuchala (Strychnine)", mantra: "Om Gam Ganapataye Namaha",
    traits: "Swift, energetic, natural healer, pioneering and adventurous spirit.",
    traitsTe: "వేగవంతమైన, ఉత్సాహభరితమైన, సహజ వైద్య స్వభావం మరియు నూతన ఆరంభాల పట్ల ఆసక్తి.",
  },
  {
    name: "Bharani", telugu: "భరణి", rulingPlanet: "Venus", rulingPlanetTe: "శుక్రుడు", deity: "Yama / Goddess Durga", deityId: "durga",
    symbol: "Yoni (Womb)", symbolTe: "యోని", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Elephant (Gaja)", yoniTe: "గజం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Li", "Lu", "Le", "Lo"], aksharasTe: ["లీ", "లూ", "లే", "లో"],
    luckyStone: "Diamond / Opal", luckyStoneTe: "వజ్రం / ఒపల్", luckyColor: "Red & White", luckyColorTe: "ఎరుపు & తెలుపు", luckyColorHex: "#A8241C",
    luckyDay: "Friday", luckyDayTe: "శుక్రవారం", luckyNumber: "6, 9", sacredTree: "Amla (Gooseberry)", mantra: "Om Dum Durgayai Namaha",
    traits: "Determined, creative, deeply responsible, and capable of deep transformation.",
    traitsTe: "దృఢ నిశ్చయం, సృజనాత్మకత, బాధ్యతాయుతమైన మరియు పరివర్తనాత్మక స్వభావం.",
  },
  {
    name: "Krittika", telugu: "కృత్తిక", rulingPlanet: "Sun", rulingPlanetTe: "సూర్యుడు", deity: "Agni / Lord Kartikeya", deityId: "kartikeya",
    symbol: "Flame / Razor", symbolTe: "అగ్ని జ్వాల / కత్తి", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Sheep (Mesha)", yoniTe: "మేషం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["A", "I", "U", "E"], aksharasTe: ["అ", "ఇ", "ఉ", "ఎ"],
    luckyStone: "Ruby (Manikya)", luckyStoneTe: "మాణిక్యం", luckyColor: "White & Gold", luckyColorTe: "తెలుపు & బంగారు", luckyColorHex: "#D4AF37",
    luckyDay: "Sunday", luckyDayTe: "ఆదివారం", luckyNumber: "1, 3", sacredTree: "Cluster Fig (Atti)", mantra: "Om Sharavana Bhava",
    traits: "Radiant, sharp mind, protective, truthful leadership and clarity.",
    traitsTe: "తేజస్సు, తీక్షణమైన బుద్ధి, సత్యవాదిత్వం మరియు రక్షణ కలిగించే నాయకత్వం.",
  },
  {
    name: "Rohini", telugu: "రోహిణి", rulingPlanet: "Moon", rulingPlanetTe: "చంద్రుడు", deity: "Brahma / Lord Krishna", deityId: "krishna",
    symbol: "Chariot / Ox Cart", symbolTe: "రథం / ఎడ్లబండి", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Serpent (Sarpa)", yoniTe: "సర్పం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["O", "Va", "Vi", "Vu"], aksharasTe: ["ఓ", "వా", "వీ", "వు"],
    luckyStone: "Natural Pearl (Moti)", luckyStoneTe: "ముత్యం", luckyColor: "Pearl White", luckyColorTe: "ముత్యపు తెలుపు", luckyColorHex: "#E8E2D4",
    luckyDay: "Monday", luckyDayTe: "సోమవారం", luckyNumber: "2, 6", sacredTree: "Jamun (Black Plum)", mantra: "Om Namo Bhagavate Vasudevaya",
    traits: "Artistic, charming, nurturing, patient, and blessed with creativity.",
    traitsTe: "కళాత్మకత, ఆకర్షణ, ప్రేమపూర్వకమైన పోషణ మరియు సృజనాత్మక శక్తి.",
  },
  {
    name: "Mrigashira", telugu: "మృగశిర", rulingPlanet: "Mars", rulingPlanetTe: "కుజుడు", deity: "Soma / Lord Shiva", deityId: "shiva",
    symbol: "Deer Head", symbolTe: "జింక తల", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Serpent (Sarpa)", yoniTe: "సర్పం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Ve", "Vo", "Ka", "Ki"], aksharasTe: ["వే", "వో", "కా", "కీ"],
    luckyStone: "Red Coral (Moonga)", luckyStoneTe: "పగడం", luckyColor: "Silver & Green", luckyColorTe: "వెండి & ఆకుపచ్చ", luckyColorHex: "#2E8B78",
    luckyDay: "Tuesday", luckyDayTe: "మంగళవారం", luckyNumber: "3, 9", sacredTree: "Khair (Cutch)", mantra: "Om Namah Shivaya",
    traits: "Curious seeker, gentle heart, witty communicator, and observant explorer.",
    traitsTe: "జిజ్ఞాస, సున్నిత హృదయం, చమత్కార సంభాషణ మరియు పరిశీలనా దృష్టి.",
  },
  {
    name: "Ardra", telugu: "ఆర్ద్ర", rulingPlanet: "Rahu", rulingPlanetTe: "రాహువు", deity: "Rudra (Lord Shiva)", deityId: "shiva",
    symbol: "Teardrop / Diamond", symbolTe: "కన్నీటి బిందువు / వజ్రం", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Dog (Shwana)", yoniTe: "శ్వానం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Ku", "Gha", "Nga", "Chha"], aksharasTe: ["కు", "ఘ", "ఙ", "ఛ"],
    luckyStone: "Hessonite (Gomed)", luckyStoneTe: "గోమేధికం", luckyColor: "Sky Blue & Green", luckyColorTe: "ఆకాశ నీలం & ఆకుపచ్చ", luckyColorHex: "#3B82A6",
    luckyDay: "Wednesday", luckyDayTe: "బుధవారం", luckyNumber: "4, 5", sacredTree: "Agarwood", mantra: "Om Namah Shivaya",
    traits: "Intense intellect, deeply resilient through storms, empathetic reformer.",
    traitsTe: "గాఢమైన మేధస్సు, కష్టాలను తట్టుకునే ఓర్పు మరియు దయా స్వభావం.",
  },
  {
    name: "Punarvasu", telugu: "పునర్వసు", rulingPlanet: "Jupiter", rulingPlanetTe: "గురుడు", deity: "Aditi / Lord Sri Rama", deityId: "rama",
    symbol: "Bow & Quiver", symbolTe: "ధనుస్సు & అమ్ములపొది", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Cat (Marjara)", yoniTe: "మార్జాలం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Ke", "Ko", "Ha", "Hi"], aksharasTe: ["కే", "కో", "హా", "హీ"],
    luckyStone: "Yellow Sapphire (Pukhraj)", luckyStoneTe: "కనక పుష్యరాగం", luckyColor: "Golden Yellow", luckyColorTe: "బంగారు పసుపు", luckyColorHex: "#D49B27",
    luckyDay: "Thursday", luckyDayTe: "గురువారం", luckyNumber: "3, 9", sacredTree: "Bamboo", mantra: "Sri Rama Jaya Rama Jaya Jaya Rama",
    traits: "Optimistic, renewing, hospitable, philosophical, wise, and forgiving.",
    traitsTe: "ఆశావహ దృక్పథం, ఆతిథ్య భావం, జ్ఞానం మరియు క్షమాగుణం.",
  },
  {
    name: "Pushya", telugu: "పుష్యమి", rulingPlanet: "Saturn", rulingPlanetTe: "శని", deity: "Brihaspati / Lord Vishnu", deityId: "vishnu",
    symbol: "Lotus / Udder", symbolTe: "పద్మం", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Sheep (Mesha)", yoniTe: "మేషం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Hu", "He", "Ho", "Da"], aksharasTe: ["హు", "హే", "హో", "డా"],
    luckyStone: "Blue / Yellow Sapphire", luckyStoneTe: "నీలం / పుష్యరాగం", luckyColor: "Saffron & Yellow", luckyColorTe: "కాషాయం & పసుపు", luckyColorHex: "#C89B54",
    luckyDay: "Thursday & Saturday", luckyDayTe: "గురువారం & శనివారం", luckyNumber: "3, 8", sacredTree: "Peepal (Ashvattha)", mantra: "Om Namo Narayanaya",
    traits: "Nourishing, disciplined, spiritually inclined, calm, and auspicious.",
    traitsTe: "పోషక గుణం, క్రమశిక్షణ, ఆధ్యాత్మిక చింతన మరియు అత్యంత శుభ స్వభావం.",
  },
  {
    name: "Ashlesha", telugu: "ఆశ్లేష", rulingPlanet: "Mercury", rulingPlanetTe: "బుధుడు", deity: "Nagas / Lord Shiva", deityId: "shiva",
    symbol: "Coiled Serpent", symbolTe: "చుట్టుకున్న సర్పం", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Cat (Marjara)", yoniTe: "మార్జాలం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["Di", "Du", "De", "Do"], aksharasTe: ["డి", "డు", "డే", "డో"],
    luckyStone: "Emerald (Panna)", luckyStoneTe: "పచ్చ", luckyColor: "Emerald Green", luckyColorTe: "పచ్చ ఆకుపచ్చ", luckyColorHex: "#1B6B6B",
    luckyDay: "Wednesday", luckyDayTe: "బుధవారం", luckyNumber: "5, 6", sacredTree: "Nagkesar", mantra: "Om Namah Shivaya",
    traits: "Deeply intuitive, perceptive, hypnotic concentration, and strategic wisdom.",
    traitsTe: "లోతైన అంతర్దృష్టి, ఏకాగ్రత, సూక్ష్మ గ్రహణశక్తి మరియు వ్యూహాత్మక జ్ఞానం.",
  },
  {
    name: "Magha", telugu: "మఘ", rulingPlanet: "Ketu", rulingPlanetTe: "కేతువు", deity: "Pitris / Lord Ganesha", deityId: "ganesha",
    symbol: "Royal Throne", symbolTe: "రాజ సింహాసనం", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Rat (Mushaka)", yoniTe: "మూషికం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["Ma", "Mi", "Mu", "Me"], aksharasTe: ["మా", "మీ", "మూ", "మే"],
    luckyStone: "Cat's Eye / Ruby", luckyStoneTe: "వైఢూర్యం / మాణిక్యం", luckyColor: "Ivory & Gold", luckyColorTe: "దంతపు తెలుపు & బంగారం", luckyColorHex: "#B08438",
    luckyDay: "Sunday", luckyDayTe: "ఆదివారం", luckyNumber: "1, 7", sacredTree: "Banyan (Vata)", mantra: "Om Gam Ganapataye Namaha",
    traits: "Noble, proud of heritage, natural leader, dignified, and generous.",
    traitsTe: "గౌరవప్రదమైన, వారసత్వం పట్ల భక్తి, నాయకత్వ లక్షణాలు మరియు దాతృత్వం.",
  },
  {
    name: "Purva Phalguni", telugu: "పుబ్బ", rulingPlanet: "Venus", rulingPlanetTe: "శుక్రుడు", deity: "Bhaga / Goddess Lakshmi", deityId: "lakshmi",
    symbol: "Hammock / Couch", symbolTe: "ఉయ్యాల", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Rat (Mushaka)", yoniTe: "మూషికం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Mo", "Ta", "Ti", "Tu"], aksharasTe: ["మో", "టా", "టీ", "టూ"],
    luckyStone: "Diamond / Opal", luckyStoneTe: "వజ్రం / ఒపల్", luckyColor: "Light Cream & Pink", luckyColorTe: "క్రీమ్ & గులాబీ", luckyColorHex: "#C96A7A",
    luckyDay: "Friday", luckyDayTe: "శుక్రవారం", luckyNumber: "6, 9", sacredTree: "Palasha", mantra: "Om Shrim Mahalakshmyai Namaha",
    traits: "Warm-hearted, artistic, appreciates beauty, affectionate, and loyal.",
    traitsTe: "మృదు హృదయం, కళాభిరుచి, సౌందర్య ప్రేమ మరియు విశ్వసనీయత.",
  },
  {
    name: "Uttara Phalguni", telugu: "ఉత్తర", rulingPlanet: "Sun", rulingPlanetTe: "సూర్యుడు", deity: "Aryaman / Lord Surya", deityId: "surya",
    symbol: "Bedpost / Fig", symbolTe: "మంచం పాదం", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Cow (Go)", yoniTe: "గోవు", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Te", "To", "Pa", "Pi"], aksharasTe: ["టే", "టో", "పా", "పీ"],
    luckyStone: "Ruby (Manikya)", luckyStoneTe: "మాణిక్యం", luckyColor: "Bright Yellow & Orange", luckyColorTe: "పసుపు & నారింజ", luckyColorHex: "#D97706",
    luckyDay: "Sunday", luckyDayTe: "ఆదివారం", luckyNumber: "1, 5", sacredTree: "Pakar (Indian Fig)", mantra: "Om Suryaya Namaha",
    traits: "Helpful, honorable, dependable friend, generous, and steady achiever.",
    traitsTe: "సహాయ స్వభావం, నిజాయితీ, నమ్మకమైన స్నేహం మరియు స్థిరమైన విజయం.",
  },
  {
    name: "Hasta", telugu: "హస్త", rulingPlanet: "Moon", rulingPlanetTe: "చంద్రుడు", deity: "Savitr / Lord Ganesha", deityId: "ganesha",
    symbol: "Open Hand", symbolTe: "అరచేయి", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Buffalo (Mahisha)", yoniTe: "మహిషం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Pu", "Sha", "Na", "Tha"], aksharasTe: ["పూ", "ష", "ణ", "ఠ"],
    luckyStone: "Pearl / Emerald", luckyStoneTe: "ముత్యం / పచ్చ", luckyColor: "Light Green & White", luckyColorTe: "లేత ఆకుపచ్చ & తెలుపు", luckyColorHex: "#4D9078",
    luckyDay: "Monday & Wednesday", luckyDayTe: "సోమవారం & బుధవారం", luckyNumber: "2, 5", sacredTree: "Reetha (Soapnut)", mantra: "Om Gam Ganapataye Namaha",
    traits: "Skillful hands, clever, cheerful, detail-oriented, and healing presence.",
    traitsTe: "చేతి నైపుణ్యం, చమత్కారం, ఆహ్లాదకర స్వభావం మరియు సూక్ష్మ పరిశీలన.",
  },
  {
    name: "Chitra", telugu: "చిత్త", rulingPlanet: "Mars", rulingPlanetTe: "కుజుడు", deity: "Vishvakarma / Goddess Durga", deityId: "durga",
    symbol: "Bright Jewel", symbolTe: "ప్రకాశవంతమైన రత్నం", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Tiger (Vyaghra)", yoniTe: "వ్యాఘ్రం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Pe", "Po", "Ra", "Ri"], aksharasTe: ["పే", "పో", "రా", "రీ"],
    luckyStone: "Red Coral (Moonga)", luckyStoneTe: "పగడం", luckyColor: "Coral & Multi-Color", luckyColorTe: "పగడపు ఎరుపు", luckyColorHex: "#B84A39",
    luckyDay: "Tuesday", luckyDayTe: "మంగళవారం", luckyNumber: "9, 6", sacredTree: "Bilva (Bael)", mantra: "Om Dum Durgayai Namaha",
    traits: "Creative architect, magnetic presence, courageous, and excellence-driven.",
    traitsTe: "సృజనాత్మక శిల్ప దృష్టి, ఆకర్షణ, ధైర్యం మరియు పరిపూర్ణత పట్ల తపన.",
  },
  {
    name: "Swati", telugu: "స్వాతి", rulingPlanet: "Rahu", rulingPlanetTe: "రాహువు", deity: "Vayu / Lord Hanuman", deityId: "hanuman",
    symbol: "Young Shoot in Wind", symbolTe: "గాలిలో కదిలే మొలక", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Buffalo (Mahisha)", yoniTe: "మహిషం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["Ru", "Re", "Ro", "Ta"], aksharasTe: ["రూ", "రే", "రో", "తా"],
    luckyStone: "Hessonite (Gomed)", luckyStoneTe: "గోమేధికం", luckyColor: "Royal Blue & White", luckyColorTe: "రాజ నీలం & తెలుపు", luckyColorHex: "#2F6690",
    luckyDay: "Saturday", luckyDayTe: "శనివారం", luckyNumber: "4, 6", sacredTree: "Arjuna Tree", mantra: "Om Sri Hanumate Namaha",
    traits: "Independent, flexible, diplomatic, adaptable, and loves lifelong learning.",
    traitsTe: "స్వతంత్ర ఆలోచన, సమన్వయ గుణం, స్నేహశీలత మరియు జ్ఞాన పిపాస.",
  },
  {
    name: "Vishakha", telugu: "విశాఖ", rulingPlanet: "Jupiter", rulingPlanetTe: "గురుడు", deity: "Indra-Agni / Lord Kartikeya", deityId: "kartikeya",
    symbol: "Triumphal Arch", symbolTe: "తోరణ ద్వారం", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Tiger (Vyaghra)", yoniTe: "వ్యాఘ్రం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["Ti", "Tu", "Te", "To"], aksharasTe: ["తీ", "తూ", "తే", "తో"],
    luckyStone: "Yellow Sapphire (Pukhraj)", luckyStoneTe: "కనక పుష్యరాగం", luckyColor: "Golden & Saffron", luckyColorTe: "బంగారం & కాషాయం", luckyColorHex: "#C87D20",
    luckyDay: "Thursday", luckyDayTe: "గురువారం", luckyNumber: "3, 9", sacredTree: "Wood Apple", mantra: "Om Sharavana Bhava",
    traits: "Goal-focused, ambitious, determined, and passionate about righteous victory.",
    traitsTe: "లక్ష్య సాధన, పట్టుదల, ఉత్సాహం మరియు ధర్మ విజయం పట్ల నిష్ఠ.",
  },
  {
    name: "Anuradha", telugu: "అనురాధ", rulingPlanet: "Saturn", rulingPlanetTe: "శని", deity: "Mitra / Lord Vishnu", deityId: "vishnu",
    symbol: "Lotus Flower", symbolTe: "తామర పువ్వు", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Deer (Mriga)", yoniTe: "హరిణం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Na", "Ni", "Nu", "Ne"], aksharasTe: ["నా", "నీ", "నూ", "నే"],
    luckyStone: "Blue Sapphire (Neelam)", luckyStoneTe: "నీలం", luckyColor: "Red-Brown & Teal", luckyColorTe: "మెరూన్ & నీలం", luckyColorHex: "#7A3B2E",
    luckyDay: "Saturday", luckyDayTe: "శనివారం", luckyNumber: "8, 9", sacredTree: "Bakul", mantra: "Om Namo Narayanaya",
    traits: "Devoted friend, balances worldly success with spirituality, resilient.",
    traitsTe: "స్నేహ నిష్ఠ, ఆధ్యాత్మికత & లౌకిక సమతుల్యత మరియు ఓర్పు.",
  },
  {
    name: "Jyeshtha", telugu: "జ్యేష్ఠ", rulingPlanet: "Mercury", rulingPlanetTe: "బుధుడు", deity: "Indra / Lord Vishnu", deityId: "vishnu",
    symbol: "Protective Amulet", symbolTe: "రక్షా కవచం", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Deer (Mriga)", yoniTe: "హరిణం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["No", "Ya", "Yi", "Yu"], aksharasTe: ["నో", "యా", "యీ", "యూ"],
    luckyStone: "Emerald (Panna)", luckyStoneTe: "పచ్చ", luckyColor: "Cream & Saffron", luckyColorTe: "క్రీమ్ & కాషాయం", luckyColorHex: "#B08438",
    luckyDay: "Wednesday", luckyDayTe: "బుధవారం", luckyNumber: "5, 9", sacredTree: "Chir Pine", mantra: "Om Namo Narayanaya",
    traits: "Protective elder, courageous, strategic thinker, and fiercely loyal.",
    traitsTe: "రక్షక స్వభావం, ధైర్యం, వ్యూహాత్మక ఆలోచన మరియు నిజాయితీ.",
  },
  {
    name: "Mula", telugu: "మూల", rulingPlanet: "Ketu", rulingPlanetTe: "కేతువు", deity: "Nirriti / Lord Hanuman", deityId: "hanuman",
    symbol: "Bundle of Roots", symbolTe: "వేర్ల సమూహం", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Dog (Shwana)", yoniTe: "శ్వానం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Ye", "Yo", "Ba", "Bi"], aksharasTe: ["యే", "యో", "బా", "బీ"],
    luckyStone: "Cat's Eye / Yellow Sapphire", luckyStoneTe: "వైఢూర్యం / పుష్యరాగం", luckyColor: "Mustard Yellow", luckyColorTe: "ఆవ పసుపు", luckyColorHex: "#B8941E",
    luckyDay: "Thursday", luckyDayTe: "గురువారం", luckyNumber: "3, 7", sacredTree: "Sal Tree", mantra: "Om Sri Hanumate Namaha",
    traits: "Deep truth-seeker going to the root of mysteries, fearless explorer.",
    traitsTe: "సత్య అన్వేషి, విషయాలను మూలం నుండి తెలుసుకునే తత్వం మరియు నిర్భయత.",
  },
  {
    name: "Purva Ashadha", telugu: "పూర్వాషాఢ", rulingPlanet: "Venus", rulingPlanetTe: "శుక్రుడు", deity: "Apas / Goddess Saraswati", deityId: "saraswati",
    symbol: "Winnowing Fan", symbolTe: "చేట", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Monkey (Vanara)", yoniTe: "వానరం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Bu", "Dha", "Bha", "Dha"], aksharasTe: ["బూ", "ధా", "భా", "ఢా"],
    luckyStone: "Diamond / Opal", luckyStoneTe: "వజ్రం / ఒపల్", luckyColor: "White & Sea Blue", luckyColorTe: "తెలుపు & సముద్ర నీలం", luckyColorHex: "#4682B4",
    luckyDay: "Friday", luckyDayTe: "శుక్రవారం", luckyNumber: "6, 3", sacredTree: "Vetasa (Cane)", mantra: "Om Aim Saraswatyai Namaha",
    traits: "Invincible optimism, inspiring speaker, values purity and truth.",
    traitsTe: "అజేయ ఆత్మవిశ్వాసం, ప్రేరణనిచ్చే వాక్శైలి మరియు పవిత్రత.",
  },
  {
    name: "Uttara Ashadha", telugu: "ఉత్తరాషాఢ", rulingPlanet: "Sun", rulingPlanetTe: "సూర్యుడు", deity: "Vishvedevas / Lord Venkateswara", deityId: "venkateswara",
    symbol: "Elephant Tusk", symbolTe: "ఏనుగు దంతం", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Mongoose (Nakula)", yoniTe: "ముంగిస", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["Be", "Bo", "Ja", "Ji"], aksharasTe: ["బే", "బో", "జా", "జీ"],
    luckyStone: "Ruby / Yellow Sapphire", luckyStoneTe: "మాణిక్యం / పుష్యరాగం", luckyColor: "Copper & Gold", luckyColorTe: "రాగి & బంగారం", luckyColorHex: "#B87333",
    luckyDay: "Sunday & Thursday", luckyDayTe: "ఆదివారం & గురువారం", luckyNumber: "1, 3", sacredTree: "Jackfruit", mantra: "Om Namo Venkatesaya",
    traits: "Integrity, lasting achievements, noble, humble, and deeply trustworthy.",
    traitsTe: "నిజాయితీ, దీర్ఘకాలిక విజయాలు, వినయం మరియు విశ్వసనీయత.",
  },
  {
    name: "Shravana", telugu: "శ్రవణం", rulingPlanet: "Moon", rulingPlanetTe: "చంద్రుడు", deity: "Lord Vishnu / Venkateswara", deityId: "venkateswara",
    symbol: "Ear / Three Footprints", symbolTe: "చెవి / త్రివిక్రమ పాదాలు", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Monkey (Vanara)", yoniTe: "వానరం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["Ju", "Je", "Jo", "Gha"], aksharasTe: ["జూ", "జే", "జో", "ఘ"],
    luckyStone: "Natural Pearl (Moti)", luckyStoneTe: "ముత్యం", luckyColor: "Light Blue & White", luckyColorTe: "లేత నీలం & తెలుపు", luckyColorHex: "#5B8FB9",
    luckyDay: "Monday & Saturday", luckyDayTe: "సోమవారం & శనివారం", luckyNumber: "2, 8", sacredTree: "Jilledu (Calotropis)", mantra: "Om Namo Venkatesaya",
    traits: "Wise listener, devoted learner, musical soul, and deeply spiritual.",
    traitsTe: "మంచి శ్రోత, విద్యాభిలాష, సంగీత ప్రియత్వం మరియు ఆధ్యాత్మిక భావన.",
  },
  {
    name: "Dhanishtha", telugu: "ధనిష్ఠ", rulingPlanet: "Mars", rulingPlanetTe: "కుజుడు", deity: "Eight Vasus / Lord Shiva", deityId: "shiva",
    symbol: "Mridangam Drum", symbolTe: "మృదంగం", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Lion (Simha)", yoniTe: "సింహం", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Ga", "Gi", "Gu", "Ge"], aksharasTe: ["గా", "గీ", "గూ", "గే"],
    luckyStone: "Red Coral / Blue Sapphire", luckyStoneTe: "పగడం / నీలం", luckyColor: "Silver Grey & Blue", luckyColorTe: "వెండి & నీలం", luckyColorHex: "#64748B",
    luckyDay: "Tuesday", luckyDayTe: "మంగళవారం", luckyNumber: "8, 9", sacredTree: "Shami (Jammi)", mantra: "Om Namah Shivaya",
    traits: "Rhythmic, resourceful, charitable, energetic, and thrives in teamwork.",
    traitsTe: "సమర్థత, దాతృత్వం, ఉత్సాహం మరియు బృంద స్ఫూర్తి.",
  },
  {
    name: "Shatabhisha", telugu: "శతభిషం", rulingPlanet: "Rahu", rulingPlanetTe: "రాహువు", deity: "Varuna / Lord Shiva", deityId: "shiva",
    symbol: "Circle / 100 Stars", symbolTe: "వృత్తం / వంద నక్షత్రాలు", gana: "Rakshasa", ganaTe: "రాక్షస గణం", yoni: "Horse (Ashwa)", yoniTe: "అశ్వం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Go", "Sa", "Si", "Su"], aksharasTe: ["గో", "సా", "సీ", "సూ"],
    luckyStone: "Hessonite (Gomed)", luckyStoneTe: "గోమేధికం", luckyColor: "Ocean Blue & Teal", luckyColorTe: "సముద్ర నీలం", luckyColorHex: "#1E6091",
    luckyDay: "Saturday", luckyDayTe: "శనివారం", luckyNumber: "4, 8", sacredTree: "Kadamba", mantra: "Om Tryambakam Yajamahe",
    traits: "Philosophical healer, independent thinker, draws deep inner calm.",
    traitsTe: "తత్వ చింతన, వైద్య/సేవా భావం, స్వతంత్ర ఆలోచన మరియు ప్రశాంతత.",
  },
  {
    name: "Purva Bhadrapada", telugu: "పూర్వాభాద్ర", rulingPlanet: "Jupiter", rulingPlanetTe: "గురుడు", deity: "Aja Ekapada / Dattatreya", deityId: "dattatreya",
    symbol: "Two-Faced / Sword", symbolTe: "ఖడ్గం / రెండు ముఖాలు", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Lion (Simha)", yoniTe: "సింహం", nadi: "Adi", nadiTe: "ఆది నాడి",
    aksharas: ["Se", "So", "Da", "Di"], aksharasTe: ["సే", "సో", "దా", "దీ"],
    luckyStone: "Yellow Sapphire (Pukhraj)", luckyStoneTe: "కనక పుష్యరాగం", luckyColor: "Yellow & Silver", luckyColorTe: "పసుపు & వెండి", luckyColorHex: "#C9A227",
    luckyDay: "Thursday", luckyDayTe: "గురువారం", luckyNumber: "3, 8", sacredTree: "Mango", mantra: "Om Sri Gurudeva Datta",
    traits: "Idealistic, passionate seeker, transformative vision, and compassionate.",
    traitsTe: "ఆదర్శవాది, లోతైన తపస్సు, దూరదృష్టి మరియు దయాగుణం.",
  },
  {
    name: "Uttara Bhadrapada", telugu: "ఉత్తరాభాద్ర", rulingPlanet: "Saturn", rulingPlanetTe: "శని", deity: "Ahirbudhnya / Narasimha", deityId: "narasimha",
    symbol: "Twins / Rain Clouds", symbolTe: "కవలలు / వర్ష మేఘాలు", gana: "Manushya", ganaTe: "మనుష్య గణం", yoni: "Cow (Go)", yoniTe: "గోవు", nadi: "Madhya", nadiTe: "మధ్య నాడి",
    aksharas: ["Du", "Tha", "Jha", "Na"], aksharasTe: ["దూ", "థ", "ఝ", "ఞ"],
    luckyStone: "Blue Sapphire (Neelam)", luckyStoneTe: "నీలం", luckyColor: "Violet & Deep Blue", luckyColorTe: "ఊదా & ముదురు నీలం", luckyColorHex: "#4A4E91",
    luckyDay: "Saturday & Thursday", luckyDayTe: "శనివారం & గురువారం", luckyNumber: "3, 8", sacredTree: "Neem", mantra: "Om Namo Narayanaya",
    traits: "Deep serenity, steady wisdom, selfless protector, and patient advisor.",
    traitsTe: "అపార ప్రశాంతత, స్థిరమైన జ్ఞానం, రక్షణ భావం మరియు సహనం.",
  },
  {
    name: "Revati", telugu: "రేవతి", rulingPlanet: "Mercury", rulingPlanetTe: "బుధుడు", deity: "Pushan / Lord Vishnu", deityId: "vishnu",
    symbol: "Pair of Fish", symbolTe: "మత్స్య జంట", gana: "Deva", ganaTe: "దేవ గణం", yoni: "Elephant (Gaja)", yoniTe: "గజం", nadi: "Antya", nadiTe: "అంత్య నాడి",
    aksharas: ["De", "Do", "Cha", "Chi"], aksharasTe: ["దే", "దో", "చా", "చీ"],
    luckyStone: "Emerald (Panna)", luckyStoneTe: "పచ్చ", luckyColor: "Soft Cream & Saffron", luckyColorTe: "క్రీమ్ & కాషాయం", luckyColorHex: "#B8860B",
    luckyDay: "Wednesday & Thursday", luckyDayTe: "బుధవారం & గురువారం", luckyNumber: "5, 3", sacredTree: "Mahua", mantra: "Om Namo Narayanaya",
    traits: "Gentle guide, imaginative, deeply empathetic, and naturally fortunate.",
    traitsTe: "మృదువైన మార్గదర్శకత్వం, కల్పనా శక్తి, సానుభూతి మరియు శుభప్రద స్వభావం.",
  },
];

export const TARA_BALA_LIST: TaraBalaInfo[] = [
  { taraNumber: 1, name: "Janma Tara", telugu: "జన్మ తార", auspicious: "neutral", meaning: "Mixed energy — stay mindful, avoid rushing major risks, good for self-reflection.", meaningTe: "మిశ్రమ ఫలం — ఆత్మవిమర్శకు మంచిది, తొందరపాటు నిర్ణయాలు మానండి." },
  { taraNumber: 2, name: "Sampat Tara", telugu: "సంపత్ తార", auspicious: "favorable", meaning: "Highly auspicious for prosperity, growth, purchases, and new beginnings.", meaningTe: "ధన, వృద్ధి, శుభారంభాలకు అత్యంత శుభప్రదం." },
  { taraNumber: 3, name: "Vipat Tara", telugu: "విపత్ తార", auspicious: "caution", meaning: "Proceed carefully — double-check plans, travel, and important communications.", meaningTe: "జాగ్రత్త అవసరం — ప్రయాణాలు, పెద్ద నిర్ణయాల్లో అప్రమత్తంగా ఉండండి." },
  { taraNumber: 4, name: "Kshema Tara", telugu: "క్షేమ తార", auspicious: "favorable", meaning: "Brings well-being, health, family peace, and smooth progress.", meaningTe: "క్షేమం, ఆరోగ్యం, కుటుంబ శాంతి మరియు సుఖప్రద ఫలితాలు." },
  { taraNumber: 5, name: "Pratyak Tara", telugu: "ప్రత్యక్ తార", auspicious: "caution", meaning: "Minor obstacles possible — stay patient and postpone avoidable arguments.", meaningTe: "చిన్న అడ్డంకులు ఎదురుకావచ్చు — సహనంతో వ్యవహరించండి." },
  { taraNumber: 6, name: "Sadhaka Tara", telugu: "సాధక తార", auspicious: "favorable", meaning: "Excellent for achievements, learning, spiritual practice, and completing goals.", meaningTe: "కార్యసిద్ధి, విద్య, సాధన మరియు లక్ష్యాల పూర్తికి అత్యుత్తమం." },
  { taraNumber: 7, name: "Naidhana (Vadha) Tara", telugu: "నైధన (వధ) తార", auspicious: "caution", meaning: "Low harmony — prioritize rest, prayer, charity, and routine duties.", meaningTe: "జాగ్రత్తగా ఉండండి — ప్రార్థన, విశ్రాంతి మరియు దానధర్మాలకు ప్రాధాన్యం ఇవ్వండి." },
  { taraNumber: 8, name: "Mitra Tara", telugu: "మిత్ర తార", auspicious: "favorable", meaning: "Warm support from friends, allies, and teamwork brings happy outcomes.", meaningTe: "స్నేహితులు, సహోద్యోగుల మద్దతు మరియు శుభఫలితాలు." },
  { taraNumber: 9, name: "Parama Mitra Tara", telugu: "పరమ మిత్ర తార", auspicious: "favorable", meaning: "Supreme harmony — ideal for celebrations, partnerships, and meaningful ventures.", meaningTe: "అత్యుత్తమ శుభ ఫలితాలు — శుభకార్యాలు, భాగస్వామ్యాలకు అద్భుతం." },
];
