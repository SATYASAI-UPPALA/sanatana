export type StotramCategory =
  | "chalisa"
  | "ashtottaram"
  | "stotram"
  | "sahasranamam"
  | "aarti";

export type StotramDeityId =
  | "shiva"
  | "vishnu"
  | "hanuman"
  | "ganesha"
  | "lakshmi"
  | "durga"
  | "venkateswara"
  | "saraswati"
  | "subrahmanya"
  | "navagraha";

export interface LocalizedText {
  en: string;
  te?: string;
  hi?: string;
  sa?: string;
  [lang: string]: string | undefined;
}

export interface StotramVerse {
  /** 1-based stanza or name number (1..108 for Ashtottaram). */
  index: number;
  /** Optional display label (e.g., "Doha 1", "Chaupai 1", "Verse 1"). */
  label?: LocalizedText;
  /** Original script & transliteration lines for chanting. */
  text: {
    sa?: string;
    te?: string;
    hi?: string;
    en: string;
  };
  /** Concise meaning / Phala note for each stanza or name. */
  meaning?: LocalizedText;
}

export interface StotramSource {
  name: string;
  url: string;
  license: string;
}

export interface StotramEntry {
  id: string;
  slug: string;
  deity: StotramDeityId;
  deityName: LocalizedText;
  category: StotramCategory;
  title: LocalizedText;
  subtitle?: LocalizedText;
  composer?: LocalizedText;
  source: StotramSource;
  /** English weekday names used for linking from Rashi/Nakshatra calculator. */
  recommended_day: string[];
  recommended_day_label: LocalizedText;
  estimatedMinutes: number;
  totalCount: number;
  /** Brief summary of benefits / Phala Sruti. */
  significance: LocalizedText;
  /** Structured stanzas or numbered 108 names. */
  verses: StotramVerse[];
  tags: string[];
}

export interface StotramLibraryData {
  version: string;
  generatedAt: string;
  license: string;
  items: StotramEntry[];
}

/** Pick localized text with graceful fallback to English. */
export function pickLocalized(
  text: LocalizedText | undefined,
  lang: string,
  fallback = ""
): string {
  if (!text) return fallback;
  return text[lang] || text.en || text.te || text.hi || text.sa || fallback;
}

export const STOTRAM_DEITIES: {
  id: StotramDeityId;
  emoji: string;
  label: LocalizedText;
  godPageId?: string;
}[] = [
  { id: "hanuman", emoji: "🙏", label: { en: "Hanuman", te: "హనుమంతుడు", hi: "हनुमान" }, godPageId: "hanuman" },
  { id: "venkateswara", emoji: "🪷", label: { en: "Venkateswara", te: "వేంకటేశ్వరుడు", hi: "वेंकटेश्वर" }, godPageId: "vishnu" },
  { id: "shiva", emoji: "🔱", label: { en: "Shiva", te: "శివుడు", hi: "शिव" }, godPageId: "shiva" },
  { id: "vishnu", emoji: "🦚", label: { en: "Vishnu", te: "విష్ణుమూర్తి", hi: "विष्णु" }, godPageId: "vishnu" },
  { id: "ganesha", emoji: "🐘", label: { en: "Ganesha", te: "గణేశుడు", hi: "गणेश" }, godPageId: "ganesha" },
  { id: "lakshmi", emoji: "🌸", label: { en: "Lakshmi", te: "లక్ష్మీదేవి", hi: "लक्ष्मी" }, godPageId: "lakshmi" },
  { id: "durga", emoji: "🦁", label: { en: "Durga", te: "దుర్గాదేవి", hi: "दुर्गा" }, godPageId: "durga" },
  { id: "saraswati", emoji: "🎵", label: { en: "Saraswati", te: "సరస్వతీదేవి", hi: "सरस्वती" }, godPageId: "saraswati" },
  { id: "subrahmanya", emoji: "🦚", label: { en: "Subrahmanya", te: "సుబ్రహ్మణ్య స్వామి", hi: "सुब्रह्मण्य" } },
  { id: "navagraha", emoji: "🪐", label: { en: "Navagraha", te: "నవగ్రహాలు", hi: "नवग्रह" } },
];

export const STOTRAM_CATEGORIES: {
  id: StotramCategory;
  emoji: string;
  label: LocalizedText;
}[] = [
  { id: "chalisa", emoji: "📿", label: { en: "Chalisa", te: "చాలీసా", hi: "चालीसा" } },
  { id: "ashtottaram", emoji: "🔢", label: { en: "Ashtottaram (108 Names)", te: "అష్టోత్తరం (108 నామాలు)", hi: "अष्टोत्तरम (108 नाम)" } },
  { id: "stotram", emoji: "📜", label: { en: "Stotram", te: "స్తోత్రం", hi: "स्तोत्रम्" } },
  { id: "sahasranamam", emoji: "✨", label: { en: "Sahasranamam", te: "సహస్రనామం", hi: "सहस्रनाम" } },
  { id: "aarti", emoji: "🪔", label: { en: "Aarti", te: "హారతి", hi: "आरती" } },
];
