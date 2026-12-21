"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  RotateCcw,
  Mic,
  MicOff,
  Search,
  Sparkles,
  ExternalLink,
  SlidersHorizontal,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import {
  JAPA_MANTRAS,
  JAPA_CATEGORIES,
  pickJapaText,
  type JapaCategory,
  type JapaMantra,
} from "@/lib/japa-mantras";
import { DEITIES } from "@/lib/deities-data";
import TempleImage from "@/components/ui/TempleImage";
import type { Language } from "@/types";

const TARGET_OPTIONS = [27, 54, 108] as const;

function getUiLabels(lang: Language) {
  if (lang === "te") {
    return {
      title: "డిజిటల్ జప మాల",
      subtitle:
        "108 పూసల గణనతో ప్రశాంతంగా మంత్ర జపం చేయండి. పవిత్ర ఉంగరాన్ని తాకండి లేదా స్పేస్ నొక్కండి — ప్రోగ్రెస్ మీ పరికరంలో స్వయంచాలకంగా సేవ్ అవుతుంది.",
      choose: "మంత్రాన్ని ఎంచుకోండి",
      searchPlaceholder: "దేవుడు లేదా మంత్రం వెతకండి...",
      beads: "పూసలు",
      bellOn: "గంట ఆన్",
      bellOff: "గంట ఆఫ్",
      voiceOn: "వాయిస్ చాంట్ ఆన్",
      voiceOff: "వాయిస్ చాంట్ ఆఫ్",
      listen: "మంత్రాన్ని వినండి",
      stopVoice: "ఆపండి",
      autoStart: "ఆటో జపం",
      autoStop: "ఆటో ఆపండి",
      resetRound: "రీసెట్",
      resetAll: "మొత్తం రీసెట్",
      tapToChant: "జపించడానికి నొక్కండి",
      spaceHint: "లేదా Space నొక్కండి",
      of: "లో",
      completedMalas: "పూర్తయిన మాలలు",
      mantraTotal: "ఈ మంత్ర జప సంఖ్య",
      allTotal: "మొత్తం నినాదాలు",
      benefit: "ఫలితం",
      meaning: "అర్థం",
      viewDeity: "దేవుని వివరాలు",
      malaDone: "మాల పూర్తయింది! శుభమస్తు.",
      voiceSettings: "వాయిస్‌ఓవర్ సెట్టింగ్‌లు",
      speed: "వేగం",
      slow: "నెమ్మది",
      normal: "సాధారణం",
      fast: "వేగం",
      voiceLang: "భాష / వాయిస్",
      noVoice: "ఈ పరికరంలో వాయిస్‌ఓవర్ సపోర్ట్ లేదు.",
    };
  }
  if (lang === "hi") {
    return {
      title: "डिजिटल जप माला",
      subtitle:
        "108 मनकों की गणना के साथ शांतिपूर्वक मंत्र जप करें। पवित्र चक्र को स्पर्श करें या Space दबाएँ — प्रगति आपके डिवाइस पर स्वतः सहेजी जाती है।",
      choose: "मंत्र चुनें",
      searchPlaceholder: "देवता या मंत्र खोजें...",
      beads: "मनके",
      bellOn: "घंटी चालू",
      bellOff: "घंटी बंद",
      voiceOn: "वॉइस चैंट चालू",
      voiceOff: "वॉइस चैंट बंद",
      listen: "मंत्र सुनें",
      stopVoice: "रोकें",
      autoStart: "ऑटो जप",
      autoStop: "रोकें",
      resetRound: "रीसेट",
      resetAll: "सब रीसेट",
      tapToChant: "जप करने के लिए दबाएँ",
      spaceHint: "या Space दबाएँ",
      of: "में से",
      completedMalas: "पूर्ण मालाएँ",
      mantraTotal: "इस मंत्र के जप",
      allTotal: "कुल जप (सभी देव)",
      benefit: "लाभ",
      meaning: "अर्थ",
      viewDeity: "देवता विवरण",
      malaDone: "एक माला पूर्ण हुई! शुभमस्तु।",
      voiceSettings: "वॉइसओवर सेटिंग्स",
      speed: "गति",
      slow: "धीमी",
      normal: "सामान्य",
      fast: "तेज़",
      voiceLang: "आवाज़ / भाषा",
      noVoice: "इस डिवाइस में वॉइसओवर समर्थित नहीं है।",
    };
  }
  return {
    title: "Digital Japa Mala",
    subtitle:
      "Chant sacred mantras peacefully with a 108-bead counter. Tap the sacred ring or press Space — your progress saves automatically on your device.",
    choose: "Choose a Mantra",
    searchPlaceholder: "Search deity or mantra...",
    beads: "Beads",
    bellOn: "Bell On",
    bellOff: "Bell Off",
    voiceOn: "Voice Chant On",
    voiceOff: "Voice Chant Off",
    listen: "Listen to Mantra",
    stopVoice: "Stop",
    autoStart: "Auto-Chant",
    autoStop: "Stop Auto",
    resetRound: "Reset",
    resetAll: "Reset All",
    tapToChant: "Tap to Chant",
    spaceHint: "or press Space",
    of: "of",
    completedMalas: "Completed Malas",
    mantraTotal: "Chants (This Mantra)",
    allTotal: "Total Chants (All)",
    benefit: "Benefits",
    meaning: "Meaning",
    viewDeity: "Deity Guide",
    malaDone: "Mala completed! Om Shanti.",
    voiceSettings: "Voiceover Settings",
    speed: "Speed",
    slow: "Slow",
    normal: "Normal",
    fast: "Fast",
    voiceLang: "Voice",
    noVoice: "Voiceover is not supported in this browser.",
  };
}

/**
 * Synthesize a serene temple bell / singing bowl chime using Web Audio API
 * (no external MP3 needed, works offline immediately).
 */
function playTempleBell(ctx: AudioContext, isCompletion: boolean, volume = 1) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.connect(ctx.destination);
  const vol = Math.max(0.05, Math.min(1, volume));

  if (isCompletion) {
    // Rich 3-harmonic ceremonial completion chime
    const freqs = [528, 792, 1056, 264];
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.38 * vol, now + 0.03);
    master.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 3 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(idx === 0 ? 0.55 : idx === 3 ? 0.35 : 0.25, now);
      osc.connect(g);
      g.connect(master);
      osc.start(now + idx * 0.04);
      osc.stop(now + 2.9);
    });
  } else {
    // Crisp, serene brass bead bell
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.28 * vol, now + 0.015);
    master.gain.exponentialRampToValueAtTime(0.0008, now + 0.9);

    [660, 1320].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(idx === 0 ? 0.72 : 0.25, now);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 0.95);
    });
  }
}

export default function JapaMalaClient({ initialMantraId }: { initialMantraId?: string }) {
  const {
    language,
    japaProgress,
    incrementJapa,
    resetJapaRound,
    resetJapaAll,
  } = useStore();
  const L = getUiLabels(language);

  const [mounted, setMounted] = useState(false);
  const [category, setCategory] = useState<"all" | JapaCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(
    initialMantraId && JAPA_MANTRAS.some((m) => m.id === initialMantraId)
      ? initialMantraId
      : JAPA_MANTRAS[0].id
  );
  const [target, setTarget] = useState<number>(108);
  const [bellOn, setBellOn] = useState<boolean>(true);
  const [voiceChantOn, setVoiceChantOn] = useState<boolean>(false);
  const [autoChant, setAutoChant] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [showVoiceSettings, setShowVoiceSettings] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  const [voiceActor, setVoiceActor] = useState<"ravi" | "heera">("ravi");
  const [audioStatus, setAudioStatus] = useState<string | null>(null);
  const [pulse, setPulse] = useState<boolean>(false);
  const [completionBanner, setCompletionBanner] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoActiveRef = useRef<boolean>(false);
  autoActiveRef.current = autoChant;

  const deityMap = useMemo(() => {
    const map = new Map<string, (typeof DEITIES)[number]>();
    for (const d of DEITIES) map.set(d.id, d);
    return map;
  }, []);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.currentTime = 0;
      }
    };
  }, []);

  const selectedMantra: JapaMantra = useMemo(
    () => JAPA_MANTRAS.find((m) => m.id === selectedId) ?? JAPA_MANTRAS[0],
    [selectedId]
  );

  const selectedDeity = deityMap.get(selectedMantra.deityId);

  const progress = mounted
    ? japaProgress[selectedMantra.id] ?? { count: 0, malas: 0, total: 0 }
    : { count: 0, malas: 0, total: 0 };

  const lifetimeAllTotal = useMemo(() => {
    if (!mounted) return 0;
    return Object.values(japaProgress).reduce((sum, p) => sum + (p?.total ?? 0), 0);
  }, [mounted, japaProgress]);

  const filteredMantras = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JAPA_MANTRAS.filter((m) => {
      const matchCat = category === "all" || m.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        m.name.en.toLowerCase().includes(q) ||
        m.name.te.toLowerCase().includes(q) ||
        m.name.hi.toLowerCase().includes(q) ||
        m.deityName.en.toLowerCase().includes(q) ||
        m.deityName.te.toLowerCase().includes(q) ||
        m.transliteration.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  const ensureAudioCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const ringBell = useCallback(
    (isCompletion: boolean) => {
      if (!bellOn) return;
      const ctx = ensureAudioCtx();
      if (ctx) playTempleBell(ctx, isCompletion, volume);
    },
    [bellOn, ensureAudioCtx, volume]
  );

  const mantraAudioUrl = `/audio/japa/${voiceActor}/${selectedMantra.id}.wav`;

  const stopSpeech = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.onended = null;
      audioElRef.current.onerror = null;
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
    setAudioStatus(null);
  }, []);

  // Live-update volume/speed when adjusted during playback
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = Math.max(0.05, Math.min(1, volume));
      audioElRef.current.playbackRate = speechRate;
    }
  }, [volume, speechRate]);

  const speakMantra = useCallback(
    (mantra: JapaMantra, onDone?: () => void) => {
      const el = audioElRef.current;
      if (!el) {
        if (onDone) onDone();
        return;
      }

      const url = `/audio/japa/${voiceActor}/${mantra.id}.wav`;
      const actorLabel = voiceActor === "ravi" ? "Ravi (Indian Male)" : "Heera (Indian Female)";

      el.onended = null;
      el.onerror = null;
      try {
        el.pause();
      } catch {
        // ignore
      }

      if (!el.src.endsWith(url)) {
        el.src = url;
      }
      el.currentTime = 0;
      el.volume = Math.max(0.05, Math.min(1, volume));
      el.playbackRate = speechRate;

      el.onended = () => {
        setIsSpeaking(false);
        setAudioStatus(null);
        if (onDone) onDone();
      };
      el.onerror = () => {
        setIsSpeaking(false);
        setAudioStatus("⚠️ Could not load audio file. Please refresh and try again.");
        if (onDone) onDone();
      };

      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsSpeaking(true);
            setAudioStatus(`🔊 Playing: ${pickJapaText(mantra.name, language)} · ${actorLabel}`);
          })
          .catch((err) => {
            setIsSpeaking(false);
            setAudioStatus(`⚠️ Tap to allow audio (${err?.name || "blocked"}).`);
            if (onDone) onDone();
          });
      }
    },
    [voiceActor, volume, speechRate, language]
  );

  const handleChant = useCallback(
    (speakOverride?: boolean) => {
      const current = japaProgress[selectedMantra.id] ?? { count: 0, malas: 0, total: 0 };
      const completing = current.count + 1 >= target;
      incrementJapa(selectedMantra.id, target);

      setPulse(true);
      setTimeout(() => setPulse(false), 180);

      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        try {
          navigator.vibrate(completing ? [40, 60, 80] : 18);
        } catch {
          // ignore
        }
      }

      ringBell(completing);

      if (completing) {
        setCompletionBanner(`${selectedMantra.emoji} ${L.malaDone}`);
        setTimeout(() => setCompletionBanner(null), 4000);
      }

      const shouldSpeak = speakOverride !== undefined ? speakOverride : voiceChantOn;
      if (shouldSpeak) {
        speakMantra(selectedMantra);
      }
    },
    [japaProgress, selectedMantra, target, incrementJapa, ringBell, voiceChantOn, speakMantra, L.malaDone]
  );

  // Stop auto-chant when switching mantra
  useEffect(() => {
    setAutoChant(false);
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    stopSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  // Hands-free Auto-Chant loop: speaks mantra -> advances bead -> repeats until paused
  useEffect(() => {
    if (!autoChant) {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
      return;
    }

    let cancelled = false;
    const step = () => {
      if (cancelled || !autoActiveRef.current) return;
      const current = useStore.getState().japaProgress[selectedMantra.id] ?? { count: 0, malas: 0, total: 0 };
      const completing = current.count + 1 >= target;

      speakMantra(selectedMantra, () => {
        if (cancelled || !autoActiveRef.current) return;
        incrementJapa(selectedMantra.id, target);
        setPulse(true);
        setTimeout(() => setPulse(false), 180);
        ringBell(completing);
        if (completing) {
          setCompletionBanner(`${selectedMantra.emoji} ${L.malaDone}`);
          setTimeout(() => setCompletionBanner(null), 4000);
          setAutoChant(false);
          return;
        }
        autoTimerRef.current = setTimeout(step, 550);
      });
    };

    step();

    return () => {
      cancelled = true;
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoChant, selectedMantra.id, target]);

  // Spacebar shortcut (when not typing in search input)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
      e.preventDefault();
      handleChant();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleChant]);

  // Circular SVG Ring Geometry (rounded to avoid SSR/client floating-point hydration diffs)
  const size = 260;
  const stroke = 12;
  const radius = (size - stroke) / 2 - 14;
  const circumference = Number((2 * Math.PI * radius).toFixed(2));
  const pct = Math.min(100, Math.round((progress.count / target) * 100));
  const dashOffset = Number((circumference - (progress.count / target) * circumference).toFixed(2));

  // Render subtle bead dots around the outer circle
  const beadCount = target === 108 ? 54 : target; // 54 crisp dots visually represent 108 evenly
  const beadsLit = Math.floor((progress.count / target) * beadCount);
  const beadCoords = useMemo(() => {
    const coords: { x: number; y: number }[] = [];
    const r = radius + 16;
    const cx = size / 2;
    const cy = size / 2;
    for (let i = 0; i < beadCount; i++) {
      const angle = (i / beadCount) * 2 * Math.PI - Math.PI / 2;
      coords.push({
        x: Number((cx + r * Math.cos(angle)).toFixed(2)),
        y: Number((cy + r * Math.sin(angle)).toFixed(2)),
      });
    }
    return coords;
  }, [beadCount, radius]);

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300 notranslate" translate="no">
      {/* Hidden preloaded HTML5 audio player for guaranteed cross-browser voiceover */}
      <audio ref={audioElRef} src={mantraAudioUrl} preload="auto" className="hidden" />
      {/* Hero */}
      <div
        className="py-16 md:py-20 px-4 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #4A180B 0%, #6D230E 55%, #3D1208 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 45%, #F6D88E 0%, transparent 55%)",
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="text-5xl md:text-6xl mb-4 animate-float">📿</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-[1.45]">
            {L.title}
          </h1>
          <p className="text-amber-200 text-base md:text-lg max-w-2xl mx-auto leading-[1.75]">
            {L.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10 space-y-8">
        {/* Selector header + filters */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-theme-accent flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>{L.choose}</span>
              <span className="text-xs font-medium text-theme-muted bg-theme-surface border border-theme-border px-2.5 py-0.5 rounded-full">
                {JAPA_MANTRAS.length}
              </span>
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-theme-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={L.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-theme-surface border border-theme-border text-sm text-theme-text placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {JAPA_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  category === cat.id
                    ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-sm"
                    : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent"
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{pickJapaText(cat.label, language)}</span>
              </button>
            ))}
          </div>

          {/* Mantra Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredMantras.map((m) => {
              const active = m.id === selectedMantra.id;
              const deity = deityMap.get(m.deityId);
              const stats = mounted ? japaProgress[m.id] : undefined;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedId(m.id)}
                  className={`text-left rounded-2xl p-3.5 border transition-all flex items-center gap-3 ${
                    active
                      ? "bg-theme-surface border-2 border-theme-accent shadow-md ring-1 ring-theme-accent/20"
                      : "bg-theme-surface/80 border-theme-border hover:border-theme-accent hover:bg-theme-surface"
                  }`}
                >
                  <div className="w-11 h-11 rounded-full overflow-hidden border border-theme-border shrink-0 bg-stone-900">
                    <TempleImage
                      src={deity?.imageUrl || ""}
                      alt={m.deityName.en}
                      emoji={m.emoji}
                      position="top"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm text-theme-text truncate leading-snug">
                      {m.emoji} {pickJapaText(m.name, language)}
                    </div>
                    <div className="text-xs text-theme-muted truncate mt-0.5">
                      {pickJapaText(m.deityName, language)}
                    </div>
                    {stats && (stats.malas > 0 || stats.count > 0) && (
                      <div className="text-[10px] font-semibold text-theme-accent mt-0.5">
                        {stats.malas > 0 ? `📿 ${stats.malas} mala${stats.malas > 1 ? "s" : ""}` : ""}
                        {stats.malas > 0 && stats.count > 0 ? " · " : ""}
                        {stats.count > 0 ? `${stats.count} active` : ""}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Japa Workspace */}
        <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 md:p-10 shadow-sm text-center space-y-6">
          {/* Selected Deity Header */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-theme-accent-secondary shadow-md bg-stone-900">
              <TempleImage
                src={selectedDeity?.imageUrl || ""}
                alt={selectedMantra.deityName.en}
                emoji={selectedMantra.emoji}
                position="top"
                className="w-full h-full"
              />
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-theme-accent">
              <span>{pickJapaText(selectedMantra.deityName, language)}</span>
              {selectedDeity && (
                <Link
                  href={`/gods/${selectedDeity.id}`}
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-theme-bg border border-theme-border text-theme-muted hover:text-theme-accent hover:border-theme-accent transition-colors"
                >
                  {L.viewDeity} <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>

            {/* Mantra Scripts */}
            <div className="max-w-3xl space-y-2">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-theme-text leading-[1.55] font-devanagari">
                {selectedMantra.sanskrit}
              </h3>
              <p className="text-lg sm:text-xl font-semibold text-theme-accent leading-[1.6] font-telugu">
                {selectedMantra.telugu}
              </p>
              <p className="text-sm text-theme-muted italic">
                {selectedMantra.transliteration}
              </p>
              <p className="text-sm text-theme-text pt-1 max-w-2xl mx-auto leading-relaxed">
                <strong className="text-theme-accent">{L.meaning}:</strong>{" "}
                {pickJapaText(selectedMantra.meaning, language)}
              </p>
              <p className="text-xs text-theme-muted max-w-xl mx-auto leading-relaxed">
                <strong className="text-theme-accent-secondary">{L.benefit}:</strong>{" "}
                {pickJapaText(selectedMantra.benefit, language)}
              </p>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
            {/* Bead Target Selector */}
            <div className="inline-flex items-center bg-theme-bg border border-theme-border rounded-full p-1">
              {TARGET_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTarget(t)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    target === t
                      ? "bg-theme-accent text-theme-accent-text shadow-sm"
                      : "text-theme-text hover:text-theme-accent"
                  }`}
                >
                  {t} {L.beads}
                </button>
              ))}
            </div>

            {/* Bell Toggle */}
            <button
              onClick={() => {
                setBellOn((b) => {
                  const next = !b;
                  if (next) {
                    const ctx = ensureAudioCtx();
                    if (ctx) playTempleBell(ctx, false, volume);
                  }
                  return next;
                });
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                bellOn
                  ? "bg-theme-bg border-theme-accent text-theme-accent"
                  : "bg-theme-bg border-theme-border text-theme-muted"
              }`}
            >
              {bellOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{bellOn ? L.bellOn : L.bellOff}</span>
            </button>

            {/* Voice Chant on Tap Toggle */}
            <button
              onClick={() => setVoiceChantOn((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                voiceChantOn
                  ? "bg-theme-accent text-theme-accent-text border-theme-accent shadow-sm"
                  : "bg-theme-bg border-theme-border text-theme-text hover:border-theme-accent"
              }`}
            >
              {voiceChantOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
              <span>{voiceChantOn ? L.voiceOn : L.voiceOff}</span>
            </button>

            {/* Listen Once */}
            <button
              onClick={() => {
                if (isSpeaking && !autoChant) stopSpeech();
                else speakMantra(selectedMantra);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-theme-border bg-theme-bg text-theme-accent-secondary hover:border-theme-accent-secondary transition-all"
            >
              {isSpeaking && !autoChant ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{isSpeaking && !autoChant ? L.stopVoice : L.listen}</span>
            </button>

            {/* Auto-Chant Play/Pause */}
            <button
              onClick={() => setAutoChant((a) => !a)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                autoChant
                  ? "bg-red-700 text-white border-red-700 shadow-sm"
                  : "bg-theme-accent-secondary text-white border-theme-accent-secondary hover:opacity-90 shadow-sm"
              }`}
            >
              {autoChant ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
              <span>{autoChant ? L.autoStop : L.autoStart}</span>
            </button>

            {/* Voiceover Settings Toggle */}
            <button
              onClick={() => setShowVoiceSettings((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                showVoiceSettings
                  ? "bg-theme-bg border-theme-accent text-theme-accent"
                  : "bg-theme-bg border-theme-border text-theme-muted hover:text-theme-accent"
              }`}
              title={L.voiceSettings}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{L.voiceSettings}</span>
            </button>

            {/* Reset Round */}
            <button
              onClick={() => {
                setAutoChant(false);
                stopSpeech();
                resetJapaRound(selectedMantra.id);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-theme-border bg-theme-bg text-theme-muted hover:text-theme-accent hover:border-theme-accent transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{L.resetRound}</span>
            </button>
          </div>

          {/* Live Audio Status */}
          {audioStatus && (
            <div className="max-w-xl mx-auto text-xs font-medium px-4 py-1.5 rounded-full bg-theme-bg border border-theme-border text-theme-accent inline-flex items-center gap-2">
              {audioStatus}
            </div>
          )}

          {/* Voiceover Settings Panel */}
          {showVoiceSettings && (
            <div className="max-w-3xl mx-auto bg-theme-bg border border-theme-border rounded-2xl p-4 space-y-3 text-xs">
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
                {/* Indian Voice Actor Selector */}
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-theme-muted">{L.voiceLang}:</span>
                  {[
                    { id: "ravi" as const, label: "Male (Ravi · en-IN)" },
                    { id: "heera" as const, label: "Female (Heera · en-IN)" },
                  ].map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setVoiceActor(v.id)}
                      className={`px-3 py-1 rounded-lg border font-medium transition-colors ${
                        voiceActor === v.id
                          ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                          : "bg-theme-surface border-theme-border text-theme-text hover:border-theme-accent"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>

                {/* Speed */}
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-theme-muted">{L.speed}:</span>
                  {[
                    { label: L.slow, val: 0.8 },
                    { label: L.normal, val: 1.0 },
                    { label: L.fast, val: 1.18 },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      onClick={() => setSpeechRate(opt.val)}
                      className={`px-3 py-1 rounded-lg border font-medium transition-colors ${
                        speechRate === opt.val
                          ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                          : "bg-theme-surface border-theme-border text-theme-text"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Volume */}
                <div className="flex items-center gap-2">
                  <Volume2 className="w-3.5 h-3.5 text-theme-accent" />
                  <input
                    type="range"
                    min={0.2}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume"
                    className="w-24 accent-[var(--accent)]"
                  />
                  <span className="w-9 text-left font-semibold text-theme-text tabular-nums">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-theme-muted text-center">
                ✓ Using pre-generated Indian English studio WAV audio (works in all browsers &amp; offline).
              </p>
            </div>
          )}

          {/* Completion Banner */}
          {completionBanner && (
            <div className="max-w-md mx-auto bg-theme-accent text-theme-accent-text px-5 py-2.5 rounded-full text-sm font-bold shadow-lg animate-bounce">
              {completionBanner}
            </div>
          )}

          {/* Interactive Sacred Bead Ring */}
          <div className="flex flex-col items-center pt-2">
            <button
              type="button"
              onClick={() => handleChant()}
              className={`relative flex items-center justify-center rounded-full focus:outline-none focus:ring-4 focus:ring-theme-accent/30 transition-transform duration-150 select-none ${
                pulse ? "scale-95" : "hover:scale-[1.02] active:scale-95"
              }`}
              style={{ width: size, height: size }}
              aria-label={`${L.tapToChant} — ${progress.count} ${L.of} ${target}`}
            >
              <svg width={size} height={size} className="transform -rotate-90">
                <defs>
                  <linearGradient id="malaRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent)" />
                    <stop offset="100%" stopColor="var(--accent-secondary)" />
                  </linearGradient>
                </defs>
                {/* Background track */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="var(--bg)"
                  stroke="var(--border)"
                  strokeWidth={stroke}
                />
                {/* Progress arc */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="url(#malaRingGrad)"
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-300 ease-out"
                />
              </svg>

              {/* Surrounding mala bead dots */}
              <svg
                width={size}
                height={size}
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
              >
                {beadCoords.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={i < beadsLit ? 3.2 : 2}
                    fill={i < beadsLit ? "var(--accent-secondary)" : "var(--border)"}
                    opacity={i < beadsLit ? 1 : 0.65}
                  />
                ))}
              </svg>

              {/* Center counter */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 pointer-events-none">
                <div className="text-5xl md:text-6xl font-bold text-theme-text tabular-nums leading-none">
                  {progress.count}
                </div>
                <div className="text-xs text-theme-muted mt-2 font-medium">
                  {language === "te" || language === "hi"
                    ? `${target} ${L.of} ${pct}%`
                    : `${pct}% ${L.of} ${target}`}
                </div>
                <span className="mt-3 px-4 py-1.5 rounded-full text-xs font-bold bg-theme-accent text-theme-accent-text shadow-md">
                  {autoChant ? "🔊 Chanting..." : L.tapToChant}
                </span>
                <span className="text-[10px] text-theme-muted mt-1.5 opacity-80">
                  {L.spaceHint}
                </span>
              </div>
            </button>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-2">
            <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
              <div className="text-3xl font-bold text-theme-accent tabular-nums">{progress.malas}</div>
              <div className="text-xs text-theme-muted mt-1 font-medium">{L.completedMalas}</div>
            </div>
            <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
              <div className="text-3xl font-bold text-theme-accent-secondary tabular-nums">{progress.total}</div>
              <div className="text-xs text-theme-muted mt-1 font-medium">{L.mantraTotal}</div>
            </div>
            <div className="bg-theme-bg border border-theme-border rounded-2xl p-4">
              <div className="text-3xl font-bold text-theme-text tabular-nums">{lifetimeAllTotal}</div>
              <div className="text-xs text-theme-muted mt-1 font-medium">{L.allTotal}</div>
            </div>
          </div>

          {/* Subtle Reset All link */}
          {(progress.total > 0 || progress.malas > 0) && (
            <button
              onClick={() => resetJapaAll(selectedMantra.id)}
              className="text-[11px] text-theme-muted hover:text-theme-accent underline underline-offset-2 transition-colors"
            >
              {L.resetAll} ({pickJapaText(selectedMantra.name, language)})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
