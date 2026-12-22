import type { Language } from "@/types";

type TermMap = Record<string, string>;

const TERM_MAPS: Partial<Record<Language, TermMap>> = {
  te: {
    // Paksha
    Shukla: "శుక్ల",
    Krishna: "కృష్ణ",
    // Tithi
    Pratipada: "ప్రతిపద",
    Dwitiya: "ద్వితీయ",
    Tritiya: "తృతీయ",
    Chaturthi: "చతుర్థి",
    Panchami: "పంచమి",
    Shashthi: "షష్ఠి",
    Saptami: "సప్తమి",
    Ashtami: "అష్టమి",
    Navami: "నవమి",
    Dashami: "దశమి",
    Ekadashi: "ఏకాదశి",
    Dwadashi: "ద్వాదశి",
    Trayodashi: "త్రయోదశి",
    Chaturdashi: "చతుర్దశి",
    Purnima: "పౌర్ణమి",
    Amavasya: "అమావాస్య",
    // Vara
    "Ravivara (Sunday)": "రవివారం (ఆదివారం)",
    "Somavara (Monday)": "సోమవారం",
    "Mangalavara (Tuesday)": "మంగళవారం",
    "Budhavara (Wednesday)": "బుధవారం",
    "Guruvara (Thursday)": "గురువారం",
    "Shukravara (Friday)": "శుక్రవారం",
    "Shanivara (Saturday)": "శనివారం",
    // Nakshatra
    Ashwini: "అశ్విని", Bharani: "భరణి", Krittika: "కృత్తిక", Rohini: "రోహిణి",
    Mrigashira: "మృగశిర", Ardra: "ఆర్ద్ర", Punarvasu: "పునర్వసు", Pushya: "పుష్యమి",
    Ashlesha: "ఆశ్లేష", Magha: "మఘ", "Purva Phalguni": "పుబ్బ", "Uttara Phalguni": "ఉత్తర",
    Hasta: "హస్త", Chitra: "చిత్త", Swati: "స్వాతి", Vishakha: "విశాఖ",
    Anuradha: "అనురాధ", Jyeshtha: "జ్యేష్ఠ", Mula: "మూల", "Purva Ashadha": "పూర్వాషాఢ",
    "Uttara Ashadha": "ఉత్తరాషాఢ", Shravana: "శ్రవణం", Dhanishtha: "ధనిష్ఠ", Shatabhisha: "శతభిషం",
    "Purva Bhadrapada": "పూర్వాభాద్ర", "Uttara Bhadrapada": "ఉత్తరాభాద్ర", Revati: "రేవతి",
    // Yoga
    Vishkambha: "విష్కంభ", Priti: "ప్రీతి", Ayushman: "ఆయుష్మాన్", Saubhagya: "సౌభాగ్య",
    Shobhana: "శోభన", Atiganda: "అతిగండ", Sukarma: "సుకర్మ", Dhriti: "ధృతి",
    Shula: "శూల", Ganda: "గండ", Vriddhi: "వృద్ధి", Dhruva: "ధ్రువ",
    Vyaghata: "వ్యాఘాత", Harshana: "హర్షణ", Vajra: "వజ్ర", Siddhi: "సిద్ధి",
    Vyatipata: "వ్యతీపాత", Variyan: "వరీయాన్", Parigha: "పరిఘ", Shiva: "శివ",
    Siddha: "సిద్ధ", Sadhya: "సాధ్య", Shubha: "శుభ", ShuklaYoga: "శుక్ల",
    Brahma: "బ్రహ్మ", Indra: "ఇంద్ర", Vaidhriti: "వైధృతి",
    // Karana
    Bava: "బవ", Balava: "బాలవ", Kaulava: "కౌలవ", Taitila: "తైతిల",
    Garija: "గరజి", Vanija: "వణిజ", "Vishti (Bhadra)": "విష్టి (భద్ర)",
    Shakuni: "శకుని", Chatushpada: "చతుష్పాద", Naga: "నాగ", Kimstughna: "కింస్తుఘ్న",
    // Masa
    Chaitra: "చైత్రం", Vaishakha: "వైశాఖం", JyeshthaMasa: "జ్యేష్ఠం", Ashadha: "ఆషాఢం",
    ShravanaMasa: "శ్రావణం", Bhadrapada: "భాద్రపదం", Ashwin: "ఆశ్వయుజం", Kartika: "కార్తీకం",
    Margashirsha: "మార్గశిరం", Pausha: "పుష్యం", MaghaMasa: "మాఘం", Phalguna: "ఫాల్గుణం",
    // Ritu
    "Vasanta (Spring)": "వసంతం (వసంత ఋతువు)",
    "Grishma (Summer)": "గ్రీష్మం (వేసవి)",
    "Varsha (Monsoon)": "వర్షం (వర్ష ఋతువు)",
    "Sharad (Autumn)": "శరద్ (శరదృతువు)",
    "Hemanta (Pre-Winter)": "హేమంతం",
    "Shishira (Winter)": "శిశిరం",
    // Ayana
    "Uttarayana (Sun's northward journey)": "ఉత్తరాయణం",
    "Dakshinayana (Sun's southward journey)": "దక్షిణాయణం",
  },
  hi: {
    Shukla: "शुक्ल", Krishna: "कृष्ण",
    Pratipada: "प्रतिपदा", Dwitiya: "द्वितीया", Tritiya: "तृतीया", Chaturthi: "चतुर्थी",
    Panchami: "पंचमी", Shashthi: "षष्ठी", Saptami: "सप्तमी", Ashtami: "अष्टमी",
    Navami: "नवमी", Dashami: "दशमी", Ekadashi: "एकादशी", Dwadashi: "द्वादशी",
    Trayodashi: "त्रयोदशी", Chaturdashi: "चतुर्दशी", Purnima: "पूर्णिमा", Amavasya: "अमावस्या",
    "Ravivara (Sunday)": "रविवार", "Somavara (Monday)": "सोमवार", "Mangalavara (Tuesday)": "मंगलवार",
    "Budhavara (Wednesday)": "बुधवार", "Guruvara (Thursday)": "गुरुवार",
    "Shukravara (Friday)": "शुक्रवार", "Shanivara (Saturday)": "शनिवार",
    Ashwini: "अश्विनी", Bharani: "भरणी", Krittika: "कृत्तिका", Rohini: "रोहिणी",
    Mrigashira: "मृगशिरा", Ardra: "आर्द्रा", Punarvasu: "पुनर्वसु", Pushya: "पुष्य",
    Ashlesha: "आश्लेषा", Magha: "मघा", "Purva Phalguni": "पूर्वाफाल्गुनी", "Uttara Phalguni": "उत्तराफाल्गुनी",
    Hasta: "हस्त", Chitra: "चित्रा", Swati: "स्वाति", Vishakha: "विशाखा",
    Anuradha: "अनुराधा", Jyeshtha: "ज्येष्ठा", Mula: "मूल", "Purva Ashadha": "पूर्वाषाढ़ा",
    "Uttara Ashadha": "उत्तराषाढ़ा", Shravana: "श्रवण", Dhanishtha: "धनिष्ठा", Shatabhisha: "शतभिषा",
    "Purva Bhadrapada": "पूर्वाभाद्रपद", "Uttara Bhadrapada": "उत्तराभाद्रपद", Revati: "रेवती",
    Vishkambha: "विष्कंभ", Priti: "प्रीति", Ayushman: "आयुष्मान", Saubhagya: "सौभाग्य",
    Shobhana: "शोभन", Atiganda: "अतिगंड", Sukarma: "सुकर्मा", Dhriti: "धृति",
    Shula: "शूल", Ganda: "गंड", Vriddhi: "वृद्धि", Dhruva: "ध्रुव",
    Vyaghata: "व्याघात", Harshana: "हर्षण", Vajra: "वज्र", Siddhi: "सिद्धि",
    Vyatipata: "व्यतीपात", Variyan: "वरीयान", Parigha: "परिघ", Shiva: "शिव",
    Siddha: "सिद्ध", Sadhya: "साध्य", Shubha: "शुभ",
    Brahma: "ब्रह्म", Indra: "इन्द्र", Vaidhriti: "वैधृति",
    Bava: "बव", Balava: "बालव", Kaulava: "कौलव", Taitila: "तैतिल",
    Garija: "गर", Vanija: "वणिज", "Vishti (Bhadra)": "विष्टि (भद्रा)",
    Shakuni: "शकुनि", Chatushpada: "चतुष्पाद", Naga: "नाग", Kimstughna: "किंस्तुघ्न",
    Chaitra: "चैत्र", Vaishakha: "वैशाख", Ashadha: "आषाढ़",
    Bhadrapada: "भाद्रपद", Ashwin: "आश्विन", Kartika: "कार्तिक",
    Margashirsha: "मार्गशीर्ष", Pausha: "पौष", Phalguna: "फाल्गुन",
    "Vasanta (Spring)": "वसंत ऋतु",
    "Grishma (Summer)": "ग्रीष्म ऋतु",
    "Varsha (Monsoon)": "वर्षा ऋतु",
    "Sharad (Autumn)": "शरद ऋतु",
    "Hemanta (Pre-Winter)": "हेमंत ऋतु",
    "Shishira (Winter)": "शिशिर ऋतु",
    "Uttarayana (Sun's northward journey)": "उत्तरायण",
    "Dakshinayana (Sun's southward journey)": "दक्षिणायन",
  },
  ta: {
    Shukla: "சுக்ல", Krishna: "கிருஷ்ண",
    Pratipada: "பிரதமை", Dwitiya: "துவிதியை", Tritiya: "திருதியை", Chaturthi: "சதுர்த்தி",
    Panchami: "பஞ்சமி", Shashthi: "சஷ்டி", Saptami: "சப்தமி", Ashtami: "அஷ்டமி",
    Navami: "நவமி", Dashami: "தசமி", Ekadashi: "ஏகாதசி", Dwadashi: "துவாதசி",
    Trayodashi: "திரயோதசி", Chaturdashi: "சதுர்தசி", Purnima: "பௌர்ணமி", Amavasya: "அமாவாசை",
    "Ravivara (Sunday)": "ஞாயிறு", "Somavara (Monday)": "திங்கள்", "Mangalavara (Tuesday)": "செவ்வாய்",
    "Budhavara (Wednesday)": "புதன்", "Guruvara (Thursday)": "வியாழன்",
    "Shukravara (Friday)": "வெள்ளி", "Shanivara (Saturday)": "சனி",
    Ashwini: "அஸ்வினி", Bharani: "பரணி", Krittika: "கார்த்திகை", Rohini: "ரோகிணி",
    Mrigashira: "மிருகசீரிடம்", Ardra: "திருவாதிரை", Punarvasu: "புனர்பூசம்", Pushya: "பூசம்",
    Ashlesha: "ஆயில்யம்", Magha: "மகம்", "Purva Phalguni": "பூரம்", "Uttara Phalguni": "உத்திரம்",
    Hasta: "ஹஸ்தம்", Chitra: "சித்திரை", Swati: "சுவாதி", Vishakha: "விசாகம்",
    Anuradha: "அனுஷம்", Jyeshtha: "கேட்டை", Mula: "மூலம்", "Purva Ashadha": "பூராடம்",
    "Uttara Ashadha": "உத்திராடம்", Shravana: "திருவோணம்", Dhanishtha: "அவிட்டம்", Shatabhisha: "சதயம்",
    "Purva Bhadrapada": "பூரட்டாதி", "Uttara Bhadrapada": "உத்திரட்டாதி", Revati: "ரேவதி",
    Margashirsha: "மார்கழி",
    "Vasanta (Spring)": "வசந்த காலம்",
    "Grishma (Summer)": "கோடை காலம்",
    "Varsha (Monsoon)": "மழை காலம்",
    "Sharad (Autumn)": "இலையுதிர் காலம்",
    "Hemanta (Pre-Winter)": "முன்பனி காலம்",
    "Shishira (Winter)": "பின்பனி காலம்",
    "Uttarayana (Sun's northward journey)": "உத்தராயணம்",
    "Dakshinayana (Sun's southward journey)": "தக்ஷிணாயணம்",
  },
  kn: {
    Shukla: "ಶುಕ್ಲ", Krishna: "ಕೃಷ್ಣ",
    Pratipada: "ಪಾಡ್ಯ", Dwitiya: "ಬಿದಿಗೆ", Tritiya: "ತದಿಗೆ", Chaturthi: "ಚೌತಿ",
    Panchami: "ಪಂಚಮಿ", Shashthi: "ಷಷ್ಠಿ", Saptami: "ಸಪ್ತಮಿ", Ashtami: "ಅಷ್ಟಮಿ",
    Navami: "ನವಮಿ", Dashami: "ದಶಮಿ", Ekadashi: "ಏಕಾದಶಿ", Dwadashi: "ದ್ವಾದಶಿ",
    Trayodashi: "ತ್ರಯೋದಶಿ", Chaturdashi: "ಚತುರ್ದಶಿ", Purnima: "ಹುಣ್ಣಿಮೆ", Amavasya: "ಅಮಾವಾಸ್ಯೆ",
    "Ravivara (Sunday)": "ಭಾನುವಾರ", "Somavara (Monday)": "ಸೋಮವಾರ", "Mangalavara (Tuesday)": "ಮಂಗಳವಾರ",
    "Budhavara (Wednesday)": "ಬುಧವಾರ", "Guruvara (Thursday)": "ಗುರುವಾರ",
    "Shukravara (Friday)": "ಶುಕ್ರವಾರ", "Shanivara (Saturday)": "ಶನಿವಾರ",
    Ashwini: "ಅಶ್ವಿನಿ", Bharani: "ಭರಣಿ", Krittika: "ಕೃತ್ತಿಕಾ", Rohini: "ರೋಹಿಣಿ",
    Margashirsha: "ಮಾರ್ಗಶಿರ",
    "Uttarayana (Sun's northward journey)": "ಉತ್ತರಾಯಣ",
    "Dakshinayana (Sun's southward journey)": "ದಕ್ಷಿಣಾಯಣ",
  },
  ml: {
    Shukla: "ശുക്ല", Krishna: "കൃഷ്ണ",
    Ekadashi: "ഏകാദശി", Purnima: "പൗർണ്ണമി", Amavasya: "അമാവാസി",
    "Ravivara (Sunday)": "ഞായറാഴ്ച", "Somavara (Monday)": "തിങ്കളാഴ്ച", "Mangalavara (Tuesday)": "ചൊവ്വാഴ്ച",
    "Budhavara (Wednesday)": "ബുധനാഴ്ച", "Guruvara (Thursday)": "വ്യാഴാഴ്ച",
    "Shukravara (Friday)": "വെള്ളിയാഴ്ച", "Shanivara (Saturday)": "ശനിയാഴ്ച",
    Ashwini: "അശ്വതി", Bharani: "ഭരണി", Krittika: "കാർത്തിക", Rohini: "രോഹിണി",
    Margashirsha: "മാർഗശീർഷം",
    "Uttarayana (Sun's northward journey)": "ഉത്തരായണം",
    "Dakshinayana (Sun's southward journey)": "ദക്ഷിണായനം",
  },
  mr: {
    Shukla: "शुक्ल", Krishna: "कृष्ण",
    Ekadashi: "एकादशी", Purnima: "पौर्णिमा", Amavasya: "अमावास्या",
    "Ravivara (Sunday)": "रविवार", "Somavara (Monday)": "सोमवार", "Mangalavara (Tuesday)": "मंगळवार",
    "Budhavara (Wednesday)": "बुधवार", "Guruvara (Thursday)": "गुरुवार",
    "Shukravara (Friday)": "शुक्रवार", "Shanivara (Saturday)": "शनिवार",
    Ashwini: "अश्विनी", Bharani: "भरणी", Krittika: "कृत्तिका", Rohini: "रोहिणी",
    Margashirsha: "मार्गशीर्ष",
    "Uttarayana (Sun's northward journey)": "उत्तरायण",
    "Dakshinayana (Sun's southward journey)": "दक्षिणायन",
  },
  gu: {
    Shukla: "શુક્લ", Krishna: "કૃષ્ણ",
    Ekadashi: "એકાદશી", Purnima: "પૂર્ણિમા", Amavasya: "અમાસ",
    "Ravivara (Sunday)": "રવિવાર", "Somavara (Monday)": "સોમવાર", "Mangalavara (Tuesday)": "મંગળવાર",
    "Budhavara (Wednesday)": "બુધવાર", "Guruvara (Thursday)": "ગુરુવાર",
    "Shukravara (Friday)": "શુક્રવાર", "Shanivara (Saturday)": "શનિવાર",
    Ashwini: "અશ્વિની", Bharani: "ભરણી", Krittika: "કૃત્તિકા", Rohini: "રોહિણી",
    Margashirsha: "માગશર",
    "Uttarayana (Sun's northward journey)": "ઉત્તરાયણ",
    "Dakshinayana (Sun's southward journey)": "દક્ષિણાયન",
  },
  bn: {
    Shukla: "শুক্ল", Krishna: "কৃষ্ণ",
    Ekadashi: "একাদশী", Purnima: "পূর্ণিমা", Amavasya: "অমাবস্যা",
    "Ravivara (Sunday)": "রবিবার", "Somavara (Monday)": "সোমবার", "Mangalavara (Tuesday)": "মঙ্গলবার",
    "Budhavara (Wednesday)": "বুধবার", "Guruvara (Thursday)": "বৃহস্পতিবার",
    "Shukravara (Friday)": "শুক্রবার", "Shanivara (Saturday)": "শনিবার",
    Ashwini: "অশ্বিনী", Bharani: "ভরণী", Krittika: "কৃত্তিকা", Rohini: "রোহিণী",
    Margashirsha: "মার্গশীর্ষ",
    "Uttarayana (Sun's northward journey)": "উত্তরায়ণ",
    "Dakshinayana (Sun's southward journey)": "দক্ষিণায়ন",
  },
  sa: {
    Shukla: "शुक्लः", Krishna: "कृष्णः",
    Pratipada: "प्रतिपत्", Dwitiya: "द्वितीया", Tritiya: "तृतीया", Chaturthi: "चतुर्थी",
    Panchami: "पञ्चमी", Shashthi: "षष्ठी", Saptami: "सप्तमी", Ashtami: "अष्टमी",
    Navami: "नवमी", Dashami: "दशमी", Ekadashi: "एकादशी", Dwadashi: "द्वादशी",
    Trayodashi: "त्रयोदशी", Chaturdashi: "चतुर्दशी", Purnima: "पूर्णिमा", Amavasya: "अमावास्या",
    "Ravivara (Sunday)": "रविवासरः", "Somavara (Monday)": "सोमवासरः", "Mangalavara (Tuesday)": "मङ्गलवासरः",
    "Budhavara (Wednesday)": "बुधवासरः", "Guruvara (Thursday)": "गुरुवासरः",
    "Shukravara (Friday)": "शुक्रवासरः", "Shanivara (Saturday)": "शनिवासरः",
    Ashwini: "अश्विनी", Bharani: "भरणी", Krittika: "कृत्तिका", Rohini: "रोहिणी",
    Margashirsha: "मार्गशीर्षः",
    "Uttarayana (Sun's northward journey)": "उत्तरायणम्",
    "Dakshinayana (Sun's southward journey)": "दक्षिणायनम्",
  },
};

const MASA_DISAMBIGUATION: Partial<Record<Language, Record<string, string>>> = {
  te: { Jyeshtha: "జ్యేష్ఠం", Shravana: "శ్రావణం", Magha: "మాఘం" },
  hi: { Jyeshtha: "ज्येष्ठ", Shravana: "श्रावण", Magha: "माघ" },
};

export function translateTerm(term: string, lang: Language): string {
  if (lang === "en") return term;
  const map = TERM_MAPS[lang];
  if (!map) return term;
  return map[term] ?? term;
}

export function translateTithi(tithi: string, lang: Language): string {
  if (lang === "en") return tithi;
  const map = TERM_MAPS[lang];
  if (!map) return tithi;
  const parts = tithi.split(" ");
  return parts.map((p) => map[p] ?? p).join(" ");
}

export function translateMasa(masa: string, lang: Language): string {
  if (lang === "en") return masa;
  return MASA_DISAMBIGUATION[lang]?.[masa] ?? TERM_MAPS[lang]?.[masa] ?? masa;
}

export function translateYoga(yoga: string, lang: Language): string {
  if (lang === "en") return yoga;
  if (yoga === "Shukla") {
    return TERM_MAPS[lang]?.ShuklaYoga ?? TERM_MAPS[lang]?.Shukla ?? yoga;
  }
  return TERM_MAPS[lang]?.[yoga] ?? yoga;
}

/* -------------------------------------------------------------------------- */
/* 60 Samvatsara Names                                                        */
/* -------------------------------------------------------------------------- */

const SAMVATSARA_MAPS: Partial<Record<Language, Record<string, string>>> = {
  te: {
    Prabhava: "ప్రభవ", Vibhava: "విభవ", Shukla: "శుక్ల", Pramodoota: "ప్రమోదూత", Prajotpatti: "ప్రజోత్పత్తి",
    Angirasa: "ఆంగీరస", Shrimukha: "శ్రీముఖ", Bhava: "భావ", Yuva: "యువ", Dhaatu: "ధాతు",
    Ishvara: "ఈశ్వర", Bahudhanya: "బహుధాన్య", Pramathi: "ప్రమాధి", Vikrama: "విక్రమ", Vrusha: "వృష",
    Chitrabhanu: "చిత్రభాను", Svabhanu: "స్వభాను", Tarana: "తారణ", Parthiva: "పార్థివ", Vyaya: "వ్యయ",
    Sarvajeeth: "సర్వజిత్", Sarvadharin: "సర్వధారి", Virodhin: "విరోధి", Vikruth: "వికృతి", Khara: "ఖర",
    Nandana: "నందన", Vijaya: "విజయ", Jaya: "జయ", Manmatha: "మన్మథ", Durmukhi: "దుర్ముఖి",
    Hevilambi: "హేవిళంబి", Vilambi: "విళంబి", Vikari: "వికారి", Sharvari: "శార్వరి", Plava: "ప్లవ",
    Shubhakruth: "శుభకృత్", Shobhakruth: "శోభకృత్", Krodhi: "క్రోధి", Vishwavasu: "విశ్వావసు", Parabhava: "పరాభవ",
    Plavanga: "ప్లవంగ", Keelaka: "కీలక", Saumya: "సౌమ్య", Sadharana: "సాధారణ", Virodhikruth: "విరోధికృత్",
    Paridhavi: "పరీధావి", Pramadeecha: "ప్రమాదీచ", Ananda: "ఆనంద", Rakshasa: "రాక్షస", Nala: "నల",
    Pingala: "పింగళ", Kalayukthi: "కాళయుక్తి", Siddharthi: "సిద్ధార్థి", Roudra: "రౌద్రి", Durmathi: "దుర్మతి",
    Dundubhi: "దుందుభి", Rudhirodgari: "రుధిరోద్గారి", Raktakshi: "రక్తాక్షి", Krodhana: "క్రోధన", Akshaya: "అక్షయ",
  },
  hi: {
    Prabhava: "प्रभव", Vibhava: "विभव", Shukla: "शुक्ल", Pramodoota: "प्रमोदूत", Prajotpatti: "प्रजोत्पत्ति",
    Angirasa: "अंगिरा", Shrimukha: "श्रीमुख", Bhava: "भाव", Yuva: "युवा", Dhaatu: "धाता",
    Ishvara: "ईश्वर", Bahudhanya: "बहुधान्य", Pramathi: "प्रमाथी", Vikrama: "विक्रम", Vrusha: "वृष",
    Chitrabhanu: "चित्रभानु", Svabhanu: "स्वभानु", Tarana: "तारण", Parthiva: "पार्थिव", Vyaya: "व्यय",
    Sarvajeeth: "सर्वजीत", Sarvadharin: "सर्वधारी", Virodhin: "विरोधी", Vikruth: "विकृति", Khara: "खर",
    Nandana: "नंदन", Vijaya: "विजय", Jaya: "जय", Manmatha: "मन्मथ", Durmukhi: "दुर्मुखी",
    Hevilambi: "हेविलंबी", Vilambi: "विलंबी", Vikari: "विकारी", Sharvari: "शार्वरी", Plava: "प्लव",
    Shubhakruth: "शुभकृत", Shobhakruth: "शोभकृत", Krodhi: "क्रोधी", Vishwavasu: "विश्वावसु", Parabhava: "पराभव",
    Plavanga: "प्लवंग", Keelaka: "कीलक", Saumya: "सौम्य", Sadharana: "साधारण", Virodhikruth: "विरोधिकृत",
    Paridhavi: "परिधावी", Pramadeecha: "प्रमादी", Ananda: "आनंद", Rakshasa: "राक्षस", Nala: "नल",
    Pingala: "पिंगल", Kalayukthi: "कालयुक्त", Siddharthi: "सिद्धार्थी", Roudra: "रौद्र", Durmathi: "दुर्मति",
    Dundubhi: "दुंदुभि", Rudhirodgari: "रुधिरोद्गारी", Raktakshi: "रक्ताक्षी", Krodhana: "क्रोधन", Akshaya: "अक्षय",
  },
  ta: {
    Vijaya: "விஜய", Vishwavasu: "விஸ்வாவசு", Parabhava: "பராபவ", Krodhi: "குரோதி", Shobhakruth: "சோபகிருது",
    Shubhakruth: "சுபகிருது", Akshaya: "அக்ஷய", Prabhava: "பிரபவ", Jaya: "ஜய", Nandana: "நந்தன",
    Plavanga: "பிலவங்க", Keelaka: "கீலக", Saumya: "சௌம்ய", Sadharana: "சாதாரண", Ananda: "ஆனந்த",
  },
  kn: {
    Vijaya: "ವಿಜಯ", Vishwavasu: "ವಿಶ್ವಾವಸು", Parabhava: "ಪರಾಭವ", Krodhi: "ಕ್ರೋಧಿ", Shobhakruth: "ಶೋಭಕೃತ್",
    Shubhakruth: "ಶುಭಕೃತ್", Akshaya: "ಅಕ್ಷಯ", Prabhava: "ಪ್ರಭವ", Jaya: "ಜಯ", Nandana: "ನಂದನ",
    Plavanga: "ಪ್ಲವಂಗ", Keelaka: "ಕೀಲಕ", Saumya: "ಸೌಮ್ಯ", Sadharana: "ಸಾಧಾರಣ", Ananda: "ಆನಂದ",
  },
  ml: {
    Vijaya: "വിജയ", Vishwavasu: "വിശ്വാവസു", Parabhava: "പരാഭവ", Krodhi: "ക്രോധി", Akshaya: "അക്ഷയ",
  },
  mr: {
    Vijaya: "विजय", Vishwavasu: "विश्वावसु", Parabhava: "पराभव", Krodhi: "क्रोधी", Akshaya: "अक्षय",
  },
  gu: {
    Vijaya: "વિજય", Vishwavasu: "વિશ્વાવસુ", Parabhava: "પરાભવ", Krodhi: "ક્રોધી", Akshaya: "અક્ષય",
  },
  bn: {
    Vijaya: "বিজয়", Vishwavasu: "বিশ্বাবসু", Parabhava: "পরাভব", Krodhi: "ক্রোধী", Akshaya: "অক্ষয়",
  },
  sa: {
    Vijaya: "विजयः", Vishwavasu: "विश्वावसुः", Parabhava: "पराभवः", Krodhi: "क्रोधी", Akshaya: "अक्षयः",
    Prabhava: "प्रभवः", Jaya: "जयः", Nandana: "नन्दनः", Ananda: "आनन्दः",
  },
};

export function translateSamvatsara(name: string, lang: Language): string {
  if (!name || lang === "en") return name;
  return SAMVATSARA_MAPS[lang]?.[name] ?? name;
}

/* -------------------------------------------------------------------------- */
/* Common Indian Cities & Pilgrimage Location Names                           */
/* -------------------------------------------------------------------------- */

const CITY_MAPS: Partial<Record<Language, Record<string, string>>> = {
  te: {
    vijayawada: "విజయవాడ",
    hyderabad: "హైదరాబాద్",
    secunderabad: "సికింద్రాబాద్",
    visakhapatnam: "విశాఖపట్నం",
    vizag: "వైజాగ్",
    tirupati: "తిరుపతి",
    tirumala: "తిరుమల",
    guntur: "గుంటూరు",
    amaravati: "అమరావతి",
    warangal: "వరంగల్",
    nellore: "నెల్లూరు",
    kurnool: "కర్నూలు",
    rajahmundry: "రాజమండ్రి",
    rajamahendravaram: "రాజమహేంద్రవరం",
    kakinada: "కాకినాడ",
    kadapa: "కడప",
    anantapur: "అనంతపురం",
    chittoor: "చిత్తూరు",
    eluru: "ఏలూరు",
    ongole: "ఒంగోలు",
    tenali: "తెనాలి",
    nandyal: "నంద్యాల",
    machilipatnam: "మచిలీపట్నం",
    srikakulam: "శ్రీకాకుళం",
    vizianagaram: "విజయనగరం",
    bhimavaram: "భీమవరం",
    nizamabad: "నిజామాబాద్",
    karimnagar: "కరీంనగర్",
    khammam: "ఖమ్మం",
    nalgonda: "నల్గొండ",
    mahbubnagar: "మహబూబ్‌నగర్",
    srisailam: "శ్రీశైలం",
    bhadrachalam: "భద్రాచలం",
    yadadri: "యాదాద్రి",
    annavaram: "అన్నవరం",
    simhachalam: "సింహాచలం",
    chennai: "చెన్నై",
    bangalore: "బెంగళూరు",
    bengaluru: "బెంగళూరు",
    mumbai: "ముంబై",
    delhi: "ఢిల్లీ",
    "new delhi": "న్యూఢిల్లీ",
    kolkata: "కోల్‌కతా",
    pune: "పుణె",
    ahmedabad: "అహ్మదాబాద్",
    varanasi: "వారణాసి",
    kashi: "కాశీ",
    prayagraj: "ప్రయాగ్‌రాజ్",
    mathura: "మధుర",
    vrindavan: "బృందావనం",
    ayodhya: "అయోధ్య",
    madurai: "మధురై",
    coimbatore: "కోయంబత్తూర్",
    kochi: "కొచ్చి",
    mysore: "మైసూరు",
    mysuru: "మైసూరు",
    jaipur: "జైపూర్",
    lucknow: "లక్నో",
    bhopal: "భోపాల్",
    patna: "పాట్నా",
    bhubaneswar: "భువనేశ్వర్",
    puri: "పూరి",
    ujjain: "ఉజ్జయిని",
    dwarka: "ద్వారక",
    badrinath: "బదరీనాథ్",
    kedarnath: "కేదార్‌నాథ్",
    haridwar: "హరిద్వార్",
    rishikesh: "రిషికేశ్",
    shirdi: "షిర్డీ",
    kanchipuram: "కాంచీపురం",
    rameswaram: "రామేశ్వరం",
    "my location": "నా స్థలం",
  },
  hi: {
    vijayawada: "विजयवाड़ा",
    hyderabad: "हैदराबाद",
    secunderabad: "सिकंदराबाद",
    visakhapatnam: "विशाखापट्टनम",
    tirupati: "तिरुपति",
    tirumala: "तिरुमला",
    guntur: "गुंटूर",
    amaravati: "अमरावती",
    warangal: "वारंगल",
    nellore: "नेल्लोर",
    kurnool: "कर्नूल",
    rajahmundry: "राजमुंदरी",
    kakinada: "काकीनाडा",
    chennai: "चेन्नई",
    bangalore: "बेंगलुरु",
    bengaluru: "बेंगलुरु",
    mumbai: "मुंबई",
    delhi: "दिल्ली",
    "new delhi": "नई दिल्ली",
    kolkata: "कोलकाता",
    pune: "पुणे",
    ahmedabad: "अहमदाबाद",
    varanasi: "वाराणसी",
    kashi: "काशी",
    prayagraj: "प्रयागराज",
    mathura: "मथुरा",
    vrindavan: "वृंदावन",
    ayodhya: "अयोध्या",
    madurai: "मदुरै",
    coimbatore: "कोयंबटूर",
    kochi: "कोच्चि",
    mysore: "मैसूर",
    mysuru: "मैसूरु",
    jaipur: "जयपुर",
    lucknow: "लखनऊ",
    puri: "पुरी",
    ujjain: "उज्जैन",
    dwarka: "द्वारका",
    badrinath: "बद्रीनाथ",
    kedarnath: "केदारनाथ",
    haridwar: "हरिद्वार",
    rishikesh: "ऋषिकेश",
    shirdi: "शिरडी",
    rameswaram: "रामेश्वरम",
    srisailam: "श्रीशैलम",
    "my location": "मेरा स्थान",
  },
  ta: {
    vijayawada: "விஜயவாடா", hyderabad: "ஹைதராபாத்", tirupati: "திருப்பதி",
    chennai: "சென்னை", bangalore: "பெங்களூரு", bengaluru: "பெங்களூரு",
    mumbai: "மும்பை", delhi: "டெல்லி", kolkata: "கொல்கத்தா", pune: "புனே",
    varanasi: "வாரணாசி", ayodhya: "அயோத்தி", madurai: "மதுரை",
    kanchipuram: "காஞ்சிபுரம்", rameswaram: "ராமேஸ்வரம்",
  },
  kn: {
    vijayawada: "ವಿಜಯವಾಡ", hyderabad: "ಹೈದರಾಬಾದ್", tirupati: "ತಿರುಪತಿ",
    chennai: "ಚೆನ್ನೈ", bangalore: "ಬೆಂಗಳೂರು", bengaluru: "ಬೆಂಗಳೂರು",
    mumbai: "ಮುಂಬೈ", delhi: "ದೆಹಲಿ", kolkata: "ಕೋಲ್ಕತ್ತಾ", mysuru: "ಮೈಸೂರು",
    varanasi: "ವಾರಣಾಸಿ", ayodhya: "ಅಯೋಧ್ಯೆ",
  },
  ml: {
    vijayawada: "വിജയവാഡ", hyderabad: "ഹൈദരാബാദ്", tirupati: "തിരുപ്പതി",
    chennai: "ചെന്നൈ", bangalore: "ബെംഗളൂരു", bengaluru: "ബെംഗളൂരു",
    mumbai: "മുംബൈ", delhi: "ഡൽഹി", kochi: "കൊച്ചി",
  },
  mr: {
    vijayawada: "विजयवाडा", hyderabad: "हैदराबाद", tirupati: "तिरुपती",
    chennai: "चेन्नई", bangalore: "बेंगळुरू", bengaluru: "बेंगळुरू",
    mumbai: "मुंबई", delhi: "दिल्ली", pune: "पुणे", shirdi: "शिर्डी",
  },
  gu: {
    vijayawada: "વિજયવાડા", hyderabad: "હૈદરાબાદ", tirupati: "તિરુપતિ",
    chennai: "ચેન્નઈ", bangalore: "બેંગલુરુ", mumbai: "મુંબઈ",
    delhi: "દિલ્હી", ahmedabad: "અમદાવાદ", dwarka: "દ્વારકા",
  },
  bn: {
    vijayawada: "বিজয়ওয়াড়া", hyderabad: "হায়দ্রাবাদ", tirupati: "তিরুপতি",
    chennai: "চেন্নাই", bangalore: "বেঙ্গালুরু", mumbai: "মুম্বাই",
    delhi: "দিল্লি", kolkata: "কলকাতা", puri: "পুরী",
  },
  sa: {
    vijayawada: "विजयवाडः", hyderabad: "भाग्यनगरम्", tirupati: "तिरुपतिः",
    chennai: "चेन्नई", bangalore: "बेङ्गलूरुः", mumbai: "मुम्बई",
    delhi: "देहली", varanasi: "वाराणसी", ayodhya: "अयोध्या",
  },
};

export function translateLocation(name: string, lang: Language): string {
  if (!name || lang === "en") return name;
  const key = name.trim().toLowerCase();
  const map = CITY_MAPS[lang];
  if (map && map[key]) return map[key];
  // Check partial comma-separated city name (e.g., "Vijayawada, Andhra Pradesh")
  if (name.includes(",")) {
    const first = name.split(",")[0].trim().toLowerCase();
    if (map && map[first]) return map[first];
  }
  return name;
}

export function isLocationTranslated(name: string, lang: Language): boolean {
  if (!name || lang === "en") return true;
  const key = name.trim().toLowerCase();
  const map = CITY_MAPS[lang];
  if (map && map[key]) return true;
  if (name.includes(",")) {
    const first = name.split(",")[0].trim().toLowerCase();
    if (map && map[first]) return true;
  }
  return false;
}
