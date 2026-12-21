"use client";
import Link from "next/link";
import { useStore } from "@/store/useStore";
import { useT } from "@/lib/translations";

export default function Footer() {
  const { language } = useStore();
  const tr = useT(language);

  return (
    <footer className="bg-theme-surface text-theme-text border-t border-theme-border pt-16 pb-8 transition-colors duration-300">
      {/* Om Divider */}
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-12">
          <div
            className="flex-1 h-px"
            style={{ background: "linear-gradient(to right, transparent, var(--accent-secondary), transparent)" }}
          />
          <span className="text-theme-accent-secondary text-2xl">🕉️</span>
          <div
            className="flex-1 h-px"
            style={{ background: "linear-gradient(to right, transparent, var(--accent-secondary), transparent)" }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 notranslate" translate="no">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-2xl font-bold text-theme-accent mb-2" data-no-translate>SANATANA</div>
            <p className="text-sm text-theme-muted leading-relaxed mb-4">
              {tr("footer.description")}
            </p>
            <p className="text-xs text-theme-accent-secondary italic">
              {tr("footer.quote")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-theme-accent font-semibold mb-4 text-sm uppercase tracking-wider">{tr("footer.explore")}</h3>
            <ul className="space-y-2 text-sm text-theme-muted">
              {[
                [tr("nav.gods"), "/gods"],
                [tr("nav.festivals"), "/festivals"],
                [tr("nav.panchangam"), "/panchangam"],
                [tr("nav.scriptures"), "/scriptures"],
                [tr("nav.stories"), "/stories"],
                [tr("nav.puja"), "/puja-guides"],
                ["Japa Mala Counter", "/japa"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-theme-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sacred Sites */}
          <div>
            <h3 className="text-theme-accent font-semibold mb-4 text-sm uppercase tracking-wider">{tr("footer.sacred_sites")}</h3>
            <ul className="space-y-2 text-sm text-theme-muted">
              {[
                [tr("nav.temples"), "/temples"],
                [tr("footer.jyotirlingas"), "/culture/jyotirlingas"],
                [tr("footer.char_dham"), "/culture/char-dham"],
                [tr("footer.divya_desams"), "/culture/divya-desams"],
                [tr("footer.shakti_peethas"), "/culture/shakti-peethas"],
                [tr("footer.sacred_rivers"), "/culture/sacred-rivers"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-theme-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3 className="text-theme-accent font-semibold mb-4 text-sm uppercase tracking-wider">{tr("footer.learn")}</h3>
            <ul className="space-y-2 text-sm text-theme-muted">
              {[
                [tr("footer.gita"), "/scriptures/bhagavad-gita"],
                ["AI Guru Chatbot", "/ai-guru"],
                ["Janma Nakshatra Finder", "/nakshatra-finder"],
                ["Virtual Pooja Altar", "/virtual-pooja"],
                ["Digital Japa Mala", "/japa-mala"],
                ["Quiz — Dharma Test", "/dharma-quiz"],
                ["Story Audio / Podcast", "/story-podcast"],
                ["Devotee Stories", "/community"],
                ["Free E-Books (PDF)", "/ebooks"],
                [tr("footer.philosophy"), "/culture/philosophy"],
                [tr("footer.symbols"), "/culture/symbols"],
                [tr("footer.traditions"), "/culture"],
                [tr("footer.children"), "/stories?children=true"],
                [tr("footer.daily_wisdom"), "/culture/daily-wisdom"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-theme-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Important Disclaimer */}
        <div
          key={language}
          translate={language === "te" || language === "hi" || language === "ta" ? "no" : undefined}
          className={`border border-theme-border rounded-xl p-4 mb-8 bg-theme-bg ${
            language === "te" || language === "hi" || language === "ta" ? "notranslate" : ""
          }`}
        >
          <p className="text-xs text-theme-muted leading-relaxed">
            <strong className="text-theme-accent">{tr("footer.notice")}:</strong>{" "}
            {tr("footer.notice_body")}
          </p>
        </div>

        <div className="border-t border-theme-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 notranslate" translate="no">
          <p className="text-sm text-theme-muted">
            © {new Date().getFullYear()} {tr("footer.copyright")}
          </p>
          <div className="flex items-center gap-2 text-xs text-theme-muted">
            <span>{tr("footer.made_with")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
