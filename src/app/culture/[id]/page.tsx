import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import DivyaDesamsExplorer from "@/components/culture/DivyaDesamsExplorer";
import SacredShrinesGallery from "@/components/culture/SacredShrinesGallery";
import ShaktiPeethasExplorer from "@/components/culture/ShaktiPeethasExplorer";
import SacredRiversExplorer from "@/components/culture/SacredRiversExplorer";
import { JYOTIRLINGAS_DATA, CHAR_DHAM_DATA } from "@/lib/sacred-circuits-data";
import BookmarkButton from "@/components/ui/BookmarkButton";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";

const CULTURE_PAGES: Record<string, {
  title: string; description: string; content: { heading: string; body: string }[]; emoji: string;
}> = {
  "philosophy": {
    title: "Hindu Philosophy",
    description: "The six schools of Hindu philosophy (Shad Darshanas) and core concepts of Sanatana Dharma.",
    emoji: "🧘",
    content: [
      {
        heading: "What is Sanatana Dharma?",
        body: "Sanatana Dharma means 'the eternal way of living in accordance with cosmic truth.' It is not a religion in the Western sense but a comprehensive worldview, philosophy, and way of life that encompasses ethics, metaphysics, cosmology, ritual, and spiritual practice.",
      },
      {
        heading: "The Six Schools of Philosophy (Shad Darshanas)",
        body: "1. Nyaya — Logic and epistemology (Gautama Muni)\n2. Vaisheshika — Atomism and categories (Kanada)\n3. Samkhya — Dualistic analysis of consciousness and matter (Kapila)\n4. Yoga — Practical spiritual discipline (Patanjali)\n5. Mimamsa — Vedic ritual hermeneutics (Jaimini)\n6. Vedanta — The end-goal of the Vedas: the nature of Brahman (Badarayana/Vyasa)",
      },
      {
        heading: "Purushartha — The Four Goals of Human Life",
        body: "Dharma (righteousness and duty), Artha (wealth and material wellbeing), Kama (love and desire), and Moksha (liberation) — these four constitute a complete, balanced human life according to Hindu philosophy.",
      },
      {
        heading: "Brahman, Atman, and Maya",
        body: "Brahman is the ultimate reality — infinite, eternal consciousness. Atman is the individual soul. Maya is the cosmic illusion that makes the one appear as many. The Upanishads teach that Atman and Brahman are ultimately identical (Tat tvam asi — That thou art).",
      },
    ],
  },
  "symbols": {
    title: "Hindu Symbols & Their Meanings",
    description: "The deep symbolism behind sacred Hindu symbols, icons, and spiritual imagery.",
    emoji: "🔱",
    content: [
      {
        heading: "Om (ॐ)",
        body: "The most sacred sound and symbol in Hinduism. Om represents the primordial vibration from which all creation emerged. It encompasses the three states of consciousness (waking, dreaming, deep sleep) and the fourth transcendent state (Turiya). The shape of Om also represents Brahma, Vishnu, and Shiva.",
      },
      {
        heading: "Swastika (卐)",
        body: "One of the oldest sacred symbols in human civilization, found in Hindu, Buddhist, Jain, and many other cultures. In Hinduism, the Swastika represents auspiciousness, good fortune, prosperity, and the eternal cycle of creation. The four arms represent the four Vedas, four directions, and the rotation of the cosmos. Note: The Hindu Swastika has no connection with 20th-century political misappropriation.",
      },
      {
        heading: "Lotus (Padma)",
        body: "The lotus flower symbolizes spiritual awakening and purity — it grows in muddy water yet remains unstained. It represents the soul rising above material existence toward divine light. Associated with Brahma (who sits on a lotus), Lakshmi, Saraswati, and Vishnu.",
      },
      {
        heading: "Trishula (Trident)",
        body: "Lord Shiva's weapon symbolizing his three functions: creation, preservation, and destruction. Also represents the three gunas (Sattva, Rajas, Tamas), the three aspects of time (past, present, future), and the three nadis of the subtle body (Ida, Pingala, Sushumna).",
      },
      {
        heading: "Shankha (Conch Shell)",
        body: "The conch shell associated with Lord Vishnu. When blown, it produces the primordial sound Om. It represents victory, righteousness, and the spreading of divine knowledge. The spiral of the conch represents the expansion of the universe from a single point.",
      },
    ],
  },
  "jyotirlingas": {
    title: "12 Jyotirlingas — The Sacred Shiva Shrines",
    description: "The 12 holy manifestations of Lord Shiva as pillars of cosmic light across India.",
    emoji: "🕉️",
    content: [
      {
        heading: "What is a Jyotirlinga?",
        body: "A Jyotirlinga is a shrine where Lord Shiva manifested as an infinite pillar of light (Jyoti = light, Linga = mark/sign). The story originates from the dispute between Brahma and Vishnu over supremacy, when Shiva appeared as an infinite cosmic flame between them. There are 12 principal Jyotirlingas across India.",
      },
      {
        heading: "The 12 Jyotirlingas",
        body: "1. Somnath — Prabhas Patan, Gujarat\n2. Mallikarjuna — Srisailam, Andhra Pradesh\n3. Mahakaleswar — Ujjain, Madhya Pradesh\n4. Omkareshwar — Khandwa, Madhya Pradesh\n5. Vaidyanath — Deoghar, Jharkhand\n6. Bhimashankar — Bhimashankar, Maharashtra\n7. Ramanathaswamy — Rameswaram, Tamil Nadu\n8. Nageshwar — Dwarka, Gujarat\n9. Kashi Vishwanath — Varanasi, Uttar Pradesh\n10. Trimbakeshwar — Nasik, Maharashtra\n11. Kedarnath — Kedarnath, Uttarakhand\n12. Ghrishneshwar — Aurangabad, Maharashtra",
      },
      {
        heading: "Significance of the Pilgrimage",
        body: "Visiting all 12 Jyotirlingas is considered one of the most spiritually purifying pilgrimages in Hinduism. Each Jyotirlinga has a unique legend and spiritual significance. Reciting the names of all 12 Jyotirlingas is said to destroy sins and lead to liberation.",
      },
    ],
  },
  "char-dham": {
    title: "Char Dham — The Four Sacred Abodes",
    description: "The four most important Hindu pilgrimage destinations established by Adi Shankaracharya.",
    emoji: "🏔️",
    content: [
      {
        heading: "What is Char Dham?",
        body: "Char Dham (four abodes) refers to the four most sacred pilgrimage sites in Hinduism, one at each corner of India, established by Adi Shankaracharya in the 8th century CE. The traditional Char Dham comprises Badrinath (north), Dwarka (west), Puri (east), and Rameswaram (south).",
      },
      {
        heading: "Badrinath (North — Himalayas)",
        body: "Located in the Himalayas of Uttarakhand at 3,133m altitude. Dedicated to Lord Badrinarayan (Vishnu). One of the 108 Divya Desams. The temple is open only 6 months a year due to snowfall.",
      },
      {
        heading: "Dwarka (West — Gujarat)",
        body: "Located on the western coast of Gujarat on the Arabian Sea. The legendary kingdom of Lord Krishna. One of the 108 Divya Desams and also a Jyotirlinga site. The original Dwarka is believed to have submerged into the sea.",
      },
      {
        heading: "Puri (East — Odisha)",
        body: "Home of Lord Jagannath. Famous for the Rath Yatra festival. The temple is one of the oldest in India and has been a major pilgrimage center for over 2,000 years.",
      },
      {
        heading: "Rameswaram (South — Tamil Nadu)",
        body: "Located on Pamban Island in the Gulf of Mannar. One of the 12 Jyotirlingas. Lord Rama is said to have worshipped Lord Shiva here before crossing to Lanka. The temple has the longest corridor of any Hindu temple.",
      },
    ],
  },
  "yoga-paths": {
    title: "Four Paths of Yoga",
    description: "The four major paths to spiritual liberation in Hindu philosophy.",
    emoji: "🧘",
    content: [
      {
        heading: "Karma Yoga — The Path of Selfless Action",
        body: "Karma Yoga involves performing all actions as an offering to God, without attachment to results. The Bhagavad Gita (3.19) teaches: 'Therefore, without being attached to the fruits of activities, one should act as a matter of duty.' This path transforms all work into worship.",
      },
      {
        heading: "Bhakti Yoga — The Path of Devotion",
        body: "Bhakti Yoga is the path of loving devotion to a personal form of God. It is considered the most accessible path in Kali Yuga. The Bhagavata Purana (7.5.23) describes nine forms of Bhakti (Navavidha Bhakti): hearing (Shravana), singing (Kirtana), remembering (Smarana), serving the feet (Padasevana), worshipping (Archana), salutation (Vandana), servitude (Dasya), friendship (Sakhya), and total surrender (Atma-nivedana).",
      },
      {
        heading: "Jnana Yoga — The Path of Knowledge",
        body: "Jnana Yoga is the path of wisdom and self-inquiry. It involves the deep contemplation of the nature of the Self (Atman) and reality (Brahman). The practice involves Viveka (discrimination), Vairagya (detachment), Shad-sampat (six virtues), and Mumukshutva (intense desire for liberation).",
      },
      {
        heading: "Raja Yoga — The Path of Meditation",
        body: "Raja Yoga is Patanjali's systematic path to God through meditation. The eight limbs (Ashtanga) are: Yama (ethical restraints), Niyama (personal disciplines), Asana (posture), Pranayama (breath control), Pratyahara (withdrawal of senses), Dharana (concentration), Dhyana (meditation), and Samadhi (spiritual absorption).",
      },
    ],
  },
  "hinduism-basics": {
    title: "Understanding Hinduism",
    description: "An introduction to Sanatana Dharma for those new to Hindu philosophy and practice.",
    emoji: "📚",
    content: [
      {
        heading: "What Makes Hinduism Unique?",
        body: "Hinduism is one of the world's oldest living religions, with roots going back at least 5,000 years. It has no single founder, no single scripture, and no central authority. It encompasses an enormous diversity of beliefs, practices, and philosophies — united by shared texts, symbols, and a core worldview.",
      },
      {
        heading: "Key Beliefs",
        body: "1. Brahman — One supreme, infinite consciousness underlying all reality\n2. Atman — The individual soul, identical to Brahman in its deepest nature\n3. Karma — The law of cause and effect across lifetimes\n4. Dharma — Cosmic order and right conduct\n5. Samsara — The cycle of birth, death, and rebirth\n6. Moksha — Liberation from Samsara\n7. Ahimsa — Non-violence as a core ethical principle",
      },
      {
        heading: "Hindu Sacred Texts",
        body: "The Vedas (Shruti — revealed texts): Rigveda, Yajurveda, Samaveda, Atharvaveda\nThe Upanishads: Philosophical texts attached to the Vedas\nThe Bhagavad Gita: Krishna's teachings to Arjuna\nThe Itihasas (Ramayana and Mahabharata): Great epics\nThe Puranas: 18 major texts with stories of deities and cosmology\nThe Dharmashastra and Agama texts: Guides to ritual and law",
      },
    ],
  },
  "classical-arts": {
    title: "Classical Indian Arts",
    description: "Bharatanatyam, Kuchipudi, Odissi, Carnatic and Hindustani Music — the sacred arts rooted in Hindu tradition.",
    emoji: "🎭",
    content: [
      {
        heading: "Art as Sacred Offering (Natya & Sangita)",
        body: "Rooted in the Samaveda and Sage Bharata's Natya Shastra, classical dance and music evolved inside temples as vehicles for storytelling, devotion (Bhakti), and emotional refinement (Rasa).",
      },
      {
        heading: "Classical Dance & Music Traditions",
        body: "• Bharatanatyam (Tamil Nadu), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Kathak (North India), Kathakali & Mohiniyattam (Kerala), Manipuri (Manipur), and Sattriya (Assam).\n• Both Carnatic and Hindustani music rest on Raga (melodic framework) and Tala (rhythmic cycle).",
      },
    ],
  },
  "ayurveda": {
    title: "Ayurveda & Dharmic Living",
    description: "The classical Indian science of life rooted in Vedic tradition — diet, lifestyle, and wellness.",
    emoji: "🌿",
    content: [
      {
        heading: "What is Ayurveda?",
        body: "Ayurveda ('science of life') is closely connected with the Atharvaveda and texts like Charaka Samhita and Sushruta Samhita. It emphasizes prevention, seasonal balance, and harmony with nature.",
      },
      {
        heading: "The Three Doshas & Dinacharya",
        body: "Vata (Air + Space), Pitta (Fire + Water), and Kapha (Water + Earth) describe constitutional balance. Daily practices include waking early, mindful seasonal food, yoga/pranayama, and restful sleep. Always consult licensed healthcare professionals for medical conditions.",
      },
    ],
  },
};

const PAGE_IDS = [
  ...Object.keys(CULTURE_PAGES),
  "divya-desams",
  "shakti-peethas",
  "sacred-rivers",
];

export async function generateStaticParams() {
  return PAGE_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  if (id === "divya-desams") {
    return {
      title: "108 Divya Desams (Divya Deshalu) | SANATANA",
      description:
        "Complete directory of all 108 sacred Divya Desam Vishnu temples glorified by the 12 Alvar saints in the Nalayira Divya Prabandham.",
    };
  }
  if (id === "shakti-peethas") {
    return {
      title: "51 Shakti Peethas | SANATANA",
      description:
        "Complete guide to the 51 sacred Shakti Peethas with photos, locations, relics fallen, architecture, builders, and historical eras.",
    };
  }
  if (id === "sacred-rivers") {
    return {
      title: "Sacred Rivers of India | SANATANA",
      description:
        "Explore Ganga, Yamuna, Godavari, Saraswati, Narmada, Sindhu, Kaveri, Krishna, Brahmaputra, and Tungabhadra — their origins, routes, and sacred ghats.",
    };
  }
  const page = CULTURE_PAGES[id];
  if (!page) return {};
  return { title: `${page.title} | SANATANA`, description: page.description };
}

export default async function CultureSubPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (id === "jyotirlingas") {
    return (
      <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
        <div className="bg-gradient-to-br from-stone-900 via-amber-950 to-orange-950 py-20 px-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.45) 0%, transparent 60%)" }}
          />
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="text-7xl mb-5">🕉️</div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
              12 Jyotirlingas
            </h1>
            <p className="text-amber-200 max-w-2xl mx-auto text-base md:text-lg">
              The twelve supreme manifestations of Lord Shiva as infinite pillars of cosmic light — with photographs, architecture, builders, eras, and sacred legends.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <SacredShrinesGallery
            shrines={JYOTIRLINGAS_DATA}
            introTitle="What is a Jyotirlinga?"
            introText="A Jyotirlinga ('pillar of radiant light') marks a sacred site where Lord Shiva appeared as an endless flame between Lord Brahma and Lord Vishnu. Traditional pilgrimage to all 12 Jyotirlingas across India is revered as deeply purifying and liberating."
          />
          <div className="mt-10 pt-8 border-t border-theme-border flex flex-wrap justify-between gap-4">
            <Link href="/temples" className="text-theme-accent hover:opacity-80 font-medium">
              ← Temples &amp; Pilgrimage
            </Link>
            <Link href="/culture/char-dham" className="text-theme-accent-secondary hover:opacity-80 font-medium text-sm">
              Explore Char Dham →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (id === "char-dham") {
    return (
      <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
        <div className="bg-gradient-to-br from-blue-950 via-indigo-900 to-amber-900 py-20 px-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.45) 0%, transparent 60%)" }}
          />
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="text-7xl mb-5">🏔️</div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
              Char Dham — The Four Sacred Abodes
            </h1>
            <p className="text-amber-200 max-w-2xl mx-auto text-base md:text-lg">
              Badrinath (North), Dwarka (West), Puri (East), and Rameswaram (South) — established by Adi Shankaracharya across the four corners of India.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <SacredShrinesGallery
            shrines={CHAR_DHAM_DATA}
            introTitle="The Four Corners of Sacred Bharat"
            introText="Instituted by Adi Shankaracharya in the 8th century CE, the Char Dham pilgrimage traces a sacred spiritual compass across India: Badrinath in the Himalayas, Dwarka on the Arabian Sea, Puri on the Bay of Bengal, and Rameswaram in the far south."
          />
          <div className="mt-10 pt-8 border-t border-theme-border flex flex-wrap justify-between gap-4">
            <Link href="/temples" className="text-theme-accent hover:opacity-80 font-medium">
              ← Temples &amp; Pilgrimage
            </Link>
            <Link href="/culture/jyotirlingas" className="text-theme-accent-secondary hover:opacity-80 font-medium text-sm">
              Explore 12 Jyotirlingas →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (id === "shakti-peethas") {
    return (
      <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
        <div className="bg-gradient-to-br from-rose-950 via-red-900 to-amber-900 py-20 px-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.45) 0%, transparent 60%)" }}
          />
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="text-7xl mb-5">⚔️</div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
              51 Shakti Peethas
            </h1>
            <p className="text-amber-200 max-w-2xl mx-auto text-base md:text-lg">
              The 51 sacred seats of the Divine Mother (Shakti) across the Indian subcontinent — with photos, relics fallen, locations, builders, eras, and architecture.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <ShaktiPeethasExplorer />
          <div className="mt-10 pt-8 border-t border-theme-border flex flex-wrap justify-between gap-4">
            <Link href="/temples" className="text-theme-accent hover:opacity-80 font-medium">
              ← Temples &amp; Pilgrimage
            </Link>
            <Link href="/culture/divya-desams" className="text-theme-accent-secondary hover:opacity-80 font-medium text-sm">
              Explore 108 Divya Desams →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (id === "sacred-rivers") {
    return (
      <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
        <div className="bg-gradient-to-br from-cyan-950 via-blue-900 to-teal-900 py-20 px-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,220,120,0.4) 0%, transparent 60%)" }}
          />
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="text-7xl mb-5">🌊</div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
              Sacred Rivers of India
            </h1>
            <p className="text-cyan-100 max-w-2xl mx-auto text-base md:text-lg">
              Discover the Sapta Nadi and revered rivers of Bharat — photographs, exact origin springs &amp; glaciers, pilgrimage towns, and spiritual significance.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <SacredRiversExplorer />
          <div className="mt-10 pt-8 border-t border-theme-border flex flex-wrap justify-between gap-4">
            <Link href="/culture" className="text-theme-accent hover:opacity-80 font-medium">
              ← Culture &amp; Traditions
            </Link>
            <Link href="/temples" className="text-theme-accent-secondary hover:opacity-80 font-medium text-sm">
              Temples &amp; Pilgrimage →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (id === "divya-desams") {
    return (
      <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
        <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-amber-900 py-20 px-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.45) 0%, transparent 60%)" }}
          />
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="text-7xl mb-5">🌸</div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
              108 Divya Desams
            </h1>
            <p className="text-amber-200 max-w-2xl mx-auto text-base md:text-lg">
              The 108 sacred abodes of Lord Vishnu (Divya Deshalu) celebrated by the 12 Alvar saints across Chola Nadu, Thondai Nadu, Pandya Nadu, Malai Nadu, Nadu Nadu, North India, and the celestial realm.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-12">
          <DivyaDesamsExplorer />

          <div className="mt-10 pt-8 border-t border-theme-border flex flex-wrap justify-between gap-4">
            <Link href="/temples" className="text-theme-accent hover:opacity-80 font-medium">
              ← Temples &amp; Pilgrimage
            </Link>
            <Link href="/culture" className="text-theme-accent-secondary hover:opacity-80 font-medium text-sm">
              Culture &amp; Traditions →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const page = CULTURE_PAGES[id];
  if (!page) notFound();

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      <div className="bg-gradient-to-br from-amber-800 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-7xl mb-5">{page.emoji}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{page.title}</h1>
          <p className="text-amber-200 max-w-xl mx-auto mb-5">{page.description}</p>
          <BookmarkButton type="culture" id={id} label="Bookmark Topic" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <VoiceNarrationBar
          title={page.title}
          contentSelector="#culture-voice-content"
          headingLabel={`Listen to ${page.title}`}
        />
        <div id="culture-voice-content" className="space-y-8">
          {page.content.map((section, i) => (
            <div key={i} className="bg-theme-surface border border-theme-border rounded-2xl p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-bold text-theme-text mb-4">{section.heading}</h2>
              <div className="text-theme-muted leading-relaxed whitespace-pre-line">{section.body}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-theme-border flex justify-between">
          <Link href="/culture" className="text-theme-accent hover:opacity-80 font-medium">
            ← Culture & Traditions
          </Link>
          <Link href="/scriptures" className="text-theme-accent-secondary hover:opacity-80 font-medium text-sm">
            Sacred Scriptures →
          </Link>
        </div>
      </div>
    </div>
  );
}
