import type { Language } from "@/types";

export interface GuruAnswer {
  id: string;
  keywords: string[];
  topic: { en: string; te: string };
  verseRef: string;
  sanskrit: string;
  answer: { en: string; te: string };
  practice: { en: string; te: string };
  relatedHref?: string;
  relatedLabel?: string;
}

export const GURU_QUICK_PROMPTS = [
  "Karma ante enti?",
  "What is Dharma?",
  "How to overcome stress & anxiety?",
  "How to control anger?",
  "What happens after death?",
  "What is Moksha?",
  "How to meditate properly?",
  "What is Bhakti Yoga?",
  "How to find life purpose?",
  "Mind control tips from Gita",
];

export const GURU_KNOWLEDGE: GuruAnswer[] = [
  {
    id: "karma",
    keywords: ["karma", "action", "duty", "work", "fruit", "result", "phal", "phalitam", "karmayoga", "karma ante"],
    topic: { en: "Karma & Karma Yoga", te: "కర్మ & కర్మ యోగం" },
    verseRef: "Bhagavad Gita 2.47",
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन । मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
    answer: {
      en: "Karma means intentional action — and the natural law that every action carries a corresponding consequence. Lord Krishna teaches Karma Yoga: give 100% sincerity, skill, and care to your rightful duty, without anxiously clinging to the outcome or letting fear of failure paralyze you. Work done without selfish attachment purifies the mind and frees you from stress.",
      te: "కర్మ అంటే ఉద్దేశపూర్వకంగా చేసే ప్రతి పని — ప్రతి చర్యకు దానికి తగిన ఫలితం ఉంటుంది. శ్రీ కృష్ణుడు బోధించిన కర్మయోగం ప్రకారం: 'నీకు కర్మ చేసే అధికారమే ఉంది, ఫలితంపై కాదు.' ఫలితం కోసం ఆందోళన పడకుండా, పూర్తి శ్రద్ధతో నీ ధర్మాన్ని నిర్వహించడమే నిజమైన కర్మయోగం. దీనివల్ల మనస్సు ప్రశాంతంగా, బలంగా ఉంటుంది.",
    },
    practice: {
      en: "Before starting work today, mentally say: 'I offer my best effort; I accept the result calmly.'",
      te: "ఈ రోజు ఏ పని మొదలుపెట్టినా: 'నా ఉత్తమ ప్రయత్నం చేస్తాను; ఫలితాన్ని ప్రశాంతంగా స్వీకరిస్తాను' అని మనస్సులో అనుకోండి.",
    },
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
      en: "Dharma is that which upholds harmony — truthfulness, compassion, fairness, and fulfilling your unique role in life (Swadharma) with integrity. Krishna teaches that living your own authentic path imperfectly is far nobler than imitating someone else's path just for applause or status.",
      te: "ధర్మం అంటే సృష్టిని, సమాజాన్ని, మన మనస్సును సమతుల్యంగా నిలబెట్టే సన్మార్గం — సత్యం, కరుణ, నిజాయితీ మరియు బాధ్యత. ఇతరుల మార్గాన్ని గుడ్డిగా అనుకరించడం కంటే, నీ స్వధర్మాన్ని (నీ స్వభావానికి తగిన బాధ్యతను) నిజాయితీగా పాటించడమే శ్రేష్ఠమని గీత బోధిస్తోంది.",
    },
    practice: {
      en: "When facing a tough decision, ask: 'Does this choice uphold truth, kindness, and long-term peace?'",
      te: "ఏదైనా క్లిష్ట నిర్ణయం తీసుకునేటప్పుడు: 'ఇది సత్యాన్ని, కరుణను, శాంతిని కాపాడుతుందా?' అని ప్రశ్నించుకోండి.",
    },
    relatedHref: "/culture/philosophy",
    relatedLabel: "Explore Philosophy",
  },
  {
    id: "stress",
    keywords: ["stress", "anxiety", "worry", "fear", "tension", "sad", "depress", "peace", "shanti", "bhayam", "badha"],
    topic: { en: "Overcoming Stress, Fear & Anxiety", te: "ఒత్తిడి, భయం & ఆందోళన నివారణ" },
    verseRef: "Bhagavad Gita 2.14 & 2.66",
    sanskrit: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः । आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥",
    answer: {
      en: "Krishna reminds Arjuna that pleasant and painful situations come and go just like summer and winter — nothing temporary stays forever. Stress multiplies when we resist reality or obsess over an imagined future. Practice equanimity (Samatva), steady breathing, and focus only on the single constructive step in front of you.",
      te: "సుఖదుఃఖాలు, కష్టనష్టాలు వేసవి-చలికాలం లాగా వస్తూ పోతూ ఉంటాయని కృష్ణుడు చెబుతాడు. ఏ పరిస్థితీ శాశ్వతం కాదు. ఊహాజనిత భవిష్యత్తు గురించి అతిగా ఆలోచించడం వల్లే ఒత్తిడి పెరుగుతుంది. సమత్వాన్ని (సమబుద్ధిని) పాటించి, ప్రస్తుత క్షణంలో చేయగల చిన్న మంచి పనిపై దృష్టి పెట్టండి.",
    },
    practice: {
      en: "Take 5 slow deep breaths and chant 'Om Namah Shivaya' or 'Om Shanti' before reacting.",
      te: "5 సార్లు నిదానంగా లోతైన శ్వాస తీసుకుని, 'ఓం నమః శివాయ' లేదా 'ఓం శాంతి' అని స్మరించండి.",
    },
    relatedHref: "/japa-mala",
    relatedLabel: "Open Japa Mala",
  },
  {
    id: "anger",
    keywords: ["anger", "angry", "kopa", "kopam", "frustrat", "rage", "irritat", "krodha"],
    topic: { en: "Mastering Anger (Krodha)", te: "కోపాన్ని జయించడం" },
    verseRef: "Bhagavad Gita 2.62–2.63",
    sanskrit: "क्रोधाद्भवति संमोहः संमोहात्स्मृतिविभ्रमः । स्मृतिभ्रंशाद्बुद्धिनाशो बुद्धिनाशात्प्रणश्यति ॥",
    answer: {
      en: "Krishna traces the exact psychology of anger: obsessive desire -> when blocked -> anger (Krodha) -> clouded judgment -> loss of memory of values -> poor decisions. The solution isn't suppressing anger violently, but noticing the trigger early, pausing, and letting go of rigid expectations.",
      te: "కోపానికి మూలం నెరవేరని ఆశ. కోపం వస్తే వివేకం నశిస్తుంది, వివేకం పోతే తప్పు నిర్ణయాలు తీసుకుంటాము అని కృష్ణుడు మనస్తత్వశాస్త్రాన్ని స్పష్టంగా చెప్పాడు. కోపం వచ్చిన క్షణం మాట్లాడకుండా ఆగి, అంచనాలను తగ్గించుకుంటే కోపం సహజంగా చల్లారుతుంది.",
    },
    practice: {
      en: "Pause for 10 seconds before replying when irritated. Drink a sip of cool water and exhale slowly.",
      te: "కోపం వచ్చిన వెంటనే 10 సెకన్లు మౌనంగా ఉండండి. కొంచెం నీళ్లు తాగి నిదానంగా శ్వాస వదలండి.",
    },
  },
  {
    id: "death",
    keywords: ["death", "die", "afterlife", "soul", "atma", "atman", "rebirth", "punarjanma", "mrityu", "chanipothe", "maranam"],
    topic: { en: "Atman, Death & Rebirth", te: "ఆత్మ, మరణం & పునర్జన్మ" },
    verseRef: "Bhagavad Gita 2.20 & 2.22",
    sanskrit: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि । तथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ॥",
    answer: {
      en: "In the Gita, Krishna reveals that the true Self (Atman) is eternal — never born and never destroyed. Just as a person changes out of worn-out clothes into fresh new garments, the eternal soul moves from an aged body into a new experience. Understanding this dissolves fear of mortality and inspires meaningful living.",
      te: "మన నిజమైన స్వరూపమైన ఆత్మ ఎప్పుడూ పుట్టదు, ఎప్పుడూ నశించదు. మనిషి పాత బట్టలు విడిచి కొత్త బట్టలు ధరించినట్లే, ఆత్మ కూడా ఒక శరీరం వదిలి మరో శరీరాన్ని ధరిస్తుందని గీత చెబుతోంది. ఈ జ్ఞానం మరణ భయాన్ని తొలగించి, అర్థవంతమైన జీవితాన్ని గడపమని ప్రోత్సహిస్తుంది.",
    },
    practice: {
      en: "Honor loved ones by carrying forward their kindness, dharma, and values in your daily actions.",
      te: "మన పెద్దల జ్ఞాపకాన్ని వారిలోని మంచితనం, ధర్మం, దయను ఆచరించడం ద్వారా నిలబెట్టండి.",
    },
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
      en: "Moksha is not merely a distant place reached after death — it is inner liberation from greed, fear, ignorance, and endless craving right here in this life (Jivanmukti). It unfolds through selfless action (Karma), wisdom (Jnana), steady meditation (Dhyana), and loving surrender (Bhakti).",
      te: "మోక్షం అంటే కేవలం మరణానంతరం చేరే లోకం మాత్రమే కాదు — ఈ జీవితంలోనే అహంకారం, భయం, లోభం, అజ్ఞానం నుండి పొందే సంపూర్ణ మనశ్స్వాతంత్ర్యం. నిస్వార్థ కర్మ, జ్ఞానం, ధ్యానం, భక్తి ద్వారా మోక్షం లభిస్తుంది.",
    },
    practice: {
      en: "Let go of one small selfish grudge or attachment today and experience the lightness of freedom.",
      te: "ఈ రోజు ఒక చిన్న అహంకారాన్ని లేదా కోపాన్ని వదిలివేసి, ఆ మనస్సు తేలికదనాన్ని అనుభవించండి.",
    },
  },
  {
    id: "mind",
    keywords: ["mind", "focus", "concentration", "distract", "manasu", "control", "meditat", "dhyana", "yoga", "overthink"],
    topic: { en: "Mind Control & Meditation (Dhyana)", te: "మనస్సు నియంత్రణ & ధ్యానం" },
    verseRef: "Bhagavad Gita 6.35 & 6.17",
    sanskrit: "असंशयं महाबाहो मनो दुर्निग्रहं चलम् । अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते ॥",
    answer: {
      en: "Arjuna honestly complains that the mind is as restless and hard to catch as the wind! Krishna agrees — and gives the timeless two-part formula: Abhyasa (gentle, consistent daily practice) and Vairagya (calm detachment from distractions). Even 10 minutes of daily stillness gradually steadies the mind.",
      te: "మనస్సు గాలిలాగా చంచలమైనదని అర్జునుడు చెప్తే, కృష్ణుడు రెండు సులభమైన మార్గాలను చెప్పాడు: అభ్యాసం (ప్రతిరోజూ కొద్దిసేపు నిలకడగా సాధన) మరియు వైరాగ్యం (అనవసర ఆలోచనల నుండి నింపాదిగా విడవడం).",
    },
    practice: {
      en: "Sit straight for 5 minutes every morning, watch your breath naturally, and gently return when thoughts drift.",
      te: "ప్రతి ఉదయం 5 నిమిషాలు నిటారుగా కూర్చుని శ్వాసను గమనించండి. ఆలోచనలు వస్తే మృదువుగా మళ్లీ శ్వాసపైకి రండి.",
    },
    relatedHref: "/japa-mala",
    relatedLabel: "Guided Japa Mala",
  },
  {
    id: "bhakti",
    keywords: ["bhakti", "devotion", "love", "god", "prayer", "puja", "worship", "surrender", "krishna", "shiva", "vishnu", "temple"],
    topic: { en: "Bhakti Yoga (Path of Devotion)", te: "భక్తి యోగం" },
    verseRef: "Bhagavad Gita 9.26",
    sanskrit: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति । तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥",
    answer: {
      en: "God does not seek extravagant rituals or wealth. In Verse 9.26, Krishna says: 'Whoever offers Me a leaf, a flower, a fruit, or even a drop of water with pure love — I joyfully accept it.' Genuine sincerity, gratitude, and love for all beings is the heart of Bhakti.",
      te: "భగవంతునికి ఖరీదైన పూజలు కాదు, స్వచ్ఛమైన ప్రేమే కావాలి. 'ఎవరైతే భక్తితో ఒక ఆకు, పువ్వు, పండు లేదా కొద్దిగా నీరు సమర్పిస్తారో — దాన్ని నేను ఎంతో ప్రేమతో స్వీకరిస్తాను' అని కృష్ణుడు చెప్పాడు.",
    },
    practice: {
      en: "Offer a simple sincere prayer with a flower or clean glass of water, feeling gratitude for today.",
      te: "ఒక పువ్వు లేదా గ్లాసు నీటితో హృదయపూర్వకంగా కృతజ్ఞతతో నమస్కరించండి.",
    },
    relatedHref: "/virtual-pooja",
    relatedLabel: "Perform Virtual Pooja",
  },
  {
    id: "purpose",
    keywords: ["purpose", "goal", "life", "meaning", "career", "success", "confus", "direction", "jeevitam", "lakshyam", "fail"],
    topic: { en: "Finding Purpose & Clarity", te: "జీవిత లక్ష్యం & స్పష్టత" },
    verseRef: "Bhagavad Gita 18.45–46",
    sanskrit: "स्वे स्वे कर्मण्यभिरतः संसिद्धिं लभते नरः ।",
    answer: {
      en: "Krishna teaches that true fulfillment (Samsiddhi) comes when you align your natural strengths with service to others. Stop comparing your journey with someone else's highlight reel. Excellence performed with integrity and service transforms ordinary work into sacred worship.",
      te: "నీ సహజ ప్రతిభను ఇతరులకు ఉపయోగపడేలా నిజాయితీగా ఉపయోగించడంలోనే నిజమైన సఫలత ఉంది. ఇతరులతో పోల్చుకోవడం మాని, నీ పనిని భగవంతునికి అర్పణగా అత్యుత్తమంగా చేస్తే అదే ఆధ్యాత్మిక ఎదుగుదల అవుతుంది.",
    },
    practice: {
      en: "Write down one strength you have and one way it can genuinely help someone else this week.",
      te: "నీలో ఉన్న ఒక మంచి బలాన్ని రాసుకుని, ఈ వారం దానితో ఎవరికైనా సహాయం చేయండి.",
    },
    relatedHref: "/nakshatra-finder",
    relatedLabel: "Find Your Nakshatra",
  },
  {
    id: "om",
    keywords: ["om", "aum", "pranava", "mantra", "gayatri", "sound", "chant", "japa"],
    topic: { en: "Power of Om & Sacred Mantras", te: "ఓంకారం & మంత్ర శక్తి" },
    verseRef: "Bhagavad Gita 8.13",
    sanskrit: "ओमित्येकाक्षरं ब्रह्म व्याहरन्मामनुस्मरन् ।",
    answer: {
      en: "Om (A-U-M) represents the primordial vibration of the universe — encompassing creation, preservation, transformation, and the silence beyond all thought. Chanting a mantra gently slows breathing, calms the nervous system, and aligns awareness with inner harmony.",
      te: "ఓంకారం (అ-ఉ-మ) విశ్వంలోని ఆదిమ ధ్వని. సృష్టి, స్థితి, లయ మరియు ఆపై ఉన్న శాంత మౌనానికి ప్రతీక. మంత్ర జపం శ్వాసను నిదానం చేసి, మనస్సును ఏకాగ్రత మరియు ప్రశాంతత వైపు నడిపిస్తుంది.",
    },
    practice: {
      en: "Chant 27 beads slowly today in the Digital Japa Mala with calm, steady breathing.",
      te: "డిజిటల్ జప మాలలో ఈ రోజు ప్రశాంతంగా 27 సార్లు మంత్ర జపం చేయండి.",
    },
    relatedHref: "/japa-mala",
    relatedLabel: "Open Digital Japa Mala",
  },
];

export function askAiGuru(question: string, lang: Language): { entry: GuruAnswer; matched: boolean } {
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

  if (best && bestScore > 0) {
    return { entry: best, matched: true };
  }

  // Graceful compassionate fallback grounded in the Gita
  return {
    matched: false,
    entry: {
      id: "general-wisdom",
      keywords: [],
      topic: { en: "Timeless Gita Guidance", te: "భగవద్గీత మార్గదర్శనం" },
      verseRef: "Bhagavad Gita 2.48",
      sanskrit: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय । सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥",
      answer: {
        en:
          lang === "te"
            ? ""
            : "Every sincere question is the beginning of wisdom! While I searched my Gita library for that exact topic, remember Lord Krishna's core secret for any situation: remain steady and balanced (Samatva) in both success and setbacks, act with truth and compassion, and never lose faith in your inner strength. Try asking about Karma, Dharma, Stress, Anger, Meditation, Death, Moksha, Bhakti, or Purpose!",
        te: "ప్రతి నిజాయితీ గల ప్రశ్నే జ్ఞానానికి మొదటి మెట్టు! శ్రీ కృష్ణుడు ప్రతి పరిస్థితికీ ఇచ్చిన ప్రధాన మంత్రం: 'జయాపజయాల్లో సమత్వం (సమబుద్ధి) కలిగి ఉండి, సత్యం మరియు కరుణతో నీ కర్మను ఆచరించు.' మీరు కర్మ, ధర్మం, ఒత్తిడి, కోపం, ధ్యానం, మోక్షం, మరణం, భక్తి, జీవిత లక్ష్యం గురించి కూడా అడగవచ్చు!",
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
