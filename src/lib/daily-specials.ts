import type { Language } from "@/types";
import { getPanchangam, resolveTimeZone } from "@/lib/panchangam";
import { translateMasa, translateTerm, translateTithi } from "@/lib/panchangam-translations";

export interface LocalizedText {
  en: string;
  te: string;
  hi: string;
}

export interface DailySpecial {
  id: string;
  priority: "festival" | "solar" | "tithi" | "vara";
  emoji: string;
  badge: LocalizedText;
  title: LocalizedText;
  whySpecial: LocalizedText;
  templeToVisit: LocalizedText;
  whatToDo: LocalizedText;
  mantra?: string;
  href?: string;
  hrefLabel?: LocalizedText;
}

export interface DailySpecialReport {
  dateKey: string;
  formattedDate: string;
  tithiRaw: string;
  tithiLabel: string;
  masaRaw: string;
  masaLabel: string;
  varaRaw: string;
  varaLabel: string;
  nakshatraLabel: string;
  paksha: "Shukla" | "Krishna";
  sunrise: string;
  sunset: string;
  brahmaMuhurtham: string;
  abhijitMuhurtham: string;
  rahuKalam: string;
  specials: DailySpecial[];
  primary: DailySpecial;
}

export function pickText(text: LocalizedText, lang: Language): string {
  if (lang === "te") return text.te || text.en;
  if (lang === "hi") return text.hi || text.en;
  return text.en;
}

export function getDateKeyInZone(date: Date, timeZone?: string): string {
  const tz = resolveTimeZone(timeZone);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = parts.find((p) => p.type === "year")?.value ?? String(date.getFullYear());
  const m = parts.find((p) => p.type === "month")?.value ?? String(date.getMonth() + 1).padStart(2, "0");
  const d = parts.find((p) => p.type === "day")?.value ?? String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getMonthDayInZone(date: Date, timeZone?: string): { month: number; day: number; dayOfWeek: number } {
  const tz = resolveTimeZone(timeZone);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).formatToParts(date);
  const month = Number(parts.find((p) => p.type === "month")?.value ?? date.getMonth() + 1);
  const day = Number(parts.find((p) => p.type === "day")?.value ?? date.getDate());
  const wk = parts.find((p) => p.type === "weekday")?.value ?? "Sun";
  const wkMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { month, day, dayOfWeek: wkMap[wk] ?? date.getDay() };
}

function formatReadableDate(date: Date, timeZone: string, lang: Language): string {
  const localeMap: Partial<Record<Language, string>> = {
    en: "en-IN",
    te: "te-IN",
    hi: "hi-IN",
    ta: "ta-IN",
    kn: "kn-IN",
    ml: "ml-IN",
  };
  try {
    return new Intl.DateTimeFormat(localeMap[lang] ?? "en-IN", {
      timeZone,
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return date.toDateString();
  }
}

/* -------------------------------------------------------------------------- */
/* Fixed Solar / Calendar Special Days                                        */
/* -------------------------------------------------------------------------- */

const SOLAR_FESTIVALS: Record<string, DailySpecial> = {
  "1-14": {
    id: "solar-makar-sankranti",
    priority: "solar",
    emoji: "🪁",
    badge: { en: "Major Solar Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: {
      en: "Makar Sankranti / Pongal (Uttarayana Punyakalam)",
      te: "మకర సంక్రాంతి (ఉత్తరాయణ పుణ్యకాలం)",
      hi: "मकर संक्रांति / उत्तरायण पुण्यकाल",
    },
    whySpecial: {
      en: "Marks the Sun's transition into Makara Rashi and the auspicious start of Uttarayana, celebrating harvest and divine light.",
      te: "సూర్యుడు మకర రాశిలోకి ప్రవేశించి ఉత్తరాయణ పుణ్యకాలం ప్రారంభమయ్యే పవిత్ర పర్వదినం. పంటలు, ఆధ్యాత్మిక ప్రకాశానికి ప్రతీక.",
      hi: "सूर्य देव के मकर राशि में प्रवेश और उत्तरायण के शुभ आरंभ का पर्व।",
    },
    templeToVisit: {
      en: "Surya Temples (Arasavalli, Konark), Tirumala Sri Venkateswara, Sabarimala, or sacred river ghats.",
      te: "అరసవల్లి సూర్యనారాయణ స్వామి, కోణార్క్, తిరుమల శ్రీ వేంకటేశ్వర ఆలయం లేదా పవిత్ర నదీ స్నానం.",
      hi: "कोणार्क / अरसवल्ली सूर्य मंदिर, तिरुमला या पवित्र नदी घाट।",
    },
    whatToDo: {
      en: "Take an early til (sesame) bath, offer Arghya to Surya, prepare Pongal/til-gul, donate rice, jaggery, and clothes to the needy.",
      te: "తెల్లవారుజామున నువ్వుల స్నానం చేసి సూర్యునికి అర్ఘ్యం ఇవ్వండి. పొంగలి నివేదించి ధాన్యం, బెల్లం, వస్త్రాలు దానం చేయండి.",
      hi: "प्रातः तिल स्नान कर सूर्य देव को अर्घ्य दें, खिचड़ी/तिल-गुड़ अर्पित करें और दान करें।",
    },
    mantra: "ॐ सूर्याय नमः",
    href: "/festivals/makar-sankranti",
    hrefLabel: { en: "Read Sankranti Guide", te: "సంక్రాంతి వివరాలు", hi: "संक्रांति विवरण" },
  },
  "1-15": {
    id: "solar-kanuma",
    priority: "solar",
    emoji: "🐄",
    badge: { en: "Harvest Festival", te: "సంక్రాంతి పండుగ", hi: "फसल पर्व" },
    title: {
      en: "Kanuma / Mattu Pongal",
      te: "కనుమ / పశువుల పండుగ",
      hi: "कनुमा / मट्टू पोंगल",
    },
    whySpecial: {
      en: "Honors sacred cattle (Gau Mata) and farm helpers whose tireless service sustains life and agriculture.",
      te: "వ్యవసాయానికి అండగా నిలిచే గోమాత, పశువులకు కృతజ్ఞత తెలిపే పవిత్ర దినం.",
      hi: "गोमाता और कृषि में सहायक पशुओं के प्रति कृतज्ञता का दिन।",
    },
    templeToVisit: {
      en: "Local Gaushala, Krishna temples, or Shiva temples with Nandi.",
      te: "గోశాలలు, శ్రీ కృష్ణుని ఆలయాలు లేదా నందీశ్వరునితో ఉన్న శివాలయం.",
      hi: "गौशाला, श्री कृष्ण मंदिर या शिव मंदिर (नंदी दर्शन)।",
    },
    whatToDo: {
      en: "Perform Go Puja by feeding green grass, jaggery, and bananas to cows; express gratitude to elders and nature.",
      te: "గోవులకు పచ్చగడ్డి, బెల్లం, అరటిపండ్లు తినిపించి గోపూజ చేయండి.",
      hi: "गौमाता को हरा चारा, गुड़ व फल खिलाकर गोपूजन करें।",
    },
    mantra: "ॐ सुरभ्यै नमः",
    href: "/festivals/makar-sankranti",
    hrefLabel: { en: "Festival Details", te: "పండుగ వివరాలు", hi: "पर्व विवरण" },
  },
  "4-14": {
    id: "solar-mesha-sankranti",
    priority: "solar",
    emoji: "🌼",
    badge: { en: "Solar New Year", te: "సౌర నూతన సంవత్సరం", hi: "सौर नव वर्ष" },
    title: {
      en: "Mesha Sankranti / Vishu / Puthandu",
      te: "మేష సంక్రాంతి / విషు / పుత్తాండు",
      hi: "मेष संक्रांति / विशु",
    },
    whySpecial: {
      en: "Marks the Sun's entry into Aries (Mesha Rashi) and the traditional Solar New Year across Kerala, Tamil Nadu, Bengal, and Odisha.",
      te: "సూర్యుడు మేష రాశిలోకి ప్రవేశించే పవిత్ర రోజు. అనేక రాష్ట్రాల్లో సౌర నూతన సంవత్సరంగా జరుపుకుంటారు.",
      hi: "सूर्य के मेष राशि में प्रवेश और सौर नव वर्ष का शुभ दिन।",
    },
    templeToVisit: {
      en: "Guruvayur Sri Krishna Temple, Surya temples, or your family deity shrine.",
      te: "గురువాయూర్ శ్రీ కృష్ణ ఆలయం, సూర్య ఆలయాలు లేదా కులదైవ ఆలయం.",
      hi: "गुरुवायुर श्री कृष्ण मंदिर, सूर्य मंदिर या कुलदेवता मंदिर।",
    },
    whatToDo: {
      en: "Wake early, see auspicious items (Vishu Kani), offer yellow flowers and fruits, seek elders' blessings, and do charity.",
      te: "ఉదయమే శుభ ద్రవ్యాలను దర్శించి, పసుపు పూలు, పండ్లు నివేదించి పెద్దల ఆశీర్వాదం తీసుకోండి.",
      hi: "प्रातः शुभ दर्शन करें, पीले फूल व फल अर्पित करें और बड़ों का आशीर्वाद लें।",
    },
    mantra: "ॐ नमो भगवते वासुदेवाय",
    href: "/panchangam",
    hrefLabel: { en: "View Panchangam", te: "పంచాంగం చూడండి", hi: "पंचांग देखें" },
  },
  "12-16": {
    id: "solar-dhanurmasam",
    priority: "solar",
    emoji: "🪔",
    badge: { en: "Sacred Month", te: "పవిత్ర మాసం", hi: "पवित्र मास" },
    title: {
      en: "Dhanurmasam Begins (Margazhi)",
      te: "ధనుర్మాసం ప్రారంభం (మార్గళి)",
      hi: "धनुर्मास आरंभ (मार्गशीर्ष)",
    },
    whySpecial: {
      en: "Sun enters Sagittarius (Dhanu Rashi). This entire month is dedicated to pure bhakti, early-morning Tiruppavai, and Vishnu/Shiva worship.",
      te: "సూర్యుడు ధనుస్సు రాశిలోకి ప్రవేశించే పవిత్ర మాసం. తిరుప్పావై పారాయణం, బ్రహ్మముహూర్త పూజలకు అత్యంత శ్రేష్ఠం.",
      hi: "सूर्य के धनु राशि में प्रवेश का पुण्य काल — भक्ति, प्रातः पूजन और नामस्मरण के लिए उत्तम।",
    },
    templeToVisit: {
      en: "Srirangam, Tirumala, or any Sri Venkateswara / Vishnu temple at dawn.",
      te: "శ్రీరంగం, తిరుమల లేదా మీ దగ్గరలోని శ్రీ వేంకటేశ్వర / విష్ణు ఆలయం.",
      hi: "श्रीरंगम, तिरुमला या समीपस्थ श्री विष्णु / कृष्ण मंदिर।",
    },
    whatToDo: {
      en: "Wake during Brahma Muhurtham, light a ghee lamp, recite Tiruppavai or Vishnu Sahasranamam, and offer Ven Pongal.",
      te: "బ్రహ్మముహూర్తంలో లేచి నెయ్యి దీపం వెలిగించి తిరుప్పావై లేదా విష్ణు సహస్రనామం పఠించండి.",
      hi: "ब्रह्म मुहूर्त में उठकर दीप जलाएँ और विष्णु सहस्रनाम / भजन करें।",
    },
    mantra: "ॐ नमो नारायणाय",
    href: "/temples",
    hrefLabel: { en: "Explore Temples", te: "ఆలయాలు చూడండి", hi: "मंदिर देखें" },
  },
};

/* -------------------------------------------------------------------------- */
/* Major Lunar Festivals mapped by "Masa|Paksha|Tithi" (Amanta convention)    */
/* -------------------------------------------------------------------------- */

const LUNAR_FESTIVALS: Record<string, DailySpecial> = {
  "Chaitra|Shukla|Pratipada": {
    id: "lunar-ugadi",
    priority: "festival",
    emoji: "🌿",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Ugadi / Gudi Padwa (Hindu New Year)", te: "ఉగాది (తెలుగు నూతన సంవత్సరం)", hi: "उगादि / गुड़ी पड़वा (नव वर्ष)" },
    whySpecial: {
      en: "Celebrated as the day Lord Brahma began creation; marks the sacred start of the Chaitra lunar new year.",
      te: "బ్రహ్మదేవుడు సృష్టిని ప్రారంభించిన పవిత్ర రోజు. నూతన తెలుగు సంవత్సరం (చైత్ర శుద్ధ పాడ్యమి).",
      hi: "ब्रह्मा जी द्वारा सृष्टि रचना के आरंभ और चैत्र नव वर्ष का शुभ दिन।",
    },
    templeToVisit: {
      en: "Your local Shiva, Vishnu, or Rama temple for Panchanga Sravanam.",
      te: "మీ దగ్గరలోని దేవాలయంలో ఉగాది పంచాంగ శ్రవణంలో పాల్గొనండి.",
      hi: "समीप के श्री विष्णु, राम या कुलदेवता मंदिर में दर्शन करें।",
    },
    whatToDo: {
      en: "Take an oil bath, decorate doorways with mango leaves, taste Ugadi Pachadi (6 flavors), and listen to Panchanga Sravanam.",
      te: "అభ్యంగన స్నానం చేసి మామిడి తోరణాలు కట్టి, షడ్రుచుల ఉగాది పచ్చడి స్వీకరించి పంచాంగ శ్రవణం వినండి.",
      hi: "तोरण सजाएँ, नीम-गुड़ का प्रसाद ग्रहण करें और नए वर्ष का पंचांग सुनें।",
    },
    mantra: "శుభం కరోతు కల్యాణం",
    href: "/festivals/ugadi",
    hrefLabel: { en: "Read Ugadi Guide", te: "ఉగాది వివరాలు", hi: "उगादि विवरण" },
  },
  "Chaitra|Shukla|Navami": {
    id: "lunar-rama-navami",
    priority: "festival",
    emoji: "🏹",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Sri Rama Navami", te: "శ్రీ రామ నవమి", hi: "श्री राम नवमी" },
    whySpecial: {
      en: "Celebrates the divine birth of Lord Sri Rama (and Sita-Rama Kalyanam in South India), embodiment of Dharma.",
      te: "ధర్మమూర్తి శ్రీ రాముని జన్మదినం మరియు శ్రీ సీతారాముల కల్యాణ మహోత్సవం.",
      hi: "मर्यादा पुरुषोत्तम भगवान श्री राम के प्राकट्य का पावन पर्व।",
    },
    templeToVisit: {
      en: "Bhadrachalam, Ayodhya Ram Janmabhoomi, Vontimitta, or any Sri Rama temple.",
      te: "భద్రాచలం, అయోధ్య, ఒంటిమిట్ట లేదా మీ దగ్గరలోని శ్రీ రామ ఆలయం.",
      hi: "अयोध्या राम मंदिर, भद्राचलम या समीप के श्री राम मंदिर।",
    },
    whatToDo: {
      en: "Chant Sri Rama Nama, read Sundara Kanda/Ramayana, prepare Panakam and Vadapappu, and offer Tulasi.",
      te: "శ్రీ రామ నామ జపం, సుందరకాండ పారాయణం చేసి పానకం, వడపప్పు, చలిమిడి నివేదించండి.",
      hi: "राम नाम जप, रामायण पाठ करें और तुलसी व प्रसाद अर्पित करें।",
    },
    mantra: "श्री राम जय राम जय जय राम",
    href: "/festivals/rama-navami",
    hrefLabel: { en: "Rama Navami Guide", te: "శ్రీ రామ నవమి వివరాలు", hi: "राम नवमी विवरण" },
  },
  "Chaitra|Shukla|Purnima": {
    id: "lunar-hanuman-jayanti",
    priority: "festival",
    emoji: "🙏",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Hanuman Jayanti (Chaitra Purnima)", te: "హనుమాన్ జయంతి (చైత్ర పౌర్ణమి)", hi: "हनुमान जयंती" },
    whySpecial: {
      en: "Celebrates the birth of Lord Hanuman, symbol of fearless devotion, strength, and selfless service.",
      te: "భక్తి, బలం, సేవాభావానికి ప్రతీక అయిన శ్రీ ఆంజనేయ స్వామి జన్మదినం.",
      hi: "अतुलित बल और निष्काम भक्ति के प्रतीक श्री हनुमान जी का जन्मोत्सव।",
    },
    templeToVisit: {
      en: "Kondagattu, Karmanghat, Kashtabhanjan Salangpur, or any Hanuman temple.",
      te: "కొండగట్టు, కర్మన్‌ఘాట్ లేదా మీ దగ్గరలోని శ్రీ ఆంజనేయ స్వామి ఆలయం.",
      hi: "संकट मोचन वाराणसी, हनुमानगढ़ी अयोध्या या स्थानीय हनुमान मंदिर।",
    },
    whatToDo: {
      en: "Recite Hanuman Chalisa, offer sindoor/betel leaves (tamalapaaku mala), and light a jasmine-oil lamp.",
      te: "హనుమాన్ చాలీసా పఠించి, తమలపాకుల మాల మరియు నువ్వుల నూనె దీపం సమర్పించండి.",
      hi: "हनुमान चालीसा पाठ करें, सिंदूर व चोला चढ़ाएँ और दीप जलाएँ।",
    },
    mantra: "ॐ श्री हनुमते नमः",
    href: "/gods/hanuman",
    hrefLabel: { en: "Hanuman Guide", te: "హనుమాన్ వివరాలు", hi: "हनुमान विवरण" },
  },
  "Vaishakha|Shukla|Tritiya": {
    id: "lunar-akshaya-tritiya",
    priority: "festival",
    emoji: "✨",
    badge: { en: "Auspicious Day", te: "అత్యంత శుభదినం", hi: "अत्यंत शुभ दिन" },
    title: { en: "Akshaya Tritiya", te: "అక్షయ తృతీయ", hi: "अक्षय तृतीया" },
    whySpecial: {
      en: "One of the most auspicious tithis in the year — charity, prayers, and virtuous deeds performed today yield inexhaustible (Akshaya) merit.",
      te: "ఈ రోజు చేసే దానధర్మాలు, పూజలు, శుభకార్యాల ఫలితం అక్షయంగా (తరగకుండా) నిలుస్తుందని శాస్త్ర విశ్వాసం.",
      hi: "इस दिन किए गए दान, जप और शुभ कार्यों का फल अक्षय (कभी समाप्त न होने वाला) होता है।",
    },
    templeToVisit: {
      en: "Simhachalam (Chandanotsavam), Badrinath, Banke Bihari Vrindavan, or Lakshmi-Narayana temples.",
      te: "సింహాచలం (చందనోత్సవం), బదరీనాథ్ లేదా లక్ష్మీ నారాయణ ఆలయాలు.",
      hi: "बद्रीनाथ, बांके बिहारी वृंदावन या लक्ष्मी-नारायण मंदिर।",
    },
    whatToDo: {
      en: "Perform Vishnu-Lakshmi puja, donate water, food, umbrella, or footwear (jaladaan), and start positive habits.",
      te: "లక్ష్మీ నారాయణ పూజ చేసి, అన్నదానం, జలదానం, ఛత్రదానం వంటి పుణ్యకార్యాలు చేయండి.",
      hi: "लक्ष्मी-नारायण पूजन करें और जल, अन्न व वस्त्र का दान करें।",
    },
    mantra: "ॐ श्रीं ह्रीं श्रीं महालक्ष्म्यै नमः",
    href: "/temples",
    hrefLabel: { en: "Sacred Temples", te: "పవిత్ర ఆలయాలు", hi: "पवित्र मंदिर" },
  },
  "Ashadha|Shukla|Purnima": {
    id: "lunar-guru-purnima",
    priority: "festival",
    emoji: "📚",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Guru Purnima (Vyasa Purnima)", te: "గురు పూర్ణిమ (వ్యాస పౌర్ణమి)", hi: "गुरु पूर्णिमा (व्यास पूर्णिमा)" },
    whySpecial: {
      en: "Honors Maharishi Veda Vyasa and all spiritual teachers who remove ignorance and guide us toward truth.",
      te: "వేదవ్యాస మహర్షి జన్మదినం మరియు జ్ఞానాన్ని అందించే గురువులకు కృతజ్ఞత తెలిపే పవిత్ర దినం.",
      hi: "महर्षि वेद व्यास और समस्त आध्यात्मिक गुरुओं के पूजन का पावन पर्व।",
    },
    templeToVisit: {
      en: "Shirdi Sai Baba temple, Dakshinamurthy shrines, or your Guru's ashram/peetham.",
      te: "షిర్డీ సాయిబాబా, దక్షిణామూర్తి లేదా దత్తాత్రేయ ఆలయం / గురు పీఠం.",
      hi: "शिरडी साईं, दत्तात्रेय, दक्षिणामूर्ति मंदिर या गुरु आश्रम।",
    },
    whatToDo: {
      en: "Offer gratitude and flowers to your guru/teachers, chant Guru Stotram, and read a chapter of the Bhagavad Gita.",
      te: "గురువులకు నమస్కరించి గురు స్తోత్రం పఠించండి. భగవద్గీత అధ్యాయం చదవండి.",
      hi: "गुरुओं को नमन करें, गुरु स्तोत्र का पाठ करें और गीता पढ़ें।",
    },
    mantra: "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः",
    href: "/festivals/guru-purnima",
    hrefLabel: { en: "Guru Purnima Guide", te: "గురు పూర్ణిమ వివరాలు", hi: "गुरु पूर्णिमा विवरण" },
  },
  "Shravana|Shukla|Purnima": {
    id: "lunar-raksha-bandhan",
    priority: "festival",
    emoji: "🧵",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Raksha Bandhan / Shravana Purnima", te: "రక్షా బంధన్ (శ్రావణ పౌర్ణమి)", hi: "रक्षाबंधन (श्रावण पूर्णिमा)" },
    whySpecial: {
      en: "Celebrates the sacred bond of protection, love, and responsibility between siblings, and honors auspicious Shravana Purnima.",
      te: "అన్నదమ్ములు-అక్కాచెల్లెళ్ల మధ్య రక్షణ, ప్రేమ బంధానికి ప్రతీక అయిన రాఖీ పౌర్ణమి.",
      hi: "भाई-बहन के पवित्र स्नेह, विश्वास और रक्षा के बंधन का महापर्व।",
    },
    templeToVisit: {
      en: "Any Shiva, Vishnu, or Mahalakshmi temple for special Shravana Purnima darshan.",
      te: "శివాలయం, విష్ణు ఆలయం లేదా మహాలక్ష్మి ఆలయ దర్శనం.",
      hi: "शिव, विष्णु या महालक्ष्मी मंदिर के दर्शन।",
    },
    whatToDo: {
      en: "Tie rakhi with tilak and aarti, perform Satyanarayana puja, and pray for family harmony.",
      te: "తిలకం దిద్ది రాఖీ కట్టి, హారతి ఇచ్చి సత్యనారాయణ పూజ లేదా లక్ష్మీ పూజ చేయండి.",
      hi: "तिलक कर राखी बाँधें, आरती करें और सत्यनारायण कथा सुनें।",
    },
    mantra: "ॐ नमः शिवाय",
    href: "/festivals/raksha-bandhan",
    hrefLabel: { en: "Raksha Bandhan Guide", te: "రక్షా బంధన్ వివరాలు", hi: "रक्षाबंधन विवरण" },
  },
  "Shravana|Krishna|Ashtami": {
    id: "lunar-janmashtami",
    priority: "festival",
    emoji: "🦚",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Sri Krishna Janmashtami", te: "శ్రీ కృష్ణ జన్మాష్టమి", hi: "श्री कृष्ण जन्माष्टमी" },
    whySpecial: {
      en: "Celebrates the midnight divine birth of Lord Sri Krishna, teacher of the Bhagavad Gita and protector of Dharma.",
      te: "భగవద్గీతను అందించిన శ్రీ కృష్ణ భగవానుని దివ్య జన్మదినం.",
      hi: "गीता उपदेशक भगवान श्री कृष्ण के पावन प्राकट्य का महापर्व।",
    },
    templeToVisit: {
      en: "Mathura Janmabhoomi, Vrindavan Banke Bihari, Dwarka, Udupi, or ISKCON temples.",
      te: "మధుర, బృందావనం, ద్వారక, ఉడుపి లేదా ఇస్కాన్ శ్రీ కృష్ణ ఆలయం.",
      hi: "मथुरा, वृंदावन, द्वारका, उडुपी या इस्कॉन श्री कृष्ण मंदिर।",
    },
    whatToDo: {
      en: "Fast until midnight if able, decorate baby Krishna cradle, chant Hare Krishna / Bhagavad Gita, and offer butter & tulasi.",
      te: "ఉపవాసం ఉండి శ్రీ కృష్ణుని ఉయ్యాల అలంకరించి, వెన్న, తులసి నివేదించి భగవద్గీత పఠించండి.",
      hi: "व्रत रखें, लड्डू गोपाल का शृंगार करें, माखन-मिश्री भोग लगाएँ और मध्यरात्रि आरती करें।",
    },
    mantra: "हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे",
    href: "/festivals/krishna-janmashtami",
    hrefLabel: { en: "Janmashtami Guide", te: "జన్మాష్టమి వివరాలు", hi: "जन्माष्टमी विवरण" },
  },
  "Bhadrapada|Shukla|Chaturthi": {
    id: "lunar-ganesh-chaturthi",
    priority: "festival",
    emoji: "🐘",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Ganesh Chaturthi (Vinayaka Chavithi)", te: "వినాయక చవితి", hi: "गणेश चतुर्थी" },
    whySpecial: {
      en: "Celebrates the arrival of Lord Ganesha, remover of obstacles and bestower of wisdom and auspicious beginnings.",
      te: "విఘ్నాలను తొలగించి శుభాలను ప్రసాదించే శ్రీ మహాగణపతి జన్మదినం.",
      hi: "विघ्नहर्ता और बुद्धिदाता भगवान श्री गणेश के जन्मोत्सव का महापर्व।",
    },
    templeToVisit: {
      en: "Kanipakam, Siddhivinayak (Mumbai), Dagdusheth (Pune), or your local Ganesha temple.",
      te: "కాణిపాకం, సిద్ధివినాయక లేదా మీ దగ్గరలోని వినాయక ఆలయం.",
      hi: "सिद्धिविनायक मुंबई, दगडूशेठ पुणे, काणिपाकम या स्थानीय गणेश मंदिर।",
    },
    whatToDo: {
      en: "Install an eco-friendly clay idol, perform 21-patra puja with Durva grass, offer Modak/Undrallu, and read the Vinayaka Vratakatha.",
      te: "మట్టి వినాయకుడిని ప్రతిష్ఠించి గరిక, 21 పత్రాలతో పూజ చేసి ఉండ్రాళ్లు, మోదకాలు నివేదించండి.",
      hi: "मिट्टी की प्रतिमा स्थापित करें, दूर्वा और मोदक अर्पित कर गणेश आरती करें।",
    },
    mantra: "ॐ गं गणपतये नमः",
    href: "/festivals/ganesh-chaturthi",
    hrefLabel: { en: "Ganesh Chaturthi Guide", te: "వినాయక చవితి వివరాలు", hi: "गणेश चतुर्थी विवरण" },
  },
  "Ashwin|Shukla|Pratipada": {
    id: "lunar-navaratri-start",
    priority: "festival",
    emoji: "🌺",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Sharad Navaratri Begins (Kalasha Sthapana)", te: "శరన్నవరాత్రులు ప్రారంభం", hi: "शारदीय नवरात्रि आरंभ" },
    whySpecial: {
      en: "Nine sacred nights dedicated to Goddess Durga in her nine forms celebrating the victory of divine Shakti over negativity.",
      te: "దుర్గాదేవి నవరూపాలను ఆరాధించే తొమ్మిది పవిత్ర రాత్రులు ప్రారంభం.",
      hi: "माँ दुर्गा के नौ स्वरूपों की आराधना के नौ पावन दिवस का आरंभ।",
    },
    templeToVisit: {
      en: "Kanaka Durga (Vijayawada), Vaishno Devi, Chamundeshwari, or Shakti Peethas.",
      te: "కనకదుర్గమ్మ (విజయవాడ), వైష్ణో దేవి, చాముండేశ్వరి లేదా శక్తి పీఠాలు.",
      hi: "वैष्णो देवी, कनकदुर्गा, चामुंडेश्वरी या शक्ति पीठ।",
    },
    whatToDo: {
      en: "Perform Kalasha Sthapana, light an Akhanda Jyoti if possible, and chant Lalita Sahasranamam or Durga Saptashati.",
      te: "కలశ స్థాపన చేసి దీపం వెలిగించి లలితా సహస్రనామం లేదా దుర్గా సప్తశతి పఠించండి.",
      hi: "कलश स्थापना करें, दीप जलाएँ और दुर्गा सप्तशती / ललिता सहस्रनाम पढ़ें।",
    },
    mantra: "ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे",
    href: "/festivals/navaratri",
    hrefLabel: { en: "Navaratri Guide", te: "నవరాత్రి వివరాలు", hi: "नवरात्रि विवरण" },
  },
  "Ashwin|Shukla|Dashami": {
    id: "lunar-vijayadashami",
    priority: "festival",
    emoji: "🏹",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Vijayadashami (Dussehra)", te: "విజయదశమి (దసరా)", hi: "विजयादशमी (दशहरा)" },
    whySpecial: {
      en: "Celebrates Goddess Durga's victory over Mahishasura and Lord Rama's victory over Ravana — triumph of Dharma.",
      te: "దుర్గాదేవి మహిషాసురునిపై, శ్రీ రాముడు రావణునిపై విజయం సాధించిన ధర్మ విజయ దినం.",
      hi: "अधर्म पर धर्म की विजय — माँ दुर्गा और श्री राम की विजय का महापर्व।",
    },
    templeToVisit: {
      en: "Kanaka Durga (Vijayawada), Chamundeshwari (Mysuru), or any Devi / Rama temple.",
      te: "విజయవాడ కనకదుర్గ, మైసూరు చాముండేశ్వరి లేదా మీ దగ్గరలోని దేవి ఆలయం.",
      hi: "कनकदुर्गा, मैसूर चामुंडेश्वरी या स्थानीय दुर्गा/राम मंदिर।",
    },
    whatToDo: {
      en: "Perform Shami (Jammi) tree puja, Ayudha/Vidya puja, exchange Jammi leaves with elders, and start new learning.",
      te: "జమ్మి చెట్టు పూజ చేసి పెద్దలకు జమ్మి ఆకులు ఇచ్చి ఆశీర్వాదం పొందండి. అక్షరాభ్యాసానికి శుభం.",
      hi: "शमी वृक्ष पूजन करें, विद्या/शस्त्र पूजन करें और बड़ों का आशीर्वाद लें।",
    },
    mantra: "ॐ दुं दुर्गायै नमः",
    href: "/festivals/navaratri",
    hrefLabel: { en: "Navaratri & Dussehra", te: "దసరా వివరాలు", hi: "दशहरा विवरण" },
  },
  "Ashwin|Krishna|Amavasya": {
    id: "lunar-deepavali",
    priority: "festival",
    emoji: "🪔",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Deepavali (Festival of Lights)", te: "దీపావళి", hi: "दीपावली (दिवाली)" },
    whySpecial: {
      en: "Celebrates the triumph of light over darkness, knowledge over ignorance, and Lord Rama's return to Ayodhya with Lakshmi Puja.",
      te: "చీకటిపై వెలుగు విజయం, అజ్ఞానంపై జ్ఞాన విజయానికి ప్రతీక. లక్ష్మీ పూజతో శుభాలు పొందే మహాపండుగ.",
      hi: "अंधकार पर प्रकाश और असत्य पर सत्य की विजय एवं महालक्ष्मी पूजन का महापर्व।",
    },
    templeToVisit: {
      en: "Mahalakshmi temples (Kolhapur, Mumbai), Ayodhya, or your nearest Lakshmi-Ganesha temple.",
      te: "మహాలక్ష్మి ఆలయం, అయోధ్య లేదా మీ దగ్గరలోని లక్ష్మీ గణపతి ఆలయం.",
      hi: "महालक्ष्मी मंदिर, अयोध्या या स्थानीय गणेश-लक्ष्मी मंदिर।",
    },
    whatToDo: {
      en: "Clean and decorate home with rangoli and earthen diyas, perform evening Lakshmi-Ganesha puja, and share sweets.",
      te: "ఇంటిని ముగ్గులు, మట్టి దీపాలతో అలంకరించి సాయంత్రం లక్ష్మీ గణపతి పూజ చేయండి.",
      hi: "घर को रंगोली व दीपों से सजाएँ और संध्या समय लक्ष्मी-गणेश पूजन करें।",
    },
    mantra: "ॐ श्रीं महालक्ष्म्यै नमः",
    href: "/festivals/deepavali",
    hrefLabel: { en: "Read Deepavali Guide", te: "దీపావళి వివరాలు", hi: "दीपावली विवरण" },
  },
  "Kartika|Shukla|Purnima": {
    id: "lunar-kartika-purnima",
    priority: "festival",
    emoji: "🕯️",
    badge: { en: "Major Sacred Day", te: "పవిత్ర పర్వదినం", hi: "पावन पर्व" },
    title: { en: "Kartika Purnima (Dev Deepavali)", te: "కార్తీక పౌర్ణమి", hi: "कार्तिक पूर्णिमा (देव दीपावली)" },
    whySpecial: {
      en: "One of the holiest full-moon nights dedicated to Lord Shiva (Tripurari Purnima) and Lord Vishnu.",
      te: "శివకేశవులిద్దరికీ అత్యంత ప్రీతికరమైన కార్తీక పౌర్ణమి. దీపదానం కోటి పుణ్యఫలం.",
      hi: "भगवान शिव और विष्णु दोनों को समर्पित परम पुण्यकारी पूर्णिमा (देव दीपावली)।",
    },
    templeToVisit: {
      en: "Kashi Vishwanath ghats, Srisailam, Draksharamam, or any Shiva/Vishnu temple.",
      te: "కాశీ, శ్రీశైలం, ద్రాక్షారామం, పంచారామ క్షేత్రాలు లేదా మీ దగ్గరలోని శివాలయం.",
      hi: "काशी विश्वनाथ घाट, श्रीशैलम या समीपस्थ शिव/विष्णु मंदिर।",
    },
    whatToDo: {
      en: "Light 365 cotton wicks or earthen diyas (Jwala Thoranam), float a lamp in water, and recite Shiva/Vishnu prayers.",
      te: "365 ఒత్తులు / దీపాలు వెలిగించి, దీపదానం చేసి, జ్వాలాతోరణం దర్శించండి.",
      hi: "दीपदान करें, पवित्र स्नान करें और शिव-विष्णु की आराधना करें।",
    },
    mantra: "ॐ नमः शिवाय | ॐ नमो नारायणाय",
    href: "/culture/sacred-rivers",
    hrefLabel: { en: "Sacred Rivers", te: "పవిత్ర నదులు", hi: "पवित्र नदियाँ" },
  },
  "Margashirsha|Shukla|Ekadashi": {
    id: "lunar-vaikuntha-gita",
    priority: "festival",
    emoji: "📖",
    badge: { en: "Major Sacred Day", te: "మహా పర్వదినం", hi: "प्रमुख पर्व" },
    title: { en: "Vaikuntha Ekadashi / Gita Jayanti", te: "వైకుంఠ ఏకాదశి / గీతా జయంతి", hi: "मोक्षदा / वैकुंठ एकादशी एवं गीता जयंती" },
    whySpecial: {
      en: "The day Lord Krishna revealed the Bhagavad Gita and when the sacred Vaikuntha Dwara (North Gate) opens in Vishnu temples.",
      te: "శ్రీ మహావిష్ణువు వైకుంఠ ఉత్తర ద్వార దర్శనం ఇచ్చే పుణ్య దినం మరియు భగవద్గీత ఆవిర్భవించిన రోజు.",
      hi: "भगवान श्री कृष्ण द्वारा भगवद्गीता का उपदेश देने और वैकुंठ द्वार दर्शन का पावन दिन।",
    },
    templeToVisit: {
      en: "Srirangam, Tirumala, Yadadri, Bhadrachalam, or any Vishnu temple for Uttara Dwara darshan.",
      te: "తిరుమల, శ్రీరంగం, యాదాద్రి, భద్రాచలం లేదా విష్ణు ఆలయ ఉత్తర ద్వార దర్శనం.",
      hi: "तिरुमला, श्रीरंगम या समीपस्थ श्री विष्णु / कृष्ण मंदिर।",
    },
    whatToDo: {
      en: "Observe Ekadashi fast, have Uttara Dwara darshan, and read at least one chapter of the Bhagavad Gita.",
      te: "ఉపవాసం ఉండి ఉత్తర ద్వార దర్శనం చేసుకొని భగవద్గీత, విష్ణు సహస్రనామం పఠించండి.",
      hi: "एकादशी व्रत रखें, भगवद्गीता का पाठ करें और विष्णु स्मरण करें।",
    },
    mantra: "ॐ नमो भगवते वासुदेवाय",
    href: "/festivals/vaikunta-ekadashi",
    hrefLabel: { en: "Vaikuntha Ekadashi Guide", te: "వైకుంఠ ఏకాదశి వివరాలు", hi: "एकादशी विवरण" },
  },
  "Magha|Krishna|Chaturdashi": {
    id: "lunar-maha-shivaratri",
    priority: "festival",
    emoji: "🔱",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Maha Shivaratri", te: "మహా శివరాత్రి", hi: "महाशिवरात्रि" },
    whySpecial: {
      en: "The Great Night of Lord Shiva — marks the cosmic Tandava and Shiva-Parvati divine union; spiritually ideal for meditation and awakening.",
      te: "పరమశివుని మహా రాత్రి — జాగరణ, లింగోద్భవ కాల అభిషేకం ద్వారా మోక్షప్రదమైన పుణ్యఫలం లభిస్తుంది.",
      hi: "भगवान शिव और माँ पार्वती के दिव्य मिलन एवं साधना-जागरण की महान रात्रि।",
    },
    templeToVisit: {
      en: "Any of the 12 Jyotirlingas (Srisailam, Kashi, Somnath), Pancha Bhoota Sthalams, or your local Shiva temple.",
      te: "శ్రీశైలం, కాశీ, సోమనాథ్ వంటి 12 జ్యోతిర్లింగాలు లేదా మీ దగ్గరలోని శివాలయం.",
      hi: "12 ज्योतिर्लिंग (काशी, श्रीशैलम, सोमनाथ आदि) या स्थानीय शिव मंदिर।",
    },
    whatToDo: {
      en: "Fast, perform Abhishekam with water/milk/bilva leaves, chant Om Namah Shivaya, and observe night vigil (Jagaran).",
      te: "ఉపవాసం ఉండి బిల్వ పత్రాలు, పాలు/నీటితో అభిషేకం చేసి 'ఓం నమః శివాయ' జపిస్తూ జాగరణ చేయండి.",
      hi: "व्रत रखें, बेलपत्र व जल से रुद्राभिषेक करें और रात्रि जागरण में शिव नाम जपें।",
    },
    mantra: "ॐ नमः शिवाय",
    href: "/festivals/maha-shivaratri",
    hrefLabel: { en: "Maha Shivaratri Guide", te: "శివరాత్రి వివరాలు", hi: "शिवरात्रि विवरण" },
  },
  "Phalguna|Shukla|Purnima": {
    id: "lunar-holi",
    priority: "festival",
    emoji: "🎨",
    badge: { en: "Major Festival", te: "మహా పండుగ", hi: "प्रमुख पर्व" },
    title: { en: "Holi / Holika Dahan", te: "హోలీ (కామ దహనం / రంగుల పండుగ)", hi: "होली / होलिका दहन" },
    whySpecial: {
      en: "Celebrates Prahlada's unwavering devotion, the victory of good over evil, and the joyous arrival of spring.",
      te: "చెడుపై మంచి విజయం, ప్రహ్లాదుని భక్తికి మరియు వసంత ఋతువు ఆగమనానికి ప్రతీక.",
      hi: "भक्त प्रह्लाद की भक्ति और बुराई पर अच्छाई की विजय एवं वसंतोत्सव।",
    },
    templeToVisit: {
      en: "Banke Bihari Vrindavan, Barsana, Dwarkadhish, or any Radha-Krishna temple.",
      te: "బృందావనం, బర్సానా, ద్వారక లేదా రాధాకృష్ణ ఆలయాలు.",
      hi: "वृंदावन, बरसाना, मथुरा या राधा-कृष्ण मंदिर।",
    },
    whatToDo: {
      en: "Offer prayers around Holika fire, apply natural gulal colors respectfully, and offer sweets to Radha-Krishna.",
      te: "హోళికా దహనంలో ప్రార్థించి, సహజ రంగులతో పండుగ జరుపుకొని రాధాకృష్ణులకు నైవేద్యం సమర్పించండి.",
      hi: "होलिका पूजन करें, प्राकृतिक रंगों से प्रेमपूर्वक होली खेलें और प्रभु को भोग लगाएँ।",
    },
    mantra: "हरे कृष्ण हरे कृष्ण",
    href: "/festivals/holi",
    hrefLabel: { en: "Read Holi Guide", te: "హోలీ వివరాలు", hi: "होली विवरण" },
  },
  "Magha|Shukla|Panchami": {
    id: "lunar-vasant-panchami",
    priority: "festival",
    emoji: "🪕",
    badge: { en: "Sacred Festival", te: "పవిత్ర పండుగ", hi: "पवित्र पर्व" },
    title: { en: "Vasant Panchami (Saraswati Puja)", te: "వసంత పంచమి (శ్రీ పంచమి)", hi: "वसंत पंचमी (सरस्वती पूजा)" },
    whySpecial: {
      en: "Dedicated to Goddess Saraswati, bestower of wisdom, music, and learning; highly auspicious for Aksharabhyasam.",
      te: "విద్యాదేవత సరస్వతీ దేవికి ప్రీతికరమైన దినం. పిల్లల అక్షరాభ్యాసానికి అత్యంత శుభకరం.",
      hi: "विद्या, कला और संगीत की देवी माँ सरस्वती के पूजन का शुभ दिन।",
    },
    templeToVisit: {
      en: "Basara Gnana Saraswati, Wargal, Sringeri Sharada Peetham, or Saraswati temples.",
      te: "బాసర జ్ఞాన సరస్వతి, వర్గల్, శృంగేరి శారదా పీఠం లేదా సరస్వతీ ఆలయాలు.",
      hi: "बासर ज्ञान सरस्वती, शृंगेरी शारदा पीठ या सरस्वती मंदिर।",
    },
    whatToDo: {
      en: "Wear yellow attire, place books/instruments near Saraswati, offer yellow flowers and kesar sweets.",
      te: "పసుపు వస్త్రాలు ధరించి పుస్తకాలు, వాద్యాలను సరస్వతి దగ్గర ఉంచి పసుపు పూలతో పూజించండి.",
      hi: "पीले वस्त्र पहनें, पुस्तकों का पूजन करें और माँ सरस्वती को पीले फूल अर्पित करें।",
    },
    mantra: "ॐ ऐं सरस्वत्यै नमः",
    href: "/gods/saraswati",
    hrefLabel: { en: "Saraswati Guide", te: "సరస్వతి వివరాలు", hi: "सरस्वती विवरण" },
  },
  "Magha|Shukla|Saptami": {
    id: "lunar-ratha-saptami",
    priority: "festival",
    emoji: "☀️",
    badge: { en: "Sacred Festival", te: "పవిత్ర పండుగ", hi: "पावन पर्व" },
    title: { en: "Ratha Saptami (Surya Jayanti)", te: "రథ సప్తమి (సూర్య జయంతి)", hi: "रथ सप्तमी (सूर्य जयंती)" },
    whySpecial: {
      en: "Celebrates Lord Surya turning his seven-horse chariot northward — believed to grant health, vitality, and inner radiance.",
      te: "సూర్యభగవానుని రథం ఉత్తర దిశగా పయనించే ఆరోగ్యప్రదమైన పవిత్ర దినం.",
      hi: "भगवान सूर्य देव की आराधना और आरोग्य-तेज प्राप्ति का पावन पर्व।",
    },
    templeToVisit: {
      en: "Arasavalli Surya Temple, Konark, Tirumala (Ratha Saptami utsavams), or Surya shrines.",
      te: "అరసవల్లి సూర్యనారాయణ ఆలయం, తిరుమల లేదా కోణార్క్ సూర్య ఆలయం.",
      hi: "अरसवल्ली, कोणार्क या समीप के सूर्य मंदिर।",
    },
    whatToDo: {
      en: "Bathe at sunrise placing Jilledu (arka) leaves on head/shoulders, offer red flowers and Pongal to Surya, chant Aditya Hridayam.",
      te: "సూర్యోదయ సమయంలో జిల్లేడు ఆకులు తలపై ఉంచుకుని స్నానం చేసి, ఆదిత్య హృదయం పఠించి పొంగలి నివేదించండి.",
      hi: "सूर्योदय पर अर्क पत्र से स्नान करें, अर्घ्य दें और आदित्य हृदय स्तोत्र का पाठ करें।",
    },
    mantra: "ॐ सूर्याय नमः",
    href: "/panchangam",
    hrefLabel: { en: "View Panchangam", te: "పంచాంగం చూడండి", hi: "पंचांग देखें" },
  },
};

/* -------------------------------------------------------------------------- */
/* Recurring Monthly Tithi Specialties                                        */
/* -------------------------------------------------------------------------- */

function getRecurringTithiSpecial(tithiName: string, paksha: "Shukla" | "Krishna"): DailySpecial | null {
  if (tithiName === "Ekadashi") {
    return {
      id: `tithi-ekadashi-${paksha}`,
      priority: "tithi",
      emoji: "🔵",
      badge: { en: "Sacred Vratam", te: "ఏకాదశి వ్రతం", hi: "एकादशी व्रत" },
      title: {
        en: `${paksha} Paksha Ekadashi`,
        te: `${paksha === "Shukla" ? "శుక్ల" : "కృష్ణ"} పక్ష ఏకాదశి`,
        hi: `${paksha === "Shukla" ? "शुक्ल" : "कृष्ण"} पक्ष एकादशी`,
      },
      whySpecial: {
        en: "Ekadashi is deeply sacred to Lord Vishnu — purifies mind and body, cultivates self-control, and brings spiritual peace.",
        te: "శ్రీ మహావిష్ణువుకు అత్యంత ప్రీతికరమైన తిథి. ఉపవాసం, నామస్మరణ ద్వారా మనశ్శుద్ధి, పుణ్యఫలం లభిస్తాయి.",
        hi: "भगवान श्री विष्णु को समर्पित परम पुण्यकारी तिथि — मन और शरीर की शुद्धि के लिए उत्तम।",
      },
      templeToVisit: {
        en: "Tirumala Sri Venkateswara, Srirangam, Yadadri, or your nearest Vishnu / Krishna temple.",
        te: "తిరుమల శ్రీ వేంకటేశ్వర, శ్రీరంగం, యాదాద్రి లేదా మీ దగ్గరలోని విష్ణు / కృష్ణ ఆలయం.",
        hi: "तिरुमला, श्रीरंगम या समीपस्थ श्री विष्णु / कृष्ण मंदिर।",
      },
      whatToDo: {
        en: "Avoid rice, observe fast or sattvik fruit diet, chant Vishnu Sahasranamam, offer Tulasi leaves, and light a ghee lamp.",
        te: "అన్నం మాని ఉపవాసం లేదా ఫలాహారం చేసి, విష్ణు సహస్రనామం పఠించి తులసి దళాలతో పూజించండి.",
        hi: "अन्न का त्याग कर व्रत रखें, तुलसी अर्पित करें और विष्णु सहस्रनाम पढ़ें।",
      },
      mantra: "ॐ नमो भगवते वासुदेवाय",
      href: "/festivals/vaikunta-ekadashi",
      hrefLabel: { en: "Ekadashi Details", te: "ఏకాదశి వివరాలు", hi: "एकादशी विवरण" },
    };
  }

  if (tithiName === "Purnima") {
    return {
      id: "tithi-purnima",
      priority: "tithi",
      emoji: "🌕",
      badge: { en: "Full Moon Sacred Day", te: "పౌర్ణమి విశేషం", hi: "पूर्णिमा विशेष" },
      title: { en: "Purnima (Full Moon Day)", te: "పౌర్ణమి", hi: "पूर्णिमा" },
      whySpecial: {
        en: "Full lunar energy enhances clarity, devotion, and serenity — auspicious for Satyanarayana Vratam and Lakshmi-Narayana worship.",
        te: "సంపూర్ణ చంద్రుని శక్తితో మనస్సు ప్రశాంతంగా ఉండే శుభదినం. సత్యనారాయణ వ్రతానికి అత్యంత శ్రేష్ఠం.",
        hi: "सत्यनारायण व्रत, माँ लक्ष्मी पूजन और ध्यान के लिए अत्यंत शुभ पूर्णिमा।",
      },
      templeToVisit: {
        en: "Any Sri Satyanarayana (Annavaram), Mahalakshmi, or Shiva temple (Giri Pradakshina).",
        te: "అన్నవరం శ్రీ సత్యనారాయణ, మహాలక్ష్మి లేదా గిరి ప్రదక్షిణ జరిగే శివాలయం.",
        hi: "अन्नवरम सत्यनारायण, महालक्ष्मी या समीप के शिव मंदिर।",
      },
      whatToDo: {
        en: "Perform Satyanarayana puja, offer kheer/payasam, donate food, and meditate under the moonlight.",
        te: "సత్యనారాయణ పూజ చేసి పాయసం నివేదించి అన్నదానం చేయండి. చంద్రదర్శనంతో ధ్యానం చేయండి.",
        hi: "सत्यनारायण कथा करें, खीर का भोग लगाएँ और चंद्रमा के दर्शन कर दान करें।",
      },
      mantra: "ॐ श्री सत्यनारायणाय नमः",
      href: "/panchangam",
      hrefLabel: { en: "Today's Panchangam", te: "నేటి పంచాంగం", hi: "आज का पंचांग" },
    };
  }

  if (tithiName === "Amavasya") {
    return {
      id: "tithi-amavasya",
      priority: "tithi",
      emoji: "🌑",
      badge: { en: "New Moon Day", te: "అమావాస్య విశేషం", hi: "अमावस्या विशेष" },
      title: { en: "Amavasya (Pitru & Reflection Day)", te: "అమావాస్య", hi: "अमावस्या" },
      whySpecial: {
        en: "Sacred for remembering ancestors (Pitru Tarpanam), inner quietude, and seeking protection from Lord Shiva and Shani.",
        te: "పితృదేవతలను స్మరించి తర్పణాలు విడిచేందుకు, ఆత్మశోధన మరియు శివారాధనకు ముఖ్యమైన తిథి.",
        hi: "पितृ स्मरण, तर्पण, दान और भगवान शिव की आराधना का महत्वपूर्ण दिन।",
      },
      templeToVisit: {
        en: "Sacred river ghats (Kashi, Godavari, Rameswaram), Shiva temples, or Peepal tree shrines.",
        te: "రామేశ్వరం, గోదావరి/గంగ నదీ తీరాలు, శివాలయం లేదా రావిచెట్టు ప్రదక్షిణ.",
        hi: "रामेश्वरम, पवित्र नदी घाट, शिव मंदिर या पीपल वृक्ष।",
      },
      whatToDo: {
        en: "Offer water/sesame remembrance to ancestors, light a sesame-oil lamp in the evening, feed birds/cows, and donate food.",
        te: "పితృదేవతలకు నువ్వులతో తర్పణం, సాయంత్రం నువ్వుల నూనె దీపం వెలిగించి అన్నదానం చేయండి.",
        hi: "पितरों का स्मरण करें, संध्या को तिल के तेल का दीप जलाएँ और दान करें।",
      },
      mantra: "ॐ पितृभ्यः स्वधायिभ्यः स्वधा नमः",
      href: "/culture/sacred-rivers",
      hrefLabel: { en: "Sacred Rivers", te: "పవిత్ర నదులు", hi: "पवित्र नदियाँ" },
    };
  }

  if (tithiName === "Trayodashi") {
    return {
      id: `tithi-pradosham-${paksha}`,
      priority: "tithi",
      emoji: "🔱",
      badge: { en: "Pradosham Vratam", te: "ప్రదోష కాలం", hi: "प्रदोष व्रत" },
      title: {
        en: `${paksha} Pradosham (Trayodashi)`,
        te: `${paksha === "Shukla" ? "శుక్ల" : "కృష్ణ"} ప్రదోషం (త్రయోదశి)`,
        hi: `${paksha === "Shukla" ? "शुक्ल" : "कृष्ण"} प्रदोष व्रत (त्रयोदशी)`,
      },
      whySpecial: {
        en: "Pradosha twilight (around sunset) is the supreme time to worship Lord Shiva and Nandi for peace and removal of karma.",
        te: "సూర్యాస్తమయ సమయంలోని ప్రదోష కాలంలో శివపార్వతులను, నందీశ్వరుని పూజిస్తే కష్టాలు తొలగి శాంతి లభిస్తుంది.",
        hi: "सूर्यास्त के समय प्रदोष काल में शिव-पार्वती और नंदी पूजन से विशेष कृपा मिलती है।",
      },
      templeToVisit: {
        en: "Any Shiva temple / Jyotirlinga (especially Srisailam, Srikalahasti, Kashi) at dusk.",
        te: "శ్రీశైలం, శ్రీకాళహస్తి లేదా మీ దగ్గరలోని శివాలయంలో సాయంత్రం దర్శనం.",
        hi: "समीपस्थ शिव मंदिर या ज्योतिर्लिंग में संध्या दर्शन।",
      },
      whatToDo: {
        en: "Visit Shiva temple during sunset, offer Bilva leaves, milk/water, and chant Om Namah Shivaya or Lingashtakam.",
        te: "సాయంత్రం శివాలయానికి వెళ్లి బిల్వ పత్రాలు, పాలు/నీటితో అభిషేకం చేసి లింగాష్టకం పఠించండి.",
        hi: "संध्या समय शिवलिंग पर जल व बेलपत्र अर्पित करें और 'ॐ नमः शिवाय' जपें।",
      },
      mantra: "ॐ नमः शिवाय",
      href: "/culture/jyotirlingas",
      hrefLabel: { en: "12 Jyotirlingas", te: "12 జ్యోతిర్లింగాలు", hi: "12 ज्योतिर्लिंग" },
    };
  }

  if (tithiName === "Chaturthi") {
    const isSankashti = paksha === "Krishna";
    return {
      id: `tithi-chaturthi-${paksha}`,
      priority: "tithi",
      emoji: "🐘",
      badge: { en: isSankashti ? "Sankashti Vratam" : "Ganesha Tithi", te: isSankashti ? "సంకటహర చతుర్థి" : "వినాయక చతుర్థి", hi: isSankashti ? "संकष्टी चतुर्थी" : "विनायक चतुर्थी" },
      title: {
        en: isSankashti ? "Sankashti Chaturthi" : "Vinayaka Chaturthi",
        te: isSankashti ? "సంకటహర చతుర్థి" : "వినాయక చతుర్థి",
        hi: isSankashti ? "संकष्टी चतुर्थी" : "विनायक चतुर्थी",
      },
      whySpecial: {
        en: "Chaturthi belongs to Lord Ganesha — removes obstacles, calms worries, and grants clarity for new plans.",
        te: "శ్రీ వినాయకునికి ప్రీతికరమైన చతుర్థి తిథి. అడ్డంకులు తొలగి కార్యసిద్ధి, జ్ఞానం లభిస్తాయి.",
        hi: "भगवान गणेश को समर्पित तिथि — विघ्न नाश और शुभ आरंभ के लिए उत्तम।",
      },
      templeToVisit: {
        en: "Kanipakam, Siddhivinayak, or your nearest Lord Ganesha temple.",
        te: "కాణిపాకం, సిద్ధివినాయక లేదా మీ దగ్గరలోని వినాయక ఆలయం.",
        hi: "सिद्धिविनायक, काणिपाकम या समीप के गणेश मंदिर।",
      },
      whatToDo: {
        en: "Offer Durva grass (garika), red flowers, and jaggery/modak; recite Sankata Nashana Ganesha Stotram.",
        te: "గరిక, ఎర్ర పూలు, బెల్లం/ఉండ్రాళ్లు సమర్పించి సంకటనాశన గణేశ స్తోత్రం పఠించండి.",
        hi: "दूर्वा, लाल पुष्प व मोदक अर्पित कर गणेश स्तोत्र का पाठ करें।",
      },
      mantra: "ॐ गं गणपतये नमः",
      href: "/gods/ganesha",
      hrefLabel: { en: "Lord Ganesha Guide", te: "వినాయకుని వివరాలు", hi: "श्री गणेश विवरण" },
    };
  }

  if (tithiName === "Chaturdashi" && paksha === "Krishna") {
    return {
      id: "tithi-masik-shivaratri",
      priority: "tithi",
      emoji: "🕉️",
      badge: { en: "Monthly Shivaratri", te: "మాస శివరాత్రి", hi: "मासिक शिवरात्रि" },
      title: { en: "Masik Shivaratri", te: "మాస శివరాత్రి", hi: "मासिक शिवरात्रि" },
      whySpecial: {
        en: "Monthly sacred night of Lord Shiva ideal for meditation, forgiveness, and deep inner stillness.",
        te: "ప్రతి నెల వచ్చే మాస శివరాత్రి — శివ ధ్యానం, అభిషేకం ద్వారా పాపాలు, ఆందోళనలు తొలగుతాయి.",
        hi: "प्रत्येक माह आने वाली शिवरात्रि — शिव आराधना और ध्यान के लिए श्रेष्ठ।",
      },
      templeToVisit: {
        en: "Any Shiva temple / Jyotirlinga for evening Abhishekam.",
        te: "మీ దగ్గరలోని శివాలయంలో సాయంత్రం అభిషేకం.",
        hi: "समीपस्थ शिव मंदिर में संध्या दर्शन।",
      },
      whatToDo: {
        en: "Offer Bilva leaves and water to Shiva Lingam, light a ghee lamp, and chant Om Namah Shivaya 108 times.",
        te: "శివలింగానికి బిల్వ పత్రాలు, నీటితో అభిషేకం చేసి 108 సార్లు ఓం నమః శివాయ జపించండి.",
        hi: "शिवलिंग पर जल व बेलपत्र चढ़ाएँ और 108 बार महामंत्र जपें।",
      },
      mantra: "ॐ नमः शिवाय",
      href: "/gods/shiva",
      hrefLabel: { en: "Lord Shiva Guide", te: "శివుని వివరాలు", hi: "भगवान शिव विवरण" },
    };
  }

  if ((tithiName === "Ashtami" || tithiName === "Navami") && paksha === "Shukla") {
    return {
      id: `tithi-devi-${tithiName}`,
      priority: "tithi",
      emoji: "🌺",
      badge: { en: "Devi Worship Tithi", te: "దేవీ ఆరాధన", hi: "देवी आराधना" },
      title: {
        en: `Shukla ${tithiName} (Durga / Shakti Day)`,
        te: `శుక్ల ${tithiName === "Ashtami" ? "అష్టమి" : "నవమి"} (దుర్గా ఆరాధన)`,
        hi: `शुक्ल ${tithiName === "Ashtami" ? "अष्टमी" : "नवमी"} (दुर्गा आराधना)`,
      },
      whySpecial: {
        en: "Auspicious for invoking Goddess Durga's courage, protection, and blessings over the household.",
        te: "అమ్మవారి రక్షణ, ధైర్యం, శుభాల కోసం దుర్గా ఆరాధనకు శ్రేష్ఠమైన తిథి.",
        hi: "माँ दुर्गा की कृपा, साहस और परिवार की रक्षा के लिए शुभ तिथि।",
      },
      templeToVisit: {
        en: "Kanaka Durga, Chamundeshwari, or any Shakti Peetha / Devi temple.",
        te: "కనకదుర్గ, చాముండేశ్వరి లేదా మీ దగ్గరలోని అమ్మవారి ఆలయం.",
        hi: "समीपस्थ दुर्गा मंदिर या शक्ति पीठ।",
      },
      whatToDo: {
        en: "Light a ghee lamp, offer kumkum and red hibiscus/flowers, and recite Lalita Sahasranamam or Durga Chalisa.",
        te: "కుంకుమ, ఎర్ర పూలు సమర్పించి దీపం వెలిగించి లలితా సహస్రనామం లేదా దుర్గా చాలీసా పఠించండి.",
        hi: "कुमकुम व लाल फूल अर्पित कर दुर्गा चालीसा का पाठ करें।",
      },
      mantra: "ॐ दुं दुर्गायै नमः",
      href: "/culture/shakti-peethas",
      hrefLabel: { en: "51 Shakti Peethas", te: "51 శక్తి పీఠాలు", hi: "51 शक्ति पीठ" },
    };
  }

  if (tithiName === "Shashthi" && paksha === "Shukla") {
    return {
      id: "tithi-shashthi",
      priority: "tithi",
      emoji: "🦚",
      badge: { en: "Subrahmanya Tithi", te: "సుబ్రహ్మణ్య షష్ఠి", hi: "षष्ठी विशेष" },
      title: { en: "Shukla Shashthi (Kartikeya Day)", te: "శుక్ల షష్ఠి (సుబ్రహ్మణ్య స్వామి)", hi: "शुक्ल षष्ठी (कार्तिकेय पूजन)" },
      whySpecial: {
        en: "Dedicated to Lord Subrahmanya (Murugan/Kartikeya), commander of dharma, bestowing courage and victory.",
        te: "శ్రీ సుబ్రహ్మణ్య స్వామికి ప్రీతికరమైన తిథి. ధైర్యం, కార్యసిద్ధి, ఆరోగ్యం లభిస్తాయి.",
        hi: "भगवान कार्तिकेय / सुब्रह्मण्य स्वामी की कृपा और साहस के लिए उत्तम।",
      },
      templeToVisit: {
        en: "Mopidevi, Kukke Subramanya, Palani, or local Subrahmanya/Shiva temples.",
        te: "మోపిదేవి, కుక్కే సుబ్రహ్మణ్య, పళని లేదా మీ దగ్గరలోని సుబ్రహ్మణ్య ఆలయం.",
        hi: "पलानी, कुक्के सुब्रह्मण्य या स्थानीय कार्तिकेय/शिव मंदिर।",
      },
      whatToDo: {
        en: "Offer red flowers, milk abhishekam, and chant Subrahmanya Bhujangam or Om Sharavana Bhava.",
        te: "ఎర్ర పూలు, పాలతో పూజించి 'ఓం శరవణ భవ' జపించండి.",
        hi: "लाल पुष्प अर्पित करें और 'ॐ शरवण भव' मंत्र का जप करें।",
      },
      mantra: "ॐ शरवण भव",
      href: "/temples",
      hrefLabel: { en: "Explore Temples", te: "ఆలయాలు చూడండి", hi: "मंदिर देखें" },
    };
  }

  return null;
}

/* -------------------------------------------------------------------------- */
/* Weekday (Vara) Specialties — always ensures rich daily guidance            */
/* -------------------------------------------------------------------------- */

const VARA_SPECIALS: Record<number, DailySpecial> = {
  0: {
    id: "vara-sunday",
    priority: "vara",
    emoji: "☀️",
    badge: { en: "Sunday Special", te: "ఆదివారం విశేషం", hi: "रविवार विशेष" },
    title: { en: "Ravivara — Surya Bhagavan Day", te: "రవివారం — సూర్య భగవానుని దినం", hi: "रविवार — सूर्य देव दिवस" },
    whySpecial: {
      en: "Ruled by Surya (the Sun), bestower of health, vitality, confidence, and inner clarity.",
      te: "ఆరోగ్యం, తేజస్సు, ఆత్మవిశ్వాసాన్ని ప్రసాదించే సూర్యనారాయణ స్వామికి ప్రీతికరమైన దినం.",
      hi: "आरोग्य, तेज और आत्मविश्वास के दाता भगवान सूर्य देव का पावन दिन।",
    },
    templeToVisit: {
      en: "Arasavalli, Konark, Modhera Surya temples, or your nearest Surya / Shiva shrine.",
      te: "అరసవల్లి సూర్యనారాయణ స్వామి, కోణార్క్ లేదా దగ్గరలోని శివ/సూర్య ఆలయం.",
      hi: "अरसवल्ली, कोणार्क या स्थानीय सूर्य / शिव मंदिर।",
    },
    whatToDo: {
      en: "Offer copper-vessel water (Arghya) to rising Sun, chant Aditya Hridayam, and help elders.",
      te: "సూర్యోదయంలో రాగి చెంబుతో అర్ఘ్యం సమర్పించి ఆదిత్య హృదయం పఠించండి.",
      hi: "तांबे के लोटे से सूर्य को अर्घ्य दें और आदित्य हृदय स्तोत्र पढ़ें।",
    },
    mantra: "ॐ सूर्याय नमः",
    href: "/panchangam",
    hrefLabel: { en: "Today's Timings", te: "నేటి సమయాలు", hi: "आज के मुहूर्त" },
  },
  1: {
    id: "vara-monday",
    priority: "vara",
    emoji: "🔱",
    badge: { en: "Monday Special", te: "సోమవారం విశేషం", hi: "सोमवार विशेष" },
    title: { en: "Somavara — Lord Shiva Day", te: "సోమవారం — పరమశివుని దినం", hi: "सोमवार — भगवान शिव दिवस" },
    whySpecial: {
      en: "Sacred to Lord Shiva and the Moon (Soma) — brings peace of mind, harmony, and spiritual calm.",
      te: "మనశ్శాంతి, ఆరోగ్యం, శుభాలను ప్రసాదించే పరమశివునికి అత్యంత ప్రీతికరమైన సోమవారం.",
      hi: "मन की शांति और कृपा के दाता भगवान शिव एवं चंद्रमा का पावन दिन।",
    },
    templeToVisit: {
      en: "Srisailam, Kashi Vishwanath, Srikalahasti, or your local Shiva temple.",
      te: "శ్రీశైలం, కాశీ విశ్వనాథ్, శ్రీకాళహస్తి లేదా మీ దగ్గరలోని శివాలయం.",
      hi: "श्रीशैलम, काशी विश्वनाथ या स्थानीय शिव मंदिर।",
    },
    whatToDo: {
      en: "Offer water/milk and Bilva leaves to Shiva Lingam; chant Om Namah Shivaya 108 times.",
      te: "శివలింగానికి జలం, పాలు, బిల్వ పత్రాలు సమర్పించి 108 సార్లు ఓం నమః శివాయ జపించండి.",
      hi: "शिवलिंग पर जल, दूध व बेलपत्र चढ़ाकर 'ॐ नमः शिवाय' जपें।",
    },
    mantra: "ॐ नमः शिवाय",
    href: "/culture/jyotirlingas",
    hrefLabel: { en: "12 Jyotirlingas", te: "12 జ్యోతిర్లింగాలు", hi: "12 ज्योतिर्लिंग" },
  },
  2: {
    id: "vara-tuesday",
    priority: "vara",
    emoji: "🙏",
    badge: { en: "Tuesday Special", te: "మంగళవారం విశేషం", hi: "मंगलवार विशेष" },
    title: { en: "Mangalavara — Hanuman, Durga & Subrahmanya Day", te: "మంగళవారం — హనుమాన్ / దుర్గా / సుబ్రహ్మణ్య దినం", hi: "मंगलवार — हनुमान एवं दुर्गा दिवस" },
    whySpecial: {
      en: "Awakens courage, strength, protection from negativity, and removes delays or obstacles.",
      te: "ధైర్యం, రక్షణ, ఆటంకాల నివారణ కోసం ఆంజనేయ, దుర్గా, సుబ్రహ్మణ్య ఆరాధనకు శుభదినం.",
      hi: "साहस, शक्ति और विघ्न-निवारण के लिए हनुमान जी व माँ दुर्गा का पावन दिन।",
    },
    templeToVisit: {
      en: "Kondagattu, Karmanghat, Kanaka Durga, Mopidevi, or local Hanuman/Durga temple.",
      te: "కొండగట్టు, కర్మన్‌ఘాట్, కనకదుర్గ లేదా మీ దగ్గరలోని ఆంజనేయ/అమ్మవారి ఆలయం.",
      hi: "संकट मोचन, स्थानीय हनुमान या दुर्गा मंदिर।",
    },
    whatToDo: {
      en: "Recite Hanuman Chalisa, offer red flowers or kumkum, and light a sesame-oil lamp.",
      te: "హనుమాన్ చాలీసా పఠించి ఎర్ర పూలు, కుంకుమ సమర్పించి దీపం వెలిగించండి.",
      hi: "हनुमान चालीसा पाठ करें, लाल फूल अर्पित करें और दीप जलाएँ।",
    },
    mantra: "ॐ श्री हनुमते नमः",
    href: "/gods/hanuman",
    hrefLabel: { en: "Hanuman Guide", te: "హనుమాన్ వివరాలు", hi: "हनुमान विवरण" },
  },
  3: {
    id: "vara-wednesday",
    priority: "vara",
    emoji: "🐘",
    badge: { en: "Wednesday Special", te: "బుధవారం విశేషం", hi: "बुधवार विशेष" },
    title: { en: "Budhavara — Ganesha & Vishnu Day", te: "బుధవారం — వినాయక / విష్ణు దినం", hi: "बुधवार — श्री गणेश एवं विष्णु दिवस" },
    whySpecial: {
      en: "Ruled by Budha (Mercury) — nurtures wisdom, speech clarity, education, and balanced decision-making.",
      te: "బుద్ధి, విద్య, వాక్శుద్ధి, వ్యాపార వృద్ధిని ప్రసాదించే వినాయక, విష్ణు ఆరాధనకు శ్రేష్ఠం.",
      hi: "बुद्धि, विद्या और विवेक की वृद्धि के लिए श्री गणेश व विष्णु पूजन का दिन।",
    },
    templeToVisit: {
      en: "Kanipakam, Siddhivinayak, or your nearest Ganesha / Vishnu temple.",
      te: "కాణిపాకం, సిద్ధివినాయక లేదా మీ దగ్గరలోని వినాయక / విష్ణు ఆలయం.",
      hi: "सिद्धिविनायक या स्थानीय गणेश / विष्णु मंदिर।",
    },
    whatToDo: {
      en: "Offer Durva grass (garika) to Ganesha, Tulasi to Vishnu, and recite Vishnu Sahasranamam or Ganesha Stotram.",
      te: "వినాయకునికి గరిక, విష్ణువుకు తులసి సమర్పించి విష్ణు సహస్రనామం పఠించండి.",
      hi: "गणेश जी को दूर्वा व विष्णु जी को तुलसी अर्पित कर स्तोत्र पढ़ें।",
    },
    mantra: "ॐ गं गणपतये नमः",
    href: "/gods/ganesha",
    hrefLabel: { en: "Ganesha Guide", te: "వినాయకుని వివరాలు", hi: "गणेश विवरण" },
  },
  4: {
    id: "vara-thursday",
    priority: "vara",
    emoji: "🌟",
    badge: { en: "Thursday Special", te: "గురువారం విశేషం", hi: "गुरुवार विशेष" },
    title: { en: "Guruvara — Guru, Dakshinamurthy & Sai Baba Day", te: "గురువారం — గురు / దక్షిణామూర్తి / సాయిబాబా దినం", hi: "गुरुवार — गुरु, विष्णु एवं साईं दिवस" },
    whySpecial: {
      en: "Ruled by Brihaspati (Jupiter) — deepens spiritual knowledge, brings grace of gurus, and invites prosperity.",
      te: "గురు అనుగ్రహం, జ్ఞానం, కుటుంబ సౌఖ్యం కోసం దక్షిణామూర్తి, దత్తాత్రేయ, సాయిబాబా పూజకు ఉత్తమం.",
      hi: "गुरु कृपा, ज्ञान और समृद्धि के लिए श्री विष्णु, बृहस्पति व साईं पूजन का शुभ दिन।",
    },
    templeToVisit: {
      en: "Shirdi Sai Baba, Dakshinamurthy, Pithapuram Dattatreya, or Vishnu temples.",
      te: "షిర్డీ సాయిబాబా, దక్షిణామూర్తి, పిఠాపురం దత్తాత్రేయ లేదా విష్ణు ఆలయాలు.",
      hi: "शिरडी साईं, दत्तात्रेय या समीपस्थ श्री विष्णु मंदिर।",
    },
    whatToDo: {
      en: "Wear yellow if possible, offer yellow flowers/chana dal/bananas, and read one chapter of the Bhagavad Gita.",
      te: "పసుపు పూలు, శనగలు, అరటిపండ్లు సమర్పించి గురు స్తోత్రం లేదా భగవద్గీత పఠించండి.",
      hi: "पीले फूल, केला व चना दाल अर्पित करें और भगवद्गीता का पाठ करें।",
    },
    mantra: "ॐ बृं बृहस्पतये नमः",
    href: "/scriptures/bhagavad-gita",
    hrefLabel: { en: "Bhagavad Gita", te: "భగవద్గీత", hi: "भगवद्गीता" },
  },
  5: {
    id: "vara-friday",
    priority: "vara",
    emoji: "🌺",
    badge: { en: "Friday Special", te: "శుక్రవారం విశేషం", hi: "शुक्रवार विशेष" },
    title: { en: "Shukravara — Goddess Lakshmi & Devi Day", te: "శుక్రవారం — మహాలక్ష్మి / అమ్మవారి దినం", hi: "शुक्रवार — माँ लक्ष्मी एवं देवी दिवस" },
    whySpecial: {
      en: "Dedicated to Goddess Lakshmi, Lalita, and Shakti — invites auspiciousness, abundance, harmony, and peace at home.",
      te: "ఐశ్వర్యం, సౌభాగ్యం, శుభాలు ప్రసాదించే మహాలక్ష్మి, లలితా దేవి ఆరాధనకు అత్యంత పవిత్ర దినం.",
      hi: "सुख, सौभाग्य और समृद्धि की देवी माँ लक्ष्मी की आराधना का शुभ दिन।",
    },
    templeToVisit: {
      en: "Kanaka Durga, Padmavathi (Tiruchanur), Kolhapur Mahalakshmi, or any Devi temple.",
      te: "తిరుచానూరు పద్మావతి, విజయవాడ కనకదుర్గ, కొల్హాపూర్ మహాలక్ష్మి లేదా అమ్మవారి ఆలయం.",
      hi: "महालक्ष्मी, वैष्णो देवी या स्थानीय देवी मंदिर।",
    },
    whatToDo: {
      en: "Clean your home altar, light two ghee lamps, offer kumkum/lotus/sweets, and chant Lalita or Lakshmi Ashtottaram.",
      te: "ఇంట్లో దీపారాధన చేసి కుంకుమ, తామరపూలు, పాయసం నివేదించి లక్ష్మీ/లలితా సహస్రనామం పఠించండి.",
      hi: "घर में दीप जलाएँ, कुमकुम व पुष्प अर्पित करें और श्री सूक्त / लक्ष्मी स्तोत्र पढ़ें।",
    },
    mantra: "ॐ श्रीं महालक्ष्म्यै नमः",
    href: "/gods/lakshmi",
    hrefLabel: { en: "Lakshmi Guide", te: "లక్ష్మీదేవి వివరాలు", hi: "माँ लक्ष्मी विवरण" },
  },
  6: {
    id: "vara-saturday",
    priority: "vara",
    emoji: "🪔",
    badge: { en: "Saturday Special", te: "శనివారం విశేషం", hi: "शनिवार विशेष" },
    title: { en: "Shanivara — Lord Venkateswara, Hanuman & Shani Day", te: "శనివారం — శ్రీ వేంకటేశ్వర / హనుమాన్ / శని దినం", hi: "शनिवार — श्री वेंकटेश्वर, हनुमान एवं शनि दिवस" },
    whySpecial: {
      en: "Bestows discipline, endurance, karma relief, and steady progress under Sri Venkateswara's and Hanuman's protection.",
      te: "కష్టాలు తొలగి ఆర్థిక, కుటుంబ స్థిరత్వం కోసం శ్రీ వేంకటేశ్వర స్వామి, ఆంజనేయ స్వామి ఆరాధనకు శ్రేష్ఠం.",
      hi: "कष्ट निवारण, धैर्य और स्थिरता के लिए श्री वेंकटेश्वर, हनुमान जी व शनि देव का दिन।",
    },
    templeToVisit: {
      en: "Tirumala Sri Venkateswara, Dwaraka Tirumala, Shani Shingnapur, or local Hanuman/Venkateswara temple.",
      te: "తిరుమల, ద్వారకా తిరుమల లేదా మీ దగ్గరలోని వేంకటేశ్వర / ఆంజనేయ స్వామి ఆలయం.",
      hi: "तिरुमला, शनि शिंगणापुर या स्थानीय वेंकटेश्वर / हनुमान मंदिर।",
    },
    whatToDo: {
      en: "Chant Govinda Nama or Hanuman Chalisa, light a sesame-oil lamp, and donate food or help the elderly.",
      te: "గోవింద నామాలు, హనుమాన్ చాలీసా పఠించి నువ్వుల నూనె దీపం వెలిగించి అన్నదానం చేయండి.",
      hi: "गोविंदा नाम या हनुमान चालीसा जपें, तिल का दीप जलाएँ और दान करें।",
    },
    mantra: "ॐ नमो वेंकटेशाय",
    href: "/culture/divya-desams",
    hrefLabel: { en: "108 Divya Desams", te: "108 దివ్య దేశాలు", hi: "108 दिव्य देशम" },
  },
};

export function getDailySpecialReport(
  date: Date,
  lat: number,
  lng: number,
  timeZone: string,
  lang: Language
): DailySpecialReport {
  const tz = resolveTimeZone(timeZone);
  const p = getPanchangam(date, lat, lng, tz);
  const { month, day, dayOfWeek } = getMonthDayInZone(date, tz);

  // Split "Shukla Ekadashi" -> paksha + tithiName
  const tithiParts = p.tithi.split(" ");
  const tithiName = tithiParts[1] ?? tithiParts[0];

  const specials: DailySpecial[] = [];

  // 1. Major lunar festival match
  const lunarKey = `${p.masa}|${p.paksha}|${tithiName}`;
  const lunarFestival = LUNAR_FESTIVALS[lunarKey];
  if (lunarFestival) specials.push(lunarFestival);

  // 2. Fixed solar festival match
  const solarFestival = SOLAR_FESTIVALS[`${month}-${day}`];
  if (solarFestival) specials.push(solarFestival);

  // 3. Recurring tithi observance (Ekadashi, Purnima, Amavasya, Pradosham, Chaturthi, etc.)
  const tithiSpecial = getRecurringTithiSpecial(tithiName, p.paksha);
  if (tithiSpecial) {
    // Avoid duplicating identical Ekadashi/Purnima/Amavasya if major festival already covered the exact same concept
    const alreadyCovered = specials.some(
      (s) =>
        (tithiName === "Ekadashi" && s.id.includes("ekadashi")) ||
        (tithiName === "Purnima" && s.priority === "festival") ||
        (tithiName === "Amavasya" && s.id.includes("deepavali")) ||
        (tithiName === "Chaturthi" && s.id.includes("ganesh")) ||
        (tithiName === "Chaturdashi" && s.id.includes("shivaratri"))
    );
    if (!alreadyCovered) specials.push(tithiSpecial);
  }

  // 4. Weekday (Vara) specialty (always included so every day has Temple + What To Do guidance)
  const varaSpecial = VARA_SPECIALS[dayOfWeek] ?? VARA_SPECIALS[0];
  specials.push(varaSpecial);

  return {
    dateKey: getDateKeyInZone(date, tz),
    formattedDate: formatReadableDate(date, tz, lang),
    tithiRaw: p.tithi,
    tithiLabel: translateTithi(p.tithi, lang),
    masaRaw: p.masa,
    masaLabel: translateMasa(p.masa, lang),
    varaRaw: p.vara,
    varaLabel: translateTerm(p.vara, lang),
    nakshatraLabel: translateTerm(p.nakshatra, lang),
    paksha: p.paksha,
    sunrise: p.sunrise,
    sunset: p.sunset,
    brahmaMuhurtham: p.brahmaMuhurtham ?? "—",
    abhijitMuhurtham: p.abhijitMuhurtham ?? "—",
    rahuKalam: p.rahuKalam ?? "—",
    specials,
    primary: specials[0],
  };
}

export function buildNotificationPayload(report: DailySpecialReport, lang: Language) {
  const s = report.primary;
  const title = `${s.emoji} ${pickText(s.title, lang)} (${report.tithiLabel})`;
  const body =
    lang === "te"
      ? `ఎందుకు: ${pickText(s.whySpecial, lang)} | ఆలయం: ${pickText(s.templeToVisit, lang)} | చేయవలసినవి: ${pickText(s.whatToDo, lang)}`
      : lang === "hi"
      ? `महत्व: ${pickText(s.whySpecial, lang)} | मंदिर: ${pickText(s.templeToVisit, lang)} | क्या करें: ${pickText(s.whatToDo, lang)}`
      : `Why: ${pickText(s.whySpecial, lang)} | Temple: ${pickText(s.templeToVisit, lang)} | Do: ${pickText(s.whatToDo, lang)}`;
  return { title, body };
}
