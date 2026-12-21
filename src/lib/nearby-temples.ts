import type { Language } from "@/types";
import type { DailySpecialReport } from "@/lib/daily-specials";

export interface NearbyTemple {
  id: string;
  name: string;
  lat: number;
  lng: number;
  distanceKm: number;
  address?: string;
  source: "osm" | "curated";
  deityKey: string;
  deityLabel: string;
  emoji: string;
  specialPujas: string[];
  timingsHint: string;
}

const CURATED_FALLBACK_TEMPLES: {
  name: string;
  lat: number;
  lng: number;
  address: string;
}[] = [
  { name: "Birla Mandir (Sri Venkateswara Temple)", lat: 17.4062, lng: 78.4691, address: "Naubat Pahad, Hyderabad" },
  { name: "Chilkur Balaji Temple", lat: 17.3586, lng: 78.2991, address: "Chilkur, Telangana" },
  { name: "Sri Peddamma Talli Temple", lat: 17.4319, lng: 78.4048, address: "Jubilee Hills, Hyderabad" },
  { name: "Sri Karmanghat Hanuman Temple", lat: 17.3452, lng: 78.5262, address: "Karmanghat, Hyderabad" },
  { name: "Yadadri Sri Lakshmi Narasimha Swamy Temple", lat: 17.5882, lng: 78.9438, address: "Yadagirigutta, Telangana" },
  { name: "Tirumala Sri Venkateswara Temple", lat: 13.6833, lng: 79.3472, address: "Tirumala, Andhra Pradesh" },
  { name: "Kanaka Durga Temple", lat: 16.5156, lng: 80.6062, address: "Indrakeeladri, Vijayawada" },
  { name: "Srisailam Mallikarjuna Jyotirlinga", lat: 16.0734, lng: 78.8685, address: "Srisailam, Andhra Pradesh" },
  { name: "Kapaleeshwarar Shiva Temple", lat: 13.0339, lng: 80.2699, address: "Mylapore, Chennai" },
  { name: "Parthasarathy Temple", lat: 13.0539, lng: 80.2772, address: "Triplicane, Chennai" },
  { name: "ISKCON Sri Radha Krishna Temple", lat: 13.0098, lng: 77.5511, address: "Rajajinagar, Bengaluru" },
  { name: "Bull Temple (Dodda Basavana Gudi)", lat: 12.9421, lng: 77.5681, address: "Basavanagudi, Bengaluru" },
  { name: "Siddhivinayak Temple", lat: 19.0168, lng: 72.8304, address: "Prabhadevi, Mumbai" },
  { name: "Mahalakshmi Temple", lat: 18.9776, lng: 72.8065, address: "Bhulabhai Desai Rd, Mumbai" },
  { name: "Kashi Vishwanath Jyotirlinga", lat: 25.3109, lng: 83.0107, address: "Varanasi, Uttar Pradesh" },
  { name: "Shri Ram Janmabhoomi Temple", lat: 26.7956, lng: 82.1944, address: "Ayodhya, Uttar Pradesh" },
  { name: "Akshardham Temple", lat: 28.6127, lng: 77.2773, address: "New Delhi" },
  { name: "Dakshineswar Kali Temple", lat: 22.6548, lng: 88.3575, address: "Kolkata, West Bengal" },
];

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Number((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
}

export function inferDeityAndPujas(
  name: string,
  report: DailySpecialReport,
  lang: Language
): {
  deityKey: string;
  deityLabel: string;
  emoji: string;
  specialPujas: string[];
  timingsHint: string;
} {
  const n = name.toLowerCase();
  const tithiRaw = report.tithiRaw.toLowerCase();
  const isEkadashi = tithiRaw.includes("ekadashi");
  const isPradosham = tithiRaw.includes("trayodashi");
  const isChaturthi = tithiRaw.includes("chaturthi");
  const isPurnima = tithiRaw.includes("purnima");
  const isAmavasya = tithiRaw.includes("amavasya");
  const isShivaratri = tithiRaw.includes("chaturdashi") && report.paksha === "Krishna";
  const varaDay = report.varaRaw.toLowerCase();

  const pick = (en: string, te: string, hi: string) =>
    lang === "te" ? te : lang === "hi" ? hi : en;

  if (/shiva|siva|eshwar|iswar|linga|mahadev|kashi|mallikarjuna|shankar|nataraja|rudra|kailas|baba\s*baidya|somnath/.test(n)) {
    const pujas = [
      pick("Rudrabhishekam (Morning)", "రుద్రాభిషేకం (ఉదయం)", "रुद्राभिषेक (प्रातः)"),
      pick("Bilva Archana & Harathi", "బిల్వార్చన & హారతి", "बिल्वार्चन एवं आरती"),
    ];
    if (isPradosham || isShivaratri || varaDay.includes("somavara")) {
      pujas.unshift(pick("⭐ Special Pradosham / Abhishekam", "⭐ ప్రత్యేక ప్రదోష / శివాభిషేకం", "⭐ विशेष प्रदोष / रुद्राभिषेक"));
    }
    return {
      deityKey: "shiva",
      deityLabel: pick("Lord Shiva", "పరమశివుడు", "भगवान शिव"),
      emoji: "🔱",
      specialPujas: pujas,
      timingsHint: pick("Best: Sunrise or Pradosha twilight (sunset)", "శ్రేష్ఠం: సూర్యోదయం లేదా ప్రదోష కాలం", "उत्तम: प्रातः एवं संध्या प्रदोष काल"),
    };
  }

  if (/hanuman|anjaneya|maruti|bajrang|veeranjaneya/.test(n)) {
    const pujas = [
      pick("Sindoor / Betel Leaf (Tamalapaaku) Puja", "సింధూర / తమలపాకుల మాల పూజ", "सिंदूर एवं चोला अर्पण"),
      pick("Hanuman Chalisa Parayanam", "హనుమాన్ చాలీసా పారాయణం", "हनुमान चालीसा पाठ"),
    ];
    if (varaDay.includes("mangalavara") || varaDay.includes("shanivara")) {
      pujas.unshift(pick("⭐ Special Tuesday/Saturday Archana", "⭐ ప్రత్యేక మంగళ/శనివార ఆరాధన", "⭐ विशेष मंगल/शनि आरती"));
    }
    return {
      deityKey: "hanuman",
      deityLabel: pick("Lord Hanuman", "శ్రీ ఆంజనేయ స్వామి", "भगवान हनुमान"),
      emoji: "🙏",
      specialPujas: pujas,
      timingsHint: pick("Best: Morning 6:30–10:30 AM & Evening Aarti", "శ్రేష్ఠం: ఉదయం 6:30–10:30 & సాయంత్రం హారతి", "उत्तम: प्रातः एवं संध्या आरती"),
    };
  }

  if (/ganesh|ganapati|vinayaka|siddhivinayak|vignesh|pillaiyar|ganesha/.test(n)) {
    const pujas = [
      pick("Durva (Garika) & Modak Offering", "గరిక & ఉండ్రాళ్ల నివేదన", "दूर्वा एवं मोदक अर्पण"),
      pick("Sankata Nashana Ganapati Stotram", "సంకటనాశన గణపతి స్తోత్రం", "गणेश स्तोत्र एवं आरती"),
    ];
    if (isChaturthi || varaDay.includes("budhavara")) {
      pujas.unshift(pick("⭐ Special Chaturthi / Abhishekam", "⭐ ప్రత్యేక చతుర్థి అభిషేకం", "⭐ विशेष चतुर्थी पूजन"));
    }
    return {
      deityKey: "ganesha",
      deityLabel: pick("Lord Ganesha", "శ్రీ వినాయకుడు", "भगवान गणेश"),
      emoji: "🐘",
      specialPujas: pujas,
      timingsHint: pick("Best: Morning darshan before noon", "శ్రేష్ఠం: ఉదయం మధ్యాహ్నం లోపు", "उत्तम: प्रातः दर्शन"),
    };
  }

  if (/durga|devi|amman|amma|peddamma|kali|lakshmi|saraswati|kanaka|parvati|lalita|chamundi|bhavani|vaishno|shakthi|shakti/.test(n)) {
    const pujas = [
      pick("Kumkuma Archana", "కుంకుమార్చన", "कुमकुम अर्चना"),
      pick("Lalita Sahasranamam / Deeparadhana", "లలితా సహస్రనామం / దీపారాధన", "ललिता सहस्रनाम / दीप आरती"),
    ];
    if (varaDay.includes("shukravara") || varaDay.includes("mangalavara") || isPurnima) {
      pujas.unshift(pick("⭐ Special Devi Alankaram & Archana", "⭐ ప్రత్యేక అమ్మవారి అలంకారం & అర్చన", "⭐ विशेष देवी शृंगार एवं आरती"));
    }
    return {
      deityKey: "devi",
      deityLabel: pick("Goddess Devi / Shakti", "అమ్మవారు (శక్తి)", "माँ देवी / शक्ति"),
      emoji: "🌺",
      specialPujas: pujas,
      timingsHint: pick("Best: Morning Abhishekam & Evening Deepam", "శ్రేష్ఠం: ఉదయం & సాయంత్రం దీపారాధన", "उत्तम: प्रातः एवं संध्या आरती"),
    };
  }

  if (/venkateswara|balaji|tirumala|birla|vishnu|narayana|narasimha|krishna|iskcon|rama|ram\b|govinda|ranganatha|parthasarathy|jagannath|radha/.test(n)) {
    const pujas = [
      pick("Suprabhatam & Tulasi Archana", "సుప్రభాతం & తులసి అర్చన", "तुलसी अर्चना एवं आरती"),
      pick("Vishnu Sahasranamam / Bhajan", "విష్ణు సహస్రనామ పారాయణం", "विष्णु सहस्रनाम एवं कीर्तन"),
    ];
    if (isEkadashi || varaDay.includes("shanivara") || isPurnima) {
      pujas.unshift(pick("⭐ Special Ekadashi / Saturday Seva", "⭐ ప్రత్యేక ఏకాదశి / శనివార సేవ", "⭐ विशेष एकादशी / शनिवार सेवा"));
    }
    return {
      deityKey: "vishnu",
      deityLabel: pick("Lord Vishnu / Krishna / Rama", "శ్రీ మహావిష్ణువు / వేంకటేశ్వరుడు", "भगवान विष्णु / कृष्ण / राम"),
      emoji: "🔵",
      specialPujas: pujas,
      timingsHint: pick("Best: Morning Suprabhatam & Evening Seva", "శ్రేష్ఠం: ఉదయం సుప్రభాతం & సాయంత్రం సేవ", "उत्तम: प्रातः एवं संध्या सेवा"),
    };
  }

  if (/sai\s*baba|shirdi|datta|dattatreya|guru/.test(n)) {
    const pujas = [
      pick("Kakad / Madhyan / Shej Aarti", "కాకడ / మధ్యాహ్న / శేజ్ హారతి", "काकड़ / मध्याह्न / शेज आरती"),
      pick("Sai Satcharitra / Guru Stotram", "సాయి సచ్చరిత్ర / గురు స్తోత్రం", "साईं सच्चरित्र / गुरु स्तोत्र"),
    ];
    if (varaDay.includes("guruvara")) {
      pujas.unshift(pick("⭐ Special Thursday Guru Puja", "⭐ ప్రత్యేక గురువార పూజ", "⭐ विशेष गुरुवार आरती"));
    }
    return {
      deityKey: "guru",
      deityLabel: pick("Sri Sai Baba / Guru", "శ్రీ సాయిబాబా / గురువు", "श्री साईं बाबा / गुरु"),
      emoji: "🌟",
      specialPujas: pujas,
      timingsHint: pick("Best: Morning & Evening Aarti (Thursdays special)", "శ్రేష్ఠం: గురువారం ప్రత్యేక హారతి", "उत्तम: गुरुवार विशेष आरती"),
    };
  }

  if (/subrahmanya|murugan|kartikeya|ayyappa|surya/.test(n)) {
    return {
      deityKey: "major",
      deityLabel: pick("Sacred Deity Shrine", "పవిత్ర దేవాలయం", "पवित्र देवस्थान"),
      emoji: "🪔",
      specialPujas: [
        pick("Morning Abhishekam & Archana", "ఉదయం అభిషేకం & అర్చన", "प्रातः अभिषेक एवं अर्चना"),
        pick("Evening Deeparadhana", "సాయంత్రం దీపారాధన", "संध्या दीप आरती"),
      ],
      timingsHint: pick("Best: Morning 6:30–11:00 AM & Dusk", "శ్రేష్ఠం: ఉదయం 6:30–11:00 & సాయంత్రం", "उत्तम: प्रातः एवं संध्या"),
    };
  }

  // Generic Hindu temple enriched with today's Tithi/Vara pujas
  const genericPujas: string[] = [
    pick("Morning Archana & Deeparadhana", "ఉదయం అర్చన & దీపారాధన", "प्रातः अर्चना एवं आरती"),
  ];
  if (isEkadashi) genericPujas.unshift(pick("⭐ Ekadashi Special Vishnu Puja", "⭐ ఏకాదశి ప్రత్యేక విష్ణు పూజ", "⭐ एकादशी विशेष पूजन"));
  else if (isPurnima) genericPujas.unshift(pick("⭐ Purnima Satyanarayana Puja", "⭐ పౌర్ణమి సత్యనారాయణ పూజ", "⭐ पूर्णिमा सत्यनारायण कथा"));
  else if (isAmavasya) genericPujas.unshift(pick("⭐ Amavasya Pitru & Shiva Puja", "⭐ అమావాస్య శివ/పితృ ఆరాధన", "⭐ अमावस्या विशेष पूजन"));
  else if (isPradosham) genericPujas.unshift(pick("⭐ Pradosham Evening Abhishekam", "⭐ ప్రదోష కాల అభిషేకం", "⭐ प्रदोष संध्या अभिषेक"));

  return {
    deityKey: "temple",
    deityLabel: pick("Hindu Temple", "హిందూ దేవాలయం", "हिंदू मंदिर"),
    emoji: "🛕",
    specialPujas: genericPujas,
    timingsHint: pick("Typical: 6:00 AM–12:00 PM · 5:00 PM–8:30 PM", "సాధారణం: ఉ 6:00–12:00 · సా 5:00–8:30", "सामान्य: प्रातः 6–12 · सायं 5–8:30"),
  };
}

function formatTempleName(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed === trimmed.toLowerCase()) {
    return trimmed.replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return trimmed;
}

export async function fetchNearbyHinduTemples(
  lat: number,
  lng: number,
  radiusMeters: number,
  report: DailySpecialReport,
  lang: Language
): Promise<{ temples: NearbyTemple[]; source: "osm" | "curated" }> {
  const radiusKm = radiusMeters / 1000;

  try {
    // Primary: Photon (fast OpenStreetMap geocoder) across major deity/temple terms
    const queries = [
      "Shiva Temple",
      "Hanuman Temple",
      "Venkateswara Temple",
      "Ganesh Temple",
      "Durga Temple",
      "Lakshmi Temple",
      "Sai Baba Temple",
      "Krishna Temple",
      "Rama Temple",
      "ISKCON",
    ];
    const seen = new Set<string>();
    const results: NearbyTemple[] = [];

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    await Promise.all(
      queries.map(async (q) => {
        try {
          const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
            q
          )}&lat=${lat}&lon=${lng}&limit=8&osm_tag=amenity:place_of_worship`;
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) return;
          const data = (await res.json()) as {
            features?: Array<{
              geometry?: { coordinates?: [number, number] };
              properties?: {
                osm_id?: number;
                name?: string;
                street?: string;
                district?: string;
                city?: string;
                state?: string;
              };
            }>;
          };

          for (const f of data.features ?? []) {
            const p = f.properties;
            const coords = f.geometry?.coordinates;
            if (!p?.name || !coords) continue;
            const name = formatTempleName(p.name);
            if (/^(temple|mandir|hindu temple)$/i.test(name)) continue;
            const [tLng, tLat] = coords;
            const dist = haversineKm(lat, lng, tLat, tLng);
            if (dist > radiusKm) continue;

            const key = `${name.toLowerCase()}-${tLat.toFixed(3)}-${tLng.toFixed(3)}`;
            if (seen.has(key)) continue;
            seen.add(key);

            const addr = [p.street, p.district, p.city].filter(Boolean).join(", ");
            const meta = inferDeityAndPujas(name, report, lang);
            results.push({
              id: `osm-${p.osm_id ?? results.length}`,
              name,
              lat: tLat,
              lng: tLng,
              distanceKm: dist,
              address: addr || undefined,
              source: "osm",
              ...meta,
            });
          }
        } catch {
          // ignore individual query errors
        }
      })
    );
    clearTimeout(timer);

    if (results.length > 0) {
      results.sort((a, b) => a.distanceKm - b.distanceKm);
      return { temples: results.slice(0, 24), source: "osm" };
    }
  } catch {
    // Graceful fallback below
  }

  // Fallback to curated sacred temples sorted by exact Haversine distance
  const fallback: NearbyTemple[] = CURATED_FALLBACK_TEMPLES.map((t, idx) => {
    const meta = inferDeityAndPujas(t.name, report, lang);
    return {
      id: `curated-${idx}`,
      name: t.name,
      lat: t.lat,
      lng: t.lng,
      distanceKm: haversineKm(lat, lng, t.lat, t.lng),
      address: t.address,
      source: "curated" as const,
      ...meta,
    };
  })
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 12);

  return { temples: fallback, source: "curated" };
}
