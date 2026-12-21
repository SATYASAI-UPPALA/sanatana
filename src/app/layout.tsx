import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreBootstrap from "@/components/layout/StoreBootstrap";
import LanguageBanner from "@/components/layout/LanguageBanner";
import LocationPrompt from "@/components/layout/LocationPrompt";
import AutoTranslator from "@/components/layout/AutoTranslator";

export const metadata: Metadata = {
  title: {
    default: "SANATANA — Discover Hindu Culture & Heritage",
    template: "%s | SANATANA",
  },
  description:
    "Explore Hindu gods and goddesses, festivals, Panchangam, Bhagavad Gita, ancient scriptures, stories, temples, and the timeless wisdom of Sanatana Dharma.",
  keywords: [
    "Hindu culture", "Sanatana Dharma", "Hindu festivals", "Panchangam",
    "Bhagavad Gita", "Hindu gods", "Vedas", "Upanishads",
    "Ramayana", "Mahabharata", "Hindu temples", "Sanskrit mantras", "Telugu Panchangam",
  ],
  openGraph: {
    title: "SANATANA — Discover Hindu Culture & Heritage",
    description: "Explore the timeless wisdom, traditions, and heritage of Sanatana Dharma.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="tala-patra" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=localStorage.getItem("sanatana-store");if(r){var s=JSON.parse(r);var t=s&&s.state&&s.state.theme;var ok=["tala-patra","chola-bronze","kailasa-vibhuti","kashi-sandstone"];if(ok.indexOf(t)!==-1){document.documentElement.setAttribute("data-theme",t);if(t==="chola-bronze"||t==="kailasa-vibhuti")document.documentElement.classList.add("dark");}}}catch(e){}})();`,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@400;600;700&family=Noto+Serif+Telugu:wght@400;600;700&family=Noto+Serif+Tamil:wght@400;600;700&family=Noto+Serif+Kannada:wght@400;600;700&family=Noto+Serif+Malayalam:wght@400;600;700&family=Noto+Serif+Gujarati:wght@400;600;700&family=Noto+Serif+Bengali:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-theme-bg text-theme-text transition-colors duration-300" suppressHydrationWarning>
        <StoreBootstrap />
        <Navbar />
        <main className="pt-[100px]">{children}</main>
        <Footer />
        <LanguageBanner />
        <LocationPrompt />
        <AutoTranslator />
      </body>
    </html>
  );
}
