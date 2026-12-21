import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreBootstrap from "@/components/layout/StoreBootstrap";
import LanguageBanner from "@/components/layout/LanguageBanner";

export const metadata: Metadata = {
  title: {
    default: "SANATANA — Discover Hindu Culture & Heritage",
    template: "%s | SANATANA",
  },
  description:
    "Explore Hindu gods and goddesses, festivals, Panchangam, Bhagavad Gita, ancient scriptures, stories, temples, Japa Mala, and the timeless wisdom of Sanatana Dharma.",
  keywords: [
    "Hindu culture", "Sanatana Dharma", "Hindu festivals", "Panchangam",
    "Bhagavad Gita", "Hindu gods", "Vedas", "Upanishads",
    "Ramayana", "Mahabharata", "Hindu temples", "Sanskrit mantras", "Japa Mala",
  ],
  openGraph: {
    title: "SANATANA — Discover Hindu Culture & Heritage",
    description: "Explore the timeless wisdom, traditions, and heritage of Sanatana Dharma.",
    type: "website",
    locale: "en_IN",
  },
};

const DARK_MODE_BOOT_SCRIPT = `
try {
  var raw = localStorage.getItem("sanatana-store");
  if (raw) {
    var parsed = JSON.parse(raw);
    if (parsed && parsed.state && parsed.state.darkMode) {
      document.documentElement.classList.add("dark");
    }
  }
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: DARK_MODE_BOOT_SCRIPT }} />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@400;600;700&family=Noto+Serif+Telugu:wght@400;600;700&family=Noto+Serif+Tamil:wght@400;600;700&family=Noto+Serif+Kannada:wght@400;600;700&family=Noto+Serif+Malayalam:wght@400;600;700&family=Noto+Serif+Gujarati:wght@400;600;700&family=Noto+Serif+Bengali:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-cream text-gray-900 transition-colors duration-200" suppressHydrationWarning>
        <StoreBootstrap />
        <Navbar />
        <main className="pt-[88px]">{children}</main>
        <Footer />
        <LanguageBanner />
      </body>
    </html>
  );
}
