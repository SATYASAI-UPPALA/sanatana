import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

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
        body: "Bhakti Yoga is the path of loving devotion to a personal form of God. It is considered the most accessible path in Kali Yuga. The Bhagavata Purana describes nine forms of Bhakti: hearing (Shravana), singing (Kirtana), remembering (Smarana), serving the feet (Padasevana), worshipping (Archana), salutation (Vandana), friendship (Sakhya), and total surrender (Atma-nivedana).",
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
};

const PAGE_IDS = Object.keys(CULTURE_PAGES);

export async function generateStaticParams() {
  return PAGE_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const page = CULTURE_PAGES[id];
  if (!page) return {};
  return { title: `${page.title} | SANATANA`, description: page.description };
}

export default async function CultureSubPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = CULTURE_PAGES[id];
  if (!page) notFound();

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <div className="bg-gradient-to-br from-amber-800 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-7xl mb-5">{page.emoji}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{page.title}</h1>
          <p className="text-amber-200 max-w-xl mx-auto">{page.description}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {page.content.map((section, i) => (
            <div key={i} className="bg-white border border-amber-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-bold text-gray-900 mb-4">{section.heading}</h2>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">{section.body}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-amber-100 flex justify-between">
          <Link href="/culture" className="text-orange-600 hover:text-orange-800 font-medium">
            ← Culture & Traditions
          </Link>
          <Link href="/scriptures" className="text-orange-600 hover:text-orange-800 font-medium text-sm">
            Sacred Scriptures →
          </Link>
        </div>
      </div>
    </div>
  );
}
