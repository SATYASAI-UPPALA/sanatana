import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8">
      {/* Om Divider */}
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent" />
          <span className="text-amber-500 text-2xl">🕉️</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-2xl font-bold text-orange-400 mb-2">SANATANA</div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Discover Hindu Culture & Heritage. Explore gods, festivals, scriptures, and the timeless wisdom of Sanatana Dharma.
            </p>
            <p className="text-xs text-amber-600 italic">
              "Sanatana Dharma is not a religion — it is a way of living in harmony with the cosmos."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h3>
            <ul className="space-y-2 text-sm">
              {[
                ["Gods & Goddesses", "/gods"],
                ["Hindu Festivals", "/festivals"],
                ["Panchangam", "/panchangam"],
                ["Sacred Scriptures", "/scriptures"],
                ["Hindu Stories", "/stories"],
                ["Puja Guides", "/puja-guides"],
                ["Japa Mala Counter", "/japa"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-orange-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sacred Sites */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-wider">Sacred Sites</h3>
            <ul className="space-y-2 text-sm">
              {[
                ["Temples & Pilgrimage", "/temples"],
                ["12 Jyotirlingas", "/culture/jyotirlingas"],
                ["Char Dham", "/culture/char-dham"],
                ["108 Divya Desams", "/culture/divya-desams"],
                ["51 Shakti Peethas", "/culture/shakti-peethas"],
                ["Sacred Rivers", "/culture/sacred-rivers"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-orange-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-wider">Learn</h3>
            <ul className="space-y-2 text-sm">
              {[
                ["Bhagavad Gita", "/scriptures/bhagavad-gita"],
                ["Hindu Philosophy", "/culture/philosophy"],
                ["Hindu Symbols", "/culture/symbols"],
                ["Hindu Traditions", "/culture"],
                ["Children's Section", "/stories?children=true"],
                ["Daily Wisdom", "/culture/daily-wisdom"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-orange-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Important Disclaimer */}
        <div className="border border-amber-900/40 rounded-xl p-4 mb-8 bg-amber-950/20">
          <p className="text-xs text-gray-400 leading-relaxed">
            <strong className="text-amber-400">Content Notice:</strong> This website presents Hindu traditions, stories, and practices from multiple traditions and sources. We acknowledge that customs, interpretations, and practices vary significantly across regions, sampradayas, families, and traditions. Content is presented for educational purposes. For religious rituals and practices, please consult your family traditions and qualified priests. We do not claim any single tradition as universally authoritative. All content is presented with deep respect for the diversity of Sanatana Dharma.
          </p>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Sanatana — Discover Hindu Culture & Heritage
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Made with</span>
            <span className="text-red-500">❤️</span>
            <span>for Bharat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
