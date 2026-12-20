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
