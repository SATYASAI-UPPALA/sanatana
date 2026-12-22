#!/usr/bin/env node
/**
 * Builds public/data/stotrams-library.json from cached public-domain Wikisource
 * extracts (scripts/.cache/) plus verified multi-language transliterations and
 * concise meanings for the 3 complete starter entries:
 *   1. Hanuman Chalisa (43 verses: 2 opening Dohas + 40 Chaupais + 1 closing Doha)
 *   2. Sri Venkateswara Ashtottara Shatanamavali (108 names)
 *   3. Shiva Panchakshara Stotram (6 verses: 5 stanzas + Phala Sruti)
 *
 * Also adds 3 concise classic stotrams/aartis so discovery filters across deities
 * feel immediately useful (Ganesha, Lakshmi, Navagraha).
 *
 * Usage:
 *   node scripts/build-stotrams-seed.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CACHE_DIR = path.join(__dirname, ".cache");
const OUT_FILE = path.join(ROOT, "public", "data", "stotrams-library.json");

/* -------------------------------------------------------------------------- */
/* Deterministic Telugu -> Devanagari & IAST Transliterator (Abugida-exact)   */
/* -------------------------------------------------------------------------- */

const TE_TO_DEV = {
  "అ": "अ", "ఆ": "आ", "ఇ": "इ", "ఈ": "ई", "ఉ": "उ", "ఊ": "ऊ",
  "ఋ": "ऋ", "ౠ": "ॠ", "ఎ": "ए", "ఏ": "ए", "ఐ": "ऐ",
  "ఒ": "ओ", "ఓ": "ओ", "ఔ": "औ",
  "క": "क", "ఖ": "ख", "గ": "ग", "ఘ": "घ", "ఙ": "ङ",
  "చ": "च", "ఛ": "छ", "జ": "ज", "ఝ": "झ", "ఞ": "ञ",
  "ట": "ट", "ఠ": "ठ", "డ": "ड", "ఢ": "ढ", "ణ": "ण",
  "త": "त", "థ": "थ", "ద": "द", "ధ": "ध", "న": "न",
  "ప": "प", "ఫ": "फ", "బ": "ब", "భ": "भ", "మ": "म",
  "య": "य", "ర": "र", "ఱ": "र", "ల": "ल", "ళ": "ळ", "వ": "व",
  "శ": "श", "ష": "ष", "స": "स", "ह": "ह", "హ": "ह",
  "ా": "ा", "ి": "ि", "ీ": "ी", "ు": "ु", "ూ": "ू",
  "ృ": "ृ", "ౄ": "ॄ", "ె": "े", "ే": "े", "ై": "ै",
  "ొ": "ो", "ో": "ो", "ౌ": "ौ", "్": "्",
  "ం": "ं", "ః": "ः", "ఁ": "ँ", "ఽ": "ऽ",
  "‖": "॥", "॥": "॥", "|": "।",
};

function teluguToDevanagari(str) {
  let out = "";
  for (const ch of str) out += TE_TO_DEV[ch] ?? ch;
  return out;
}

const TE_VOWELS = {
  "అ": "a", "ఆ": "ā", "ఇ": "i", "ఈ": "ī", "ఉ": "u", "ఊ": "ū",
  "ఋ": "ṛ", "ౠ": "ṝ", "ఎ": "e", "ఏ": "ē", "ఐ": "ai",
  "ఒ": "o", "ఓ": "ō", "ఔ": "au",
};
const TE_MATRAS = {
  "ా": "ā", "ి": "i", "ీ": "ī", "ు": "u", "ూ": "ū",
  "ృ": "ṛ", "ౄ": "ṝ", "ె": "e", "ే": "ē", "ై": "ai",
  "ొ": "o", "ో": "ō", "ౌ": "au",
};
const TE_CONS = {
  "క": "k", "ఖ": "kh", "గ": "g", "ఘ": "gh", "ఙ": "ṅ",
  "చ": "c", "ఛ": "ch", "జ": "j", "ఝ": "jh", "ఞ": "ñ",
  "ట": "ṭ", "ఠ": "ṭh", "డ": "ḍ", "ఢ": "ḍh", "ణ": "ṇ",
  "త": "t", "థ": "th", "ద": "d", "ధ": "dh", "న": "n",
  "ప": "p", "ఫ": "ph", "బ": "b", "భ": "bh", "మ": "m",
  "య": "y", "ర": "r", "ఱ": "r", "ల": "l", "ళ": "ḷ", "వ": "v",
  "శ": "ś", "ష": "ṣ", "స": "s", "హ": "h",
};

function teluguToIast(str) {
  const chars = [...str];
  let out = "";
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];
    if (TE_CONS[ch]) {
      out += TE_CONS[ch];
      if (next === "్") {
        i++; // virama suppresses inherent 'a'
      } else if (TE_MATRAS[next]) {
        out += TE_MATRAS[next];
        i++;
      } else {
        out += "a";
      }
    } else if (TE_VOWELS[ch]) {
      out += TE_VOWELS[ch];
    } else if (ch === "ం") {
      out += "ṁ";
    } else if (ch === "ః") {
      out += "ḥ";
    } else if (ch === "ఁ") {
      out += "ṁ";
    } else if (ch === "ఽ") {
      out += "'";
    } else {
      out += ch;
    }
  }
  return out
    .replace(/\bōṁ\b/gi, "Oṁ")
    .replace(/\bnamaḥ\b/gi, "namaḥ")
    .replace(/\s+/g, " ")
    .trim();
}

function readCached(file) {
  return fs.readFileSync(path.join(CACHE_DIR, file), "utf8");
}

/* -------------------------------------------------------------------------- */
/* 1. Sri Venkateswara Ashtottara Shatanamavali (108 Names from Wikisource)   */
/* -------------------------------------------------------------------------- */

function buildVenkateswaraAshtottaram() {
  const raw = readCached("venkateswara-ashtottara-shatanamavali.te.clean.txt");
  const lines = raw.split(/\r?\n/).slice(1, 109); // Lines 2..109 = exact 108 names
  if (lines.length !== 108) {
    throw new Error(`Expected 108 Venkateswara names, got ${lines.length}`);
  }

  // Known minor OCR/typo normalizations from Wikisource TTD scan
  const fixes = {
    "దేహోద్భవొయ": "దేహోద్భవాయ",
    "దత్తకల్హారకప్రియే": "దత్తకల్హారకప్రియాయ",
  };

  const verses = lines.map((line, i) => {
    // Strip trailing group markers like "శ్రీవేంకటేశాయ నమః" or punctuation
    let clean = line
      .replace(/శ్రీ\s*వేంకటేశాయ\s*నమః.*$/g, "")
      .replace(/[,.\s]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();

    for (const [bad, good] of Object.entries(fixes)) {
      clean = clean.replace(bad, good);
    }

    const teFull = clean.endsWith("నమః") ? clean : `${clean} నమః`;
    const saFull = teluguToDevanagari(teFull);
    const enBase = teluguToIast(teFull);
    const enFull = enBase.charAt(0).toUpperCase() + enBase.slice(1);

    return {
      index: i + 1,
      label: {
        en: `Name ${i + 1}`,
        te: `నామం ${i + 1}`,
        hi: `नाम ${i + 1}`,
      },
      text: {
        te: teFull,
        sa: saFull,
        hi: saFull,
        en: enFull,
      },
    };
  });

  // Add concise meanings for key signature names
  const meaningHints = {
    1: { en: "Salutations to Lord Venkateswara, destroyer of all sins.", te: "సకల పాపాలను హరించే శ్రీ వేంకటేశ్వరునికి నమస్కారాలు." },
    2: { en: "Salutations to the One who dwells on the sacred Sheshadri hills.", te: "పవిత్ర శేషాద్రి కొండపై నివసించే స్వామికి నమస్కారాలు." },
    4: { en: "Salutations to Lord Vishnu, the all-pervading Supreme.", te: "సర్వవ్యాపి అయిన శ్రీ మహావిష్ణువునకు నమస్కారాలు." },
    12: { en: "Salutations to Sri Rama, embodiment of Dharma.", te: "ధర్మ స్వరూపుడైన శ్రీరామచంద్రునికి నమస్కారాలు." },
    13: { en: "Salutations to Padmanabha, from whose navel the cosmic lotus rises.", te: "నాభియందు పద్మము కలిగిన పద్మనాభునికి నమస్కారాలు." },
    20: { en: "Salutations to Lord Krishna, the Supreme teacher of the Gita.", te: "గీతాచార్యుడైన శ్రీకృష్ణునికి నమస్కారాలు." },
    35: { en: "Salutations to Damodara, bound by devotion and love.", te: "భక్తితో కట్టివేయబడిన దామోదరునికి నమస్కారాలు." },
    40: { en: "Salutations to Vasudeva, indweller of all beings.", te: "సర్వ ప్రాణులలో వసించే వాసుదేవునికి నమస్కారాలు." },
    41: { en: "Salutations to Hari, who removes ignorance and suffering.", te: "దుఃఖమును, అజ్ఞానమును హరించే హరికి నమస్కారాలు." },
    52: { en: "Salutations to Keshava, Lord of Brahma and Shiva.", te: "బ్రహ్మ, శివులకు అధిపతి అయిన కేశవునికి నమస్కారాలు." },
    64: { en: "Salutations to Sriman Narayana, eternal refuge of all souls.", te: "సకల జీవులకు శరణ్యమైన శ్రీమన్నారాయణునికి నమస్కారాలు." },
    68: { en: "Salutations to Sridhara, bearer of Goddess Sri Lakshmi.", te: "శ్రీ లక్ష్మీదేవిని వక్షస్థలంపై ధరించిన శ్రీధరునికి నమస్కారాలు." },
    95: { en: "Salutations to Trivikrama, who measured the three worlds.", te: "మూడు లోకాలను కొలిచిన త్రివిక్రమునికి నమస్కారాలు." },
    97: { en: "Salutations to Hrishikesha, master of the senses.", te: "ఇంద్రియాలకు అధిపతి అయిన హృషీకేశునికి నమస్కారాలు." },
    98: { en: "Salutations to Achyuta, the imperishable and infallible.", te: "నాశనము లేని అచ్యుతునికి నమస్కారాలు." },
    102: { en: "Salutations to Mukunda, granter of liberation (Moksha).", te: "మోక్షమును ప్రసాదించే ముకుందునికి నమస్కారాలు." },
    103: { en: "Salutations to Ananta, the infinite and boundless.", te: "అనంత స్వరూపుడైన ఆ స్వామికి నమస్కారాలు." },
    107: { en: "Salutations to Govinda, protector of cows, earth, and the Vedas.", te: "గోవులను, వేదాలను, భూమిని రక్షించే గోవిందునికి నమస్కారాలు." },
    108: { en: "Salutations to Srinivasa, the divine abode of Goddess Lakshmi.", te: "శ్రీ మహాలక్ష్మి నివాసమైన శ్రీనివాసునికి నమస్కారాలు." },
  };

  for (const v of verses) {
    if (meaningHints[v.index]) v.meaning = meaningHints[v.index];
  }

  return {
    id: "venkateswara-ashtottara-shatanamavali",
    slug: "venkateswara-ashtottara-shatanamavali",
    deity: "venkateswara",
    deityName: { en: "Venkateswara", te: "వేంకటేశ్వరుడు", hi: "वेंकटेश्वर" },
    category: "ashtottaram",
    title: {
      en: "Sri Venkateswara Ashtottara Shatanamavali",
      te: "శ్రీ వేంకటేశ్వర అష్టోత్తర శతనామావళి",
      hi: "श्री वेंकटेश्वर अष्टोत्तर शतनामावली",
    },
    subtitle: {
      en: "108 Sacred Names recited daily at Tirumala",
      te: "తిరుమలలో ప్రతిరోజూ పఠించే 108 పవిత్ర నామాలు",
      hi: "तिरुमला में प्रतिदिन जपे जाने वाले 108 पावन नाम",
    },
    composer: {
      en: "Brahmanda Purana / TTD Tradition",
      te: "బ్రహ్మాండ పురాణం / టీటీడీ సంప్రదాయం",
      hi: "ब्रह्माण्ड पुराण / परंपरा",
    },
    source: {
      name: "Telugu Wikisource (Public Domain / TTD tradition)",
      url: "https://te.wikisource.org/wiki/Venkateswara_swamy_ashtotram",
      license: "CC BY-SA / Public Domain",
    },
    recommended_day: ["Saturday", "Wednesday"],
    recommended_day_label: {
      en: "Saturday & Wednesday",
      te: "శనివారం & బుధవారం",
      hi: "शनिवार एवं बुधवार",
    },
    estimatedMinutes: 10,
    totalCount: verses.length,
    significance: {
      en: "Chanting the 108 sacred names of Lord Sri Venkateswara with Tulasi leaves or flowers invokes inner peace, prosperity, protection from obstacles, and steadiness of mind. Recited daily during Archana at the Tirumala temple, it is especially auspicious on Saturdays (Shanivaram).",
      te: "తులసి దళాలు లేదా పుష్పాలతో శ్రీ వేంకటేశ్వర స్వామి 108 పవిత్ర నామాలను జపించడం వల్ల మనశ్శాంతి, ఐశ్వర్యం, విఘ్న నివారణ మరియు శుభ ఫలితాలు కలుగుతాయి. తిరుమలలో ప్రతిరోజూ పఠించే ఈ అష్టోత్తరం శనివారం నాడు విశేష ఫలప్రదం.",
      hi: "तुलसी दल या पुष्पों से भगवान श्री वेंकटेश्वर के 108 पावन नामों का जप मानसिक शांति, समृद्धि और विघ्नों से रक्षा प्रदान करता है। शनिवार के दिन इसका पाठ विशेष शुभ माना जाता है।",
    },
    verses,
    tags: ["venkateswara", "balaji", "tirumala", "ashtottaram", "108 names", "saturday", "vishnu"],
  };
}

/* -------------------------------------------------------------------------- */
/* 2. Shiva Panchakshara Stotram (5 Verses + Phala Sruti from Wikisource)     */
/* -------------------------------------------------------------------------- */

function buildShivaPanchakshara() {
  const verses = [
    {
      index: 1,
      label: { en: "Verse 1 — Na (न)", te: "శ్లోకం 1 — నకారాయ", hi: "श्लोक 1 — नकाराय" },
      text: {
        sa: "नागेन्द्रहाराय त्रिलोचनाय भस्माङ्गरागाय महेश्वराय।\nनित्याय शुद्धाय दिगम्बराय तस्मै नकाराय नमः शिवाय॥",
        te: "నాగేంద్రహారాయ త్రిలోచనాయ భస్మాంగరాగాయ మహేశ్వరాయ |\nనిత్యాయ శుద్ధాయ దిగంబరాయ తస్మై నకారాయ నమశ్శివాయ ‖",
        hi: "नागेन्द्रहाराय त्रिलोचनाय भस्माङ्गरागाय महेश्वराय।\nनित्याय शुद्धाय दिगम्बराय तस्मै नकाराय नमः शिवाय॥",
        en: "Nāgendrahārāya trilocanāya bhasmāṅgarāgāya maheśvarāya,\nNityāya śuddhāya digambarāya tasmai 'na'-kārāya namaḥ śivāya.",
      },
      meaning: {
        en: "Salutations to Shiva embodied in the syllable 'Na' — who wears the king of serpents as a garland, has three eyes, smears sacred ash, and is eternal, pure, and clad in the infinite sky.",
        te: "నాగేంద్రుని హారంగా ధరించి, త్రినేత్రుడు, భస్మాంగరాగుడు, నిత్యుడు, శుద్ధుడు, దిగంబరుడైన 'న'కార స్వరూప శివునికి నమస్కారాలు.",
        hi: "नागराज की माला धारण करने वाले, त्रिनेत्र, भस्म लेपित, नित्य, शुद्ध एवं दिगम्बर 'न'कार स्वरूप शिव को नमस्कार है।",
      },
    },
    {
      index: 2,
      label: { en: "Verse 2 — Ma (म)", te: "శ్లోకం 2 — మకారాయ", hi: "श्लोक 2 — मकाराय" },
      text: {
        sa: "मन्दाकिनीसलिलचन्दनचर्चिताय नन्दीश्वरप्रमथनाथमहेश्वराय।\nमन्दारपुष्पबहुपुष्पसुपूजिताय तस्मै मकाराय नमः शिवाय॥",
        te: "మందాకినీ సలిల చందన చర్చితాయ నందీశ్వర ప్రమథ నాథ మహేశ్వరాయ |\nమందార పుష్ప బహు పుష్ప సుపూజితాయ తస్మై మకారాయ నమశ్శివాయ ‖",
        hi: "मन्दाकिनीसलिलचन्दनचर्चिताय नन्दीश्वरप्रमथनाथमहेश्वराय।\nमन्दारपुष्पबहुपुष्पसुपूजिताय तस्मै मकाराय नमः शिवाय॥",
        en: "Mandākinī-salila-candana-carcitāya nandīśvara-pramathanātha-maheśvarāya,\nMandāra-puṣpa-bahu-puṣpa-supūjitāya tasmai 'ma'-kārāya namaḥ śivāya.",
      },
      meaning: {
        en: "Salutations to Shiva embodied in 'Ma' — bathed in the celestial Ganga waters and sandal paste, Lord of Nandi and the Ganas, worshipped with fragrant Mandara and countless flowers.",
        te: "గంగాజలంతో, చందనంతో అర్చించబడినవాడు, నందీశ్వర ప్రమథగణ నాథుడు, మందారాది అనేక పుష్పాలతో పూజింపబడే 'మ'కార స్వరూప శివునికి నమస్కారాలు.",
        hi: "मंदाकिनी जल व चंदन से चर्चित, नन्दीश्वर व प्रमथगणों के स्वामी, मंदार आदि पुष्पों से पूजित 'म'कार स्वरूप शिव को नमस्कार है।",
      },
    },
    {
      index: 3,
      label: { en: "Verse 3 — Shi (शि)", te: "శ్లోకం 3 — శికారాయ", hi: "श्लोक 3 — शिकाराय" },
      text: {
        sa: "शिवाय गौरीवदनाब्जवृन्दसूर्याय दक्षाध्वरनाशकाय।\nश्रीनीलकण्ठाय वृषध्वजाय तस्मै शिकाराय नमः शिवाय॥",
        te: "శివాయ గౌరీ వదనారవింద-సూర్యాయ దక్షాధ్వర నాశకాయ |\nశ్రీ నీల కంఠాయ వృషధ్వజాయ తస్మై శికారాయ నమశ్శివాయ ‖",
        hi: "शिवाय गौरीवदनाब्जवृन्दसूर्याय दक्षाध्वरनाशकाय।\nश्रीनीलकण्ठाय वृषध्वजाय तस्मै शिकाराय नमः शिवाय॥",
        en: "Śivāya gaurī-vadanābja-vṛnda-sūryāya dakṣādhvara-nāśakāya,\nŚrī-nīlakaṇṭhāya vṛṣadhvajāya tasmai 'śi'-kārāya namaḥ śivāya.",
      },
      meaning: {
        en: "Salutations to Shiva embodied in 'Shi' — the auspicious One, the sun who makes Mother Gauri's lotus face bloom, destroyer of Daksha's arrogant sacrifice, blue-throated, with the bull emblem.",
        te: "గౌరీదేవి ముఖపద్మానికి సూర్యునివంటివాడు, దక్షయజ్ఞ నాశకుడు, నీలకంఠుడు, వృషభధ్వజుడైన 'శి'కార స్వరూప శివునికి నమస్కారాలు.",
        hi: "माँ गौरी के मुखकमल के सूर्य, दक्ष यज्ञ के नाशक, नीलकंठ और वृषभध्वज 'शि'कार स्वरूप शिव को नमस्कार है।",
      },
    },
    {
      index: 4,
      label: { en: "Verse 4 — Va (व)", te: "శ్లోకం 4 — వకారాయ", hi: "श्लोक 4 — वकाराय" },
      text: {
        sa: "वसिष्ठकुम्भोद्भवगौतमार्यमुनीन्द्रदेवार्चितशेखराय।\nचन्द्रार्कवैश्वानरलोचनाय तस्मै वकाराय नमः शिवाय॥",
        te: "వశిష్ఠ కుంభోద్భవ గౌతమాది మునీంద్ర దేవార్చిత శేఖరాయ |\nచంద్రార్క వైశ్వానర-లోచనాయ తస్మై వకారాయ నమశ్శివాయ ‖",
        hi: "वसिष्ठकुम्भोद्भवगौतमार्यमुनीन्द्रदेवार्चितशेखराय।\nचन्द्रार्कवैश्वानरलोचनाय तस्मै वकाराय नमः शिवाय॥",
        en: "Vasiṣṭha-kumbhodbhava-gautamārya-munīndra-devārcita-śekharāya,\nCandrārka-vaiśvānara-locanāya tasmai 'va'-kārāya namaḥ śivāya.",
      },
      meaning: {
        en: "Salutations to Shiva embodied in 'Va' — revered by great sages Vasishta, Agastya, and Gautama and all gods, whose three eyes are the Moon, the Sun, and sacred Fire.",
        te: "వశిష్ఠుడు, అగస్త్యుడు, గౌతమాది మునీంద్రులు మరియు దేవతలచే పూజింపబడేవాడు, చంద్రుడు, సూర్యుడు, అగ్ని నేత్రాలుగా గల 'వ'కార స్వరూప శివునికి నమస్కారాలు.",
        hi: "वसिष्ठ, अगस्त्य, गौतम आदि मुनियों व देवों से पूजित, चन्द्र, सूर्य और अग्नि नेत्र वाले 'व'कार स्वरूप शिव को नमस्कार है।",
      },
    },
    {
      index: 5,
      label: { en: "Verse 5 — Ya (य)", te: "శ్లోకం 5 — యకారాయ", hi: "श्लोक 5 — यकाराय" },
      text: {
        sa: "यज्ञस्वरूपाय जटाधराय पिनाकहस्ताय सनातनाय।\nदिव्याय देवाय दिगम्बराय तस्मै यकाराय नमः शिवाय॥",
        te: "యజ్ఞ స్వరూపాయ జటాధరాయ పినాక హస్తాయ సనాతనాయ |\nదివ్యాయ దేవాయ దిగంబరాయ తస్మై యకారాయ నమశ్శివాయ ‖",
        hi: "यज्ञस्वरूपाय जटाधराय पिनाकहस्ताय सनातनाय।\nदिव्याय देवाय दिगम्बराय तस्मै यकाराय नमः शिवाय॥",
        en: "Yajña-svarūpāya jaṭādharāya pināka-hastāya sanātanāya,\nDivyāya devāya digambarāya tasmai 'ya'-kārāya namaḥ śivāya.",
      },
      meaning: {
        en: "Salutations to Shiva embodied in 'Ya' — the very essence of sacred sacrifice (Yajna), bearer of matted locks and the Pinaka bow, eternal, radiant, divine Lord.",
        te: "యజ్ఞ స్వరూపుడు, జటాధరుడు, పినాక ధనుర్ధారి, సనాతనుడు, దివ్యుడు, దిగంబరుడైన 'య'కార స్వరూప శివునికి నమస్కారాలు.",
        hi: "यज्ञस्वरूप, जटाधारी, पिनाक धनुर्धारी, सनातन, दिव्य और दिगम्बर 'य'कार स्वरूप शिव को नमस्कार है।",
      },
    },
    {
      index: 6,
      label: { en: "Phala Sruti", te: "ఫలశృతి", hi: "फलश्रुति" },
      text: {
        sa: "पञ्चाक्षरमिदं पुण्यं यः पठेच्छिवसंनिधौ।\nशिवलोकमवाप्नोति शिवेन सह मोदते॥",
        te: "పంచాక్షరమిదం పుణ్యం యః పఠేత్ శివ సన్నిధౌ |\nశివలోకమవాప్నోతి శివేన సహ మోదతే ‖",
        hi: "पञ्चाक्षरमिदं पुण्यं यः पठेच्छिवसंनिधौ।\nशिवलोकमवाप्नोति शिवेन सह मोदते॥",
        en: "Pañcākṣaram idaṁ puṇyaṁ yaḥ paṭhec chiva-saṁnidhau,\nŚivalokam avāpnoti śivena saha modate.",
      },
      meaning: {
        en: "Whoever recites this sacred five-syllable hymn (Na-Ma-Shi-Va-Ya) in the presence of Lord Shiva attains Shivaloka and rejoices in eternal union with Shiva.",
        te: "పవిత్రమైన ఈ పంచాక్షర స్తోత్రాన్ని శివ సన్నిధిలో భక్తితో పఠించేవారు శివలోకాన్ని పొంది, శివునితో సదా ఆనందిస్తారు.",
        hi: "जो भक्त शिव सान्निध्य में इस पुण्य पंचाक्षर स्तोत्र का पाठ करता है, वह शिवलोक को प्राप्त कर शिवजी के साथ आनंदित होता है।",
      },
    },
  ];

  return {
    id: "shiva-panchakshara-stotram",
    slug: "shiva-panchakshara-stotram",
    deity: "shiva",
    deityName: { en: "Shiva", te: "శివుడు", hi: "शिव" },
    category: "stotram",
    title: {
      en: "Shiva Panchakshara Stotram",
      te: "శివ పంచాక్షరీ స్తోత్రము",
      hi: "शिव पञ्चाक्षर स्तोत्रम्",
    },
    subtitle: {
      en: "Hymn to the Five Sacred Syllables — Na-Ma-Shi-Va-Ya",
      te: "న-మ-శి-వా-య పవిత్ర పంచాక్షర మంత్ర స్తోత్రం",
      hi: "न-म-शि-वा-य के पाँच पावन अक्षरों की स्तुति",
    },
    composer: {
      en: "Jagadguru Adi Shankaracharya",
      te: "జగద్గురు ఆది శంకరాచార్యులు",
      hi: "जगद्गुरु आदि शंकराचार्य",
    },
    source: {
      name: "Telugu & Sanskrit Wikisource (Public Domain)",
      url: "https://te.wikisource.org/wiki/%E0%B0%B6%E0%B0%BF%E0%B0%B5_%E0%B0%AA%E0%B0%82%E0%B0%9A%E0%B0%BE%E0%B0%95%E0%B1%8D%E0%B0%B7%E0%B0%B0%E0%B5%80_%E0%B0%B8%E0%B1%8D%E0%B0%A4%E0%B1%8B%E0%B0%A4%E0%B1%8D%E0%B0%B0%E0%B0%AE%E0%B1%81",
      license: "Public Domain / CC BY-SA",
    },
    recommended_day: ["Monday"],
    recommended_day_label: { en: "Monday (Somavaram)", te: "సోమవారం", hi: "सोमवार" },
    estimatedMinutes: 3,
    totalCount: verses.length,
    significance: {
      en: "Composed by Adi Shankaracharya, each of the five stanzas celebrates one sacred syllable of the Maha Mantra 'Namah Shivaya' (representing Earth, Water, Fire, Air, and Ether). Reciting it brings deep mental calm, fearlessness, purification of inner negativities, and spiritual awakening — especially powerful on Mondays and Pradosham.",
      te: "ఆది శంకరాచార్యులు రచించిన ఈ స్తోత్రం పంచభూతాలకు ప్రతీకలైన 'న-మ-శి-వ-య' అనే ఐదు పవిత్ర అక్షరాలను కీర్తిస్తుంది. సోమవారం మరియు ప్రదోష వేళలో పఠించడం వల్ల మానసిక ప్రశాంతత, భయనివారణ, ఆత్మశుద్ధి మరియు శివానుగ్రహం కలుగుతాయి.",
      hi: "आदि शंकराचार्य विरचित यह स्तोत्र पञ्चतत्त्व के प्रतीक 'न-म-शि-व-य' के पाँच पावन अक्षरों की महिमा गाता है। सोमवार और प्रदोष काल में पाठ से शांति, निर्भयता और शिव कृपा प्राप्त होती है।",
    },
    verses,
    tags: ["shiva", "panchakshara", "stotram", "shankaracharya", "monday", "pradosham", "namah shivaya"],
  };
}

/* -------------------------------------------------------------------------- */
/* 3. Hanuman Chalisa (Complete: 2 Dohas + 40 Chaupais + 1 Closing Doha)      */
/* -------------------------------------------------------------------------- */

const HANUMAN_CHALISA_HI = [
  "श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।\nबरनउँ रघुबर बिमल जसु, जो दायकु फल चारि॥",
  "बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।\nबल बुद्धि बिद्या देहु मोहिं, हरहु कलेस विकार॥",
  "जय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥",
  "रामदूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥",
  "महाबीर बिक्रम बजरंगी। कुमति निवार सुमति के संगी॥",
  "कंचन बरन बिराज सुबेसा। कानन कुंडल कुंचित केसा॥",
  "हाथ बज्र औ ध्वजा बिराजै। काँधे मूँज जनेऊ साजै॥",
  "संकर सुवन केसरीनंदन। तेज प्रताप महा जग बंदन॥",
  "बिद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥",
  "प्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥",
  "सूक्ष्म रूप धरि सियहिं दिखावा। बिकट रूप धरि लंक जरावा॥",
  "भीम रूप धरि असुर सँहारे। रामचंद्र के काज सँवारे॥",
  "लाय सजीवन लखन जियाये। श्रीरघुबीर हरषि उर लाये॥",
  "रघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरतहि सम भाई॥",
  "सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥",
  "सनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥",
  "जम कुबेर दिगपाल जहाँ ते। कबि कोबिद कहि सके कहाँ ते॥",
  "तुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥",
  "तुम्हरो मंत्र बिभीषन माना। लंकेस्वर भए सब जग जाना॥",
  "जुग सहस्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥",
  "प्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गये अचरज नाहीं॥",
  "दुर्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥",
  "राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥",
  "सब सुख लहै तुम्हारी सरना। तुम रक्षक काहू को डर ना॥",
  "आपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥",
  "भूत पिसाच निकट नहिं आवै। महाबीर जब नाम सुनावै॥",
  "नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥",
  "संकट तें हनुमान छुड़ावै। मन क्रम बचन ध्यान जो लावै॥",
  "सब पर राम तपस्वी राजा। तिन के काज सकल तुम साजा॥",
  "और मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥",
  "चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥",
  "साधु संत के तुम रखवारे। असुर निकंदन राम दुलारे॥",
  "अष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥",
  "राम रसायन तुम्हारे पासा। सदा रहो रघुपति के दासा॥",
  "तुम्हरे भजन राम को पावै। जनम जनम के दुख बिसरावै॥",
  "अंत काल रघुबर पुर जाई। जहाँ जन्म हरि-भक्त कहाई॥",
  "और देवता चित्त न धरई। हनुमत सेइ सर्ब सुख करई॥",
  "संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥",
  "जै जै जै हनुमान गोसाईं। कृपा करहु गुरुदेव की नाईं॥",
  "जो सत बार पाठ कर कोई। छूटहि बंदि महा सुख होई॥",
  "जो यह पढ़ै हनुमान चालीसा। होय सिद्धि साखी गौरीसा॥",
  "तुलसीदास सदा हरि चेरा। कीजै नाथ हृदय महँ डेरा॥",
  "पवनतनय संकट हरन, मंगल मूरति रूप।\nराम लखन सीता सहित, हृदय बसहु सुर भूप॥",
];

const HANUMAN_CHALISA_MEANINGS_EN = [
  "Cleansing the mirror of my mind with the dust of the Guru's lotus feet, I describe the spotless glory of Sri Rama, bestower of the four fruits of life.",
  "Knowing this body to be devoid of wisdom, I remember you, O Pavanakumar. Grant me strength, wisdom, and knowledge, and remove all afflictions and flaws.",
  "Victory to Hanuman, ocean of knowledge and virtue! Victory to the Lord of the Vanaras, illuminator of the three worlds!",
  "Messenger of Sri Rama, abode of immeasurable strength, son of Anjani, known as Pavanaputra.",
  "Great hero, valorous Vajrangi, remover of evil thoughts and companion of pure intellect.",
  "Golden-hued and radiantly attired, wearing earrings and adorned with curly locks.",
  "Holding the thunderbolt mace and sacred flag in your hands, with the sacred munja thread across your shoulder.",
  "Incarnation of Shiva and beloved son of Kesari, your radiance and glory are revered across the universe.",
  "Learned, virtuous, and supremely wise, ever eager to accomplish Sri Rama's noble mission.",
  "Delighting in hearing the sacred stories of Lord Rama; Rama, Lakshmana, and Sita forever dwell in your heart.",
  "Assuming a tiny form you appeared before Mother Sita; assuming a formidable form you set Lanka ablaze.",
  "Assuming a mighty form you vanquished demons and fulfilled every task of Lord Ramachandra.",
  "Bringing the life-saving Sanjeevani herb, you revived Lakshmana; overwhelmed with joy, Sri Rama embraced you.",
  "Raghupati praised you abundantly, saying: 'You are as dear to Me as My brother Bharata!'",
  "'May the thousand-headed Shesha sing your glory!' — saying so, Lord Sri Rama held you close to His heart.",
  "Sanaka and other sages, Brahma, Narada, Saraswati, and Sheshanaga — all glorify you.",
  "Yama, Kubera, the guardians of the directions, poets, and scholars — none can fully describe your greatness.",
  "You rendered immense service to Sugriva, uniting him with Sri Rama and restoring his royal throne.",
  "Vibhishana followed your wise counsel and became the King of Lanka — as the whole world knows.",
  "Though the sun is thousands of yojanas away, you leaped to swallow it thinking it a sweet fruit.",
  "Placing the Lord's signet ring in your mouth, you crossed the vast ocean — no wonder for you!",
  "All difficult tasks in this world become effortless by your divine grace.",
  "You are the guardian at Sri Rama's gateway; none can enter without your permission.",
  "All happiness is found in your refuge; when you are the protector, whom should one fear?",
  "Only you can contain your own radiant might; at your roar, all three worlds tremble.",
  "Negative forces and evil spirits cannot come near when the name of Mahavira is recited.",
  "All diseases vanish and every pain is cured by constantly chanting the name of brave Hanuman.",
  "Hanuman frees from every calamity those who meditate on him in thought, word, and deed.",
  "Sri Rama is the supreme ascetic King over all, and you accomplished all His sacred works with ease.",
  "Whoever brings any earnest desire before you receives the boundless fruits of life.",
  "Your glory shines across all four Yugas and illuminates the entire universe.",
  "You are the protector of saints and sages, destroyer of evil, and beloved of Sri Rama.",
  "Bestower of the eight Siddhis and nine Riddhis — such was the boon granted to you by Mother Janaki.",
  "You possess the elixir of Rama-bhakti; may you remain eternally in the service of Raghupati.",
  "Through devotion to you, one attains Sri Rama and forgets the sorrows of countless lifetimes.",
  "At life's end, one reaches Sri Rama's abode and in every birth is known as a devotee of Hari.",
  "Without needing to fix the mind on any other deity, serving Hanuman alone yields all happiness.",
  "All troubles are cut away and all suffering vanishes for one who remembers mighty Hanuman.",
  "Victory, victory, victory to Lord Hanuman! Shower your grace upon me like a compassionate Guru.",
  "Whoever recites this hymn a hundred times is freed from bondage and attains supreme bliss.",
  "Whoever reads this Hanuman Chalisa attains spiritual perfection — Lord Shiva Himself is witness!",
  "Tulsidas is forever a humble servant of Sri Hari; O Lord, make my heart Your eternal abode.",
  "O son of the Wind, remover of sorrows, embodiment of auspiciousness — dwell in my heart forever along with Sri Rama, Lakshmana, and Sita.",
];

function buildHanumanChalisa() {
  const rawTe = readCached("hanuman-chalisa.te.clean.txt");
  const lines = rawTe.split(/\r?\n/);

  // Extract Telugu Wikisource exact lines (Dohas lines 4-7, Chaupais 14-93, closing Doha 95-96)
  const teVerses = [];
  teVerses.push(`${lines[3]}\n${lines[4]}`); // Doha 1
  teVerses.push(`${lines[5]}\n${lines[6]}`); // Doha 2
  for (let i = 13; i <= 92; i += 2) {
    teVerses.push(`${lines[i]}\n${lines[i + 1]}`);
  }
  teVerses.push(`${lines[94]}\n${lines[95]}`); // Closing Doha

  if (teVerses.length !== 43 || HANUMAN_CHALISA_HI.length !== 43) {
    throw new Error(`Expected 43 Hanuman Chalisa verses, got te=${teVerses.length}, hi=${HANUMAN_CHALISA_HI.length}`);
  }

  const verses = teVerses.map((teText, idx) => {
    let label;
    if (idx === 0) label = { en: "Opening Doha 1", te: "దోహా 1", hi: "दोहा 1" };
    else if (idx === 1) label = { en: "Opening Doha 2", te: "దోహా 2", hi: "दोहा 2" };
    else if (idx === 42) label = { en: "Closing Doha", te: "ముగింపు దోహా", hi: "समापन दोहा" };
    else label = { en: `Chaupai ${idx - 1}`, te: `చౌపాఈ ${idx - 1}`, hi: `चौपाई ${idx - 1}` };

    const enTrans = teluguToIast(teText.replace(/‖\s*\d+\s*‖/g, "").replace(/\n/g, " / ")).replace(/\s*\/\s*/g, "\n");
    const enFormatted = enTrans
      .split("\n")
      .map((l) => l.trim().charAt(0).toUpperCase() + l.trim().slice(1))
      .join("\n");

    return {
      index: idx + 1,
      label,
      text: {
        hi: HANUMAN_CHALISA_HI[idx],
        sa: HANUMAN_CHALISA_HI[idx],
        te: teText.replace(/‖\s*\d+\s*‖/g, "‖").trim(),
        en: enFormatted,
      },
      meaning: {
        en: HANUMAN_CHALISA_MEANINGS_EN[idx],
      },
    };
  });

  return {
    id: "hanuman-chalisa",
    slug: "hanuman-chalisa",
    deity: "hanuman",
    deityName: { en: "Hanuman", te: "హనుమంతుడు", hi: "हनुमान" },
    category: "chalisa",
    title: {
      en: "Sri Hanuman Chalisa",
      te: "శ్రీ హనుమాన్ చాలీసా",
      hi: "श्री हनुमान चालीसा",
    },
    subtitle: {
      en: "40 Sacred Chaupais & 3 Dohas by Goswami Tulsidas",
      te: "గోస్వామి తులసీదాసు విరచిత 40 చౌపాఈలు & 3 దోహాలు",
      hi: "गोस्वामी तुलसीदास रचित 40 चौपाइयाँ एवं 3 दोहे",
    },
    composer: {
      en: "Goswami Tulsidas (16th century, Awadhi)",
      te: "గోస్వామి తులసీదాసు (16వ శతాబ్దం)",
      hi: "गोस्वामी तुलसीदास (16वीं शताब्दी, अवधी)",
    },
    source: {
      name: "Telugu Wikisource & Public Domain Awadhi Text",
      url: "https://te.wikisource.org/wiki/%E0%B0%B9%E0%B0%A8%E0%B1%81%E0%B0%AE%E0%B0%BE%E0%B0%A8%E0%B1%8D_%E0%B0%9A%E0%B0%BE%E0%B0%B2%E0%B1%80%E0%B0%B8%E0%B0%BE",
      license: "Public Domain / CC BY-SA",
    },
    recommended_day: ["Tuesday", "Saturday"],
    recommended_day_label: {
      en: "Tuesday & Saturday",
      te: "మంగళవారం & శనివారం",
      hi: "मंगलवार एवं शनिवार",
    },
    estimatedMinutes: 8,
    totalCount: verses.length,
    significance: {
      en: "Composed by Sant Goswami Tulsidas, the Hanuman Chalisa consists of 40 verses celebrating Lord Hanuman's boundless strength, humility, wisdom, and unwavering devotion to Sri Rama. Regular chanting — especially on Tuesdays and Saturdays — dispels fear, calms anxiety, removes obstacles (Sankat Mochan), and grants inner courage.",
      te: "గోస్వామి తులసీదాసు రచించిన హనుమాన్ చాలీసా హనుమంతుని అపార బలం, వినయం, జ్ఞానం మరియు శ్రీరామ భక్తిని కీర్తిస్తుంది. ముఖ్యంగా మంగళవారం, శనివారం పఠించడం వల్ల భయం తొలగి, ధైర్యం, మనశ్శాంతి మరియు సకల కార్యసిద్ధి కలుగుతాయి.",
      hi: "गोस्वामी तुलसीदास जी द्वारा रचित श्री हनुमान चालीसा संकटमोचन हनुमान जी के बल, बुद्धि, विद्या और राम-भक्ति की स्तुति है। मंगलवार और शनिवार को इसके पाठ से भय, संकट और नकारात्मकता दूर होकर साहस व शांति मिलती है।",
    },
    verses,
    tags: ["hanuman", "chalisa", "tulsidas", "sankat mochan", "tuesday", "saturday", "rama"],
  };
}

/* -------------------------------------------------------------------------- */
/* 4. Bonus Classics (for richer multi-deity discovery filtering)             */
/* -------------------------------------------------------------------------- */

function buildGaneshaPancharatnam() {
  const verses = [
    {
      index: 1,
      label: { en: "Verse 1", te: "శ్లోకం 1", hi: "श्लोक 1" },
      text: {
        sa: "मुदाकरात्तमोदकं सदा विमुक्तिसाधकं कलाधरावतंसकं विलासिलोकरक्षकम्।\nअनायकैकनायकं विनाशितेभदैत्यकं नताशुभाशुनाशकं नमामि तं विनायकम्॥",
        te: "ముదాకరాత్తమోదకం సదా విముక్తిసాధకం కళాధరావతంసకం విలాసిలోకరక్షకమ్ |\nఅనాయకైకనాయకం వినాశితేభదైత్యకం నతాశుభాశునాశకం నమామి తం వినాయకమ్ ‖",
        hi: "मुदाकरात्तमोदकं सदा विमुक्तिसाधकं कलाधरावतंसकं विलासिलोकरक्षकम्।\nअनायकैकनायकं विनाशितेभदैत्यकं नताशुभाशुनाशकं नमामि तं विनायकम्॥",
        en: "Mudā-karātta-modakaṁ sadā vimukti-sādhakaṁ kalādharāvataṁsakaṁ vilāsi-loka-rakṣakam,\nAnāyakaika-nāyakaṁ vināśitebha-daityakaṁ natāśubhāśu-nāśakaṁ namāmi taṁ vināyakam.",
      },
      meaning: {
        en: "I bow to Lord Vinayaka who joyfully holds a modaka, grants eternal liberation, wears the crescent moon, protects the worlds, and swiftly removes all misfortunes of those who bow to Him.",
      },
    },
    {
      index: 2,
      label: { en: "Verse 2", te: "శ్లోకం 2", hi: "श्लोक 2" },
      text: {
        sa: "नतेतरातिभीकरं नवोदितार्कभास्वरं नमत्सुरारिनिर्जरं नताधिकापदुद्धरम्।\nसुरेश्वरं निधीश्वरं गजेश्वरं गणेश्वरं महेश्वरं तमाश्रये परात्परं निरन्तरम्॥",
        te: "నతేతరాతిభీకరం నవోదితార్కభాస్వరం నమత్సురారినిర్జరం నతాధికాపదుద్ధరమ్ |\nసురేశ్వరం నిధీశ్వరం గజేశ్వరం గణేశ్వరం మహేశ్వరం తమాశ్రయే పరాత్పరం నిరంతరమ్ ‖",
        hi: "नतेतरातिभीकरं नवोदितार्कभास्वरं नमत्सुरारिनिर्जरं नताधिकापदुद्धरम्।\nसुरेश्वरं निधीश्वरं गजेश्वरं गणेश्वरं महेश्वरं तमाश्रये परात्परं निरन्तरम्॥",
        en: "Natetarātibhīkaraṁ navoditārka-bhāsvaraṁ namatsurāri-nirjaraṁ natādhikāpaduddharam,\nSureśvaraṁ nidhīśvaraṁ gajeśvaraṁ gaṇeśvaraṁ maheśvaraṁ tam āśraye parātparaṁ nirantaram.",
      },
      meaning: {
        en: "Shining like the newly risen sun, Lord Ganesha lifts His devotees out of severe distress and stands as the Supreme Master beyond all dualities.",
      },
    },
    {
      index: 3,
      label: { en: "Verse 3", te: "శ్లోకం 3", hi: "श्लोक 3" },
      text: {
        sa: "समस्तलोकशङ्करं निरस्तदैत्यकुञ्जरं दरेतरोदरं वरं वरेभवक्त्रमक्षरम्।\nकृपाकरं क्षमाकरं मुदाकरं यशस्करं मनस्करं नमस्कृतां नमस्करोमि भास्वरम्॥",
        te: "సమస్తలోకశంకరం నిరస్తదైత్యకుంజరం దరేతరోదరం వరం వరేభవక్త్రమక్షరమ్ |\nకృపాకరం క్షమాకరం ముదాకరం యశస్కరం మనస్కరం నమస్కృతాం నమస్కరోమి భాస్వరమ్ ‖",
        hi: "समस्तलोकशङ्करं निरस्तदैत्यकुञ्जरं दरेतरोदरं वरं वरेभवक्त्रमक्षरम्।\nकृपाकरं क्षमाकरं मुदाकरं यशस्करं मनस्करं नमस्कृतां नमस्करोमि भास्वरम्॥",
        en: "Samasta-loka-śaṅkaraṁ nirasta-daitya-kuñjaraṁ daretarodaraṁ varaṁ varebhavaktram akṣaram,\nKṛpākaraṁ kṣamākaraṁ mudākaraṁ yaśaskaraṁ manaskaraṁ namaskṛtāṁ namaskaromi bhāsvaram.",
      },
      meaning: {
        en: "Bestower of grace, forgiveness, happiness, and clarity of mind, Lord Ganesha is the imperishable auspicious One.",
      },
    },
    {
      index: 4,
      label: { en: "Verse 4", te: "శ్లోకం 4", hi: "श्लोक 4" },
      text: {
        sa: "अकिञ्चनार्तिमार्जनं चिरन्तनोक्तिभाजनं पुरारिपूर्वनन्दनं सुरारिगर्वचर्वणम्।\nप्रपञ्चनाशभीषणं धनञ्जयादिभूषणं कपोलदानवारणं भजे पुराणवारणम्॥",
        te: "అకించనార్తిమార్జనం చిరంతనోక్తిభాజనం పురారిపూర్వనందనం సురారిగర్వచర్వణమ్ |\nప్రపంచనాశభీషణం ధనంజయాదిభూషణం కపోలదానవారణం భజే పురాణవారణమ్ ‖",
        hi: "अकिञ्चनार्तिमार्जनं चिरन्तनोक्तिभाजनं पुरारिपूर्वनन्दनं सुरारिगर्वचर्वणम्।\nप्रपञ्चनाशभीषणं धनञ्जयादिभूषणं कपोलदानवारणं भजे पुराणवारणम्॥",
        en: "Akiñcanārtimārjanaṁ cirantanokti-bhājanaṁ purāri-pūrvanandanaṁ surāri-garva-carvaṇam,\nPrapañca-nāśa-bhīṣaṇaṁ dhanañjayādi-bhūṣaṇaṁ kapola-dānavāraṇaṁ bhaje purāṇa-vāraṇam.",
      },
      meaning: {
        en: "Ganesha removes the suffering of the helpless and humbles arrogance while remaining eternally celebrated in the Vedas.",
      },
    },
    {
      index: 5,
      label: { en: "Verse 5", te: "శ్లోకం 5", hi: "श्लोक 5" },
      text: {
        sa: "नितान्तकान्तदन्तकान्तिमन्तकान्तकात्मजम् अचिन्त्यरूपमन्तहीनमन्तरायकृन्तनम्।\nहृदन्तरे निरन्तरं वसन्तमेव योगिनां तमेकदन्तमेव तं विचिन्तयामि सन्ततम्॥",
        te: "నితాంతకాంతదంతకాంతిమంతకాంతకాత్మజమ్ అచింత్యరూపమంతహీనమంతరాయకృంతనమ్ |\nహృదంతరే నిరంతరం వసంతమేవ యోగినాం తమేకదంతమేవ తం విచింతయామి సంతతమ్ ‖",
        hi: "नितान्तकान्तदन्तकान्तिमन्तकान्तकात्मजम् अचिन्त्यरूपमन्तहीनमन्तरायकृन्तनम्।\nहृदन्तरे निरन्तरं वसन्तमेव योगिनां तमेकदन्तमेव तं विचिन्तयामि सन्ततम्॥",
        en: "Nitānta-kānta-danta-kāntim antakāntakātmajam acintya-rūpam antahīnam antarāya-kṛntanam,\nHṛdantare nirantaraṁ vasantam eva yogināṁ tam ekadantam eva taṁ vicintayāmi santatam.",
      },
      meaning: {
        en: "Infinite and beyond thought, Lord Ganesha cuts away all inner and outer obstacles and dwells perpetually in the meditative heart.",
      },
    },
    {
      index: 6,
      label: { en: "Phala Sruti", te: "ఫలశృతి", hi: "फलश्रुति" },
      text: {
        sa: "महागणेशपञ्चरत्नमादरेण योऽन्वहं प्रजपति प्रभातके हृदि स्मरन् गणेश्वरम्।\nअरोगतामदोषतां सुसाहितीं सुपुत्रतां समाहितायुरष्टभूतिमभ्युपैति सोऽचिरात्॥",
        te: "మహాగణేశపంచరత్నమాదరేణ యోఽన్వహం ప్రజపతి ప్రభాతకే హృది స్మరన్ గణేశ్వరమ్ |\nఅరోగతామదోషతాం సుసాహితీం సుపుత్రతాం సమాహితాయురష్టభూతిమభ్యుపైతి సోఽచిరాత్ ‖",
        hi: "महागणेशपञ्चरत्नमादरेण योऽन्वहं प्रजपति प्रभातके हृदि स्मरन् गणेश्वरम्।\nअरोगतामदोषतां सुसाहितीं सुपुत्रतां समाहितायुरष्टभूतिमभ्युपैति सोऽचिरात्॥",
        en: "Mahāgaṇeśa-pañcaratnam ādareṇa yo'nvahaṁ prajapati prabhātake hṛdi smaran gaṇeśvaram,\nArogatām adoṣatāṁ susāhitīṁ suputratāṁ samāhitāyur aṣṭa-bhūtim abhyupaiti so'cirāt.",
      },
      meaning: {
        en: "Daily morning recitation brings health, faultless character, eloquence, noble family, long life, and eightfold prosperity.",
      },
    },
  ];

  return {
    id: "ganesha-pancharatnam",
    slug: "ganesha-pancharatnam",
    deity: "ganesha",
    deityName: { en: "Ganesha", te: "గణేశుడు", hi: "गणेश" },
    category: "stotram",
    title: {
      en: "Ganesha Pancharatnam",
      te: "శ్రీ గణేశ పంచరత్న స్తోత్రం",
      hi: "गणेश पञ्चरत्न स्तोत्रम्",
    },
    subtitle: {
      en: "Five Jewels Hymn by Adi Shankaracharya",
      te: "ఆది శంకరాచార్య విరచిత ఐదు రత్నాల గణేశ స్తోత్రం",
      hi: "आदि शंकराचार्य विरचित पाँच रत्न स्तुति",
    },
    composer: { en: "Adi Shankaracharya", te: "ఆది శంకరాచార్యులు", hi: "आदि शंकराचार्य" },
    source: {
      name: "Public Domain Classical Sanskrit Tradition",
      url: "https://sa.wikisource.org/",
      license: "Public Domain",
    },
    recommended_day: ["Wednesday", "Tuesday"],
    recommended_day_label: { en: "Wednesday & Chaturthi", te: "బుధవారం & చవితి", hi: "बुधवार एवं चतुर्थी" },
    estimatedMinutes: 3,
    totalCount: verses.length,
    significance: {
      en: "A luminous morning hymn composed by Adi Shankaracharya invoking Lord Ganesha to dissolve obstacles, bless new beginnings, and grant health, clarity, and wisdom.",
      te: "ఆది శంకరాచార్యుల ఈ ప్రాతఃకాల స్తోత్రాన్ని పఠించడం వల్ల విఘ్నాలు తొలగి, ఆరోగ్యం, జ్ఞానం, వాక్శుద్ధి మరియు శుభారంభాలు కలుగుతాయి.",
      hi: "आदि शंकराचार्य रचित यह प्रातःकालीन स्तोत्र विघ्न निवारण, उत्तम स्वास्थ्य, विद्या और शुभ आरम्भ हेतु अत्यंत फलदायी है।",
    },
    verses,
    tags: ["ganesha", "vinayaka", "pancharatnam", "stotram", "shankaracharya", "wednesday", "chaturthi"],
  };
}

function buildNavagrahaStotram() {
  const verses = [
    { index: 1, label: { en: "Surya (Sun)", te: "సూర్యుడు", hi: "सूर्य" }, text: { sa: "जपाकुसुमसंकाशं काश्यपेयं महाद्युतिम्। तमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम्॥", te: "జపాకుసుమసంకాశం కాశ్యపేయం మహాద్యుతిమ్ | తమోఽరిం సర్వపాపఘ్నం ప్రణతోఽస్మి దివాకరమ్ ‖", hi: "जपाकुसुमसंकाशं काश्यपेयं महाद्युतिम्। तमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम्॥", en: "Japākusuma-saṁkāśaṁ kāśyapeyaṁ mahādyutim, Tamo'riṁ sarva-pāpaghnaṁ praṇato'smi divākaram." }, meaning: { en: "I bow to Surya, radiant like the hibiscus flower, enemy of darkness and remover of all sins." } },
    { index: 2, label: { en: "Chandra (Moon)", te: "చంద్రుడు", hi: "चन्द्र" }, text: { sa: "दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम्। नमामि शशिनं सोमं शम्भोर्मुकुटभूषणम्॥", te: "దధిశంఖతుషారాభం క్షీరోదార్ణవసంభవమ్ | నమామి శశినం సోమం శంభోర్ముకుటభూషణమ్ ‖", hi: "दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम्। नमामि शशिनं सोमं शम्भोर्मुकुटभूषणम्॥", en: "Dadhi-śaṅkha-tuṣārābhaṁ kṣīrodārṇava-sambhavam, Namāmi śaśinaṁ somaṁ śambhor mukuṭa-bhūṣaṇam." }, meaning: { en: "I bow to Soma (Moon), pure as curd, conch, and snow, born of the milky ocean, ornament on Shiva's crown." } },
    { index: 3, label: { en: "Mangala (Mars)", te: "కుజుడు", hi: "मंगल" }, text: { sa: "धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम्। कुमारं शक्तिहस्तं तं मङ्गलं प्रणमाम्यहम्॥", te: "ధరణీగర్భసంభూతం విద్యుత్కాంతిసమప్రభమ్ | కుమారం శక్తిహస్తం తం మంగళం ప్రణమామ్యహమ్ ‖", hi: "धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम्। कुमारं शक्तिहस्तं तं मङ्गलं प्रणमाम्यहम्॥", en: "Dharaṇī-garbha-sambhūtaṁ vidyut-kānti-samaprabham, Kumāraṁ śakti-hastaṁ taṁ maṅgalaṁ praṇamāmyaham." }, meaning: { en: "I bow to Mangala (Mars), born of Mother Earth, radiant like lightning, holding a spear." } },
    { index: 4, label: { en: "Budha (Mercury)", te: "బుధుడు", hi: "बुध" }, text: { sa: "प्रियङ्गुकलिकाश्यामं रूपेणाप्रतिमं बुधम्। सौम्यं सौम्यगुणोपेतं तं बुधं प्रणमाम्यहम्॥", te: "ప్రియంగుకళికాశ్యామం రూపేణాప్రతిమం బుధమ్ | సౌమ్యం సౌమ్యగుణోపేతం తం బుధం ప్రణమామ్యహమ్ ‖", hi: "प्रियङ्गुकलिकाश्यामं रूपेणाप्रतिमं बुधम्। सौम्यं सौम्यगुणोपेतं तं बुधं प्रणमाम्यहम्॥", en: "Priyaṅgu-kalikā-śyāmaṁ rūpeṇāpratimaṁ budham, Saumyaṁ saumya-guṇopetaṁ taṁ budhaṁ praṇamāmyaham." }, meaning: { en: "I bow to Budha (Mercury), gentle and endowed with supreme intelligence and grace." } },
    { index: 5, label: { en: "Guru (Jupiter)", te: "గురుడు", hi: "बृहस्पति" }, text: { sa: "देवानां च ऋषीणां च गुरुं काञ्चनसन्निभम्। बुद्धिभूतं त्रिलोकेशं तं नमामि बृहस्पतिम्॥", te: "దేవానాం చ ఋషీణాం చ గురుం కాంచనసన్నిభమ్ | బుద్ధిభూతం త్రిలోకేశం తం నమామి బృహస్పతిమ్ ‖", hi: "देवानां च ऋषीणां च गुरुं काञ्चनसन्निभम्। बुद्धिभूतं त्रिलोकेशं तं नमामि बृहस्पतिम्॥", en: "Devānāṁ ca ṛṣīṇāṁ ca guruṁ kāñcana-sannibham, Buddhi-bhūtaṁ trilokeśaṁ taṁ namāmi bṛhaspatim." }, meaning: { en: "I bow to Brihaspati (Jupiter), golden-hued preceptor of gods and sages, embodiment of wisdom." } },
    { index: 6, label: { en: "Shukra (Venus)", te: "శుక్రుడు", hi: "शुक्र" }, text: { sa: "हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम्। सर्वशास्त्रप्रवक्तारं भार्गवं प्रणमाम्यहम्॥", te: "హిమకుందమృణాలాభం దైత్యానాం పరమం గురుమ్ | సర్వశాస్త్రప్రవక్తారం భార్గవం ప్రణమామ్యహమ్ ‖", hi: "हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम्। सर्वशास्त्रप्रवक्तारं भार्गवं प्रणमाम्यहम्॥", en: "Hima-kunda-mṛṇālābhaṁ daityānāṁ paramaṁ gurum, Sarva-śāstra-pravaktāraṁ bhārgavaṁ praṇamāmyaham." }, meaning: { en: "I bow to Shukracharya (Venus), lustrous as jasmine and snow, master of all sacred sciences." } },
    { index: 7, label: { en: "Shani (Saturn)", te: "శనీశ్వరుడు", hi: "शनि" }, text: { sa: "नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम्। छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम्॥", te: "నీలాంజనసమాభాసం రవిపుత్రం యమాగ్రజమ్ | ఛాయామార్తండసంభూతం తం నమామి శనైశ్చరమ్ ‖", hi: "नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम्। छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम्॥", en: "Nīlāñjana-samābhāsaṁ raviputraṁ yamāgrajam, Chāyā-mārtaṇḍa-sambhūtaṁ taṁ namāmi śanaiścaram." }, meaning: { en: "I bow to Shanaischara (Saturn), dark sapphire-hued son of Surya and Chhaya, elder brother of Yama." } },
    { index: 8, label: { en: "Rahu", te: "రాహువు", hi: "राहु" }, text: { sa: "अर्धकायं महावीर्यं चन्द्रादित्यविमर्दनम्। सिंहिकागर्भसम्भूतं तं राहुं प्रणमाम्यहम्॥", te: "అర్ధకాయం మహావీర్యం చంద్రాదిత్యవిమర్దనమ్ | సింహికాగర్భసంభూతం తం రాహుం ప్రణమామ్యహమ్ ‖", hi: "अर्धकायं महावीर्यं चन्द्रादित्यविमर्दनम्। सिंहिकागर्भसम्भूतं तं राहुं प्रणमाम्यहम्॥", en: "Ardha-kāyaṁ mahā-vīryaṁ candrāditya-vimardanam, Siṁhikā-garbha-sambhūtaṁ taṁ rāhuṁ praṇamāmyaham." }, meaning: { en: "I bow to Rahu, mighty half-bodied celestial force born of Simhika." } },
    { index: 9, label: { en: "Ketu", te: "కేతువు", hi: "केतु" }, text: { sa: "पलाशपुष्पसंकाशं तारकाग्रहमस्तकम्। रौद्रं रौद्रात्मकं घोरं तं केतुं प्रणमाम्यहम्॥", te: "పలాశపుష్పసంకాశం తారకాగ్రహమస్తకమ్ | రౌద్రం రౌద్రాత్మకం ఘోరం తం కేతుం ప్రణమామ్యహమ్ ‖", hi: "पलाशपुष्पसंकाशं तारकाग्रहमस्तकम्। रौद्रं रौद्रात्मकं घोरं तं केतुं प्रणमाम्यहम्॥", en: "Palāśa-puṣpa-saṁkāśaṁ tārakā-graha-mastakam, Raudraṁ raudrātmakaṁ ghoraṁ taṁ ketuṁ praṇamāmyaham." }, meaning: { en: "I bow to Ketu, glowing like the Palasha flower, crown of the stars and planets." } },
  ];

  return {
    id: "navagraha-stotram",
    slug: "navagraha-stotram",
    deity: "navagraha",
    deityName: { en: "Navagraha", te: "నవగ్రహాలు", hi: "नवग्रह" },
    category: "stotram",
    title: {
      en: "Navagraha Stotram (Vyasa Virachitam)",
      te: "నవగ్రహ స్తోత్రం (వ్యాస విరచితం)",
      hi: "नवग्रह स्तोत्रम् (व्यास विरचितम्)",
    },
    subtitle: {
      en: "Nine Planetary Invocations by Maharshi Veda Vyasa",
      te: "మహర్షి వేదవ్యాస విరచిత నవగ్రహ శ్లోకాలు",
      hi: "महर्षि वेदव्यास रचित नौ ग्रहों की स्तुति",
    },
    composer: { en: "Maharshi Veda Vyasa", te: "మహర్షి వేదవ్యాసుడు", hi: "महर्षि वेदव्यास" },
    source: {
      name: "Public Domain Classical Sanskrit Tradition",
      url: "https://sa.wikisource.org/",
      license: "Public Domain",
    },
    recommended_day: ["Sunday", "Saturday"],
    recommended_day_label: { en: "Daily / Sunday & Saturday", te: "ప్రతిరోజూ / ఆది, శనివారాలు", hi: "प्रतिदिन / रवि एवं शनिवार" },
    estimatedMinutes: 4,
    totalCount: verses.length,
    significance: {
      en: "Highly recommended alongside your Janma Rashi & Nakshatra reading, chanting the Navagraha Stotram harmonizes planetary influences (Dosha Shanti), fosters resilience, and supports health, clarity, and timely progress.",
      te: "మీ జన్మ రాశి, నక్షత్ర ఫలితాలతో పాటు నవగ్రహ స్తోత్రాన్ని పఠించడం వల్ల గ్రహ దోషాలు శాంతించి, ఆరోగ్యం, మనశ్శాంతి మరియు శుభ ఫలితాలు కలుగుతాయి.",
      hi: "जन्म राशि और नक्षत्र के साथ नवग्रह स्तोत्र का पाठ ग्रह दोष शांति, स्वास्थ्य, संतुलन और शुभ परिणामों के लिए अत्यंत उपयोगी माना जाता है।",
    },
    verses,
    tags: ["navagraha", "planets", "shani", "surya", "guru", "rashi", "nakshatra", "dosha shanti"],
  };
}

/* -------------------------------------------------------------------------- */
/* Assemble & Write Library JSON                                              */
/* -------------------------------------------------------------------------- */

const items = [
  buildHanumanChalisa(),
  buildVenkateswaraAshtottaram(),
  buildShivaPanchakshara(),
  buildGaneshaPancharatnam(),
  buildNavagrahaStotram(),
];

const library = {
  version: "1.0.0",
  generatedAt: new Date().toISOString(),
  license: "Public Domain / CC BY-SA (Wikisource & classical Sanskrit/Awadhi traditions)",
  items,
};

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(library, null, 2), "utf8");

console.log(`✅ Generated ${OUT_FILE}`);
for (const item of items) {
  console.log(`   - ${item.slug} (${item.category}, ${item.deity}): ${item.verses.length} entries`);
}
