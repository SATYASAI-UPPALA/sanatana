import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

const PUJA_GUIDES: Record<string, {
  title: string; deity: string; duration: string; difficulty: string;
  purpose: string; significance: string; items: string[];
  steps: string[]; mantras: string[]; tips: string[]; emoji: string;
}> = {
  "daily-puja": {
    title: "Daily Home Puja",
    deity: "All deities (Panchayatana Puja)",
    duration: "15–30 minutes",
    difficulty: "Beginner",
    purpose: "To sanctify the home, begin the day with divine consciousness, and cultivate devotion through daily practice.",
    significance: "Daily puja transforms the home into a temple. It establishes a daily connection with the Divine and brings peace, positive energy, and spiritual progress to the household.",
    items: [
      "Clean puja altar/space",
      "Idols or images of your chosen deities",
      "Deepam (lamp) with oil or ghee",
      "Agarbatti (incense sticks)",
      "Camphor (Kapoor)",
      "Fresh flowers",
      "Tulsi leaves (for Vishnu worship)",
      "Bilva leaves (for Shiva worship)",
      "Fruits and sweets for naivedyam (offering)",
      "Panchamrita (for abhishekam)",
      "Kumkum, turmeric, and sandalwood paste",
      "Achamana cup with water",
    ],
    steps: [
      "Wake up before sunrise. Take a bath and wear clean clothes.",
      "Clean the puja room/altar area.",
      "Light the lamp (Deepam) — the lamp represents the light of knowledge and divine presence.",
      "Light incense sticks.",
      "Offer fresh flowers to the deity.",
      "Perform Achamana — sip water three times with specific mantras for purification.",
      "Invoke the deity with the Avahana mantra.",
      "Offer a seat (Asana) symbolically to the deity.",
      "Offer water for washing feet (Padya).",
      "Offer water for sipping (Achamana).",
      "Perform Abhishekam (bathing the idol) with Panchamrita or plain water.",
      "Offer new/clean clothes (Vastra) symbolically.",
      "Apply kumkum and turmeric to the deity.",
      "Offer flowers with their names chanted.",
      "Light camphor and perform Aarti (waving the flame before the deity).",
      "Offer Naivedyam (food offering) — place food before the deity with a prayer.",
      "Perform Pradakshina (circumambulation) — go around the altar clockwise.",
      "Prostrate (Sashtanga Namaskara) before the deity.",
      "Conclude with the Mangala Aarti and Navaratna Stotras or any deity-specific prayer.",
      "Distribute prasad (blessed food) to all family members.",
    ],
    mantras: [
      "ॐ भूर्भुवः स्वः — Gayatri Mantra (at sunrise)",
      "ॐ गं गणपतये नमः — Begin with Ganesha",
      "शान्ताकारं भुजगशयनं — Vishnu Dhyana Shloka",
      "ॐ नमः शिवाय — For Shiva",
      "ॐ ऐं सरस्वत्यै नमः — For Saraswati",
    ],
    tips: [
      "Consistency matters more than duration — even 5 minutes daily is better than hours occasionally.",
      "Face east or north while performing puja.",
      "Maintain a separate, clean space for puja.",
      "Offer only vegetarian food as naivedyam.",
      "Do not place the puja items in a bedroom — keep it in a dedicated space.",
      "If you must skip a day, light at least a lamp and offer a prayer.",
    ],
    emoji: "🌅",
  },
  "ganesh-puja": {
    title: "Ganesh Puja (Vinayaka Puja)",
    deity: "Lord Ganesha (Vinayaka)",
    duration: "30–60 minutes",
    difficulty: "Intermediate",
    purpose: "To invoke Lord Ganesha's blessings before starting any new venture, to remove obstacles, and to gain wisdom and success.",
    significance: "Ganesha is the lord of beginnings (Vighneshwara). He is worshipped first in every Hindu ritual. His puja removes obstacles (Vighnas) and brings auspiciousness to all new endeavors.",
    items: [
      "Clay or metal idol of Lord Ganesha",
      "Red hibiscus flowers (Ganesha's favorite)",
      "21 Durva grass (3-bladed)",
      "21 Modaks (steamed) or Ladoos",
      "Red sandalwood paste (Raktachandana)",
      "Turmeric and kumkum",
      "Coconut",
      "Panchamrita",
      "Banana leaves and banana fruits",
      "Camphor and ghee lamp",
      "Incense sticks",
      "Betel leaves and areca nuts",
      "Sacred water (Gangajal)",
    ],
    steps: [
      "Purify yourself with a bath and wear clean clothes.",
      "Set up Ganesha idol on a clean altar facing east or north.",
      "Invoke Ganesha into the idol (Prana Pratishtha) — 'Devasya tvam avahayami...'",
      "Offer a seat (Asanam Samarpayami).",
      "Perform Abhishekam with Panchamrita — milk, curd, honey, ghee, sugarcane juice.",
      "Then bathe with clean water chanting 'Gangaadharaya vidmahe...'",
      "Apply red sandalwood paste to the idol.",
      "Offer red flowers and hibiscus.",
      "Offer 21 Durva grass blades — the most sacred offering to Ganesha.",
      "Offer incense (Dhoopa Samarpayami).",
      "Show the lamp (Deepa Darshana).",
      "Offer Modak/Ladoo as Naivedyam.",
      "Perform Camphor Aarti.",
      "Chant Ganesha Atharvashirsha or 'Om Gam Ganapataye Namah' 108 times.",
      "Pradakshina (circumambulate the idol 3 times).",
      "Prostrate and offer prayers.",
      "Distribute prasad.",
    ],
    mantras: [
      "ॐ गं गणपतये नमः — The main Ganesha mantra",
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ | निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा",
      "गणेश अथर्वशीर्षम् — Ganesha Atharvashirsha",
    ],
    tips: [
      "Do not offer Tulsi to Ganesha.",
      "Offer 21 Modaks — 21 is the sacred number for Ganesha.",
      "On Ganesh Chaturthi, do not look at the moon in the evening.",
      "Use eco-friendly clay idols wherever possible.",
      "Red flowers, especially hibiscus, are most auspicious for Ganesha.",
    ],
    emoji: "🐘",
  },
  "lakshmi-puja": {
    title: "Lakshmi Puja",
    deity: "Goddess Lakshmi (Mahalakshmi)",
    duration: "45–90 minutes",
    difficulty: "Intermediate",
    purpose: "To invoke Goddess Lakshmi's blessings for wealth, prosperity, abundance, health, and spiritual grace.",
    significance: "Lakshmi is the goddess of all forms of abundance. Regular Lakshmi puja attracts material and spiritual prosperity. Friday is her sacred day, and Deepavali Lakshmi Puja is the most important puja of the year.",
    items: [
      "Lakshmi idol or image",
      "Lotus flowers (her favorite)",
      "Yellow marigold flowers",
      "Gold or silver coins",
      "Turmeric and kumkum",
      "New clothes (yellow or red)",
      "Ghee lamp with 5 wicks",
      "Incense",
      "Camphor",
      "Fruits, coconut, sweets",
      "Panchamrita",
      "Lotus seeds (Makhana)",
      "Cowrie shells",
    ],
    steps: [
      "Thoroughly clean the home — Lakshmi enters only clean, organized homes.",
      "Set up the puja altar facing east. Place coins and account books near the idol on Deepavali.",
      "Light the five-wicked lamp (symbolizing Lakshmi's presence).",
      "Invoke Lakshmi with the Avahana mantra.",
      "Perform Abhishekam with Panchamrita.",
      "Dress the idol in yellow or red cloth.",
      "Apply turmeric and kumkum.",
      "Offer lotus flowers.",
      "Offer incense and camphor.",
      "Offer sweets and fruits as naivedyam.",
      "Chant Sri Suktam or Lakshmi Ashtottara (108 names).",
      "Perform Aarti with camphor.",
      "Recite Lakshmi Stotras.",
      "Offer prayer for wealth used in service of Dharma.",
      "Distribute prasad to all in the home.",
    ],
    mantras: [
      "ॐ श्रीं महालक्ष्म्यै नमः — Main Lakshmi Mantra",
      "ॐ ह्रीं श्रीं लक्ष्मीभयो नमः",
      "श्री सूक्तम् (from Rigveda) — The most sacred hymn to Lakshmi",
    ],
    tips: [
      "Perform puja on Friday — Lakshmi's sacred day.",
      "Keep the home clean and free of clutter — Lakshmi does not enter dirty homes.",
      "Light a ghee lamp at the entrance.",
      "On Deepavali, leave windows and doors open for Lakshmi to enter.",
      "Do not keep dried flowers or torn/broken items near the puja space.",
    ],
    emoji: "🌼",
  },
};

const GUIDE_IDS = Object.keys(PUJA_GUIDES);

export async function generateStaticParams() {
  return GUIDE_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const guide = PUJA_GUIDES[id];
  if (!guide) return {};
  return { title: `${guide.title} | Puja Guides | SANATANA`, description: guide.purpose };
}

export default async function PujaGuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const guide = PUJA_GUIDES[id];
  if (!guide) notFound();

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <div className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-7xl mb-5">{guide.emoji}</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{guide.title}</h1>
          <p className="text-amber-200 text-base">{guide.deity}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            <span className="bg-white/10 text-amber-200 px-4 py-1.5 rounded-full text-sm">⏱️ {guide.duration}</span>
            <span className="bg-white/10 text-amber-200 px-4 py-1.5 rounded-full text-sm">📊 {guide.difficulty}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-10">
          <Section title="Purpose" icon="🎯">
            <p className="text-gray-700 leading-relaxed">{guide.purpose}</p>
          </Section>
          <Section title="Significance" icon="🕉️">
            <p className="text-gray-700 leading-relaxed">{guide.significance}</p>
          </Section>
          <Section title="Required Items (Puja Samagri)" icon="🌸">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {guide.items.map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-amber-500 mt-0.5 flex-shrink-0">✦</span>
                  {item}
                </div>
              ))}
            </div>
          </Section>
          <Section title="Step-by-Step Procedure" icon="📋">
            <div className="space-y-3">
              {guide.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-4 bg-white border border-amber-100 rounded-xl p-4">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Mantras & Prayers" icon="🕉️">
            <div className="space-y-3">
              {guide.mantras.map((mantra, i) => (
                <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
                  <p className="text-gray-800 text-sm leading-relaxed font-serif">{mantra}</p>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Practical Tips" icon="💡">
            <ul className="space-y-2">
              {guide.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <div className="mt-10 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-sm text-amber-700">
            <strong>📌 Note:</strong> Puja procedures vary between families, regions, and sampradayas. The procedure above is a commonly observed practice. Always follow your family traditions. For important ceremonies, consult a qualified purohit (priest).
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-amber-100 flex justify-between">
          <Link href="/puja-guides" className="text-orange-600 hover:text-orange-800 font-medium">
            ← All Puja Guides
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
