export interface Deity {
  id: string;
  name: string;
  nameHindi?: string;
  nameTelugu?: string;
  nameSanskrit?: string;
  category: "trimurti" | "tridevi" | "major" | "avatar" | "other";
  description: string;
  significance: string;
  origin?: string;
  family?: {
    consort?: string;
    children?: string[];
    parents?: string[];
    siblings?: string[];
  };
  avatars?: string[];
  temples?: string[];
  symbols?: { symbol: string; meaning: string }[];
  festivals?: string[];
  offerings?: string[];
  mantras?: { text: string; meaning: string }[];
  stories?: string[];
  teachings?: string[];
  color?: string;
  imageUrl?: string;
  iconEmoji?: string;
  tags?: string[];
}

export interface Festival {
  id: string;
  name: string;
  nameHindi?: string;
  nameTelugu?: string;
  nameSanskrit?: string;
  description: string;
  significance: string;
  deities: string[];
  tithiInfo: string;
  month: string;
  season?: string;
  pujaSteps?: string[];
  pujaItems?: string[];
  foods?: string[];
  regions?: string[];
  mantras?: string[];
  stories?: string[];
  dosDonts?: { dos: string[]; donts: string[] };
  imageUrl?: string;
  iconEmoji?: string;
  tags?: string[];
  category?: string;
}

export interface PanchangamDay {
  date: Date;
  tithi: string;
  tithiNumber: number;
  vara: string;
  nakshatra: string;
  yoga: string;
  karana: string;
  paksha: "Shukla" | "Krishna";
  masa: string;
  ritu: string;
  ayana: string;
  samvatsara: string;
  sunrise: string;
  sunset: string;
  dayLength?: string;
  timezone?: string;
  moonrise: string;
  moonset: string;
  rahuKalam: string;
  yamagandam: string;
  gulikaKalam: string;
  abhijitMuhurtham: string;
  brahmaMuhurtham?: string;
  festivals: string[];
  isEkadashi: boolean;
  isPurnima: boolean;
  isAmavasya: boolean;
  isFestival: boolean;
}

export interface Scripture {
  id: string;
  title: string;
  titleHindi?: string;
  titleTelugu?: string;
  category: "veda" | "upanishad" | "itihasa" | "purana" | "gita" | "other";
  description: string;
  significance: string;
  chapters?: number;
  verses?: number;
  content?: ScriptureChapter[];
  imageUrl?: string;
  iconEmoji?: string;
}

export interface ScriptureChapter {
  number: number;
  title: string;
  titleSanskrit?: string;
  summary: string;
  verses?: Verse[];
  keyTeachings?: string[];
}

export interface Verse {
  number: number;
  sanskrit: string;
  transliteration: string;
  teluguMeaning?: string;
  hindiMeaning?: string;
  englishMeaning: string;
  explanation?: string;
}

export interface Story {
  id: string;
  title: string;
  titleHindi?: string;
  titleTelugu?: string;
  category: string;
  deity?: string;
  description: string;
  story: string;
  characters?: string[];
  moral?: string;
  spiritualSignificance?: string;
  sourceScripture?: string;
  imageUrl?: string;
  iconEmoji?: string;
  isChildFriendly?: boolean;
  tags?: string[];
}

export interface Temple {
  id: string;
  name: string;
  deity: string;
  location: string;
  state: string;
  description: string;
  history: string;
  significance: string;
  architecture?: string;
  festivals?: string[];
  timings?: string;
  imageUrl?: string;
  coordinates?: { lat: number; lng: number };
  officialUrl?: string;
  tags?: string[];
}

export type Language = "en" | "te" | "hi" | "ta" | "kn" | "ml" | "mr" | "gu" | "bn" | "sa";

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  script: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
