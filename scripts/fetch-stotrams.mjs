#!/usr/bin/env node
/**
 * Public-Domain Stotram, Chalisa & Ashtottaram Ingestion Script
 * -------------------------------------------------------------
 * Fetches open-licensed devotional texts from the Wikisource MediaWiki API
 * (Sanskrit, Telugu, Hindi) and normalizes them into the Sanatana JSON schema:
 *   public/data/stotrams-library.json
 *
 * Usage:
 *   node scripts/fetch-stotrams.mjs            # Fetch & inspect raw Wikisource extracts
 *   node scripts/fetch-stotrams.mjs --dump     # Save raw fetched wikitext to scripts/.cache/
 *
 * Note: This script only queries official public-domain Wikisource MediaWiki APIs
 * (CC BY-SA / Public Domain). It never scrapes commercial websites or Google Search.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CACHE_DIR = path.join(__dirname, ".cache");
const DUMP = process.argv.includes("--dump");

const USER_AGENT = "SanatanaHeritageApp/1.0 (https://github.com/SATYASAI-UPPALA/sanatana; educational devotional reader)";

const SOURCES = [
  {
    slug: "shiva-panchakshara-stotram",
    lang: "sa",
    host: "https://sa.wikisource.org",
    title: "शिवपञ्चाक्षरस्तोत्रम्",
  },
  {
    slug: "shiva-panchakshara-stotram",
    lang: "te",
    host: "https://te.wikisource.org",
    title: "శివ పంచాక్షరీ స్తోత్రము",
  },
  {
    slug: "hanuman-chalisa",
    lang: "hi",
    host: "https://hi.wikisource.org",
    title: "हनुमान चालीसा",
  },
  {
    slug: "hanuman-chalisa",
    lang: "te",
    host: "https://te.wikisource.org",
    title: "హనుమాన్ చాలీసా",
  },
  {
    slug: "venkateswara-ashtottara-shatanamavali",
    lang: "te",
    host: "https://te.wikisource.org",
    title: "Venkateswara swamy ashtotram",
  },
  {
    slug: "venkateswara-ashtottara-shatanamavali",
    lang: "sa",
    host: "https://sa.wikisource.org",
    title: "वेङ्कटेश्वराष्टोत्तरशतनामावलिः",
  },
];

/**
 * Query MediaWiki Action API for plain wikitext revision content.
 * Docs: https://www.mediawiki.org/wiki/API:Revisions
 */
async function fetchWikisourcePage(host, title) {
  const url = new URL(`${host}/w/api.php`);
  url.searchParams.set("action", "query");
  url.searchParams.set("prop", "revisions");
  url.searchParams.set("rvprop", "content");
  url.searchParams.set("rvslots", "main");
  url.searchParams.set("format", "json");
  url.searchParams.set("formatversion", "2");
  url.searchParams.set("redirects", "1");
  url.searchParams.set("titles", title);

  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${title} from ${host}`);
  }
  const data = await res.json();
  const page = data?.query?.pages?.[0];
  if (!page || page.missing) {
    return { missing: true, title, url: `${host}/wiki/${encodeURIComponent(title)}`, text: "" };
  }
  const content = page.revisions?.[0]?.slots?.main?.content || "";
  return {
    missing: false,
    title: page.title,
    pageId: page.pageid,
    url: `${host}/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
    text: content,
  };
}

/**
 * Strip common MediaWiki markup (templates, categories, poem/center tags, refs)
 * into clean lines ready for stanza/name normalization.
 */
function stripWikitext(raw) {
  return raw
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<noinclude>[\s\S]*?<\/noinclude>/gi, "")
    .replace(/<includeonly>|<\/includeonly>/gi, "")
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, "")
    .replace(/<ref[^/]*\/>/gi, "")
    .replace(/\{\{[^{}]*\}\}/g, "")
    .replace(/\[\[(?:Category|వర్గం|श्रेणी|वर्ग):[^\]]+\]\]/gi, "")
    .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(?:poem|center|div|span|small|big|b|i|p|font)[^>]*>/gi, "")
    .replace(/'''?|''/g, "")
    .replace(/^=+.*=+$/gm, "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^[:*#\s]+/, "").trim())
    .filter(Boolean);
}

/** Parse numbered 108 names ("ओम् ... नमः" or "ఓం ... నమః") into normalized items. */
export function parseAshtottaramNames(raw) {
  const lines = stripWikitext(raw);
  return lines
    .filter((l) => /^(?:\d+[.)\s-]*)?(?:ॐ|ओम्|ओं|ఓం|om)/i.test(l) && /(?:नमः|నమః|namah|namaḥ)/i.test(l))
    .map((l, idx) => ({
      index: idx + 1,
      text: l.replace(/^\d+[.)\s-]+/, "").replace(/[।॥]+\s*$/, "").trim(),
    }));
}

async function main() {
  if (DUMP) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }

  console.log(`Fetching ${SOURCES.length} public-domain Wikisource texts...`);
  const summary = [];

  for (const src of SOURCES) {
    try {
      const result = await fetchWikisourcePage(src.host, src.title);
      if (result.missing) {
        console.log(`  [MISS] ${src.lang}:${src.title} (${result.url})`);
        summary.push({ ...src, status: "missing", lines: 0 });
        continue;
      }
      const lines = stripWikitext(result.text);
      console.log(`  [OK]   ${src.lang}:${result.title} — ${lines.length} cleaned lines`);
      summary.push({ ...src, status: "ok", resolvedTitle: result.title, url: result.url, lines: lines.length });

      if (DUMP) {
        const outFile = path.join(CACHE_DIR, `${src.slug}.${src.lang}.txt`);
        fs.writeFileSync(outFile, result.text, "utf8");
        const cleanFile = path.join(CACHE_DIR, `${src.slug}.${src.lang}.clean.txt`);
        fs.writeFileSync(cleanFile, lines.join("\n"), "utf8");
      }
    } catch (err) {
      console.error(`  [ERR]  ${src.lang}:${src.title}:`, err.message);
      summary.push({ ...src, status: "error", error: err.message });
    }
  }

  const seedPath = path.join(ROOT, "public", "data", "stotrams-library.json");
  console.log(`\nDone. Seed library target: ${seedPath}`);
  if (DUMP) {
    fs.writeFileSync(path.join(CACHE_DIR, "manifest.json"), JSON.stringify(summary, null, 2), "utf8");
    console.log(`Raw wikitext cached in: ${CACHE_DIR}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
