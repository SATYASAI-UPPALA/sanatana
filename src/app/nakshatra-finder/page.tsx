import type { Metadata } from "next";
import NakshatraFinderClient from "@/components/nakshatra/NakshatraFinderClient";

export const metadata: Metadata = {
  title: "Free Janma Rashi & Nakshatra Calculator (English & Telugu)",
  description:
    "Accurate Vedic Janma Rashi, Nakshatra, Pada (1–4), Baby Naming Syllables (Aksharas), Gana, Yoni, Nadi, Visual South & North Indian Rashi Charts, Tara Bala & Guna Milan calculator with Lahiri, Raman & KP Ayanamsha.",
  keywords: [
    "Janma Nakshatra Finder",
    "Janma Rashi Calculator",
    "Vedic Astrology Calculator",
    "Nakshatra Pada Baby Naming Syllables",
    "Telugu Rashi Nakshatra",
    "Lahiri Ayanamsha Moon Sign",
    "South Indian North Indian Birth Chart",
    "Tara Bala",
    "Guna Milan",
  ],
  openGraph: {
    title: "Janma Rashi & Nakshatra Calculator | SANATANA",
    description:
      "Calculate your exact Moon Sign (Rashi), Nakshatra, Pada, Aksharas, Kundli attributes, and interactive birth charts.",
    type: "website",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SANATANA Janma Rashi & Nakshatra Calculator",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  description:
    "Free Vedic astrology calculator computing sidereal Moon longitude across Lahiri, Raman, and KP Ayanamsha for Janma Rashi, Nakshatra, Pada, baby naming Aksharas, Kundli attributes, South/North Indian charts, Tara Bala, and Guna Milan.",
  inLanguage: ["en", "te"],
};

export default function NakshatraFinderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <NakshatraFinderClient />
    </>
  );
}
