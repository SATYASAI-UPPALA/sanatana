import Link from "next/link";
import { CULTURE_TOPICS, WISDOM_QUOTES } from "@/lib/culture-data";

export default function CulturePage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-amber-800 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🏺</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hindu Traditions & Culture
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto">
            Explore the philosophy, symbols, sacred sites, classical arts, and timeless wisdom of Hindu civilization.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-14">
          {CULTURE_TOPICS.map((topic) => (
            <Link
              key={topic.id}
              href={topic.dedicatedRoute ?? `/culture/${topic.id}`}
              className="group bg-white border border-amber-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center mb-4 text-2xl shadow-md group-hover:scale-110 transition-transform`}>
                {topic.emoji}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-orange-700 transition-colors">
                {topic.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                {topic.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="bg-gradient-to-br from-amber-900 to-orange-950 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">💡</div>
            <h2 className="text-2xl font-bold text-white">Wisdom of the Ages</h2>
            <p className="text-amber-300/60 text-sm mt-1">Great Mahavakyas and teachings from Hindu scriptures</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WISDOM_QUOTES.map((quote, i) => (
              <div key={i} className="bg-white/10 border border-amber-700/30 rounded-2xl p-6">
                <div className="text-amber-200 text-lg font-serif mb-2 leading-relaxed">{quote.text}</div>
                <div className="text-amber-400 text-xs font-semibold mb-2">{quote.source}</div>
                <div className="text-amber-100/70 text-sm italic">{quote.meaning}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
