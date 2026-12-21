import type { Metadata } from "next";
import JapaMalaClient from "@/components/japa/JapaMalaClient";

export const metadata: Metadata = {
  title: "Digital Japa Mala — 108 Bead Mantra Counter with Voiceover",
  description:
    "Chant 20 sacred mantras for Shiva, Vishnu, Krishna, Rama, Ganesha, Lakshmi, Saraswati, Durga, Kali, Hanuman, and more with a 27/54/108 bead ring, temple bell sound, and voiceover.",
};

export default function JapaMalaPage() {
  return <JapaMalaClient />;
}
