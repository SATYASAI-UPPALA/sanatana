import Link from "next/link";
import { PUJA_GUIDES, LIFECYCLE_RITUALS } from "@/lib/puja-data";

export default function PujaGuidesPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,200,50,0.4) 0%, transparent 60%)" }} />
        <div className="max-w-screen-xl mx-auto text-center relative">
          <div className="text-6xl mb-4">🔱</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hindu Puja Guides
          </h1>
          <p className="text-amber-200 text-lg max-w-2xl mx-auto mb-6">
            Interactive step-by-step puja checklists, samagri lists, mantras, and practical guidance for Hindu rituals.
          </p>
          <Link
            href="/japa"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            📿 Open 108-Bead Japa Mala Counter
          </Link>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="mb-10 bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
            <span>📌</span> Important Note on Puja Procedures
          </h3>
          <p className="text-sm text-amber-700 leading-relaxed">
            Hindu puja procedures vary significantly between regions, families, and sampradayas. The procedures shared here represent widely observed practices for educational reference. Always follow your family traditions first and consult a qualified purohit for important ceremonies.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Worship & Puja Guides ({PUJA_GUIDES.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-14">
          {PUJA_GUIDES.map((puja) => (
            <Link
              key={puja.id}
              href={`/puja-guides/${puja.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`bg-gradient-to-br ${puja.color} p-8 text-center relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">{puja.emoji}</div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-orange-700 transition-colors">
                  {puja.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">
                  {puja.description}
                </p>
                <div className="flex gap-2 text-xs">
                  <span className="bg-orange-50 text-orange-700 px-2 py-1 rounded-full">⏱️ {puja.duration}</span>
                  <span className={`px-2 py-1 rounded-full ${
                    puja.difficulty === "Beginner"
                      ? "bg-green-50 text-green-700"
                      : puja.difficulty === "Intermediate"
                      ? "bg-yellow-50 text-yellow-700"
                      : "bg-red-50 text-red-700"
                  }`}>
                    {puja.difficulty}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Hindu Lifecycle Rituals (Samskaras)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {LIFECYCLE_RITUALS.map((ritual) => (
              <div key={ritual.title} className="bg-white border border-amber-100 rounded-2xl p-4 text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">{ritual.emoji}</div>
                <div className="font-semibold text-gray-800 text-sm">{ritual.title}</div>
                <div className="text-gray-500 text-xs mt-1">{ritual.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
