"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, RotateCcw, Flame, Sparkles, Bell } from "lucide-react";
import { DEITIES } from "@/lib/deities-data";
import TempleImage from "@/components/ui/TempleImage";

const POOJA_DEITIES = [
  { id: "ganesha", name: "Lord Ganesha", te: "శ్రీ వినాయకుడు", mantraId: "ganesha-moola", mantra: "Om Gam Ganapataye Namaha", emoji: "🐘" },
  { id: "shiva", name: "Lord Shiva", te: "పరమశివుడు", mantraId: "panchakshara-shiva", mantra: "Om Namah Shivaya", emoji: "🔱" },
  { id: "venkateswara", name: "Sri Venkateswara", te: "శ్రీ వేంకటేశ్వరుడు", mantraId: "venkateswara-mantra", mantra: "Om Namo Venkatesaya", emoji: "🙏" },
  { id: "krishna", name: "Lord Krishna", te: "శ్రీ కృష్ణుడు", mantraId: "maha-mantra-krishna", mantra: "Hare Krishna Hare Krishna", emoji: "🪈" },
  { id: "lakshmi", name: "Goddess Lakshmi", te: "మహాలక్ష్మీ దేవి", mantraId: "mahalakshmi-mantra", mantra: "Om Shrim Mahalakshmyai Namaha", emoji: "🪷" },
  { id: "durga", name: "Goddess Durga", te: "దుర్గాదేవి", mantraId: "durga-moola", mantra: "Om Dum Durgayai Namaha", emoji: "🌺" },
  { id: "hanuman", name: "Lord Hanuman", te: "శ్రీ ఆంజనేయ స్వామి", mantraId: "hanuman-moola", mantra: "Om Sri Hanumate Namaha", emoji: "💪" },
  { id: "rama", name: "Lord Sri Rama", te: "శ్రీ రాముడు", mantraId: "sri-rama-nama", mantra: "Sri Rama Jaya Rama Jaya Jaya Rama", emoji: "🏹" },
  { id: "saraswati", name: "Goddess Saraswati", te: "సరస్వతీ దేవి", mantraId: "saraswati-beej", mantra: "Om Aim Saraswatyai Namaha", emoji: "🎵" },
];

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  emoji: string;
}

function playBellSound(ctx: AudioContext) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.connect(ctx.destination);
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.32, now + 0.015);
  master.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);
  [587.3, 1174.6, 1761.9].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(i === 0 ? 0.7 : 0.2, now);
    o.connect(g);
    g.connect(master);
    o.start(now);
    o.stop(now + 1.5);
  });
}

function playConchSound(ctx: AudioContext) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.connect(ctx.destination);
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.24, now + 0.35);
  master.gain.setValueAtTime(0.24, now + 1.6);
  master.gain.exponentialRampToValueAtTime(0.0008, now + 2.6);

  [196, 392, 588].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = i === 0 ? "triangle" : "sine";
    o.frequency.setValueAtTime(f * 0.96, now);
    o.frequency.exponentialRampToValueAtTime(f, now + 0.3);
    g.gain.setValueAtTime(i === 0 ? 0.6 : i === 1 ? 0.3 : 0.12, now);
    o.connect(g);
    g.connect(master);
    o.start(now);
    o.stop(now + 2.7);
  });
}

export default function VirtualPoojaPage() {
  const [selected, setSelected] = useState(POOJA_DEITIES[0]);
  const [diyaLit, setDiyaLit] = useState(true);
  const [incenseLit, setIncenseLit] = useState(false);
  const [aartiActive, setAartiActive] = useState(false);
  const [flowerCount, setFlowerCount] = useState(0);
  const [prasadCount, setPrasadCount] = useState(0);
  const [bellCount, setBellCount] = useState(0);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [audioMuted, setAudioMuted] = useState(false);
  const [mantraPlaying, setMantraPlaying] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const mantraRef = useRef<HTMLAudioElement | null>(null);
  const petalIdRef = useRef(0);

  const deityRecord = DEITIES.find((d) => d.id === selected.id);

  useEffect(() => {
    if (mantraRef.current) {
      mantraRef.current.pause();
      mantraRef.current.currentTime = 0;
    }
    setMantraPlaying(false);
  }, [selected.id]);

  const getCtx = () => {
    if (audioMuted || typeof window === "undefined") return null;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    if (!audioCtxRef.current) audioCtxRef.current = new AC();
    if (audioCtxRef.current.state === "suspended") audioCtxRef.current.resume().catch(() => {});
    return audioCtxRef.current;
  };

  const announce = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg((prev) => (prev === msg ? null : prev)), 2500);
  };

  const offerFlowers = () => {
    setFlowerCount((c) => c + 1);
    const icons = ["🌺", "🌸", "🌼", "🪷", "🌹"];
    const batch: Petal[] = Array.from({ length: 14 }, (_, i) => {
      petalIdRef.current += 1;
      return {
        id: petalIdRef.current,
        left: 10 + ((i * 7 + petalIdRef.current * 13) % 80),
        delay: (i % 5) * 0.12,
        duration: 2.2 + (i % 4) * 0.35,
        emoji: icons[(petalIdRef.current + i) % icons.length],
      };
    });
    setPetals((p) => [...p, ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id));
      setPetals((p) => p.filter((x) => !ids.has(x.id)));
    }, 3600);
    announce("🌺 Sacred flowers offered with devotion!");
  };

  const triggerAarti = () => {
    setDiyaLit(true);
    setAartiActive(true);
    const ctx = getCtx();
    if (ctx) playBellSound(ctx);
    announce("🪔 Performing Mangala Aarti...");
    setTimeout(() => setAartiActive(false), 5500);
  };

  const ringBell = () => {
    setBellCount((b) => b + 1);
    const ctx = getCtx();
    if (ctx) playBellSound(ctx);
    announce("🔔 Om — Temple Bell rung!");
  };

  const blowConch = () => {
    const ctx = getCtx();
    if (ctx) playConchSound(ctx);
    announce("🐚 Sacred Shankham sounded!");
  };

  const toggleMantra = () => {
    const el = mantraRef.current;
    if (!el) return;
    if (mantraPlaying) {
      el.pause();
      setMantraPlaying(false);
    } else {
      el.src = `/audio/japa/ravi/${selected.mantraId}.wav`;
      el.loop = true;
      el.play().then(() => setMantraPlaying(true)).catch(() => {});
    }
  };

  const resetAltar = () => {
    setDiyaLit(false);
    setIncenseLit(false);
    setAartiActive(false);
    setFlowerCount(0);
    setPrasadCount(0);
    setBellCount(0);
    if (mantraRef.current) mantraRef.current.pause();
    setMantraPlaying(false);
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      <audio ref={mantraRef} preload="none" className="hidden" />
      <style jsx>{`
        @keyframes petalFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(380px) rotate(220deg); opacity: 0; }
        }
        @keyframes aartiOrbit {
          0% { transform: rotate(0deg) translateX(132px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(132px) rotate(-360deg); }
        }
        @keyframes smokeRise {
          0% { transform: translateY(0) scale(0.9); opacity: 0.7; }
          100% { transform: translateY(-85px) scale(1.6); opacity: 0; }
        }
      `}</style>

      {/* Hero */}
      <div
        className="py-12 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #3A120A 0%, #6B230E 55%, #2B120B 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-4xl mb-2">🪔</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 leading-[1.4]">
            Virtual Pooja Altar
          </h1>
          <p className="text-amber-200 text-sm md:text-base">
            Light a diya, offer flowers, ring the temple bell, blow the shankham, and perform Aarti from anywhere.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-8 space-y-6">
        {/* Deity selector */}
        <div className="flex flex-wrap justify-center gap-2">
          {POOJA_DEITIES.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelected(d)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all inline-flex items-center gap-1.5 ${
                selected.id === d.id
                  ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-sm"
                  : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent"
              }`}
            >
              <span>{d.emoji}</span>
              <span>{d.name}</span>
            </button>
          ))}
        </div>

        {/* Sacred Altar Stage */}
        <div
          className="relative max-w-3xl mx-auto rounded-3xl overflow-hidden border-4 border-amber-500/40 shadow-2xl p-6 sm:p-10 text-center"
          style={{
            background: diyaLit
              ? "radial-gradient(circle at 50% 42%, #7C3F10 0%, #3E1608 55%, #1A0804 100%)"
              : "radial-gradient(circle at 50% 42%, #2B1F19 0%, #17100D 65%, #0B0705 100%)",
            transition: "background 500ms ease",
          }}
        >
          {/* Falling Petals Layer */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {petals.map((pt) => (
              <span
                key={pt.id}
                className="absolute text-2xl"
                style={{
                  left: `${pt.left}%`,
                  top: "0px",
                  animation: `petalFall ${pt.duration}s ease-in ${pt.delay}s forwards`,
                }}
              >
                {pt.emoji}
              </span>
            ))}
          </div>

          {/* Arch header */}
          <div className="relative z-10 mb-4">
            <div className="text-amber-300 text-xs uppercase tracking-[0.25em] font-semibold">
              ॐ శ్రీ మాత్రే నమః · Sacred Home Sanctum
            </div>
            <h2 className="text-2xl font-bold text-amber-100 mt-1">
              {selected.name} <span className="text-amber-300 text-lg font-telugu">({selected.te})</span>
            </h2>
          </div>

          {/* Deity Frame + Orbiting Aarti */}
          <div className="relative mx-auto w-60 h-64 sm:w-64 sm:h-72 flex items-center justify-center my-4">
            {/* Soft aura glow */}
            {diyaLit && (
              <div
                className="absolute inset-2 rounded-full blur-2xl opacity-55 animate-pulse pointer-events-none"
                style={{ background: "radial-gradient(circle, #F6D88E 0%, #D97706 45%, transparent 72%)" }}
              />
            )}

            {/* Deity Portrait */}
            <div className="relative w-48 h-60 sm:w-52 sm:h-64 rounded-t-full rounded-b-2xl overflow-hidden border-4 border-amber-400/80 shadow-2xl bg-stone-900">
              <TempleImage
                src={deityRecord?.imageUrl || ""}
                alt={selected.name}
                emoji={selected.emoji}
                position="top"
                className="w-full h-full"
              />
            </div>

            {/* Orbiting Aarti Plate */}
            {aartiActive && (
              <div
                className="absolute z-20 pointer-events-none"
                style={{ animation: "aartiOrbit 2.75s linear infinite" }}
              >
                <div className="w-12 h-12 rounded-full bg-amber-300/20 flex items-center justify-center shadow-[0_0_24px_#fbbf24]">
                  <span className="text-3xl drop-shadow">🪔</span>
                </div>
              </div>
            )}
          </div>

          {/* Altar Floor Items: Incense, Diya, Bell, Prasad */}
          <div className="relative z-10 flex items-end justify-center gap-6 sm:gap-10 mt-2 mb-4 h-16">
            {/* Incense */}
            <div className="relative flex flex-col items-center">
              {incenseLit && (
                <div className="absolute -top-6 flex gap-1 pointer-events-none">
                  <span className="text-stone-200/70 text-xs" style={{ animation: "smokeRise 2.4s ease-out infinite" }}>∿</span>
                  <span className="text-stone-200/60 text-xs" style={{ animation: "smokeRise 2.4s ease-out 0.8s infinite" }}>∿</span>
                </div>
              )}
              <span className={`text-2xl ${incenseLit ? "opacity-100" : "opacity-35"}`}>🥢</span>
              <span className="text-[10px] text-amber-200/80 mt-0.5">Dhupam</span>
            </div>

            {/* Main Diya */}
            <div className="relative flex flex-col items-center">
              <span className={`text-4xl transition-all ${diyaLit ? "drop-shadow-[0_0_16px_#f59e0b] scale-110" : "opacity-40 grayscale"}`}>
                🪔
              </span>
              <span className="text-[10px] text-amber-200/80 mt-0.5">Deepam</span>
            </div>

            {/* Prasad / Flowers Counter */}
            <div className="flex flex-col items-center">
              <span className="text-2xl">{prasadCount > 0 ? "🥥" : "🌺"}</span>
              <span className="text-[10px] text-amber-200/80 mt-0.5">
                {flowerCount} flowers · {prasadCount} prasad
              </span>
            </div>
          </div>

          {/* Mantra Caption */}
          <div className="relative z-10 inline-flex items-center gap-2 bg-black/40 border border-amber-400/30 text-amber-200 px-4 py-1.5 rounded-full text-xs font-serif">
            🕉️ {selected.mantra}
          </div>

          {/* Status Feedback */}
          {statusMsg && (
            <div className="relative z-10 mt-3 text-xs font-bold text-amber-100 bg-amber-600/80 px-4 py-1.5 rounded-full inline-block ml-2">
              {statusMsg}
            </div>
          )}
        </div>

        {/* Interactive Puja Action Buttons */}
        <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => {
              setDiyaLit((d) => !d);
              announce(!diyaLit ? "🪔 Deepam lit!" : "Deepam dimmed.");
            }}
            className={`p-3.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
              diyaLit
                ? "bg-amber-600 text-white border-amber-500 shadow-md"
                : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent"
            }`}
          >
            <Flame className="w-5 h-5" />
            <span>{diyaLit ? "Diya Lit (దీపం)" : "Light Diya (దీపం)"}</span>
          </button>

          <button
            onClick={offerFlowers}
            className="p-3.5 rounded-2xl border bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent text-xs font-bold flex flex-col items-center gap-1.5 transition-all active:scale-95"
          >
            <span className="text-xl leading-none">🌺</span>
            <span>Offer Flowers ({flowerCount})</span>
          </button>

          <button
            onClick={triggerAarti}
            className="p-3.5 rounded-2xl border bg-theme-accent text-theme-accent-text border-theme-accent text-xs font-bold flex flex-col items-center gap-1.5 shadow-sm hover:opacity-90 transition-all active:scale-95"
          >
            <Sparkles className="w-5 h-5" />
            <span>Perform Aarti (హారతి)</span>
          </button>

          <button
            onClick={ringBell}
            className="p-3.5 rounded-2xl border bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent text-xs font-bold flex flex-col items-center gap-1.5 transition-all active:scale-95"
          >
            <Bell className="w-5 h-5 text-theme-accent-secondary" />
            <span>Ring Bell ({bellCount})</span>
          </button>

          <button
            onClick={blowConch}
            className="p-3.5 rounded-2xl border bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent text-xs font-bold flex flex-col items-center gap-1.5 transition-all active:scale-95"
          >
            <span className="text-xl leading-none">🐚</span>
            <span>Blow Shankham</span>
          </button>

          <button
            onClick={() => {
              setIncenseLit((v) => !v);
              announce(!incenseLit ? "🥢 Incense (Dhupam) lit!" : "Incense stopped.");
            }}
            className={`p-3.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
              incenseLit
                ? "bg-theme-accent-secondary text-white border-theme-accent-secondary"
                : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent"
            }`}
          >
            <span className="text-xl leading-none">🥢</span>
            <span>{incenseLit ? "Incense Burning" : "Light Incense"}</span>
          </button>

          <button
            onClick={() => {
              setPrasadCount((c) => c + 1);
              announce("🥥 Naivedyam / Prasad offered!");
            }}
            className="p-3.5 rounded-2xl border bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent text-xs font-bold flex flex-col items-center gap-1.5 transition-all active:scale-95"
          >
            <span className="text-xl leading-none">🥥</span>
            <span>Offer Prasad ({prasadCount})</span>
          </button>

          <button
            onClick={toggleMantra}
            className={`p-3.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
              mantraPlaying
                ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent"
            }`}
          >
            <Volume2 className="w-5 h-5" />
            <span>{mantraPlaying ? "Pause Mantra" : "Play Mantra Audio"}</span>
          </button>
        </div>

        {/* Utility row */}
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-3 text-xs">
          <button
            onClick={() => setAudioMuted((m) => !m)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:border-theme-accent"
          >
            {audioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-theme-accent" />}
            <span>{audioMuted ? "Bell/Conch Muted" : "Bell/Conch Sound On"}</span>
          </button>
          <button
            onClick={resetAltar}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-theme-surface border border-theme-border text-theme-muted hover:text-theme-accent hover:border-theme-accent"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Altar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
