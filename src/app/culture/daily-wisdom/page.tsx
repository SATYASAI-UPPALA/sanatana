import Link from "next/link";
import VoiceNarrationBar from "@/components/audio/VoiceNarrationBar";

const WISDOM_ITEMS = [
  {
    type: "Bhagavad Gita",
    icon: "📖",
    color: "from-emerald-600 to-teal-700",
    items: [
      { text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन | मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ||", chapter: "2.47", meaning: "You have a right to perform your duty but not to the fruits of your actions." },
      { text: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत |", chapter: "4.7", meaning: "Whenever there is a decline in righteousness, I appear myself." },
      { text: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज |", chapter: "18.66", meaning: "Abandon all varieties of dharma and just surrender unto Me alone." },
    ],
  },
  {
    type: "Upanishads",
    icon: "💡",
    color: "from-violet-600 to-purple-700",
    items: [
      { text: "अहं ब्रह्मास्मि", chapter: "Brihadaranyaka Upanishad 1.4.10", meaning: "I am Brahman — the individual self is the universal consciousness." },
      { text: "तत् त्वम् असि", chapter: "Chandogya Upanishad 6.8.7", meaning: "That Thou Art — you are that ultimate reality." },
      { text: "प्रज्ञानं ब्रह्म", chapter: "Aitareya Upanishad 3.3", meaning: "Consciousness is Brahman." },
      { text: "अयम् आत्मा ब्रह्म", chapter: "Mandukya Upanishad 1.2", meaning: "This Self is Brahman." },
    ],
  },
  {
    type: "Daily Teachings",
    icon: "🌅",
    color: "from-orange-600 to-amber-700",
    items: [
      { text: "सर्वे भवन्तु सुखिनः | सर्वे सन्तु निरामयाः | सर्वे भद्राणि पश्यन्तु | मा कश्चिद्दुःखभाग्भवेत् ||", chapter: "Universal Prayer", meaning: "May all beings be happy. May all beings be free from illness. May all beings see auspiciousness. May no one suffer." },
      { text: "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः | गुरुः साक्षात् परं ब्रह्म तस्मै श्री गुरवे नमः ||", chapter: "Guru Vandana", meaning: "The Guru is Brahma, the Guru is Vishnu, the Guru is Shiva. The Guru is the Supreme Brahman itself — I bow to that Guru." },
    ],
  },
];

const DHARMA_TEACHINGS = [
  { title: "Dharma", desc: "Dharma is right action — doing what is correct, moral, and in harmony with cosmic order. It varies for each individual based on their age, stage of life, occupation, and circumstances.", emoji: "⚖️" },
  { title: "Karma", desc: "Karma is the law of cause and effect. Every action, thought, and word creates impressions that shape future experiences. Good karma arises from selfless, dharmic action.", emoji: "🔄" },
  { title: "Bhakti", desc: "Bhakti is devotion — the path of loving surrender to God. It is considered the easiest and most direct path to liberation in this age (Kali Yuga).", emoji: "❤️" },
  { title: "Moksha", desc: "Moksha is liberation — freedom from the cycle of birth and death (Samsara). It is the ultimate goal of Hindu spiritual life, the realization of one's true nature as eternal consciousness.", emoji: "🌟" },
  { title: "Ahimsa", desc: "Ahimsa means non-violence — not harming any living being in thought, word, or deed. It is the foundation of Hindu ethics and a core teaching of the Vedas.", emoji: "🕊️" },
  { title: "Satya", desc: "Satya is truth — truthfulness in thought, word, and action. The Vedas say 'Satyam Vada' (Speak truth) and 'Dharmam Chara' (Follow Dharma).", emoji: "🌿" },
];

export default function DailyWisdomPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-amber-800 via-orange-900 to-amber-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">☀️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Daily Spiritual Wisdom</h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto">
            Sacred verses, Mahavakyas, and teachings from the Bhagavad Gita and Upanishads for daily inspiration and reflection.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <VoiceNarrationBar
          title="Daily Spiritual Wisdom"
          contentSelector="#wisdom-voice-content"
          headingLabel="Listen to Today's Spiritual Wisdom"
        />
        <div id="wisdom-voice-content">
        {/* Wisdom Sections */}
        {WISDOM_ITEMS.map((section) => (
          <div key={section.type} className="mb-12">
            <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${section.color} text-white px-5 py-2 rounded-full text-sm font-semibold mb-6`}>
              <span>{section.icon}</span>
              {section.type}
            </div>
            <div className="space-y-5">
              {section.items.map((item, i) => (
                <div key={i} className="bg-white border border-amber-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
                  <div className="text-gray-800 text-lg leading-loose mb-3 font-serif">{item.text}</div>
                  <div className="text-amber-600 text-xs font-semibold uppercase tracking-wider mb-2">{item.chapter}</div>
                  <div className="text-gray-600 text-sm italic">&ldquo;{item.meaning}&rdquo;</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Core Concepts */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Core Concepts of Sanatana Dharma</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {DHARMA_TEACHINGS.map((teaching) => (
              <div key={teaching.title} className="bg-white border border-amber-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{teaching.emoji}</span>
                  <h3 className="text-lg font-bold text-gray-900">{teaching.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{teaching.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Back */}
        </div>
        <div className="border-t border-amber-100 pt-8 flex justify-between">
          <Link href="/culture" className="text-orange-600 hover:text-orange-800 font-medium">← Culture & Traditions</Link>
          <Link href="/scriptures/bhagavad-gita" className="text-orange-600 hover:text-orange-800 font-medium text-sm">Bhagavad Gita →</Link>
        </div>
      </div>
    </div>
  );
}
