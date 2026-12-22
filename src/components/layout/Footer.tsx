"use client";
import { useStore } from "@/store/useStore";

const SOCIAL_CHANNELS = [
  { name: "YouTube", emoji: "▶️" },
  { name: "Instagram", emoji: "📸" },
  { name: "Facebook", emoji: "👥" },
  { name: "X (Twitter)", emoji: "𝕏" },
  { name: "WhatsApp Channel", emoji: "💬" },
];

export default function Footer() {
  const { language } = useStore();
  const isTe = language === "te";
  const isHi = language === "hi" || language === "sa";

  return (
    <footer className="bg-theme-surface text-theme-text border-t border-theme-border py-14 px-4 transition-colors duration-300">
      <div className="max-w-screen-md mx-auto text-center space-y-6">
        {/* Om Divider */}
        <div className="flex items-center gap-4">
          <div
            className="flex-1 h-px"
            style={{
              background: "linear-gradient(to right, transparent, var(--accent-secondary), transparent)",
            }}
          />
          <span className="text-theme-accent-secondary text-2xl">🕉️</span>
          <div
            className="flex-1 h-px"
            style={{
              background: "linear-gradient(to right, transparent, var(--accent-secondary), transparent)",
            }}
          />
        </div>

        {/* Connect With Us */}
        <div className="space-y-2.5 notranslate" translate="no">
          <div className="text-2xl font-bold text-theme-accent tracking-wide">SANATANA</div>
          <h2 className="text-xl md:text-2xl font-bold text-theme-text">
            {isTe
              ? "మాతో కనెక్ట్ అవ్వండి"
              : isHi
              ? "हमसे जुड़ें"
              : "Meet Us & Connect With Us"}
          </h2>
          <p className="text-sm text-theme-muted leading-relaxed max-w-lg mx-auto">
            {isTe
              ? "సనాతన ధర్మ జ్ఞానం, పంచాంగ విశేషాలు మరియు పండుగ అప్‌డేట్‌ల కోసం మా అధికారిక సోషల్ మీడియా ఖాతాలను త్వరలోనే ఇక్కడ షేర్ చేస్తాము."
              : isHi
              ? "सनातन धर्म, दैनिक पंचांग और उत्सव अपडेट के लिए हमारे आधिकारिक सोशल मीडिया खाते जल्द ही यहाँ साझा किए जाएँगे।"
              : "Stay tuned! We will be sharing our official social media accounts here soon to connect with our community and share daily Panchangam, stotrams, and heritage updates."}
          </p>
        </div>

        {/* Upcoming Social Media Channels */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          {SOCIAL_CHANNELS.map((ch) => (
            <span
              key={ch.name}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-theme-bg border border-theme-border text-xs font-semibold text-theme-text"
            >
              <span>{ch.emoji}</span>
              <span>{ch.name}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-theme-accent-secondary">
                · Soon
              </span>
            </span>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-theme-border pt-6 text-xs text-theme-muted notranslate" translate="no">
          © {new Date().getFullYear()} SANATANA — Hindu Heritage &amp; Culture
        </div>
      </div>
    </footer>
  );
}
