"use client";
import { useState, useMemo } from "react";
import { Search, MapPin, Landmark, Calendar } from "lucide-react";
import { SHAKTI_PEETHAS_DATA, type ShaktiPeetha } from "@/lib/shakti-peethas-data";
import TempleImage from "@/components/ui/TempleImage";
import DetailModal, { type DetailModalData } from "@/components/ui/DetailModal";

const FEATURED_MAHA_PEETHAS = [
  {
    name: "Kamakhya Temple",
    location: "Nilachal Hill, Guwahati, Assam",
    bodyPart: "Yoni (Womb)",
    shakti: "Kamakhya Devi",
    bhairava: "Umananda",
    builtBy: "Koch King Nara Narayan & Chilarai",
    year: "1565 CE (foundations 8th–10th c.)",
    architecture: "Iconic Nilachala style blending a beehived Nagara shikhara with semicircular dome over a living cave spring.",
    description: "One of the oldest and most revered centers of Shakti worship and Tantric traditions in India, perched atop Nilachal Hill overlooking the Brahmaputra. Rather than an idol, devotees venerate a natural rock fissure bathed by an underground spring. Hosts the famous annual Ambubachi Mela.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Kamakhya_Temple_-_DEV_8829.jpg/960px-Kamakhya_Temple_-_DEV_8829.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Kamakhya_Temple",
  },
  {
    name: "Kalighat Kali Temple",
    location: "Kolkata, West Bengal",
    bodyPart: "Right Foot Toes",
    shakti: "Dakshina Kali",
    bhairava: "Nakuleshwar",
    builtBy: "Sabarna Roy Choudhury family",
    year: "1809 CE (shrine attested 15th c.)",
    architecture: "Traditional Bengali At-Chala (eight-roofed sloped terracotta) temple with dual crowning domes.",
    description: "Standing on the banks of the Adi Ganga (an ancient channel of the Hooghly River), Kalighat is one of the 51 Shakti Peethas and lent Kolkata its historic name. Houses a famed black-stone icon of Goddess Kali with gold tongue and silver arms.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Kalighat_Kali_Temple_after_renovation.jpg/960px-Kalighat_Kali_Temple_after_renovation.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Kalighat_Kali_Temple",
  },
  {
    name: "Mahalakshmi Temple (Kolhapur)",
    location: "Kolhapur, Maharashtra",
    bodyPart: "Three Eyes (Trinetra)",
    shakti: "Ambabai / Mahalakshmi",
    bhairava: "Krodhisha",
    builtBy: "Karnadeva of the Chalukya Dynasty",
    year: "7th century CE",
    architecture: "Hemadpanti black-stone cross-plan temple with five spires and Kiranotsav solar sanctum alignment.",
    description: "Listed among the 18 Maha Shakti Peethas composed by Adi Shankaracharya, Ambabai Temple in Kolhapur is famed for the annual Kiranotsav — when rays of the setting sun travel straight through the western corridor to bathe the deity's feet, torso, and face.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Mahalaxmi_Temple%2C_Kolhapur.jpg/960px-Mahalaxmi_Temple%2C_Kolhapur.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Mahalakshmi_Temple,_Kolhapur",
  },
  {
    name: "Bhramaramba Devi (Srisailam)",
    location: "Srisailam, Andhra Pradesh",
    bodyPart: "Upper Neck (Greeva)",
    shakti: "Bhramaramba Devi",
    bhairava: "Mallikarjuna",
    builtBy: "Satavahanas, Kakatiyas & Vijayanagara Empire",
    year: "2nd–16th century CE",
    architecture: "Fortified Dravidian hill complex with carved stone prakara walls sharing grounds with Mallikarjuna Jyotirlinga.",
    description: "Uniquely revered as BOTH one of the 12 Jyotirlingas and one of the 18 Maha Shakti Peethas. Goddess Parvati took the form of a celestial bee (Bhramari) here to vanquish the demon Arunasura.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Srisailam-temple-entrance.jpg/960px-Srisailam-temple-entrance.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Mallikarjuna_Temple,_Srisailam",
  },
  {
    name: "Jogulamba Devi Temple",
    location: "Alampur, Telangana",
    bodyPart: "Upper Teeth",
    shakti: "Jogulamba Devi",
    bhairava: "Bala Brahmeswara",
    builtBy: "Badami Chalukyas (rebuilt 2005)",
    year: "7th century CE (restored 2005 CE)",
    architecture: "Dravidian sanctuary standing beside the ancient Navabrahma Chalukyan stone temples on the Tungabhadra.",
    description: "The 5th Maha Shakti Peetha, revered as the spiritual guardian of Telangana. Destroyed in the 14th century, the deity was preserved nearby for centuries until her grand new stone temple was consecrated in 2005 beside the famed 7th-century Chalukyan Navabrahma shrines.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Jogulamba_temple_gopuram_alampur.JPG/960px-Jogulamba_temple_gopuram_alampur.JPG",
    wikiUrl: "https://en.wikipedia.org/wiki/Jogulamba_Temple,_Alampur",
  },
  {
    name: "Kamakshi Amman Temple",
    location: "Kanchipuram, Tamil Nadu",
    bodyPart: "Navel (Nabhi)",
    shakti: "Kamakshi Amman",
    bhairava: "Ekambareswarar",
    builtBy: "Pallava, Chola & Vijayanagara Kings",
    year: "6th–14th century CE",
    architecture: "5-acre Dravidian temple with four towering gopurams and a gold-plated central vimana.",
    description: "The supreme Shakti shrine of Kanchipuram where Goddess Kamakshi sits gracefully in Padmasana holding a sugarcane bow and lotus arrows. Deeply associated with Adi Shankaracharya, who consecrated the sacred Sri Chakra directly in front of the sanctum.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Kanchipuram.in_Kamakshi-Amman_Temple_-_panoramio_-_SINHA_%28cropped%29.jpg/960px-Kanchipuram.in_Kamakshi-Amman_Temple_-_panoramio_-_SINHA_%28cropped%29.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Kamakshi_Amman_Temple",
  },
  {
    name: "Vishalakshi Temple",
    location: "Mir Ghat, Varanasi, Uttar Pradesh",
    bodyPart: "Earrings (Karnakundala)",
    shakti: "Vishalakshi Devi",
    bhairava: "Kala Bhairava",
    builtBy: "Nattukottai Nagarathar community",
    year: "19th–20th c. renovation (ancient shrine)",
    architecture: "Vibrant South Indian Dravidian gopuram standing among the heritage sandstone lanes of Kashi.",
    description: "One of the three supreme Shakti shrines (alongside Kamakshi of Kanchi and Meenakshi of Madurai) standing along the sacred Ganga ghats of Varanasi. Devotees offer Kumkum and worship for harmony, wisdom, and blessings.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/%E0%AE%95%E0%AE%BE%E0%AE%9A%E0%AE%BF_%E0%AE%B5%E0%AE%BF%E0%AE%9A%E0%AE%BE%E0%AE%B2%E0%AE%BE%E0%AE%9F%E0%AF%8D%E0%AE%9A%E0%AE%BF_%E0%AE%95%E0%AF%8B%E0%AE%AF%E0%AE%BF%E0%AE%B2%E0%AF%8D.jpg/960px-%E0%AE%95%E0%AE%BE%E0%AE%9A%E0%AE%BF_%E0%AE%B5%E0%AE%BF%E0%AE%9A%E0%AE%BE%E0%AE%B2%E0%AE%BE%E0%AE%9F%E0%AF%8D%E0%AE%9A%E0%AE%BF_%E0%AE%95%E0%AF%8B%E0%AE%AF%E0%AE%BF%E0%AE%B2%E0%AF%8D.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Vishalakshi_Temple",
  },
  {
    name: "Tara Tarini Temple",
    location: "Kumari Hills, Brahmapur, Odisha",
    bodyPart: "Breasts (Stana)",
    shakti: "Tara Tarini Devi",
    bhairava: "Tumbeshwara",
    builtBy: "Ancient Kalinga traditions (renovated modern)",
    year: "Ancient (renovated 21st century)",
    architecture: "Hilltop Kalinga Rekha Deula sanctuary overlooking the Rushikulya River with carved sandstone mandapas.",
    description: "One of the four Adi Shakti Peethas of India, crowning the Kumari Hills in Ganjam district. Worships twin goddesses Tara and Tarini as embodiments of primordial cosmic nourishment.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Taratarini_maa.jpg/960px-Taratarini_maa.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Tara_Tarini_Temple",
  },
  {
    name: "Amarnath Cave (Mahamaya)",
    location: "Pahalgam, Jammu & Kashmir",
    bodyPart: "Throat (Kantha)",
    shakti: "Mahamaya Devi",
    bhairava: "Trisandhyeshwar",
    builtBy: "Natural Himalayan limestone cave shrine",
    year: "Ancient (recorded 12th c. CE)",
    architecture: "40 m natural alpine cavern at 3,888 m altitude famed for its self-forming ice Shiva Lingam.",
    description: "Revered in the Puranas and Kashmir's 12th-century Rajatarangini as both a celebrated Shiva pilgrimage and the site where Goddess Sati's throat fell. Every summer, thousands trek through snowy mountain passes for the sacred Amarnath Yatra.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Cave_Temple_of_Lord_Amarnath.jpg/960px-Cave_Temple_of_Lord_Amarnath.jpg",
    wikiUrl: "https://en.wikipedia.org/wiki/Amarnath_Temple",
  },
];

export default function ShaktiPeethasExplorer() {
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [active, setActive] = useState<DetailModalData | null>(null);

  const states = useMemo(() => {
    const s = new Set(SHAKTI_PEETHAS_DATA.map((p) => p.location));
    return Array.from(s).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHAKTI_PEETHAS_DATA.filter((p) => {
      const matchState = selectedState === "all" || p.location === selectedState;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.shakti.toLowerCase().includes(q) ||
        p.bhairava.toLowerCase().includes(q) ||
        p.bodyPart.toLowerCase().includes(q) ||
        p.builtBy.toLowerCase().includes(q) ||
        String(p.num) === q;
      return matchState && matchQuery;
    });
  }, [query, selectedState]);

  const openPeetha = (sp: ShaktiPeetha) => {
    setActive({
      title: sp.name,
      badge: `Shakti Peetha #${sp.num}`,
      secondaryBadge: sp.location,
      location: sp.location,
      imageUrl: sp.imageUrl,
      emoji: "⚔️",
      highlightBox: { label: "Sacred Relic Fallen", value: sp.bodyPart },
      metaGrid: [
        { label: "Shakti (Devi)", value: sp.shakti },
        { label: "Bhairava (Shiva)", value: sp.bhairava },
      ],
      builtBy: sp.builtBy,
      year: sp.year,
      architecture: sp.architecture,
      description: sp.description,
      wikiUrl: sp.wikiUrl,
    });
  };

  return (
    <div className="space-y-12">
      {/* Intro */}
      <div className="bg-theme-surface border border-theme-border rounded-2xl p-6 md:p-8">
        <h2 className="text-xl font-bold text-theme-text mb-2">
          Legend of the 51 Shakti Peethas
        </h2>
        <p className="text-theme-muted text-sm md:text-base leading-relaxed">
          Following the self-immolation of Goddess Sati at Daksha&apos;s yajna, grief-stricken Lord Shiva wandered the cosmos carrying her body in the <em>Tandava</em> of dissolution. To restore cosmic balance, Lord Vishnu released the Sudarshana Chakra, and wherever parts of Sati&apos;s sacred body or ornaments fell across the Indian subcontinent (India, Bangladesh, Nepal, Pakistan, Sri Lanka, and Tibet), a radiant <strong>Shakti Peetha</strong> arose. Click any shrine below to open its full details &amp; Wikipedia reference.
        </p>
      </div>

      {/* Featured Photographed Maha Shakti Peethas */}
      <div>
        <h2 className="text-2xl font-bold text-theme-text mb-5">
          Featured Maha Shakti Peethas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_MAHA_PEETHAS.map((mp) => (
            <button
              key={mp.name}
              type="button"
              onClick={() =>
                setActive({
                  title: mp.name,
                  badge: "Maha Shakti Peetha",
                  location: mp.location,
                  imageUrl: mp.imageUrl,
                  emoji: "⚔️",
                  highlightBox: { label: "Sacred Relic Fallen", value: mp.bodyPart },
                  metaGrid: [
                    { label: "Shakti (Devi)", value: mp.shakti },
                    { label: "Bhairava (Shiva)", value: mp.bhairava },
                  ],
                  builtBy: mp.builtBy,
                  year: mp.year,
                  architecture: mp.architecture,
                  description: mp.description,
                  wikiUrl: mp.wikiUrl,
                })
              }
              className="text-left group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-theme-accent transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                <TempleImage
                  src={mp.imageUrl}
                  alt={mp.name}
                  emoji="⚔️"
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-white font-bold text-base drop-shadow leading-snug">
                  {mp.name}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col space-y-2 text-xs w-full">
                <div className="flex items-center gap-1.5 text-theme-muted">
                  <MapPin className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                  <span>{mp.location}</span>
                </div>
                <div className="text-theme-accent font-medium">
                  Sacred Part: <span className="text-theme-text font-semibold">{mp.bodyPart}</span>
                </div>
                <div className="flex items-start gap-1.5 text-theme-muted">
                  <Landmark className="w-3.5 h-3.5 text-theme-accent-secondary shrink-0 mt-0.5" />
                  <span className="line-clamp-1"><strong className="text-theme-text">Built by:</strong> {mp.builtBy}</span>
                </div>
                <div className="flex items-start gap-1.5 text-theme-muted">
                  <Calendar className="w-3.5 h-3.5 text-theme-accent-secondary shrink-0 mt-0.5" />
                  <span className="line-clamp-1"><strong className="text-theme-text">Era:</strong> {mp.year}</span>
                </div>
                <p className="text-theme-muted leading-relaxed line-clamp-2 pt-1 border-t border-theme-border/60">
                  {mp.description}
                </p>
                <div className="pt-1 mt-auto text-[11px] font-semibold text-theme-accent group-hover:underline">
                  Read full details &amp; Wikipedia article →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Complete 51 Directory */}
      <div>
        <h2 className="text-2xl font-bold text-theme-text mb-4">
          Complete Directory of 51 Shakti Peethas
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-theme-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by temple, state, builder, Devi, Bhairava, or body part..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-theme-border bg-theme-surface text-theme-text placeholder:text-theme-muted text-sm focus:outline-none focus:ring-2 focus:ring-theme-accent"
            />
          </div>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-theme-border bg-theme-surface text-theme-text text-sm focus:outline-none focus:ring-2 focus:ring-theme-accent"
          >
            <option value="all">All Locations ({SHAKTI_PEETHAS_DATA.length})</option>
            {states.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>

        <div className="text-xs text-theme-muted mb-4">
          Showing <strong className="text-theme-text">{filtered.length}</strong> of 51 Shakti Peethas · Click any card for full details &amp; Wikipedia article
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((sp) => (
            <button
              key={sp.num}
              type="button"
              onClick={() => openPeetha(sp)}
              className="text-left group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                <TempleImage
                  src={sp.imageUrl || ""}
                  alt={sp.name}
                  emoji="⚔️"
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-theme-accent text-theme-accent-text font-bold text-xs px-2.5 py-0.5 rounded-full shadow">
                    #{sp.num}
                  </span>
                </div>
                <h3 className="absolute bottom-2.5 left-3 right-3 font-bold text-white text-sm leading-snug drop-shadow line-clamp-2">
                  {sp.name}
                </h3>
              </div>

              <div className="p-4 flex-1 flex flex-col space-y-2 w-full">
                <div className="text-xs text-theme-muted flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-theme-accent shrink-0" />
                  <span className="truncate">{sp.location}</span>
                </div>

                <div className="text-xs line-clamp-1">
                  <span className="text-theme-accent font-semibold">Relic: </span>
                  <span className="text-theme-text">{sp.bodyPart}</span>
                </div>

                <div className="bg-theme-bg border border-theme-border rounded-xl p-2.5 space-y-1 text-[11px] w-full">
                  <div className="flex items-start gap-1.5">
                    <Landmark className="w-3 h-3 text-theme-accent-secondary shrink-0 mt-0.5" />
                    <span className="line-clamp-1 text-theme-muted">
                      <strong className="text-theme-text">Built by:</strong> {sp.builtBy}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Calendar className="w-3 h-3 text-theme-accent shrink-0 mt-0.5" />
                    <span className="line-clamp-1 text-theme-muted">
                      <strong className="text-theme-text">Era:</strong> {sp.year}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-theme-muted leading-relaxed line-clamp-3">
                  {sp.description}
                </p>

                <div className="pt-1 mt-auto text-[11px] font-semibold text-theme-accent group-hover:underline">
                  Read full details &amp; architecture →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <DetailModal item={active} onClose={() => setActive(null)} />
    </div>
  );
}
