export type ScriptureBookId = "bhagavad-gita" | "mahabharata" | "ramayana";

export interface BookHint {
  bookId: ScriptureBookId;
  bookTitle: { en: string; te: string };
  emoji: string;
  href: string;
  matchedWords: string[];
  details: { en: string; te: string };
  verseRefs?: string[];
  totalVerseHits?: number;
}

export interface GitaVerseHit {
  ch: number;
  v: number;
  sa: string;
  tr: string;
  en: string;
  hi: string;
  tag: string;
  sit: string;
  ex: string;
  score: number;
}

export interface GuruAnswer {
  id: string;
  keywords: string[];
  topic: { en: string; te: string };
  verseRef: string;
  sanskrit: string;
  answer: { en: string; te: string };
  practice: { en: string; te: string };
  primaryBooks?: ScriptureBookId[];
  relatedHref?: string;
  relatedLabel?: string;
}

export interface GuruResponsePayload {
  query: string;
  matched: boolean;
  isExactVerse: boolean;
  topic: { en: string; te: string };
  answer: { en: string; te: string };
  practice: { en: string; te: string };
  bookHints: BookHint[];
  gitaVerses: GitaVerseHit[];
  relatedLinks: { label: string; href: string; emoji: string }[];
  followUps: string[];
}

export const GURU_QUICK_PROMPTS = [
  "Karma ante enti?",
  "What does Bhagavad Gita 2.47 say?",
  "Who was Karna and what did Mahabharata teach?",
  "What does Ramayana teach about Dharma and Hanuman?",
  "How to control anger (kopam)?",
  "How to overcome stress & anxiety?",
  "Tell me about Yaksha Prashna",
  "What happens to the soul after death?",
  "How to deal with ego & jealousy?",
  "Why is Sita and Rama's devotion praised?",
];

/** Telugu / Tanglish -> English / Sanskrit concepts so semantic search understands local phrasing. */
export const MULTILINGUAL_SYNONYMS: Record<string, string[]> = {
  kopam: ["anger", "krodha", "rage", "wrath"],
  kopa: ["anger", "krodha"],
  bhayam: ["fear", "bhaya", "anxiety", "courage"],
  badha: ["grief", "sorrow", "sad", "suffering", "stress"],
  dukkham: ["grief", "sorrow", "suffering"],
  dukkha: ["grief", "sorrow", "suffering"],
  prema: ["love", "devotion", "bhakti"],
  bhakti: ["devotion", "love", "worship", "surrender"],
  pani: ["work", "action", "duty", "karma"],
  karmam: ["karma", "action", "duty"],
  phalitam: ["result", "fruit", "phala"],
  dharmam: ["dharma", "righteous", "duty", "truth"],
  satyam: ["truth", "satya", "honesty"],
  manasu: ["mind", "manas", "thought", "focus", "meditation"],
  shanti: ["peace", "calm", "serenity", "equanimity"],
  sukham: ["happiness", "joy", "peace", "contentment"],
  santhosham: ["happiness", "joy", "peace"],
  maranam: ["death", "mrityu", "soul", "atman"],
  chanipothe: ["death", "afterlife", "soul", "atman", "rebirth"],
  aatma: ["soul", "atman", "self"],
  atma: ["soul", "atman", "self"],
  moksham: ["moksha", "liberation", "freedom"],
  jeevitam: ["life", "purpose", "dharma"],
  lakshyam: ["purpose", "goal", "focus"],
  dhairyam: ["courage", "strength", "fearless"],
  snehitudu: ["friend", "friendship", "mitra", "loyalty"],
  snemam: ["friendship", "friend"],
  kutumbam: ["family", "parents", "duty"],
  amma: ["mother", "parents", "respect", "love"],
  nanna: ["father", "parents", "respect", "duty"],
  tappu: ["wrong", "sin", "adharma", "forgive"],
  kshama: ["forgive", "forgiveness", "patience"],
  ahankaram: ["ego", "pride", "arrogance", "humility"],
  garvam: ["pride", "ego", "arrogance"],
  asuya: ["jealousy", "envy", "desire"],
  dabbu: ["wealth", "money", "greed", "charity"],
  dhanam: ["wealth", "greed", "charity"],
  chaduvu: ["knowledge", "wisdom", "study", "guru"],
  vidya: ["knowledge", "wisdom", "learning"],
  arogyam: ["health", "food", "sattvik", "sleep"],
  nidra: ["sleep", "rest", "balance", "discipline"],
  bhojanam: ["food", "sattvik", "diet", "health"],
  deva: ["god", "divine", "worship"],
  devudu: ["god", "supreme", "worship", "bhakti"],
  kastaalu: ["trouble", "hardship", "suffering", "strength"],
  kashtalu: ["trouble", "hardship", "suffering", "strength"],
  ante: [],
  enti: [],
  ela: [],
  enduku: [],
  gurinchi: [],
  cheppu: [],
  cheppandi: [],
  naaku: [],
  nenu: [],
};

/**
 * Curated scripture-specific term lexicons for accurate cross-book hints.
 * Used alongside live matching over all 701 Bhagavad Gita verses.
 */
export const BOOK_LEXICONS: Record<
  ScriptureBookId,
  {
    title: { en: string; te: string };
    emoji: string;
    href: string;
    terms: string[];
    summary: { en: string; te: string };
  }
> = {
  "bhagavad-gita": {
    title: { en: "Bhagavad Gita", te: "భగవద్గీత" },
    emoji: "📖",
    href: "/scriptures/bhagavad-gita",
    summary: {
      en: "700-verse dialogue between Lord Krishna and Arjuna (Mahabharata, Bhishma Parva).",
      te: "శ్రీకృష్ణుడు–అర్జునుల మధ్య 700 శ్లోకాల సంవాదం (మహాభారతంలోని భీష్మ పర్వం).",
    },
    terms: [
      "bhagavad gita", "gita", "geeta", "krishna", "arjuna", "sanjaya", "dhritarashtra",
      "kurukshetra", "karma", "karma yoga", "nishkama karma", "dharma", "swadharma",
      "bhakti", "jnana", "raja yoga", "sankhya", "sthitaprajna", "samatva", "samatvam",
      "moksha", "atman", "atma", "brahman", "prakriti", "purusha", "guna", "gunas",
      "sattvik", "sattva", "rajasik", "rajas", "tamasik", "tamas", "vishwarupa", "vishwaroopa",
      "sharanagati", "surrender", "abhyasa", "vairagya", "krodha", "kama", "lobha", "moha",
      "yajna", "tapas", "dana", "shraddha", "ahimsa", "satya", "om", "pranava", "kshetra",
      "kshetrajna", "daivi", "asuri", "yoga", "yogi", "sannyasa", "tyaga", "avatara", "avatar",
      "maya", "buddhi", "manas", "indriya", "prana", "dhyana", "karmanye", "yada yada",
      "sarva dharman", "parth", "partha", "kaunteya", "govinda", "madhava", "keshava", "vasudeva",
      "కర్మ", "ధర్మ", "భగవద్గీత", "గీత", "కృష్ణుడు", "అర్జునుడు", "మోక్షం", "భక్తి", "యోగం",
      "ఆత్మ", "క్రోధం", "కోపం", "శాంతి", "సమత్వం", "శరణాగతి",
    ],
  },
  mahabharata: {
    title: { en: "Mahabharata", te: "మహాభారతం" },
    emoji: "⚔️",
    href: "/scriptures/mahabharata",
    summary: {
      en: "Sage Vyasa's 100,000-verse epic (18 Parvas) — contains the Bhagavad Gita, Vidura Niti, Yaksha Prashna & Shanti Parva.",
      te: "మహర్షి వేదవ్యాసుని 18 పర్వాల ఇతిహాసం — ఇందులో భగవద్గీత, విదుర నీతి, యక్ష ప్రశ్న, శాంతి పర్వం ఉన్నాయి.",
    },
    terms: [
      "mahabharata", "mahabharat", "bharata", "vyasa", "veda vyasa", "pandava", "pandavas",
      "kaurava", "kauravas", "yudhishthira", "dharmaraja", "bhima", "bheema", "arjuna", "nakula",
      "sahadeva", "draupadi", "panchali", "kunti", "bhishma", "bheeshma", "drona", "dronacharya",
      "karna", "radheya", "duryodhana", "dushasana", "shakuni", "vidura", "vidura niti",
      "abhimanyu", "chakravyuha", "ashwatthama", "ekalavya", "ghatotkacha", "barbarika",
      "gandhari", "dhritarashtra", "sanjaya", "krishna", "kurukshetra", "hastinapura",
      "indraprastha", "dice", "dyuta", "vanavas", "agnatavas", "yaksha", "yaksha prashna",
      "savitri", "satyavan", "shanti parva", "bhishma parva", "udyoga parva", "vana parva",
      "adi parva", "vishnu sahasranama", "gandiva", "panchajanya", "shishupala", "subhadra",
      "parikshit", "janamejaya", "yato dharmastato jayah", "ahimsa paramo dharmah", "bhagavad gita",
      "dharma", "karma", "kshatriya", "raja dharma", "rajadharma", "satya", "kshama", "forgiveness",
      "loyalty", "friendship", "jealousy", "gambling", "artha", "kama", "moksha", "war", "chariot",
      "మహాభారతం", "పాండవులు", "కౌరవులు", "యుధిష్ఠిరుడు", "భీష్ముడు", "కర్ణుడు", "ద్రౌపది",
      "విదురుడు", "యక్ష ప్రశ్న", "కురుక్షేత్రం", "ఏకలవ్యుడు", "అభిమన్యుడు", "సావిత్రి", "వ్యాసుడు",
    ],
  },
  ramayana: {
    title: { en: "Valmiki Ramayana", te: "వాల్మీకి రామాయణం" },
    emoji: "🏹",
    href: "/scriptures/valmiki-ramayana",
    summary: {
      en: "Adi Kavi Valmiki's 24,000-verse epic (7 Kandas) celebrating Sri Rama, Mata Sita, Hanuman, Lakshmana & ideal Dharma.",
      te: "ఆదికవి వాల్మీకి రచించిన 7 కాండల మహాకావ్యం — శ్రీరాముడు, సీతమ్మ, హనుమంతుడు, లక్ష్మణుల ఆదర్శ ధర్మ చరిత.",
    },
    terms: [
      "ramayana", "ramayan", "valmiki", "rama", "sri rama", "ramachandra", "ram", "sita",
      "seetha", "janaki", "maithili", "lakshmana", "laxmana", "bharata", "shatrughna",
      "hanuman", "anjaneya", "maruti", "bajrang", "pavanaputra", "dasharatha", "kaushalya",
      "kaikeyi", "sumitra", "manthara", "ravana", "lanka", "ayodhya", "mithila", "janaka",
      "panchavati", "dandakaranya", "kishkindha", "sugriva", "vali", "angada", "jambavan",
      "vibhishana", "kumbhakarna", "indrajit", "meghanada", "mandodari", "surpanakha",
      "maricha", "jatayu", "sampati", "shabari", "ahilya", "ahalya", "vasishta", "vishwamitra",
      "agastya", "bhagiratha", "ganga", "ashoka vatika", "sanjeevani", "rama setu", "ramasetu",
      "setu", "swayamvara", "shiva dhanush", "pinaka", "paduka", "exile", "vanavasa", "maryada",
      "maryada purushottama", "rama rajya", "ramarajya", "bala kanda", "ayodhya kanda",
      "aranya kanda", "kishkindha kanda", "sundara kanda", "sundarakanda", "yuddha kanda",
      "uttara kanda", "golden deer", "vanara", "rakshasa", "raghuvamsha", "surya vamsha",
      "ramcharitmanas", "tulsidas", "hanuman chalisa", "dharma", "devotion", "bhakti", "obedience",
      "parents", "brother", "brotherhood", "promise", "satya", "pativrata", "ego", "pride", "courage",
      "రామాయణం", "రాముడు", "శ్రీరాముడు", "సీత", "లక్ష్మణుడు", "హనుమంతుడు", "భరతుడు",
      "రావణుడు", "అయోధ్య", "లంక", "శబరి", "జటాయువు", "విభీషణుడు", "సుందరకాండ", "వాల్మీకి",
    ],
  },
};

export const GURU_KNOWLEDGE: GuruAnswer[] = [
  {
    id: "karma",
    keywords: ["karma", "action", "duty", "work", "fruit", "result", "phal", "phalitam", "karmayoga", "karma ante"],
    topic: { en: "Karma & Karma Yoga", te: "కర్మ & కర్మ యోగం" },
    verseRef: "Bhagavad Gita 2.47",
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन । मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
    answer: {
      en: "Karma means intentional action — and the universal law that every action carries a corresponding consequence. In the Bhagavad Gita (2.47), Lord Krishna teaches Karma Yoga: give 100% sincerity, skill, and care to your rightful duty, without anxiously clinging to the outcome or letting fear of failure paralyze you. Work done without selfish attachment purifies the mind and frees you from stress.",
      te: "కర్మ అంటే ఉద్దేశపూర్వకంగా చేసే ప్రతి పని — ప్రతి చర్యకు దానికి తగిన ఫలితం ఉంటుంది. శ్రీ కృష్ణుడు భగవద్గీత (2.47)లో బోధించిన కర్మయోగం ప్రకారం: 'నీకు కర్మ చేసే అధికారమే ఉంది, ఫలితంపై కాదు.' ఫలితం కోసం ఆందోళన పడకుండా, పూర్తి శ్రద్ధతో నీ ధర్మాన్ని నిర్వహించడమే నిజమైన కర్మయోగం.",
    },
    practice: {
      en: "Before starting work today, mentally say: 'I offer my best effort; I accept the result calmly.'",
      te: "ఈ రోజు ఏ పని మొదలుపెట్టినా: 'నా ఉత్తమ ప్రయత్నం చేస్తాను; ఫలితాన్ని ప్రశాంతంగా స్వీకరిస్తాను' అని మనస్సులో అనుకోండి.",
    },
    primaryBooks: ["bhagavad-gita", "mahabharata"],
    relatedHref: "/scriptures/bhagavad-gita",
    relatedLabel: "Read Bhagavad Gita",
  },
  {
    id: "dharma",
    keywords: ["dharma", "duty", "right", "wrong", "swadharma", "righteous", "ethics", "dharma ante", "dharmam"],
    topic: { en: "Dharma & Righteous Living", te: "ధర్మం & సన్మార్గం" },
    verseRef: "Bhagavad Gita 3.35 & 4.7",
    sanskrit: "श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् । स्वधर्मे निधनं श्रेयः परधर्मो भयावहः ॥",
    answer: {
      en: "Dharma is that which upholds harmony — truthfulness, compassion, fairness, and fulfilling your unique role in life (Swadharma) with integrity. It is the central thread across all three great epics: Sri Rama embodies Dharma in family & kingship (Ramayana), Yudhishthira faces complex dilemmas of Dharma (Mahabharata), and Krishna synthesizes Dharma as action aligned with higher truth (Bhagavad Gita).",
      te: "ధర్మం అంటే సృష్టిని, సమాజాన్ని, మన మనస్సును సమతుల్యంగా నిలబెట్టే సన్మార్గం — సత్యం, కరుణ, నిజాయితీ మరియు బాధ్యత. రామాయణంలో శ్రీరాముడు ఆదర్శ ధర్మాన్ని, మహాభారతంలో యుధిష్ఠిరుడు ధర్మసూక్ష్మాలను, భగవద్గీతలో శ్రీకృష్ణుడు స్వధర్మ-కర్మయోగాన్ని బోధించారు.",
    },
    practice: {
      en: "When facing a tough decision, ask: 'Does this choice uphold truth, kindness, and long-term peace?'",
      te: "ఏదైనా క్లిష్ట నిర్ణయం తీసుకునేటప్పుడు: 'ఇది సత్యాన్ని, కరుణను, శాంతిని కాపాడుతుందా?' అని ప్రశ్నించుకోండి.",
    },
    primaryBooks: ["bhagavad-gita", "mahabharata", "ramayana"],
    relatedHref: "/culture/philosophy",
    relatedLabel: "Explore Philosophy",
  },
  {
    id: "stress",
    keywords: ["stress", "anxiety", "worry", "fear", "tension", "sad", "depress", "peace", "shanti", "bhayam", "badha", "overwhelm"],
    topic: { en: "Overcoming Stress, Fear & Anxiety", te: "ఒత్తిడి, భయం & ఆందోళన నివారణ" },
    verseRef: "Bhagavad Gita 2.14 & 2.66",
    sanskrit: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः । आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥",
    answer: {
      en: "Krishna reminds Arjuna that pleasant and painful situations come and go just like summer and winter — nothing temporary stays forever. Stress multiplies when we resist reality or obsess over an imagined future. Practice equanimity (Samatva), steady breathing, and focus only on the single constructive step right in front of you.",
      te: "సుఖదుఃఖాలు, కష్టనష్టాలు వేసవి-చలికాలం లాగా వస్తూ పోతూ ఉంటాయని కృష్ణుడు చెబుతాడు. ఏ పరిస్థితీ శాశ్వతం కాదు. సమత్వాన్ని (సమబుద్ధిని) పాటించి, ప్రస్తుత క్షణంలో చేయగల చిన్న మంచి పనిపై దృష్టి పెట్టండి.",
    },
    practice: {
      en: "Take 5 slow deep breaths and chant 'Om Namah Shivaya' or 'Om Shanti' before reacting.",
      te: "5 సార్లు నిదానంగా లోతైన శ్వాస తీసుకుని, 'ఓం నమః శివాయ' లేదా 'ఓం శాంతి' అని స్మరించండి.",
    },
    primaryBooks: ["bhagavad-gita"],
    relatedHref: "/japa-mala",
    relatedLabel: "Open Japa Mala",
  },
  {
    id: "anger",
    keywords: ["anger", "angry", "kopa", "kopam", "frustrat", "rage", "irritat", "krodha", "wrath"],
    topic: { en: "Mastering Anger (Krodha)", te: "కోపాన్ని జయించడం" },
    verseRef: "Bhagavad Gita 2.62–2.63",
    sanskrit: "क्रोधाद्भवति संमोहः संमोहात्स्मृतिविभ्रमः । स्मृतिभ्रंशाद्बुद्धिनाशो बुद्धिनाशात्प्रणश्यति ॥",
    answer: {
      en: "Krishna traces the exact psychology of anger: obsessive desire -> when blocked -> anger (Krodha) -> clouded judgment -> loss of memory of values -> poor decisions. In the Mahabharata too, Yudhishthira teaches in the Vana Parva that conquering anger brings lasting peace and strength.",
      te: "కోపానికి మూలం నెరవేరని ఆశ. కోపం వస్తే వివేకం నశిస్తుంది, వివేకం పోతే తప్పు నిర్ణయాలు తీసుకుంటాము అని కృష్ణుడు మనస్తత్వశాస్త్రాన్ని స్పష్టంగా చెప్పాడు. కోపం వచ్చిన క్షణం మాట్లాడకుండా ఆగి, అంచనాలను తగ్గించుకుంటే కోపం సహజంగా చల్లారుతుంది.",
    },
    practice: {
      en: "Pause for 10 seconds before replying when irritated. Drink a sip of cool water and exhale slowly.",
      te: "కోపం వచ్చిన వెంటనే 10 సెకన్లు మౌనంగా ఉండండి. కొంచెం నీళ్లు తాగి నిదానంగా శ్వాస వదలండి.",
    },
    primaryBooks: ["bhagavad-gita", "mahabharata"],
  },
  {
    id: "death",
    keywords: ["death", "die", "afterlife", "soul", "atma", "atman", "rebirth", "punarjanma", "mrityu", "chanipothe", "maranam", "grief"],
    topic: { en: "Atman, Death & Rebirth", te: "ఆత్మ, మరణం & పునర్జన్మ" },
    verseRef: "Bhagavad Gita 2.20 & 2.22",
    sanskrit: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि । तथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ॥",
    answer: {
      en: "In the Gita (2.20, 2.22), Krishna reveals that the true Self (Atman) is eternal — never born and never destroyed. Just as a person changes out of worn-out clothes into fresh garments, the eternal soul moves beyond an aged body. The Katha Upanishad (Nachiketa & Yama) and Mahabharata (Savitri & Satyavan) echo this timeless assurance.",
      te: "మన నిజమైన స్వరూపమైన ఆత్మ ఎప్పుడూ పుట్టదు, ఎప్పుడూ నశించదు. మనిషి పాత బట్టలు విడిచి కొత్త బట్టలు ధరించినట్లే, ఆత్మ కూడా ఒక శరీరం వదిలి మరో శరీరాన్ని ధరిస్తుందని గీత చెబుతోంది.",
    },
    practice: {
      en: "Honor loved ones by carrying forward their kindness, dharma, and values in your daily actions.",
      te: "మన పెద్దల జ్ఞాపకాన్ని వారిలోని మంచితనం, ధర్మం, దయను ఆచరించడం ద్వారా నిలబెట్టండి.",
    },
    primaryBooks: ["bhagavad-gita", "mahabharata"],
    relatedHref: "/stories/nachiketa-yama",
    relatedLabel: "Read Nachiketa & Yama",
  },
  {
    id: "moksha",
    keywords: ["moksha", "liberation", "mukti", "freedom", "enlightenment", "nirvana", "salvation", "moksham"],
    topic: { en: "Moksha (Ultimate Freedom)", te: "మోక్షం (పరమ స్వేచ్ఛ)" },
    verseRef: "Bhagavad Gita 18.66",
    sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज । अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥",
    answer: {
      en: "Moksha is inner liberation from greed, fear, ignorance, and endless craving — even while living actively in the world (Jivanmukti). It unfolds through selfless action (Karma), clear wisdom (Jnana), steady meditation (Dhyana), and loving surrender (Bhakti).",
      te: "మోక్షం అంటే కేవలం మరణానంతరం చేరే లోకం మాత్రమే కాదు — ఈ జీవితంలోనే అహంకారం, భయం, లోభం, అజ్ఞానం నుండి పొందే సంపూర్ణ మనశ్స్వాతంత్ర్యం.",
    },
    practice: {
      en: "Let go of one small selfish grudge or attachment today and notice the lightness within.",
      te: "ఈ రోజు ఒక చిన్న అహంకారాన్ని లేదా కోపాన్ని వదిలివేసి, ఆ మనస్సు తేలికదనాన్ని అనుభవించండి.",
    },
    primaryBooks: ["bhagavad-gita"],
  },
  {
    id: "mind",
    keywords: ["mind", "focus", "concentration", "distract", "manasu", "control", "meditat", "dhyana", "yoga", "overthink"],
    topic: { en: "Mind Control & Meditation (Dhyana)", te: "మనస్సు నియంత్రణ & ధ్యానం" },
    verseRef: "Bhagavad Gita 6.35 & 6.17",
    sanskrit: "असंशयं महाबाहो मनो दुर्निग्रहं चलम् । अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते ॥",
    answer: {
      en: "Arjuna honestly says the mind is as restless as the wind! Krishna agrees — and gives the timeless two-part formula: Abhyasa (gentle, consistent daily practice) and Vairagya (calm detachment from distractions). Even 5–10 minutes of daily stillness gradually transforms restlessness into laser clarity.",
      te: "మనస్సు గాలిలాగా చంచలమైనదని అర్జునుడు చెప్తే, కృష్ణుడు రెండు సులభమైన మార్గాలను చెప్పాడు: అభ్యాసం (నిలకడగా సాధన) మరియు వైరాగ్యం (అనవసర ఆలోచనల నుండి విడవడం).",
    },
    practice: {
      en: "Sit straight for 5 minutes every morning, watch your breath naturally, and gently return when thoughts drift.",
      te: "ప్రతి ఉదయం 5 నిమిషాలు నిటారుగా కూర్చుని శ్వాసను గమనించండి.",
    },
    primaryBooks: ["bhagavad-gita"],
    relatedHref: "/japa-mala",
    relatedLabel: "Guided Japa Mala",
  },
  {
    id: "bhakti",
    keywords: ["bhakti", "devotion", "love", "god", "prayer", "puja", "worship", "surrender", "sharanagati"],
    topic: { en: "Bhakti Yoga & Pure Surrender", te: "భక్తి యోగం & శరణాగతి" },
    verseRef: "Bhagavad Gita 9.26",
    sanskrit: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति । तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥",
    answer: {
      en: "God does not seek extravagant rituals or wealth. In Verse 9.26, Krishna says: 'Whoever offers Me a leaf, a flower, a fruit, or water with pure love — I joyfully accept it.' Shabari's berries in the Ramayana, Draupadi's cry in the Mahabharata, and Hanuman's selfless service all show that sincerity of heart is the essence of Bhakti.",
      te: "భగవంతునికి ఖరీదైన పూజలు కాదు, స్వచ్ఛమైన ప్రేమే కావాలి. రామాయణంలో శబరి భక్తి, మహాభారతంలో ద్రౌపది శరణాగతి, గీతలోని 9.26 శ్లోకం ఇదే సత్యాన్ని చాటుతాయి.",
    },
    practice: {
      en: "Offer a simple sincere prayer with a flower or clean glass of water, feeling gratitude for today.",
      te: "ఒక పువ్వు లేదా గ్లాసు నీటితో హృదయపూర్వకంగా కృతజ్ఞతతో నమస్కరించండి.",
    },
    primaryBooks: ["bhagavad-gita", "ramayana", "mahabharata"],
    relatedHref: "/virtual-pooja",
    relatedLabel: "Perform Virtual Pooja",
  },
  {
    id: "ego-jealousy",
    keywords: ["ego", "pride", "arrogance", "jealousy", "envy", "ahankaram", "garvam", "asuya", "greed", "desire", "kama", "lobha"],
    topic: { en: "Overcoming Ego, Greed & Jealousy", te: "అహంకారం, లోభం & అసూయ నివారణ" },
    verseRef: "Bhagavad Gita 16.21 & 3.37",
    sanskrit: "त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः । कामः क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत् ॥",
    answer: {
      en: "Both epics warn clearly about unchecked ego and envy: Duryodhana's jealousy in the Mahabharata and Ravana's arrogance in the Ramayana brought ruin despite immense power and learning. In Gita 16.21, Krishna names desire (Kama), anger (Krodha), and greed (Lobha) as the three gateways that harm our own inner peace.",
      te: "అపార శక్తి, జ్ఞానం ఉన్నా అహంకారం, అసూయ వల్ల రామాయణంలో రావణుడు, మహాభారతంలో దుర్యోధనుడు పతనమయ్యారు. గీత (16.21) ప్రకారం కామం, క్రోధం, లోభం అనే మూడింటినీ త్యజిస్తే మనశ్శాంతి కలుగుతుంది.",
    },
    practice: {
      en: "Today, sincerely appreciate someone else's success without comparison — it immediately dissolves envy.",
      te: "ఈ రోజు మరొకరి విజయాన్ని పోలిక లేకుండా మనస్ఫూర్తిగా అభినందించండి — అసూయ వెంటనే తగ్గిపోతుంది.",
    },
    primaryBooks: ["bhagavad-gita", "mahabharata", "ramayana"],
  },
  {
    id: "ramayana-guide",
    keywords: ["ramayana", "rama", "sita", "seetha", "hanuman", "lakshmana", "bharata", "ravana", "ayodhya", "lanka", "valmiki", "shabari", "jatayu", "vibhishana", "sundarakanda"],
    topic: { en: "Wisdom of Valmiki Ramayana", te: "వాల్మీకి రామాయణ వివేకం" },
    verseRef: "Valmiki Ramayana (7 Kandas)",
    sanskrit: "रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः ।",
    answer: {
      en: "Composed by Adi Kavi Valmiki across 7 Kandas (~24,000 verses), the Ramayana is a living blueprint for ideal relationships and Dharma: Sri Rama shows unwavering integrity and compassion; Mata Sita embodies inner strength, dignity, and devotion; Lakshmana and Bharata show selfless brotherhood; Hanuman exemplifies fearless humility and service (Sundara Kanda); and Ravana warns how unchecked ego defeats even great scholarship.",
      te: "ఆదికవి వాల్మీకి రచించిన 7 కాండల రామాయణం ఆదర్శ జీవన మార్గదర్శి: శ్రీరాముడు సత్యం-ధర్మానికి, సీతమ్మ ఆత్మస్థైర్యం-భక్తికి, లక్ష్మణ-భరతులు సోదర ప్రేమకు, హనుమంతుడు నిస్వార్థ సేవకు ప్రతీకలు.",
    },
    practice: {
      en: "Keep one promise you make today wholeheartedly — Sri Rama's core hallmark of integrity.",
      te: "ఈ రోజు మీరు ఇచ్చిన ఒక మాటను నిజాయితీగా నిలబెట్టుకోండి — అదే రామధర్మం.",
    },
    primaryBooks: ["ramayana"],
    relatedHref: "/scriptures/valmiki-ramayana",
    relatedLabel: "Explore Valmiki Ramayana",
  },
  {
    id: "mahabharata-karna-heroes",
    keywords: ["mahabharata", "karna", "bhishma", "yudhishthira", "draupadi", "pandava", "kaurava", "duryodhana", "vidura", "abhimanyu", "ekalavya", "vyasa", "yaksha", "shakuni", "kunti", "kurukshetra"],
    topic: { en: "Lessons from the Mahabharata", te: "మహాభారత జీవిత పాఠాలు" },
    verseRef: "Mahabharata (18 Parvas, Vana & Shanti Parva)",
    sanskrit: "यतो धर्मस्ततो जयः ।",
    answer: {
      en: "Sage Vyasa's Mahabharata (100,000 verses across 18 Parvas) explores the deepest moral dilemmas of human life. Karna teaches both extraordinary generosity and the tragedy of choosing loyalty to an unjust path; Bhishma warns against rigid vows that prevent stopping injustice; Vidura Niti champions clarity and calm counsel; Draupadi exemplifies courage and faith; and Yudhishthira wins back his brothers' lives through wisdom in the Yaksha Prashna.",
      te: "మహర్షి వేదవ్యాసుని మహాభారతం (18 పర్వాలు) మానవ జీవన ధర్మసూక్ష్మాలను వివరిస్తుంది. కర్ణుని దానగుణం మరియు స్నేహధర్మం, విదుర నీతి, భీష్ముని త్యాగం, ద్రౌపది ఆత్మస్థైర్యం, యుధిష్ఠిరుని యక్ష ప్రశ్న సమాధానాలు — ప్రతి పాత్ర మనకు ఒక గొప్ప పాఠాన్ని బోధిస్తుంది.",
    },
    practice: {
      en: "Check who your closest company is today — Mahabharata shows how good counsel (like Krishna) protects us, while harmful counsel (like Shakuni) misleads.",
      te: "మంచి మిత్రులు, సత్సాంగత్యాన్ని ఎంచుకోండి — మహాభారతం చెప్పే గొప్ప సత్యం అదే.",
    },
    primaryBooks: ["mahabharata", "bhagavad-gita"],
    relatedHref: "/stories/yaksha-prashna",
    relatedLabel: "Read Yaksha Prashna",
  },
  {
    id: "friendship-loyalty",
    keywords: ["friend", "friendship", "loyalty", "mitra", "snehitudu", "sudama", "sugriva", "trust", "betray"],
    topic: { en: "True Friendship & Loyalty", te: "నిజమైన స్నేహం & విశ్వాసం" },
    verseRef: "Bhagavata Purana, Ramayana & Mahabharata",
    sanskrit: "मित्रं प्रीतिरसायनं नयनयोरानन्दनं चेतसः ।",
    answer: {
      en: "Sanatana Dharma celebrates noble friendship that lifts you toward Dharma: Krishna and Arjuna show guidance rooted in truth; Krishna and Sudama reveal equality beyond wealth; Rama and Sugriva honor mutual support in hardship; while Karna teaches that blind loyalty to adharma brings sorrow even to a noble heart.",
      te: "కృష్ణుడు–అర్జునుడు, కృష్ణుడు–సుదాముడు, రాముడు–సుగ్రీవుడు నిజమైన ధర్మబద్ధమైన స్నేహానికి ప్రతీకలు. ధర్మం వైపు నడిపించే స్నేహమే నిజమైన సంపద అని మన ఇతిహాసాలు బోధిస్తాయి.",
    },
    practice: {
      en: "Message one true friend today purely to wish them well, without asking for anything in return.",
      te: "ఈ రోజు ఏ ఆశ లేకుండా ఒక మంచి స్నేహితునికి శ్రేయస్సు కోరుతూ సందేశం పంపండి.",
    },
    primaryBooks: ["mahabharata", "ramayana", "bhagavad-gita"],
    relatedHref: "/stories/sudama-krishna",
    relatedLabel: "Read Krishna & Sudama",
  },
  {
    id: "forgiveness-patience",
    keywords: ["forgive", "forgiveness", "patience", "kshama", "mercy", "hurt", "revenge", "tolerance", "calm"],
    topic: { en: "Forgiveness & Patience (Kshama)", te: "క్షమ & సహనం" },
    verseRef: "Mahabharata (Vana Parva) & Gita 16.2–3",
    sanskrit: "क्षमा धर्मः क्षमा यज्ञः क्षमा वेदाः क्षमा श्रुतम् ।",
    answer: {
      en: "In the Mahabharata, Draupadi and Yudhishthira debate patience vs action, affirming that Kshama (forgiveness without weakness) sustains the world. In the Ramayana, Sri Rama welcomes Vibhishana with instant compassion. In Gita 16.2–3, forgiveness, patience, and gentleness are listed among the highest divine qualities (Daivi Sampat).",
      te: "క్షమ అనేది బలహీనత కాదు — అది మహాబలం! మహాభారతంలో క్షమను ధర్మానికి పునాదిగా, రామాయణంలో విభీషణునికి శ్రీరాముడు ఇచ్చిన శరణాగతిని, గీత (16.2–3)లో క్షమను దైవీ గుణంగా వర్ణించారు.",
    },
    practice: {
      en: "Release one lingering resentment silently today for your own peace of mind — not to excuse harm, but to free your heart.",
      te: "మీ మనశ్శాంతి కోసం ఈ రోజు ఒక పాత కోపాన్ని మౌనంగా క్షమించి వదిలివేయండి.",
    },
    primaryBooks: ["mahabharata", "ramayana", "bhagavad-gita"],
  },
  {
    id: "purpose-career",
    keywords: ["purpose", "goal", "life", "meaning", "career", "success", "confus", "direction", "jeevitam", "lakshyam", "fail", "exam", "job"],
    topic: { en: "Finding Purpose & Handling Failure", te: "జీవిత లక్ష్యం & వైఫల్యాన్ని ఎదుర్కోవడం" },
    verseRef: "Bhagavad Gita 18.45–46",
    sanskrit: "स्वे स्वे कर्मण्यभिरतः संसिद्धिं लभते नरः ।",
    answer: {
      en: "Krishna teaches that true fulfillment (Samsiddhi) comes when you align your natural strengths with genuine service to others. Stop comparing your journey with someone else's highlight reel. Excellence performed with integrity transforms ordinary study, work, or career into sacred worship.",
      te: "నీ సహజ ప్రతిభను ఇతరులకు ఉపయోగపడేలా నిజాయితీగా ఉపయోగించడంలోనే నిజమైన సఫలత ఉంది. ఇతరులతో పోల్చుకోవడం మాని, నీ పనిని అత్యుత్తమంగా చేస్తే అదే ఆధ్యాత్మిక ఎదుగుదల అవుతుంది.",
    },
    practice: {
      en: "Write down one strength you have and one way it can genuinely help someone else this week.",
      te: "నీలో ఉన్న ఒక మంచి బలాన్ని రాసుకుని, ఈ వారం దానితో ఎవరికైనా సహాయం చేయండి.",
    },
    primaryBooks: ["bhagavad-gita"],
    relatedHref: "/nakshatra-finder",
    relatedLabel: "Find Your Nakshatra",
  },
  {
    id: "truth-integrity",
    keywords: ["truth", "honesty", "lie", "satya", "integrity", "promise", "trust", "honest"],
    topic: { en: "Truthfulness (Satya) & Integrity", te: "సత్యం & నిజాయితీ" },
    verseRef: "Bhagavad Gita 17.15 & Valmiki Ramayana",
    sanskrit: "अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत् ।",
    answer: {
      en: "In Gita 17.15, Krishna defines noble speech as truthful, kind, beneficial, and non-agitating (Satya + Priya + Hita). Sri Rama in the Ramayana treats a spoken word as sacred Dharma, and Yudhishthira in the Mahabharata stands steadfastly for Satya even at great personal cost.",
      te: "గీత (17.15) ప్రకారం సత్యమైన, మృదువైన, ఇతరులకు మేలు చేసే మాటలే నిజమైన వాక్తపస్సు. రామాయణంలో శ్రీరాముడు, మహాభారతంలో యుధిష్ఠిరుడు సత్యనిష్ఠకు శిఖరాలు.",
    },
    practice: {
      en: "Before speaking today, check: 'Is it true, is it kind, and is it helpful?'",
      te: "మాట్లాడే ముందు: 'ఇది సత్యమా, మృదువుగా ఉందా, ఉపయోగకరమా?' అని గమనించండి.",
    },
    primaryBooks: ["bhagavad-gita", "ramayana", "mahabharata"],
  },
  {
    id: "health-food-sleep",
    keywords: ["health", "food", "diet", "eat", "sleep", "rest", "sattvik", "body", "arogyam", "nidra", "bhojanam", "discipline"],
    topic: { en: "Health, Food & Balanced Routine", te: "ఆరోగ్యం, ఆహారం & సమతుల్య జీవనం" },
    verseRef: "Bhagavad Gita 6.17 & 17.8",
    sanskrit: "युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु । युक्तस्वप्नावबोधस्य योगो भवति दुःखहा ॥",
    answer: {
      en: "Bhagavad Gita 6.17 offers timeless lifestyle medicine: moderation in eating, rest, work, and sleep destroys sorrow and keeps the mind bright. Chapter 17.8 praises Sattvik food — fresh, nourishing, wholesome meals that boost vitality, clarity, and calm.",
      te: "గీత (6.17) ప్రకారం సమతుల్య ఆహారం, విశ్రాంతి, నిద్ర మరియు క్రమశిక్షణతో కూడిన జీవనం సమస్త దుఃఖాలను తగ్గిస్తుంది. సాత్వికమైన తాజా ఆహారం మనస్సును ప్రశాంతంగా ఉంచుతుంది.",
    },
    practice: {
      en: "Eat one calm, screen-free Sattvik meal today and aim for consistent sleep and wake times.",
      te: "ఈ రోజు ఫోన్ చూడకుండా ప్రశాంతంగా తాజా ఆహారాన్ని భుజించండి, సరైన సమయానికి నిద్రపోండి.",
    },
    primaryBooks: ["bhagavad-gita"],
  },
  {
    id: "knowledge-guru",
    keywords: ["knowledge", "wisdom", "guru", "teacher", "learn", "study", "student", "ekalavya", "vidya", "chaduvu"],
    topic: { en: "Seeking Wisdom & Role of a Guru", te: "జ్ఞానాన్వేషణ & గురుభక్తి" },
    verseRef: "Bhagavad Gita 4.34 & 4.38",
    sanskrit: "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते ।",
    answer: {
      en: "Krishna proclaims in Gita 4.38 that nothing in this world purifies as powerfully as true knowledge (Jnana). In 4.34, He shows how to learn: with humility (Pranipata), sincere questioning (Pariprashna), and service (Seva). Ekalavya in the Mahabharata and Nachiketa in the Katha Upanishad show the power of focused devotion to learning.",
      te: "ఈ లోకంలో జ్ఞానానికి సమానమైన పవిత్రమైనది మరేదీ లేదని గీత (4.38) చెబుతోంది. వినయం, నిజాయితీ గల ప్రశ్నలు మరియు సేవ ద్వారా గురువు నుండి సత్యజ్ఞానం పొందాలని (4.34) బోధిస్తుంది.",
    },
    practice: {
      en: "Approach one task or book today with genuine beginner's curiosity and humility.",
      te: "ఈ రోజు ఒక మంచి విషయాన్ని వినయంగా, ఆసక్తితో నేర్చుకోండి.",
    },
    primaryBooks: ["bhagavad-gita", "mahabharata"],
    relatedHref: "/stories/ekalavya",
    relatedLabel: "Read Ekalavya's Story",
  },
  {
    id: "om",
    keywords: ["om", "aum", "pranava", "mantra", "gayatri", "sound", "chant", "japa"],
    topic: { en: "Power of Om & Sacred Mantras", te: "ఓంకారం & మంత్ర శక్తి" },
    verseRef: "Bhagavad Gita 8.13 & 10.25",
    sanskrit: "ओमित्येकाक्षरं ब्रह्म व्याहरन्मामनुस्मरन् ।",
    answer: {
      en: "Om (A-U-M) represents the primordial vibration of the universe — creation, preservation, transformation, and the stillness beyond thought. Chanting a mantra gently slows breathing, calms the nervous system, and aligns awareness with inner harmony.",
      te: "ఓంకారం (అ-ఉ-మ) విశ్వంలోని ఆదిమ ధ్వని. మంత్ర జపం శ్వాసను నిదానం చేసి, మనస్సును ఏకాగ్రత మరియు ప్రశాంతత వైపు నడిపిస్తుంది.",
    },
    practice: {
      en: "Chant 27 beads slowly today in the Digital Japa Mala with steady breathing.",
      te: "డిజిటల్ జప మాలలో ఈ రోజు ప్రశాంతంగా 27 సార్లు మంత్ర జపం చేయండి.",
    },
    primaryBooks: ["bhagavad-gita"],
    relatedHref: "/japa-mala",
    relatedLabel: "Open Digital Japa Mala",
  },
];

/** Backwards-compatible synchronous helper kept for any direct imports. */
export function askAiGuru(question: string, lang: string): { entry: GuruAnswer; matched: boolean } {
  const q = question.toLowerCase().trim();
  if (!q) return { entry: GURU_KNOWLEDGE[0], matched: false };

  let best: GuruAnswer | null = null;
  let bestScore = 0;

  for (const item of GURU_KNOWLEDGE) {
    let score = 0;
    for (const kw of item.keywords) {
      if (q.includes(kw.toLowerCase())) {
        score += kw.length > 5 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (best && bestScore > 0) return { entry: best, matched: true };

  return {
    matched: false,
    entry: {
      id: "general-wisdom",
      keywords: [],
      topic: { en: "Timeless Gita Guidance", te: "భగవద్గీత మార్గదర్శనం" },
      verseRef: "Bhagavad Gita 2.48",
      sanskrit: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय । सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥",
      answer: {
        en: lang === "te" ? "" : "Remember Krishna's core secret for any situation: remain steady and balanced (Samatva) in both success and setbacks, act with truth and compassion, and never lose faith in your inner strength.",
        te: "ప్రతి పరిస్థితికీ ప్రధాన మంత్రం: 'జయాపజయాల్లో సమత్వం కలిగి ఉండి, సత్యం మరియు కరుణతో నీ కర్మను ఆచరించు.'",
      },
      practice: {
        en: "Pause calmly, breathe deeply, and take the next kind, truthful step within your control.",
        te: "నిదానంగా శ్వాస తీసుకుని, మీ చేతిలో ఉన్న తదుపరి మంచి, సత్యవంతమైన అడుగు వేయండి.",
      },
      relatedHref: "/scriptures/bhagavad-gita",
      relatedLabel: "Explore Bhagavad Gita",
    },
  };
}
