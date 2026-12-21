"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { RotateCcw, Volume2, VolumeX, Sparkles } from "lucide-react";
import { JAPA_MANTRAS } from "@/lib/japa-data";
import { useStore } from "@/store/useStore";
import { SPEECH_LOCALES, doesVoiceMatchLanguage } from "@/components/audio/VoiceNarrationBar";

function playBellChime(ctx: AudioContext, isComplete: boolean) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(isComplete ? 528 : 432, ctx.currentTime);
  gain.gain.setValueAtTime(isComplete ? 0.16 : 0.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (isComplete ? 1.8 : 0.25));
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + (isComplete ? 1.8 : 0.25));
}

export default function JapaPage() {
  const { japaCounts, japaTotalBeads, japaTotalMalas, incrementJapa, resetJapa, language } = useStore();
  const [selectedId, setSelectedId] = useState(JAPA_MANTRAS[0].id);
  const [target, setTarget] = useState(108);
  const [soundOn, setSoundOn] = useState(true);
  const [speakMantra, setSpeakMantra] = useState(false);
  const [malaJustCompleted, setMalaJustCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const mantra = JAPA_MANTRAS.find((m) => m.id === selectedId) ?? JAPA_MANTRAS[0];
  const currentCount = mounted ? (japaCounts[mantra.id] ?? 0) : 0;
  const totalBeads = mounted ? japaTotalBeads : 0;
  const totalMalas = mounted ? japaTotalMalas : 0;
  const pct = Math.min(100, Math.round((currentCount / target) * 100));

  const ringRadius = 112;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference - (currentCount / target) * circumference;

  const speakMantraOnce = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const match =
      voices.find((v) => doesVoiceMatchLanguage(v, "sa")) ??
      voices.find((v) => doesVoiceMatchLanguage(v, language));
    const u = new SpeechSynthesisUtterance(
      match ? mantra.sanskrit : mantra.transliteration
    );
    u.rate = 0.85;
    u.lang = match?.lang ?? SPEECH_LOCALES[language] ?? "hi-IN";
    if (match) u.voice = match;
    window.speechSynthesis.speak(u);
  }, [language, mantra.sanskrit, mantra.transliteration]);

  const handleChant = useCallback(() => {
    const completed = incrementJapa(mantra.id, target);
    if (speakMantra) {
      speakMantraOnce();
    }
    if (soundOn) {
      try {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContext();
        }
        playBellChime(audioCtxRef.current, completed);
      } catch {
        // Ignore audio errors on restricted devices
      }
    }
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(completed ? [60, 40, 120] : 18);
    }
    if (completed) {
      setMalaJustCompleted(true);
      setTimeout(() => setMalaJustCompleted(false), 3500);
    }
  }, [incrementJapa, mantra.id, target, soundOn, speakMantra, speakMantraOnce]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        handleChant();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleChant]);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-950 py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-6xl mb-3">📿</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">Digital Japa Mala</h1>
          <p className="text-amber-200 text-base max-w-xl mx-auto">
            Chant peacefully with a 108-bead counter. Tap the sacred ring or press Space — progress saves automatically on your device.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Mantra Selector */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-amber-700 uppercase tracking-wider mb-3">Choose Mantra</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {JAPA_MANTRAS.map((m) => {
              const active = m.id === selectedId;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedId(m.id)}
                  className={`text-left p-4 rounded-2xl border-2 transition-all ${
                    active
                      ? "border-orange-500 bg-orange-50 shadow-sm"
                      : "border-amber-100 bg-white hover:border-orange-300"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{m.emoji}</span>
                    <span className="font-bold text-gray-900 text-sm">{m.title}</span>
                  </div>
                  <div className="text-xs text-amber-700">{m.deity}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Counter Card */}
        <div className="bg-white border border-amber-200 rounded-3xl p-6 sm:p-10 shadow-md text-center">
          <div className="text-amber-700 text-xs uppercase tracking-widest mb-2">{mantra.deity}</div>
          <div className="text-2xl sm:text-3xl font-serif text-gray-900 leading-relaxed mb-2">
            {mantra.sanskrit}
          </div>
          <div className="text-sm text-orange-600 italic mb-2">{mantra.transliteration}</div>
          <p className="text-xs text-gray-500 max-w-lg mx-auto mb-8">{mantra.meaning}</p>

          {/* Controls row */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <div className="inline-flex bg-amber-50 border border-amber-200 rounded-xl p-1">
              {[27, 54, 108].map((n) => (
                <button
                  key={n}
                  onClick={() => setTarget(n)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    target === n ? "bg-orange-600 text-white" : "text-gray-600 hover:text-orange-600"
                  }`}
                >
                  {n} beads
                </button>
              ))}
            </div>
            <button
              onClick={() => setSoundOn((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-xs font-medium text-gray-700 hover:border-orange-300"
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-orange-500" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
              {soundOn ? "Chime On" : "Muted"}
            </button>
            <button
              onClick={() => setSpeakMantra((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${
                speakMantra
                  ? "border-orange-500 bg-orange-50 text-orange-700"
                  : "border-amber-200 bg-white text-gray-700 hover:border-orange-300"
              }`}
            >
              🗣️ {speakMantra ? "Voice Chant On" : "Voice Chant Off"}
            </button>
            <button
              onClick={speakMantraOnce}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-xs font-medium text-gray-700 hover:border-orange-300"
            >
              🔊 Hear Mantra
            </button>
            <button
              onClick={() => resetJapa(mantra.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-xs font-medium text-gray-700 hover:border-red-300 hover:text-red-600"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>

          {/* Interactive Bead Ring */}
          <button
            onClick={handleChant}
            className="relative mx-auto w-64 h-64 rounded-full flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-amber-300 active:scale-95 transition-transform select-none group"
            aria-label="Count one chant bead"
          >
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 256 256">
              <circle
                cx="128"
                cy="128"
                r={ringRadius}
                fill="none"
                stroke="rgba(212,175,55,0.22)"
                strokeWidth="12"
              />
              <circle
                cx="128"
                cy="128"
                r={ringRadius}
                fill="none"
                stroke="url(#malaGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-150"
              />
              <defs>
                <linearGradient id="malaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6B00" />
                  <stop offset="100%" stopColor="#D4AF37" />
                </linearGradient>
              </defs>
            </svg>
            <div className="relative z-10 flex flex-col items-center">
              <div className="text-5xl font-bold text-gray-900">{currentCount}</div>
              <div className="text-xs text-amber-700 font-semibold mt-1">
                of {target} · {pct}%
              </div>
              <div className="mt-3 text-xs bg-orange-600 text-white px-4 py-1.5 rounded-full font-semibold group-hover:bg-orange-700 transition-colors">
                Tap to Chant
              </div>
            </div>
          </button>

          {malaJustCompleted && (
            <div className="mt-6 inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-800 px-5 py-2.5 rounded-full text-sm font-semibold">
              <Sparkles className="w-4 h-4" /> One Mala Complete! Om Shanti 🙏
            </div>
          )}

          {/* Lifetime Stats */}
          <div className="grid grid-cols-2 gap-4 mt-8 max-w-sm mx-auto">
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
              <div className="text-2xl font-bold text-orange-600">{totalMalas}</div>
              <div className="text-xs text-gray-500">Completed Malas</div>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
              <div className="text-2xl font-bold text-amber-700">{totalBeads}</div>
              <div className="text-xs text-gray-500">Total Chants</div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-between items-center text-sm">
          <Link href="/puja-guides" className="text-orange-600 hover:text-orange-800 font-medium">
            ← Puja Guides
          </Link>
          <Link href="/profile" className="text-orange-600 hover:text-orange-800 font-medium">
            View Profile Stats →
          </Link>
        </div>
      </div>
    </div>
  );
}
