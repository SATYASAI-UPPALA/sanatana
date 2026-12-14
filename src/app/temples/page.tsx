import Link from "next/link";

const TEMPLES = [
  { id: "tirumala", name: "Tirumala Venkateswara", deity: "Lord Venkateswara", location: "Tirupati, Andhra Pradesh", significance: "Most visited religious site on Earth. Home of Lord Venkateswara, the Lord of Kaliyuga.", emoji: "⛪", state: "Andhra Pradesh" },
  { id: "kashi-vishwanath", name: "Kashi Vishwanath", deity: "Lord Shiva", location: "Varanasi, Uttar Pradesh", significance: "One of the 12 Jyotirlingas. The most sacred Shiva temple in Hinduism, located in the eternal city of Kashi.", emoji: "🕉️", state: "Uttar Pradesh" },
  { id: "somnath", name: "Somnath Temple", deity: "Lord Shiva", location: "Prabhas Patan, Gujarat", significance: "The first of the 12 Jyotirlingas. Rebuilt multiple times after destruction, standing as a symbol of faith.", emoji: "🕉️", state: "Gujarat" },
  { id: "kedarnath", name: "Kedarnath Temple", deity: "Lord Shiva", location: "Kedarnath, Uttarakhand", significance: "One of the 12 Jyotirlingas and part of Char Dham. Located at 3,583m altitude in the Himalayas.", emoji: "🏔️", state: "Uttarakhand" },
  { id: "badrinath", name: "Badrinath Temple", deity: "Lord Vishnu", location: "Badrinath, Uttarakhand", significance: "One of the Char Dham and 108 Divya Desams. The northernmost Vishnu temple in India.", emoji: "🔵", state: "Uttarakhand" },
  { id: "jagannath-puri", name: "Jagannath Temple", deity: "Lord Jagannath", location: "Puri, Odisha", significance: "Home of Lord Jagannath. Famous for the Rath Yatra festival where the deities are taken in a grand chariot procession.", emoji: "🎪", state: "Odisha" },
  { id: "meenakshi", name: "Meenakshi Amman Temple", deity: "Goddess Meenakshi (Parvati)", location: "Madurai, Tamil Nadu", significance: "One of the finest examples of Dravidian architecture. Dedicated to Goddess Meenakshi, a form of Parvati.", emoji: "🌺", state: "Tamil Nadu" },
  { id: "srirangam", name: "Srirangam Ranganathaswamy", deity: "Lord Ranganatha (Vishnu)", location: "Srirangam, Tamil Nadu", significance: "The largest functional temple in the world by area. One of the 108 Divya Desams.", emoji: "🔵", state: "Tamil Nadu" },
  { id: "sabarimala", name: "Sabarimala Temple", deity: "Lord Ayyappa", location: "Pathanamthitta, Kerala", significance: "One of the largest annual pilgrimages in the world. Devotees observe 41-day penance before visiting.", emoji: "🌿", state: "Kerala" },
  { id: "rameshwaram", name: "Ramanathaswamy Temple", deity: "Lord Shiva (Ramanathaswamy)", location: "Rameswaram, Tamil Nadu", significance: "One of the 12 Jyotirlingas and Char Dham. The southernmost Jyotirlinga, associated with Lord Rama.", emoji: "🏹", state: "Tamil Nadu" },
  { id: "arunachaleswarar", name: "Arunachaleswarar Temple", deity: "Lord Shiva", location: "Tiruvannamalai, Tamil Nadu", significance: "Built around the sacred Arunachala hill. Shiva manifested as a pillar of fire here, one of the Pancha Bhuta Stalas.", emoji: "🔥", state: "Tamil Nadu" },
  { id: "srikalahasti", name: "Srikalahasti Temple", deity: "Lord Shiva (Vayu Lingam)", location: "Srikalahasti, Andhra Pradesh", significance: "One of the Pancha Bhuta Stalas representing the Vayu (Wind) element. Famous for Rahu-Ketu Puja.", emoji: "🌬️", state: "Andhra Pradesh" },
  { id: "yadadri", name: "Yadadri Lakshmi Narasimha", deity: "Lord Narasimha", location: "Yadadri, Telangana", significance: "Sacred abode of Lord Narasimha. Recently renovated into a spectacular temple complex.", emoji: "🦁", state: "Telangana" },
  { id: "simhachalam", name: "Simhachalam Temple", deity: "Lord Varaha Narasimha", location: "Visakhapatnam, Andhra Pradesh", significance: "Unique temple where Vishnu is worshipped as a combined form of Varaha (boar) and Narasimha (lion-man).", emoji: "🌊", state: "Andhra Pradesh" },
  { id: "kanaka-durga", name: "Kanaka Durga Temple", deity: "Goddess Kanaka Durga", location: "Vijayawada, Andhra Pradesh", significance: "One of the most important Shakti temples in Andhra Pradesh. Located on Indrakeeladri Hill on the Krishna river.", emoji: "⚔️", state: "Andhra Pradesh" },
];

const JYOTIRLINGAS = [
  "Somnath (Gujarat)", "Mallikarjuna (Andhra Pradesh)", "Mahakaleswar (Madhya Pradesh)",
  "Omkareshwar (Madhya Pradesh)", "Vaidyanath (Jharkhand)", "Bhimashankar (Maharashtra)",
  "Ramanathaswamy (Tamil Nadu)", "Nageshwar (Gujarat)", "Vishwanath (Uttar Pradesh)",
  "Trimbakeshwar (Maharashtra)", "Kedarnath (Uttarakhand)", "Ghrishneshwar (Maharashtra)",
];

export default function TemplesPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-stone-800 via-amber-900 to-orange-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🛕</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Temples & Pilgrimage
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto">
            Discover India&apos;s most sacred Hindu temples — their history, legends, deities, and spiritual significance.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Sacred Circuits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {[
            { title: "12 Jyotirlingas", desc: "Sacred Shiva Lingams across India", emoji: "🕉️", href: "/culture/jyotirlingas" },
            { title: "Char Dham", desc: "The four sacred Vishnu abodes", emoji: "🔵", href: "/culture/char-dham" },
            { title: "51 Shakti Peethas", desc: "Sacred goddess temples", emoji: "⚔️", href: "/culture/shakti-peethas" },
            { title: "108 Divya Desams", desc: "Vishnu's sacred 108 temples", emoji: "🌸", href: "/culture/divya-desams" },
          ].map((circuit) => (
            <Link
              key={circuit.href}
              href={circuit.href}
              className="bg-white border border-amber-100 rounded-2xl p-5 text-center hover:shadow-lg transition-shadow group"
            >
              <div className="text-3xl mb-2">{circuit.emoji}</div>
              <div className="font-bold text-gray-900 text-sm mb-1 group-hover:text-orange-700 transition-colors">{circuit.title}</div>
              <div className="text-xs text-gray-500">{circuit.desc}</div>
            </Link>
          ))}
        </div>

        {/* Temple Grid */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Famous Hindu Temples</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {TEMPLES.map((temple) => (
            <Link
              key={temple.id}
              href={`/temples/${temple.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-stone-700 to-amber-800 p-6 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                <div className="text-5xl mb-2">{temple.emoji}</div>
                <div className="text-white/60 text-xs uppercase tracking-wider">{temple.state}</div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-base mb-0.5 group-hover:text-orange-700 transition-colors leading-tight">
                  {temple.name}
                </h3>
                <div className="text-amber-600 text-xs mb-2">{temple.deity}</div>
                <div className="text-gray-500 text-xs mb-3 flex items-center gap-1">
                  📍 {temple.location}
                </div>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                  {temple.significance}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* 12 Jyotirlingas */}
        <div className="bg-gradient-to-br from-gray-900 to-orange-950 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🕉️</div>
            <h2 className="text-2xl font-bold text-white mb-2">12 Jyotirlingas</h2>
            <p className="text-amber-200/70 text-sm max-w-xl mx-auto">
              The 12 sacred manifestations of Lord Shiva as pillars of cosmic light, spread across India. Visiting all 12 is believed to grant moksha.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {JYOTIRLINGAS.map((jl, i) => (
              <div key={i} className="bg-white/10 border border-amber-700/30 rounded-xl p-3 text-center">
                <div className="text-amber-400 text-xs font-bold mb-1">{i + 1}</div>
                <div className="text-white text-sm font-medium leading-tight">{jl.split("(")[0].trim()}</div>
                <div className="text-amber-300/60 text-xs">{jl.match(/\(([^)]+)\)/)?.[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
