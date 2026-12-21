export interface CultureTopicEntry {
  id: string;
  title: string;
  description: string;
  emoji: string;
  color: string;
  dedicatedRoute?: string;
  content: { heading: string; body: string }[];
}

export const CULTURE_TOPICS: CultureTopicEntry[] = [
  {
    id: "philosophy",
    title: "Hindu Philosophy",
    description: "Dharma, Karma, Moksha, Artha, Kama — the six schools of philosophy and core concepts of Sanatana Dharma.",
    emoji: "🧘",
    color: "from-violet-500 to-purple-600",
    content: [
      {
        heading: "What is Sanatana Dharma?",
        body: "Sanatana Dharma means 'the eternal way of living in accordance with cosmic truth.' It encompasses ethics, metaphysics, cosmology, ritual, and contemplative practice rather than relying on a single founder or creed.",
      },
      {
        heading: "The Six Schools of Philosophy (Shad Darshanas)",
        body: "1. Nyaya — Logic and epistemology (Gautama Muni)\n2. Vaisheshika — Atomism and categories (Kanada)\n3. Samkhya — Analysis of consciousness (Purusha) and matter (Prakriti) (Kapila)\n4. Yoga — Practical discipline of the mind (Patanjali)\n5. Mimamsa — Vedic ritual hermeneutics (Jaimini)\n6. Vedanta — Inquiry into Brahman and the Upanishads (Badarayana/Vyasa)",
      },
      {
        heading: "Purushartha — The Four Goals of Human Life",
        body: "Dharma (righteousness and duty), Artha (ethical prosperity), Kama (wholesome joy and desire), and Moksha (spiritual liberation) — together these four frame a balanced, purposeful life.",
      },
      {
        heading: "Brahman, Atman, and Maya",
        body: "Brahman is the infinite, eternal ultimate reality. Atman is the inner Self. Maya explains how the one appears as the diverse changing world. The Upanishads proclaim their deepest unity (Tat tvam asi — That thou art).",
      },
    ],
  },
  {
    id: "symbols",
    title: "Hindu Symbols & Their Meanings",
    description: "Om, Swastika, Lotus, Trishula, Shankha, Sudarshana Chakra — the deep symbolism behind sacred Hindu symbols.",
    emoji: "🔱",
    color: "from-orange-500 to-amber-600",
    content: [
      {
        heading: "Om (ॐ)",
        body: "The primordial sacred sound representing creation, preservation, and dissolution, as well as the waking, dreaming, deep sleep, and transcendent (Turiya) states of consciousness.",
      },
      {
        heading: "Swastika (卐)",
        body: "An ancient symbol of auspiciousness, wellbeing, and harmony ('su' = good, 'asti' = being), shared across Hindu, Buddhist, and Jain traditions for millennia. It bears no relation to 20th-century political misappropriation.",
      },
      {
        heading: "Lotus (Padma)",
        body: "Rising cleanly out of muddy water, the lotus represents spiritual purity, detachment, and awakening amidst worldly life. Associated with Brahma, Lakshmi, Saraswati, and Vishnu.",
      },
      {
        heading: "Trishula (Trident)",
        body: "Lord Shiva's emblem representing the three functions of cosmos (creation, preservation, transformation), the three gunas (Sattva, Rajas, Tamas), and the subtle nadis (Ida, Pingala, Sushumna).",
      },
      {
        heading: "Shankha (Conch Shell)",
        body: "Held by Lord Vishnu, its resonant sound echoes Om, dispelling ignorance and heralding righteousness and auspicious beginnings.",
      },
    ],
  },
  {
    id: "daily-wisdom",
    title: "Daily Spiritual Wisdom",
    description: "Bhagavad Gita quotes, shlokas, teachings on living a dharmic life, and daily inspiration.",
    emoji: "☀️",
    color: "from-yellow-500 to-amber-500",
    dedicatedRoute: "/culture/daily-wisdom",
    content: [],
  },
  {
    id: "jyotirlingas",
    title: "12 Jyotirlingas",
    description: "The 12 sacred abodes of Lord Shiva as pillars of cosmic light across the Indian subcontinent.",
    emoji: "🕉️",
    color: "from-gray-600 to-gray-700",
    content: [
      {
        heading: "What is a Jyotirlinga?",
        body: "A Jyotirlinga marks a site where Lord Shiva manifested as an endless pillar of light (Jyoti = light, Linga = sign). Twelve principal shrines span India from the Himalayas to Tamil Nadu and Gujarat to Jharkhand.",
      },
      {
        heading: "The 12 Jyotirlingas",
        body: "1. Somnath — Prabhas Patan, Gujarat\n2. Mallikarjuna — Srisailam, Andhra Pradesh\n3. Mahakaleswar — Ujjain, Madhya Pradesh\n4. Omkareshwar — Khandwa, Madhya Pradesh\n5. Vaidyanath — Deoghar, Jharkhand\n6. Bhimashankar — Pune district, Maharashtra\n7. Ramanathaswamy — Rameswaram, Tamil Nadu\n8. Nageshwar — Dwarka, Gujarat\n9. Kashi Vishwanath — Varanasi, Uttar Pradesh\n10. Trimbakeshwar — Nashik, Maharashtra\n11. Kedarnath — Rudraprayag, Uttarakhand\n12. Ghrishneshwar — Chhatrapati Sambhajinagar, Maharashtra",
      },
      {
        heading: "Significance of the Pilgrimage",
        body: "Visiting the 12 Jyotirlingas — or devoutly reciting the Dwadasa Jyotirlinga Stotram daily — is traditionally cherished as deeply purifying and liberating.",
      },
    ],
  },
  {
    id: "char-dham",
    title: "Char Dham",
    description: "The four sacred abodes — Badrinath, Dwarka, Puri, and Rameswaram — the most important Hindu pilgrimage circuit.",
    emoji: "🏔️",
    color: "from-blue-500 to-indigo-600",
    content: [
      {
        heading: "What is Char Dham?",
        body: "Traditional Char Dham designates four cardinal pilgrimage sites across India organized by Adi Shankaracharya in the 8th century CE: Badrinath (North), Dwarka (West), Puri (East), and Rameswaram (South).",
      },
      {
        heading: "Badrinath (North — Uttarakhand)",
        body: "High in the Himalayas at 3,133m on the Alaknanda river, dedicated to Lord Badrinarayan (Vishnu). Open roughly six months each year.",
      },
      {
        heading: "Dwarka (West — Gujarat)",
        body: "Coastal Gujarat — the legendary kingdom of Lord Krishna and home to the Dwarkadhish Temple, celebrated as both a Char Dham and Divya Desam.",
      },
      {
        heading: "Puri (East — Odisha)",
        body: "Home to Lord Jagannath, Balabhadra, and Subhadra, renowned for its monumental Kalinga temple and annual Rath Yatra.",
      },
      {
        heading: "Rameswaram (South — Tamil Nadu)",
        body: "On Pamban Island, uniting Shaiva and Vaishnava devotion — revered both as a Jyotirlinga and the place where Lord Rama prayed before crossing to Lanka.",
      },
    ],
  },
  {
    id: "shakti-peethas",
    title: "51 Shakti Peethas",
    description: "The 51 sacred goddess temples where parts of Sati's body fell — the most sacred Devi temples in Hinduism.",
    emoji: "⚔️",
    color: "from-red-500 to-rose-600",
    content: [
      {
        heading: "Origin of the Shakti Peethas",
        body: "According to Puranic tradition, when Goddess Sati gave up her body after Daksha's yajna, Lord Shiva wandered in grief carrying her. To restore cosmic balance, Lord Vishnu's Sudarshana Chakra gently dispersed her form across the subcontinent. Wherever parts fell, sacred Shakti Peethas arose.",
      },
      {
        heading: "Major Shakti Peethas (Examples)",
        body: "Note: Exact lists vary between regional texts (51, 52, or 108, plus the 18 Maha Shakti Peethas). Well-known shrines include:\n• Kamakhya (Assam) — one of the oldest centers of Shakti worship\n• Kalighat (Kolkata, West Bengal)\n• Vaishno Devi / Jwalaji (traditions vary across northern India)\n• Vishalakshi (Varanasi, Uttar Pradesh)\n• Mahalakshmi / Ambabai (Kolhapur, Maharashtra)\n• Chamundeshwari (Mysuru, Karnataka)\n• Bhramaramba (Srisailam, Andhra Pradesh) — uniquely both a Jyotirlinga & Shakti Peetha site\n• Jogulamba (Alampur, Telangana)\n• Kanaka Durga / Sati Peethas across Andhra, Tamil Nadu, Kerala, Nepal, Bangladesh, and Sri Lanka",
      },
      {
        heading: "Spiritual Significance",
        body: "Each Shakti Peetha pairs a form of Devi with a protective Bhairava manifestation of Shiva, symbolizing the inseparable unity of consciousness (Shiva) and dynamic cosmic energy (Shakti).",
      },
    ],
  },
  {
    id: "divya-desams",
    title: "108 Divya Desams",
    description: "The 108 Vishnu temples glorified by the Alvars — the most sacred Vaishnava pilgrimage sites.",
    emoji: "🌸",
    color: "from-blue-600 to-cyan-700",
    content: [
      {
        heading: "What are the Divya Desams?",
        body: "The 108 Divya Desams are sacred abodes of Lord Vishnu praised in the 4,000 Tamil devotional hymns (Nalayira Divya Prabandham) composed by the twelve Alvar saints between the 6th and 9th centuries CE.",
      },
      {
        heading: "Geographic Distribution",
        body: "Of the 108 Divya Desams, 106 are on Earth (most across Tamil Nadu and Kerala, plus Andhra Pradesh, Uttar Pradesh, Uttarakhand, and Gujarat — including Tirupati, Srirangam, Kanchipuram, Badrinath, Mathura, Ayodhya, Dwarka, and Muktinath in Nepal). The final two — Thiruparkadal (Ocean of Milk) and Paramapadam (Vaikunta) — are celestial realms.",
      },
      {
        heading: "The Five Postures of Vishnu",
        body: "Across these shrines, Lord Vishnu is revered in standing (Nindra), seated (Iruntha), reclining (Kidantha), walking (Nadandha), and cosmic postures — celebrating the divine presence accessible in every state of life.",
      },
    ],
  },
  {
    id: "sacred-rivers",
    title: "Sacred Rivers of India",
    description: "Ganga, Yamuna, Godavari, Saraswati, Narmada, Krishna, Kaveri — the seven sacred rivers of Hinduism.",
    emoji: "🌊",
    color: "from-cyan-500 to-blue-600",
    content: [
      {
        heading: "The Sapta Sindhu & Seven Sacred Rivers",
        body: "Traditional daily invocation remembers seven sacred rivers across the length and breadth of India:\n\"Gange cha Yamune chaiva Godavari Saraswati | Narmade Sindhu Kaveri jalesmin sannidhim kuru ||\"",
      },
      {
        heading: "Ganga & Yamuna",
        body: "Originating in the Himalayas, the Ganga is revered as Mother (Ganga Maa) and purifier. Her confluence with the Yamuna and the subtle Saraswati at Prayagraj (Triveni Sangam) hosts the historic Kumbh Mela.",
      },
      {
        heading: "Godavari, Narmada, Krishna & Kaveri",
        body: "• Godavari (Dakshin Ganga) — central & southern India's longest river, famed for Pushkaralu\n• Narmada — uniquely circumambulated on foot in the Narmada Parikrama pilgrimage\n• Krishna — nourishes Maharashtra, Karnataka, Telangana & Andhra Pradesh\n• Kaveri — sacred lifeline of Karnataka and Tamil Nadu, cradling Srirangam",
      },
      {
        heading: "Ecology as Sacred Duty",
        body: "Revering rivers as living mothers reminds every generation that keeping water pure and ecosystems thriving is itself a form of Dharma.",
      },
    ],
  },
  {
    id: "yoga-paths",
    title: "Four Paths of Yoga",
    description: "Karma Yoga (action), Bhakti Yoga (devotion), Jnana Yoga (knowledge), Raja Yoga (meditation) — the four paths to moksha.",
    emoji: "🧘",
    color: "from-green-500 to-emerald-600",
    content: [
      {
        heading: "Karma Yoga — The Path of Selfless Action",
        body: "Performing duties wholeheartedly as an offering to the Divine without clinging to outcomes. The Bhagavad Gita (3.19) teaches: act with skill and equanimity, turning everyday work into worship.",
      },
      {
        heading: "Bhakti Yoga — The Path of Devotion",
        body: "Loving surrender to a personal form of the Divine. The Bhagavata Purana (7.5.23) lists the nine forms of Bhakti (Navavidha Bhakti):\n1. Shravana (listening to sacred glories)\n2. Kirtana (singing/chanting)\n3. Smarana (constant remembrance)\n4. Padasevana (serving the feet)\n5. Archana (ritual worship)\n6. Vandana (salutation/bowing)\n7. Dasya (humble servitude)\n8. Sakhya (friendship)\n9. Atma-nivedana (complete self-surrender)",
      },
      {
        heading: "Jnana Yoga — The Path of Knowledge",
        body: "Direct inquiry into the nature of Atman and Brahman through Viveka (discrimination), Vairagya (detachment), Shad-sampat (six inner virtues), and Mumukshutva (sincere longing for liberation).",
      },
      {
        heading: "Raja Yoga — The Path of Meditation",
        body: "Patanjali's eight-limbed (Ashtanga) path harmonizing body, breath, and mind: Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana, and Samadhi.",
      },
    ],
  },
  {
    id: "hinduism-basics",
    title: "Understanding Hinduism",
    description: "What is Sanatana Dharma? The basic concepts, beliefs, and practices of Hinduism for beginners.",
    emoji: "📚",
    color: "from-amber-500 to-orange-600",
    content: [
      {
        heading: "What Makes Hinduism Unique?",
        body: "One of the world's oldest living spiritual traditions, Hinduism has no single founder, no single mandatory creed, and no central church. It embraces astonishing diversity across sampradayas, languages, and personal paths.",
      },
      {
        heading: "Key Shared Concepts",
        body: "1. Brahman — Infinite ultimate reality underlying all existence\n2. Atman — The eternal inner Self\n3. Karma — Moral law of cause and effect\n4. Dharma — Right living and cosmic harmony\n5. Samsara — Cycle of birth, death, and rebirth\n6. Moksha — Liberation and freedom from ignorance\n7. Ahimsa & Satya — Non-violence and truthfulness",
      },
      {
        heading: "Hindu Sacred Texts",
        body: "Shruti ('that which is heard'): The four Vedas and Principal Upanishads.\nSmriti ('that which is remembered'): Bhagavad Gita, Ramayana, Mahabharata, Puranas, Dharmashastras, and Agamas.",
      },
    ],
  },
  {
    id: "classical-arts",
    title: "Classical Indian Arts",
    description: "Bharatanatyam, Kuchipudi, Carnatic Music, Hindustani Music — the sacred arts born from Hindu tradition.",
    emoji: "🎭",
    color: "from-pink-500 to-rose-600",
    content: [
      {
        heading: "Art as Sacred Offering (Natya & Sangita)",
        body: "Rooted in the Samaveda and Sage Bharata's Natya Shastra, classical dance and music evolved inside temples and courts as vehicles for storytelling, devotion (Bhakti), and emotional refinement (Rasa).",
      },
      {
        heading: "Classical Dance Traditions",
        body: "• Bharatanatyam (Tamil Nadu) — geometric precision, expressive abhinaya, temple sculpture poses\n• Kuchipudi (Andhra Pradesh) — graceful storytelling blending dance, drama, and rhythm\n• Odissi (Odisha) — fluid tribhanga postures inspired by Konark & Puri carvings\n• Kathak (North India) — rhythmic footwork & epic narration\n• Kathakali & Mohiniyattam (Kerala), Manipuri (Manipur), and Sattriya (Assam)",
      },
      {
        heading: "Classical Music Traditions",
        body: "Both Carnatic (southern) and Hindustani (northern) systems rest on Raga (melodic framework) and Tala (rhythmic cycle), inspired by devotion, seasons, and times of day.",
      },
    ],
  },
  {
    id: "ayurveda",
    title: "Ayurveda & Dharmic Living",
    description: "The science of life rooted in Vedic tradition — diet, lifestyle, and wellness based on Hindu philosophy.",
    emoji: "🌿",
    color: "from-green-600 to-teal-700",
    content: [
      {
        heading: "What is Ayurveda?",
        body: "Ayurveda ('science of life') is a classical Indian wellness tradition closely connected with the Atharvaveda and foundational texts such as Charaka Samhita and Sushruta Samhita. It emphasizes prevention, balance, and harmony with nature.",
      },
      {
        heading: "The Five Elements & Three Doshas",
        body: "Everything reflects five elements (Pancha Mahabhutas): Space, Air, Fire, Water, and Earth. In the body they manifest as three functional energies (Doshas):\n• Vata (Air + Space) — movement & creativity\n• Pitta (Fire + Water) — digestion & transformation\n• Kapha (Water + Earth) — structure & stability",
      },
      {
        heading: "Dinacharya & Sattvic Living",
        body: "Traditional routines include waking early (Brahma Muhurta), mindful seasonal eating (Ritucharya), gentle yoga/pranayama, clean freshly cooked sattvic foods, and restful sleep. Note: For medical conditions, always consult licensed healthcare professionals.",
      },
    ],
  },
];

export const WISDOM_QUOTES = [
  { text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन", source: "Bhagavad Gita 2.47", meaning: "You have a right to perform your duty but not to the fruits of your actions." },
  { text: "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः", source: "Upanishads", meaning: "May all beings be happy. May all beings be free from illness." },
  { text: "अहं ब्रह्मास्मि", source: "Brihadaranyaka Upanishad", meaning: "I am Brahman (the universal consciousness)." },
  { text: "तत् त्वम् असि", source: "Chandogya Upanishad", meaning: "That Thou Art — the individual soul is the universal soul." },
];

export function getCultureTopicById(id: string): CultureTopicEntry | undefined {
  return CULTURE_TOPICS.find((c) => c.id === id && !c.dedicatedRoute);
}
