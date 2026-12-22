import fs from "node:fs";
import path from "node:path";
import {
  BOOK_LEXICONS,
  GURU_KNOWLEDGE,
  MULTILINGUAL_SYNONYMS,
  type BookHint,
  type GitaVerseHit,
  type GuruAnswer,
  type GuruResponsePayload,
  type ScriptureBookId,
} from "@/lib/ai-guru-data";

interface RawGitaVerse {
  ch: number;
  v: number;
  sa: string;
  tr: string;
  wm: string;
  en: string;
  hi: string;
  tag: string;
  sit: string;
  ex: string;
}

interface IndexedGitaVerse extends RawGitaVerse {
  searchText: string;
  translitNorm: string;
  meaningTokens: Set<string>;
}

const STOPWORDS = new Set([
  "what", "is", "are", "was", "were", "the", "a", "an", "of", "in", "on", "to", "for",
  "and", "or", "with", "about", "from", "by", "at", "as", "how", "why", "who", "whom",
  "which", "when", "where", "can", "could", "should", "would", "do", "does", "did",
  "tell", "me", "give", "show", "explain", "say", "says", "said", "please", "want",
  "know", "my", "your", "our", "their", "his", "her", "its", "this", "that", "these",
  "those", "be", "been", "being", "have", "has", "had", "will", "shall", "not", "no",
  "yes", "very", "more", "most", "some", "any", "all", "into", "over", "after", "before",
  "there", "here", "from", "like", "mean", "meaning", "does", "word", "words", "book",
  "books", "scripture", "scriptures", "verse", "verses", "chapter", "sloka", "shloka",
  "get", "make", "feel", "life", "people", "person", "one", "thing", "things", "way",
  "teach", "teaches", "taught", "lesson", "lessons", "learn", "learning", "story", "stories",
  "explain", "meaning", "good", "bad", "great", "best", "true", "right", "wrong", "help",
  "come", "came", "goes", "going", "time", "world", "always", "never", "also", "even",
  "just", "much", "many", "both", "take", "took", "show", "find", "keep", "live", "living",
  "back", "well", "still", "days", "name", "part", "high", "real", "long", "need", "should",
  "happens", "happen", "deal", "overcome", "control", "say", "said", "speaking", "spoke",
]);

let gitaIndexCache: IndexedGitaVerse[] | null = null;

function loadGitaIndex(): IndexedGitaVerse[] {
  if (gitaIndexCache) return gitaIndexCache;
  const filePath = path.join(process.cwd(), "public", "data", "bhagavad-gita-700.json");
  const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as { verses: RawGitaVerse[] };

  gitaIndexCache = raw.verses.map((v) => {
    const searchText = [v.tag, v.en, v.wm, v.tr, v.sit, v.ex, v.hi, v.sa]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const translitNorm = normalizeAscii(`${v.tr} ${v.wm}`);
    const meaningTokens = new Set(tokenize(`${normalizeAscii(v.en)} ${normalizeAscii(v.tag)} ${normalizeAscii(v.sit)} ${translitNorm}`));
    return { ...v, searchText, translitNorm, meaningTokens };
  });

  return gitaIndexCache;
}

/** Fold diacritics (ā->a, ś->s, ṇ->n, ṣ->s) so plain English typing matches IAST! */
function normalizeAscii(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(str: string): string[] {
  return str
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

/** Check if the user asked for a specific Bhagavad Gita verse (e.g. "2.47", "BG 4:7", "ch 18 v 66"). */
function parseVerseRef(query: string): { ch: number; v: number } | null {
  const m1 = query.match(/(?:bg|gita|chapter|ch\.?)?\s*(\d{1,2})\s*[:.,]\s*(\d{1,2})\b/i);
  if (m1) {
    const ch = Number(m1[1]);
    const v = Number(m1[2]);
    if (ch >= 1 && ch <= 18 && v >= 1 && v <= 78) return { ch, v };
  }
  const m2 = query.match(/ch(?:apter)?\s*(\d{1,2})\s*(?:v(?:erse)?|sloka|shloka)\s*(\d{1,2})\b/i);
  if (m2) {
    const ch = Number(m2[1]);
    const v = Number(m2[2]);
    if (ch >= 1 && ch <= 18 && v >= 1 && v <= 78) return { ch, v };
  }
  return null;
}

/** Expand meaningful query tokens with Telugu/Tanglish -> English/Sanskrit synonyms. */
function expandTokens(rawTokens: string[]): { meaningful: string[]; expanded: string[] } {
  const meaningful = rawTokens.filter((t) => !STOPWORDS.has(t));
  const expandedSet = new Set<string>(meaningful);
  for (const t of meaningful) {
    const syns = MULTILINGUAL_SYNONYMS[t];
    if (syns) {
      for (const s of syns) expandedSet.add(s);
    }
  }
  return { meaningful, expanded: [...expandedSet] };
}

/** Detect exact story links based on matched words in Mahabharata / Ramayana / Upanishads. */
function findRelatedLinks(
  queryLower: string,
  bestEntry: GuruAnswer | null,
  bookHints: BookHint[]
): { label: string; href: string; emoji: string }[] {
  const links: { label: string; href: string; emoji: string }[] = [];
  const pushUnique = (label: string, href: string, emoji: string) => {
    if (!links.some((l) => l.href === href)) links.push({ label, href, emoji });
  };

  if (bestEntry?.relatedHref) {
    pushUnique(bestEntry.relatedLabel || "Explore Related Guide", bestEntry.relatedHref, "✨");
  }

  const storyRules: { words: string[]; label: string; href: string; emoji: string }[] = [
    { words: ["yaksha", "yudhishthira", "riddle"], label: "Story: Yaksha Prashna (Mahabharata)", href: "/stories/yaksha-prashna", emoji: "⚔️" },
    { words: ["ekalavya", "drona", "student", "guru"], label: "Story: Ekalavya (Mahabharata)", href: "/stories/ekalavya", emoji: "🏹" },
    { words: ["savitri", "satyavan", "yama"], label: "Story: Savitri & Satyavan (Mahabharata)", href: "/stories/savitri-satyavan", emoji: "🌺" },
    { words: ["hanuman", "lanka", "ashoka"], label: "Story: Hanuman in Lanka (Ramayana)", href: "/stories/hanuman-lanka", emoji: "🙏" },
    { words: ["shabari", "berries", "bhakti"], label: "Story: Shabari & Sri Rama (Ramayana)", href: "/stories/shabari-rama", emoji: "🍓" },
    { words: ["bhagiratha", "ganga", "river"], label: "Story: Bhagiratha & Ganga (Ramayana)", href: "/stories/bhagiratha-ganga", emoji: "🌊" },
    { words: ["sudama", "friend", "friendship"], label: "Story: Krishna & Sudama", href: "/stories/sudama-krishna", emoji: "🤝" },
    { words: ["nachiketa", "death", "soul", "atman"], label: "Story: Nachiketa & Yama (Upanishad)", href: "/stories/nachiketa-yama", emoji: "🔥" },
    { words: ["gajendra", "surrender", "eleph"], label: "Story: Gajendra Moksha", href: "/stories/gajendra-moksha", emoji: "🪷" },
  ];

  for (const r of storyRules) {
    if (r.words.some((w) => queryLower.includes(w))) {
      pushUnique(r.label, r.href, r.emoji);
    }
  }

  for (const h of bookHints) {
    pushUnique(`Open ${h.bookTitle.en}`, h.href, h.emoji);
  }

  if (queryLower.includes("hanuman") || queryLower.includes("chalisa")) {
    pushUnique("Read Sri Hanuman Chalisa", "/stotrams/hanuman-chalisa", "📿");
  }
  if (queryLower.includes("shiva") || queryLower.includes("panchakshara")) {
    pushUnique("Read Shiva Panchakshara Stotram", "/stotrams/shiva-panchakshara-stotram", "🔱");
  }
  if (queryLower.includes("venkateswara") || queryLower.includes("balaji") || queryLower.includes("tirumala")) {
    pushUnique("Read Venkateswara 108 Names", "/stotrams/venkateswara-ashtottara-shatanamavali", "🪷");
  }

  return links.slice(0, 4);
}

/**
 * Main intelligent query engine:
 *  - Detects exact words/terms appearing in Bhagavad Gita (live across 701 verses!),
 *    Mahabharata, and Valmiki Ramayana and surfaces clear Book Hints.
 *  - Supports exact Gita verse lookups (e.g. 2.47, ch 18 v 66).
 *  - Combines curated multi-epic wisdom with live top-matched Gita verses.
 */
export function queryAiGuru(
  rawQuestion: string,
  lang: string = "en",
  lastTopic?: string
): GuruResponsePayload {
  const question = rawQuestion.trim();
  const isTe = lang === "te";
  const gitaIndex = loadGitaIndex();

  // Support simple conversational follow-ups like "tell me more", "another verse", "story"
  const qLowerClean = question.toLowerCase();
  const isFollowUp =
    lastTopic &&
    /^(tell me more|more|another verse|more verses|explain more|story|example|give example|inka cheppu)$/i.test(
      qLowerClean
    );
  const effectiveQuery = isFollowUp ? `${lastTopic} ${question}` : question;

  const qLower = effectiveQuery.toLowerCase();
  const qAscii = normalizeAscii(effectiveQuery);
  const rawTokens = tokenize(effectiveQuery);
  const { meaningful, expanded } = expandTokens(rawTokens);

  // 1. Check for exact Bhagavad Gita verse reference
  const verseRef = parseVerseRef(effectiveQuery);
  if (verseRef) {
    const exact = gitaIndex.find((x) => x.ch === verseRef.ch && x.v === verseRef.v);
    if (exact) {
      const hit: GitaVerseHit = {
        ch: exact.ch,
        v: exact.v,
        sa: exact.sa,
        tr: exact.tr,
        en: exact.en,
        hi: exact.hi,
        tag: exact.tag,
        sit: exact.sit,
        ex: exact.ex,
        score: 999,
      };
      return {
        query: question,
        matched: true,
        isExactVerse: true,
        topic: {
          en: `Bhagavad Gita ${exact.ch}.${exact.v} — ${exact.tag}`,
          te: `భగవద్గీత ${exact.ch}.${exact.v} — ${exact.tag}`,
        },
        answer: {
          en: `Here is the exact verse from Bhagavad Gita Chapter ${exact.ch}, Verse ${exact.v}: "${exact.en}"\n\nWhen it applies: ${exact.sit}\nReal-life example: ${exact.ex}`,
          te: `భగవద్గీత అధ్యాయం ${exact.ch}, శ్లోకం ${exact.v} యొక్క అర్థం: "${exact.en}"\n\nఉపయోగించే సందర్భం: ${exact.sit}`,
        },
        practice: {
          en: exact.ex,
          te: `ఈ శ్లోకాన్ని రోజువారీ జీవితంలో ఆచరించండి: ${exact.sit}`,
        },
        bookHints: [
          {
            bookId: "bhagavad-gita",
            bookTitle: BOOK_LEXICONS["bhagavad-gita"].title,
            emoji: "📖",
            href: "/scriptures/bhagavad-gita",
            matchedWords: [`${exact.ch}.${exact.v}`],
            verseRefs: [`BG ${exact.ch}.${exact.v}`],
            totalVerseHits: 1,
            details: {
              en: `Exact verse located in Bhagavad Gita (also part of Mahabharata, Bhishma Parva).`,
              te: `ఈ ఖచ్చితమైన శ్లోకం భగవద్గీతలో (మహాభారతం — భీష్మ పర్వం) ఉంది.`,
            },
          },
        ],
        gitaVerses: [hit],
        relatedLinks: [
          { label: "Open Full 700-Verse Gita Explorer", href: "/scriptures/bhagavad-gita", emoji: "📖" },
          { label: "Open Mahabharata (Bhishma Parva)", href: "/scriptures/mahabharata", emoji: "⚔️" },
        ],
        followUps: [
          `What is the lesson of BG ${exact.ch}.${Math.min(exact.v + 1, 30)}?`,
          "How to apply Karma Yoga at work?",
          "Tell me about Mahabharata",
        ],
      };
    }
  }

  // 2. Score all 701 Bhagavad Gita verses (live lexical + IAST transliteration + synonym search!)
  const verseScores: GitaVerseHit[] = [];
  const wordHitCounts: Record<string, { count: number; refs: string[] }> = {};

  for (const w of expanded) {
    if (w.length < 3) continue;
    wordHitCounts[w] = { count: 0, refs: [] };
  }

  for (const v of gitaIndex) {
    let score = 0;
    const matchedInVerse = new Set<string>();

    for (const term of expanded) {
      if (term.length < 2) continue;
      // Use whole-token matching to prevent false substrings like "sita" in "hesitate"
      const inTokens = v.meaningTokens.has(term);
      const inTag = v.tag.toLowerCase().split(/[\s/&,-]+/).includes(term);
      const inTranslit = inTokens && v.translitNorm.split(/[\s-]+/).includes(term);
      const inBody = !inTokens && term.length >= 7 && v.searchText.includes(term);

      if (inTokens || inTranslit || inTag || inBody) {
        matchedInVerse.add(term);
        if (inTag) score += 5;
        if (inTokens) score += 4;
        if (inTranslit) score += 4.5;
        if (inBody) score += 1.5;

        if (wordHitCounts[term]) {
          wordHitCounts[term].count++;
          if (wordHitCounts[term].refs.length < 4) {
            wordHitCounts[term].refs.push(`BG ${v.ch}.${v.v}`);
          }
        }
      }
    }

    // Bonus for covering multiple distinct query words
    if (matchedInVerse.size >= 2) {
      score += matchedInVerse.size * 3;
    }

    if (score > 0) {
      verseScores.push({
        ch: v.ch,
        v: v.v,
        sa: v.sa,
        tr: v.tr,
        en: v.en,
        hi: v.hi,
        tag: v.tag,
        sit: v.sit,
        ex: v.ex,
        score,
      });
    }
  }

  verseScores.sort((a, b) => b.score - a.score);
  const topVerses = verseScores.slice(0, isFollowUp ? 3 : 2);

  // 3. Build accurate Cross-Book Hints (Bhagavad Gita, Mahabharata, Ramayana)
  const bookHints: BookHint[] = [];
  const bookOrder: ScriptureBookId[] = ["bhagavad-gita", "mahabharata", "ramayana"];

  for (const bookId of bookOrder) {
    const lex = BOOK_LEXICONS[bookId];
    const matched = new Set<string>();

    // Match multi-word & single-word terms from curated lexicon
    for (const term of lex.terms) {
      const tLow = term.toLowerCase();
      if (tLow.includes(" ")) {
        if (qLower.includes(tLow) || qAscii.includes(tLow)) matched.add(term);
      } else if (tLow.length >= 2) {
        // Word boundary match for ASCII terms, substring match for Indic scripts
        const isAscii = /^[a-z0-9-]+$/.test(tLow);
        if (isAscii) {
          const re = new RegExp(`\\b${tLow.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
          if (re.test(qAscii)) matched.add(term);
        } else if (qLower.includes(tLow)) {
          matched.add(term);
        }
      }
    }

    // Also include live verbatim word hits inside the 701 Bhagavad Gita verses!
    // Check both raw meaningful words AND Telugu/Tanglish synonym expansions!
    let totalVerseHits = 0;
    const sampleRefs: string[] = [];
    if (bookId === "bhagavad-gita") {
      for (const word of meaningful) {
        const directInfo = wordHitCounts[word];
        if (directInfo && directInfo.count > 0 && word.length >= 4) {
          matched.add(word);
          totalVerseHits = Math.max(totalVerseHits, directInfo.count);
          for (const r of directInfo.refs) {
            if (!sampleRefs.includes(r) && sampleRefs.length < 4) sampleRefs.push(r);
          }
        } else {
          // Check if Telugu/Tanglish synonym maps to a Gita verse word
          const syns = MULTILINGUAL_SYNONYMS[word];
          if (syns) {
            for (const s of syns) {
              const sInfo = wordHitCounts[s];
              if (sInfo && sInfo.count > 0) {
                matched.add(`${word}→${s}`);
                totalVerseHits = Math.max(totalVerseHits, sInfo.count);
                for (const r of sInfo.refs) {
                  if (!sampleRefs.includes(r) && sampleRefs.length < 4) sampleRefs.push(r);
                }
                break;
              }
            }
          }
        }
      }
      if (sampleRefs.length === 0 && topVerses.length > 0 && matched.size > 0) {
        for (const tv of topVerses) sampleRefs.push(`BG ${tv.ch}.${tv.v}`);
      }
    }

    if (matched.size > 0) {
      const wordsArr = [...matched].slice(0, 6);
      const countNoteEn =
        bookId === "bhagavad-gita" && totalVerseHits > 0
          ? ` Found across ${totalVerseHits}+ verse(s) in the Bhagavad Gita (part of Mahabharata).`
          : ` ${lex.summary.en}`;
      const countNoteTe =
        bookId === "bhagavad-gita" && totalVerseHits > 0
          ? ` భగవద్గీతలో ${totalVerseHits}+ శ్లోకాలలో ఈ పదాలు కనిపించాయి.`
          : ` ${lex.summary.te}`;

      bookHints.push({
        bookId,
        bookTitle: lex.title,
        emoji: lex.emoji,
        href: lex.href,
        matchedWords: wordsArr,
        verseRefs: sampleRefs.length > 0 ? sampleRefs : undefined,
        totalVerseHits: totalVerseHits > 0 ? totalVerseHits : undefined,
        details: { en: countNoteEn.trim(), te: countNoteTe.trim() },
      });
    }
  }

  // 4. Score curated multi-book wisdom entries
  let bestEntry: GuruAnswer | null = null;
  let bestScore = 0;

  for (const item of GURU_KNOWLEDGE) {
    let score = 0;
    for (const kw of item.keywords) {
      const kwLow = kw.toLowerCase();
      if (qLower.includes(kwLow) || qAscii.includes(kwLow)) {
        score += kwLow.includes(" ") ? 6 : kwLow.length > 5 ? 4 : 3;
      }
    }
    for (const tok of expanded) {
      if (item.keywords.some((kw) => kw.toLowerCase() === tok)) {
        score += 3;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = item;
    }
  }

  // 5. Compose accurate, context-aware answer!
  const relatedLinks = findRelatedLinks(qLower, bestEntry, bookHints);

  // Case A: Strong curated entry match (handles Karma, Dharma, Karna, Ramayana, Mahabharata, Anger, etc.)
  if (bestEntry && bestScore >= 3) {
    const followUps = [
      bookHints.some((b) => b.bookId === "ramayana")
        ? "What does Hanuman symbolize in Ramayana?"
        : "What does Ramayana teach about Dharma?",
      bookHints.some((b) => b.bookId === "mahabharata")
        ? "Tell me about Yaksha Prashna"
        : "Who was Karna and what did Mahabharata teach?",
      topVerses[0] ? `Explain BG ${topVerses[0].ch}.${topVerses[0].v}` : "What does Bhagavad Gita 2.47 say?",
    ];

    return {
      query: question,
      matched: true,
      isExactVerse: false,
      topic: bestEntry.topic,
      answer: bestEntry.answer,
      practice: bestEntry.practice,
      bookHints,
      gitaVerses: topVerses,
      relatedLinks,
      followUps,
    };
  }

  // Case B: No curated entry, BUT real verses matched in the 701-verse Bhagavad Gita!
  if (topVerses.length > 0 && topVerses[0].score >= 4) {
    const v0 = topVerses[0];
    return {
      query: question,
      matched: true,
      isExactVerse: false,
      topic: {
        en: `Scripture Insight: ${v0.tag} (BG ${v0.ch}.${v0.v})`,
        te: `శాస్త్ర జ్ఞానం: ${v0.tag} (BG ${v0.ch}.${v0.v})`,
      },
      answer: {
        en: `From searching all 701 verses of the Bhagavad Gita, the closest teaching is Chapter ${v0.ch}, Verse ${v0.v} (${v0.tag}): "${v0.en}"\n\nWhen this applies: ${v0.sit}`,
        te: `701 భగవద్గీత శ్లోకాల నుండి మీ ప్రశ్నకు అత్యంత దగ్గరగా ఉన్న బోధన అధ్యాయం ${v0.ch}, శ్లోకం ${v0.v} (${v0.tag}): "${v0.en}"`,
      },
      practice: {
        en: v0.ex,
        te: `దైనందిన ఆచరణ: ${v0.ex}`,
      },
      bookHints,
      gitaVerses: topVerses,
      relatedLinks,
      followUps: [
        `Tell me more about ${v0.tag}`,
        "How to overcome stress & anxiety?",
        "What does Ramayana teach about Dharma?",
      ],
    };
  }

  // Case C: Off-topic or unmatched query — honest, calm, zero hallucination!
  return {
    query: question,
    matched: false,
    isExactVerse: false,
    topic: { en: "Honest Guidance from Sanatana AI Guru", te: "సనాతన AI గురువు మార్గదర్శనం" },
    answer: {
      en: isTe
        ? ""
        : "I couldn't find an exact verse or episode matching that question in my Bhagavad Gita (701 verses), Mahabharata, or Valmiki Ramayana index — so I won't guess or invent quotes. Try asking about life challenges (karma, dharma, anger, stress, fear, ego, forgiveness, friendship, purpose, health) or specific characters and verses like 'Karna', 'Hanuman', 'Yaksha Prashna', or 'BG 2.47'!",
      te: "మీ ప్రశ్నకు భగవద్గీత (701 శ్లోకాలు), మహాభారతం లేదా వాల్మీకి రామాయణంలో ఖచ్చితమైన శ్లోకం లేదా ఘట్టం దొరకలేదు — అందువల్ల ఊహాజనిత సమాధానం ఇవ్వడం లేదు. దయచేసి కర్మ, ధర్మం, కోపం, ఒత్తిడి, స్నేహం, క్షమ, కర్ణుడు, హనుమంతుడు, యక్ష ప్రశ్న లేదా 'BG 2.47' వంటి ప్రశ్నలు అడగండి!",
    },
    practice: {
      en: "Start with a clear keyword or ask about a specific Gita verse like '2.47', '4.7', or '18.66'.",
      te: "'2.47', '4.7', లేదా '18.66' వంటి ఖచ్చితమైన గీత శ్లోకాన్ని కూడా అడగవచ్చు.",
    },
    bookHints,
    gitaVerses: [],
    relatedLinks: [
      { label: "Explore 700-Verse Bhagavad Gita", href: "/scriptures/bhagavad-gita", emoji: "📖" },
      { label: "Explore Valmiki Ramayana", href: "/scriptures/valmiki-ramayana", emoji: "🏹" },
      { label: "Explore Mahabharata", href: "/scriptures/mahabharata", emoji: "⚔️" },
    ],
    followUps: [
      "What does Bhagavad Gita 2.47 say?",
      "Who was Karna and what did Mahabharata teach?",
      "What does Ramayana teach about Dharma?",
    ],
  };
}
