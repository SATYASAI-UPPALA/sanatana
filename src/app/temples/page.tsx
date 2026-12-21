import Link from "next/link";
import { TEMPLES, JYOTIRLINGAS } from "@/lib/temples-data";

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
            { title: "Char Dham", desc: "The four sacred abodes", emoji: "🔵", href: "/culture/char-dham" },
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
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Famous Hindu Temples ({TEMPLES.length})</h2>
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
              The 12 sacred manifestations of Lord Shiva as pillars of cosmic light, spread across India.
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
