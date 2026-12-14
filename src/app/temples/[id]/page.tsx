import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

const TEMPLES: Record<string, {
  name: string; deity: string; location: string; state: string;
  history: string; significance: string; architecture: string;
  festivals: string[]; timings: string; legend: string; emoji: string;
}> = {
  "tirumala": {
    name: "Tirumala Venkateswara Temple",
    deity: "Lord Venkateswara (Sri Balaji)",
    location: "Tirumala, Tirupati, Andhra Pradesh",
    state: "Andhra Pradesh",
    history: "The Tirumala Temple is believed to have been in existence for over 2,000 years, though the present structure was largely built by Vijayanagara Empire rulers in the 14th-15th centuries. The Alvar saints sang of this temple in the Divya Prabandham.",
    significance: "Lord Venkateswara is considered the Kaliyuga Daivam — the Lord of this current age. The temple receives the highest number of visitors of any religious site on Earth, with over 50,000-100,000 pilgrims daily. It is one of the 108 Divya Desams.",
    architecture: "Dravidian style with a magnificent golden Vimana (tower) covered with gold leaf. The main gopuram (gateway tower) is 53 feet tall. The inner sanctum houses the 8-foot tall idol of Lord Venkateswara adorned with invaluable jewels.",
    festivals: ["Brahmotsavam (9 days)", "Vaikunta Ekadashi", "Rathasaptami", "Ugadi"],
    timings: "Open 24 hours during major festivals. Suprabhata Seva at 3:00 AM. Last darshan around 1:00 AM. Contact TTD for current timings.",
    legend: "Lord Vishnu came to Earth in this Kali Yuga to reside on the seven hills of Tirumala to be accessible to all devotees. He borrowed money from Kubera (god of wealth) and devotees offer their donations to help repay this celestial debt.",
    emoji: "⛪",
  },
  "kashi-vishwanath": {
    name: "Kashi Vishwanath Temple",
    deity: "Lord Shiva (Vishwanath)",
    location: "Varanasi (Kashi), Uttar Pradesh",
    state: "Uttar Pradesh",
    history: "The original temple is believed to have been built by Lord Shiva himself. It has been rebuilt multiple times after destruction by Mughal rulers. The current temple was built in 1780 by Ahilya Bai Holkar of Indore. The Kashi Vishwanath Corridor was recently developed to enhance access.",
    significance: "One of the 12 Jyotirlingas — the most sacred Shiva shrines. Varanasi is the most sacred city in Hinduism. Dying in Kashi is believed to grant moksha, as Shiva himself whispers the Taraka mantra in the ear of the dying.",
    architecture: "The temple has three domes covered with gold — donated by Maharaja Ranjit Singh. The main spire is 15.5 meters tall and covered with 820 kg of gold.",
    festivals: ["Maha Shivaratri", "Pradosham", "Shravana Mondays", "Annakuta"],
    timings: "Open 2:30 AM – 11:00 PM. Mangala Aarti at 3:00 AM.",
    legend: "When Brahma and Vishnu argued about superiority, Shiva appeared as an infinite pillar of fire (Jyotirlinga). Kashi is said to rest on Shiva's trident and will not be destroyed even at the end of the universe (Pralaya).",
    emoji: "🕉️",
  },
  "meenakshi": {
    name: "Meenakshi Amman Temple",
    deity: "Goddess Meenakshi (Parvati) and Lord Sundareshwara (Shiva)",
    location: "Madurai, Tamil Nadu",
    state: "Tamil Nadu",
    history: "The temple's history spans over 2,000 years, with mention in Sangam literature. The present structure was largely built by the Nayak rulers of Madurai between the 14th and 17th centuries.",
    significance: "One of the finest examples of Dravidian temple architecture and a supreme center of Tamil Shaiva tradition. Meenakshi is worshipped as the divine queen who rules Madurai, and Shiva came to this city as her consort.",
    architecture: "14 magnificent gopurams (gateway towers) up to 52 meters tall, covered with over 33,000 colorful sculptures. The temple complex covers 6 hectares. The Hall of a Thousand Pillars is an architectural marvel.",
    festivals: ["Meenakshi Tirukalyanam (Chithirai Festival)", "Navaratri", "Vaikunta Ekadashi"],
    timings: "5:00 AM – 12:30 PM and 4:00 PM – 9:30 PM",
    legend: "Meenakshi was born with three breasts to King Malayadwajan of Madurai. The gods revealed she was an incarnation of Parvati. Her third breast would disappear when she met her destined husband — which happened when she encountered Shiva on Mount Kailash.",
    emoji: "🌺",
  },
};

const TEMPLE_IDS = Object.keys(TEMPLES);

export async function generateStaticParams() {
  return TEMPLE_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const temple = TEMPLES[id];
  if (!temple) return {};
  return { title: `${temple.name} | SANATANA`, description: temple.significance };
}

export default async function TemplePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const temple = TEMPLES[id];
  if (!temple) notFound();

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <div className="bg-gradient-to-br from-stone-800 via-amber-900 to-orange-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-7xl mb-5">{temple.emoji}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{temple.name}</h1>
          <p className="text-amber-200 text-base">{temple.deity}</p>
          <p className="text-amber-300/70 text-sm mt-1">📍 {temple.location}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          <Section title="Significance" icon="🕉️">
            <p className="text-gray-700 leading-relaxed">{temple.significance}</p>
          </Section>
          <Section title="History" icon="📜">
            <p className="text-gray-700 leading-relaxed">{temple.history}</p>
          </Section>
          <Section title="Temple Legend" icon="✨">
            <div className="bg-amber-50 border-l-4 border-amber-400 pl-5 py-4 rounded-r-xl">
              <p className="text-gray-700 leading-relaxed text-sm">{temple.legend}</p>
            </div>
          </Section>
          <Section title="Architecture" icon="🏛️">
            <p className="text-gray-700 leading-relaxed">{temple.architecture}</p>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Section title="Major Festivals" icon="🎊">
              <ul className="space-y-2">
                {temple.festivals.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-orange-500">🪔</span> {f}
                  </li>
                ))}
              </ul>
            </Section>
            <Section title="Darshan Timings" icon="⏰">
              <p className="text-gray-700 text-sm leading-relaxed">{temple.timings}</p>
              <p className="text-xs text-amber-600 mt-2">Please verify current timings before visiting.</p>
            </Section>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-amber-100 flex justify-between">
          <Link href="/temples" className="text-orange-600 hover:text-orange-800 font-medium">
            ← All Temples
          </Link>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xl">{icon}</span>
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      </div>
      {children}
    </div>
  );
}
