export interface QuizQuestion {
  id: string;
  topic: "gita" | "ramayana" | "mahabharata" | "dharma";
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  ref: string;
}

export const QUIZ_TOPICS = [
  { id: "gita" as const, label: "Bhagavad Gita", emoji: "📖", desc: "10 questions on Krishna's timeless teachings" },
  { id: "epics" as const, label: "Ramayana & Mahabharata", emoji: "🏹", desc: "10 questions across both great Itihasas" },
  { id: "mix" as const, label: "Sanatana Dharma Mix", emoji: "🕉️", desc: "10 questions covering Vedas, Festivals & Temples" },
];

export const QUIZ_BANK: QuizQuestion[] = [
  // Bhagavad Gita (10)
  {
    id: "g1", topic: "gita",
    question: "How many chapters (Adhyayas) and verses are in the Bhagavad Gita?",
    options: ["12 chapters, 500 verses", "18 chapters, 700 verses", "16 chapters, 640 verses", "24 chapters, 1000 verses"],
    answerIndex: 1,
    explanation: "The Bhagavad Gita has 18 chapters comprising 700 Sanskrit shlokas spoken on the battlefield of Kurukshetra.",
    ref: "Bhagavad Gita",
  },
  {
    id: "g2", topic: "gita",
    question: "In Gita 2.47 ('Karmanye Vadhikaraste'), what does Krishna advise Arjuna?",
    options: ["Avoid all action completely", "Focus on your right to act, not clinging to results", "Work only for wealth", "Let others decide your duty"],
    answerIndex: 1,
    explanation: "Karma Yoga teaches giving full sincerity to rightful duty without anxious attachment to the outcome.",
    ref: "Bhagavad Gita 2.47",
  },
  {
    id: "g3", topic: "gita",
    question: "According to Gita 2.22, what is changing bodies compared to?",
    options: ["A river meeting the sea", "A person changing worn-out clothes for new ones", "A bird leaving a cage", "Clouds dissolving in sunlight"],
    answerIndex: 1,
    explanation: "The eternal Atman sheds an aged body and adopts a new one just like changing worn-out garments.",
    ref: "Bhagavad Gita 2.22",
  },
  {
    id: "g4", topic: "gita",
    question: "What are the three Gunas (qualities of nature) described in the Gita?",
    options: ["Karma, Dharma, Moksha", "Sattva, Rajas, Tamas", "Prana, Apana, Vyana", "Jnana, Bhakti, Dhyana"],
    answerIndex: 1,
    explanation: "Sattva (harmony/clarity), Rajas (activity/passion), and Tamas (inertia/heaviness) compose all material nature.",
    ref: "Bhagavad Gita 14.5",
  },
  {
    id: "g5", topic: "gita",
    question: "In Gita 9.26, what humble offerings does Lord Krishna say He accepts with joy?",
    options: ["Gold and diamonds", "Only elaborate fire sacrifices", "A leaf, flower, fruit, or water offered with pure devotion", "Royal chariots"],
    answerIndex: 2,
    explanation: "Patram Pushpam Phalam Toyam — pure loving sincerity matters infinitely more than material grandeur.",
    ref: "Bhagavad Gita 9.26",
  },
  {
    id: "g6", topic: "gita",
    question: "What is the 'Vishwarupa' shown by Krishna in Chapter 11?",
    options: ["His childhood flute form", "His magnificent Universal Cosmic Form", "His chariot horses", "A peaceful mountain lake"],
    answerIndex: 1,
    explanation: "Krishna grants Arjuna divine vision (Divya Chakshus) to behold the infinite cosmic form encompassing all worlds.",
    ref: "Bhagavad Gita 11",
  },
  {
    id: "g7", topic: "gita",
    question: "Which two tools does Krishna recommend to steady a restless mind (Gita 6.35)?",
    options: ["Wealth and status", "Abhyasa (practice) and Vairagya (detachment)", "Debate and pride", "Isolation and anger"],
    answerIndex: 1,
    explanation: "Consistent gentle practice paired with calm detachment gradually masters the restless mind.",
    ref: "Bhagavad Gita 6.35",
  },
  {
    id: "g8", topic: "gita",
    question: "What defines 'Yoga' in Bhagavad Gita 2.48?",
    options: ["Extreme physical twisting", "Samatva — equanimity in success and failure", "Sleeping less", "Winning arguments"],
    answerIndex: 1,
    explanation: "'Samatvam Yoga Uchyate' — balanced steadiness of mind amidst praise/blame and gain/loss is true Yoga.",
    ref: "Bhagavad Gita 2.48",
  },
  {
    id: "g9", topic: "gita",
    question: "Who narrated the entire dialogue of the Gita to blind King Dhritarashtra?",
    options: ["Vidura", "Sanjaya", "Bhishma", "Drona"],
    answerIndex: 1,
    explanation: "Sanjaya was gifted divine sight by Sage Vyasa to narrate the battlefield events and Gita verbatim.",
    ref: "Bhagavad Gita 1.1",
  },
  {
    id: "g10", topic: "gita",
    question: "According to Gita 2.62–63, anger directly leads to what?",
    options: ["Sharper logic", "Clouded delusion and loss of clear judgment", "Eternal patience", "Good sleep"],
    answerIndex: 1,
    explanation: "Desire -> anger (Krodha) -> delusion (Sammoha) -> confused memory -> loss of discriminative intellect.",
    ref: "Bhagavad Gita 2.62–63",
  },

  // Ramayana & Mahabharata (10)
  {
    id: "e1", topic: "ramayana",
    question: "Who composed the original Sanskrit Ramayana?",
    options: ["Sage Vyasa", "Sage Valmiki", "Sage Narada", "Kalidasa"],
    answerIndex: 1,
    explanation: "Maharishi Valmiki is celebrated as the Adi Kavi (First Poet) for authoring the Valmiki Ramayana.",
    ref: "Valmiki Ramayana",
  },
  {
    id: "e2", topic: "ramayana",
    question: "Which Kanda (book) of the Ramayana focuses on Hanuman's leap to Lanka and finding Sita?",
    options: ["Bala Kanda", "Ayodhya Kanda", "Sundara Kanda", "Yuddha Kanda"],
    answerIndex: 2,
    explanation: "Sundara Kanda is the fifth book and is revered for awakening courage, faith, and auspiciousness.",
    ref: "Sundara Kanda",
  },
  {
    id: "e3", topic: "ramayana",
    question: "Who reminded Lord Hanuman of his forgotten power to leap across the ocean?",
    options: ["Sugriva", "Jambavan", "Angada", "Vibhishana"],
    answerIndex: 1,
    explanation: "The wise bear king Jambavan awakened Hanuman's latent strength by reminding him of his divine heritage.",
    ref: "Kishkindha Kanda",
  },
  {
    id: "e4", topic: "ramayana",
    question: "What lesson does Shabari's offering of tasted berries teach?",
    options: ["Royal food is required", "Pure love surpasses formality and social status", "Never enter forests", "Berries grow only in summer"],
    answerIndex: 1,
    explanation: "Lord Rama joyfully accepted Shabari's berries and taught her Navadha Bhakti (Nine Forms of Devotion).",
    ref: "Aranya Kanda",
  },
  {
    id: "e5", topic: "ramayana",
    question: "Which brother of Ravana advised him to return Sita and stood with Dharma?",
    options: ["Kumbhakarna", "Vibhishana", "Indrajit", "Maricha"],
    answerIndex: 1,
    explanation: "Vibhishana chose Dharma over family pride and sought Lord Rama's refuge.",
    ref: "Yuddha Kanda",
  },
  {
    id: "e6", topic: "mahabharata",
    question: "Who dictated the Mahabharata and who served as its scribe?",
    options: ["Valmiki & Hanuman", "Vyasa & Lord Ganesha", "Narada & Brahma", "Vasistha & Rama"],
    answerIndex: 1,
    explanation: "Sage Veda Vyasa composed the epic while Lord Ganesha wrote it down without pausing.",
    ref: "Mahabharata (Adi Parva)",
  },
  {
    id: "e7", topic: "mahabharata",
    question: "In the Yaksha Prashna, what did Yudhishthira say is the 'greatest wonder in the world'?",
    options: ["Ocean tides", "People witness death daily yet live as though immortal", "Golden palaces", "Flying chariots"],
    answerIndex: 1,
    explanation: "Yudhishthira's timeless answer impressed Lord Dharma himself, reviving all four Pandava brothers.",
    ref: "Vana Parva",
  },
  {
    id: "e8", topic: "mahabharata",
    question: "Which Pandava brother did Yudhishthira ask the Yaksha to revive first out of fairness?",
    options: ["Arjuna", "Bhima", "Nakula", "Sahadeva"],
    answerIndex: 2,
    explanation: "Choosing Nakula ensured both mothers — Kunti (through Yudhishthira) and Madri (through Nakula) — retained a living son.",
    ref: "Vana Parva",
  },
  {
    id: "e9", topic: "mahabharata",
    question: "How many days did the Kurukshetra war last?",
    options: ["9 days", "14 days", "18 days", "21 days"],
    answerIndex: 2,
    explanation: "The great war lasted 18 days, matching the 18 Parvas of the Mahabharata and 18 chapters of the Gita.",
    ref: "Mahabharata",
  },
  {
    id: "e10", topic: "mahabharata",
    question: "Who revealed himself to Yudhishthira as the Yaksha at the enchanted lake?",
    options: ["Indra", "Lord Dharma (Yama)", "Surya", "Agni"],
    answerIndex: 1,
    explanation: "Lord Dharma tested Yudhishthira's wisdom and impartiality before blessing all five brothers.",
    ref: "Vana Parva",
  },

  // Sanatana Dharma Mix (10)
  {
    id: "d1", topic: "dharma",
    question: "How many sacred Vedas form the foundational Shruti scriptures?",
    options: ["2", "3", "4", "6"],
    answerIndex: 2,
    explanation: "The four Vedas are Rigveda, Yajurveda, Samaveda, and Atharvaveda.",
    ref: "Vedic Tradition",
  },
  {
    id: "d2", topic: "dharma",
    question: "How many Jyotirlingas of Lord Shiva are worshipped across India?",
    options: ["7", "12", "18", "51"],
    answerIndex: 1,
    explanation: "The 12 Jyotirlingas stretch from Somnath and Kedarnath to Srisailam and Rameswaram.",
    ref: "Shiva Purana",
  },
  {
    id: "d3", topic: "dharma",
    question: "What does the Upanishadic phrase 'Ekam Sat Vipra Bahudha Vadanti' mean?",
    options: ["Only one temple is real", "Truth is One; the wise call it by many names", "Never travel abroad", "Silence is forbidden"],
    answerIndex: 1,
    explanation: "From the Rigveda (1.164.46), this verse expresses India's deep pluralism and unity of truth.",
    ref: "Rigveda 1.164.46",
  },
  {
    id: "d4", topic: "dharma",
    question: "How many beads are traditionally counted on a complete Japa Mala?",
    options: ["64", "72", "108", "120"],
    answerIndex: 2,
    explanation: "108 is deeply sacred in Vedic astronomy, Upanishads, and mantra meditation.",
    ref: "Japa Tradition",
  },
  {
    id: "d5", topic: "dharma",
    question: "Which Hindu festival celebrates the six flavors (Shadruchulu) symbolizing life's emotions?",
    options: ["Holi", "Ugadi", "Maha Shivaratri", "Raksha Bandhan"],
    answerIndex: 1,
    explanation: "Ugadi Pachadi blends sweet, sour, bitter, tangy, spicy, and salty — teaching equanimity through all of life.",
    ref: "Ugadi Tradition",
  },
  {
    id: "d6", topic: "dharma",
    question: "Who established the four Char Dham pilgrimage sites across India's four directions?",
    options: ["Adi Shankaracharya", "Tulsidas", "Kabir", "Kalidasa"],
    answerIndex: 0,
    explanation: "In the 8th century CE, Adi Shankaracharya unified Bharat spiritually via Badrinath, Dwarka, Puri, and Rameswaram.",
    ref: "Char Dham Heritage",
  },
  {
    id: "d7", topic: "dharma",
    question: "What is the traditional meaning of 'Namaskaram / Namaste'?",
    options: ["Goodbye forever", "I honor the Divine light within you", "Please sit down", "Good evening only"],
    answerIndex: 1,
    explanation: "Joining palms at the heart honors the shared Atman dwelling within every being.",
    ref: "Hindu Etiquette",
  },
  {
    id: "d8", topic: "dharma",
    question: "Which sacred tithi occurring twice every lunar month is dedicated to Lord Vishnu?",
    options: ["Chaturthi", "Ekadashi", "Shashthi", "Tritiya"],
    answerIndex: 1,
    explanation: "Ekadashi (11th lunar day) is observed with fasting, Tulasi offerings, and Vishnu Sahasranamam.",
    ref: "Panchangam Tradition",
  },
  {
    id: "d9", topic: "dharma",
    question: "How many sacred Shakti Peethas celebrate Goddess Sati / Shakti across the subcontinent?",
    options: ["12", "27", "51", "108"],
    answerIndex: 2,
    explanation: "Traditionally 51 Shakti Peethas mark places where Goddess Sati's sacred parts fell.",
    ref: "Shakti Tradition",
  },
  {
    id: "d10", topic: "dharma",
    question: "Which young boy from the Bhagavata Purana became the eternal Pole Star (Dhruva Tara)?",
    options: ["Prahlada", "Nachiketa", "Dhruva", "Markandeya"],
    answerIndex: 2,
    explanation: "Five-year-old Prince Dhruva's unwavering devotion earned him the unshakable seat of the North Star.",
    ref: "Bhagavata Purana",
  },
];

export function getQuizQuestions(track: "gita" | "epics" | "mix"): QuizQuestion[] {
  if (track === "gita") return QUIZ_BANK.filter((q) => q.topic === "gita");
  if (track === "epics") return QUIZ_BANK.filter((q) => q.topic === "ramayana" || q.topic === "mahabharata");
  return QUIZ_BANK.filter((q) => q.topic === "dharma");
}
