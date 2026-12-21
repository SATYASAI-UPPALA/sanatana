export interface JapaMantra {
  id: string;
  title: string;
  deity: string;
  sanskrit: string;
  transliteration: string;
  meaning: string;
  emoji: string;
  defaultTarget: number;
}

export const JAPA_MANTRAS: JapaMantra[] = [
  {
    id: "om-namah-shivaya",
    title: "Panchakshara Mantra",
    deity: "Lord Shiva",
    sanskrit: "ॐ नमः शिवाय",
    transliteration: "Om Namah Shivaya",
    meaning: "I bow in reverence to Lord Shiva, the auspicious inner Self.",
    emoji: "🕉️",
    defaultTarget: 108,
  },
  {
    id: "om-namo-narayanaya",
    title: "Ashtakshara Mantra",
    deity: "Lord Vishnu",
    sanskrit: "ॐ नमो नारायणाय",
    transliteration: "Om Namo Narayanaya",
    meaning: "I bow to Narayana, the supreme refuge of all beings.",
    emoji: "🔵",
    defaultTarget: 108,
  },
  {
    id: "hare-krishna",
    title: "Maha Mantra",
    deity: "Lord Krishna & Rama",
    sanskrit: "हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे | हरे राम हरे राम राम राम हरे हरे",
    transliteration: "Hare Krishna Hare Krishna Krishna Krishna Hare Hare | Hare Rama Hare Rama Rama Rama Hare Hare",
    meaning: "A loving call to the divine energy (Hara), the all-attractive Lord (Krishna), and the source of joy (Rama).",
    emoji: "🪈",
    defaultTarget: 108,
  },
  {
    id: "om-gam-ganapataye",
    title: "Ganesha Mula Mantra",
    deity: "Lord Ganesha",
    sanskrit: "ॐ गं गणपतये नमः",
    transliteration: "Om Gam Ganapataye Namah",
    meaning: "I bow to Lord Ganesha, remover of obstacles and bestower of wisdom.",
    emoji: "🐘",
    defaultTarget: 108,
  },
  {
    id: "gayatri",
    title: "Gayatri Mantra",
    deity: "Savitr (Solar Illumination)",
    sanskrit: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्",
    transliteration: "Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat",
    meaning: "We meditate on the radiant glory of the Supreme Light; may it illuminate our intellect.",
    emoji: "☀️",
    defaultTarget: 108,
  },
  {
    id: "mahamrityunjaya",
    title: "Mahamrityunjaya Mantra",
    deity: "Lord Shiva (Tryambaka)",
    sanskrit: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् | उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्",
    transliteration: "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam | Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat",
    meaning: "We worship the three-eyed Shiva who nourishes all. May He liberate us into immortality.",
    emoji: "🔱",
    defaultTarget: 108,
  },
  {
    id: "om-shrim-lakshmi",
    title: "Mahalakshmi Mantra",
    deity: "Goddess Lakshmi",
    sanskrit: "ॐ श्रीं महालक्ष्म्यै नमः",
    transliteration: "Om Shrim Mahalakshmyai Namah",
    meaning: "I bow to Goddess Mahalakshmi, embodiment of grace, harmony, and prosperity.",
    emoji: "🌼",
    defaultTarget: 108,
  },
  {
    id: "om-aim-saraswati",
    title: "Saraswati Bija Mantra",
    deity: "Goddess Saraswati",
    sanskrit: "ॐ ऐं सरस्वत्यै नमः",
    transliteration: "Om Aim Saraswatyai Namah",
    meaning: "I bow to Goddess Saraswati, bestower of clarity, wisdom, and sacred learning.",
    emoji: "🎵",
    defaultTarget: 108,
  },
  {
    id: "sri-ram",
    title: "Sri Rama Nama",
    deity: "Lord Rama",
    sanskrit: "श्री राम जय राम जय जय राम",
    transliteration: "Sri Ram Jai Ram Jai Jai Ram",
    meaning: "Victory to Lord Rama — the embodiment of Dharma, compassion, and steadfastness.",
    emoji: "🏹",
    defaultTarget: 108,
  },
];
