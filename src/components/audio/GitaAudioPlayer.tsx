"use client";
import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Volume2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const GITA_TRACKS = [
  {
    id: "intro",
    label: "Introduction",
    title: "Introduction — The Song of God",
    text: "Welcome to the Bhagavad Gita, the Song of God. Spoken by Lord Krishna to Arjuna on the battlefield of Kurukshetra, these 18 chapters and 700 timeless verses guide us on duty, inner peace, self-mastery, devotion, and ultimate freedom.",
  },
  { id: "ch-1", label: "Chapter 1", title: "Arjuna Vishada Yoga", text: "Facing his own relatives on the battlefield, Arjuna is overwhelmed by grief, compassion, and doubt. He lowers his bow and asks Krishna how any good can come from conflict." },
  { id: "ch-2", label: "Chapter 2", title: "Sankhya Yoga", text: "The eternal Self is unborn and undying. Perform your rightful duty sincerely without anxiously clinging to results (Karma Yoga). Balanced steadiness in success and failure is true Yoga." },
  { id: "ch-3", label: "Chapter 3", title: "Karma Yoga", text: "No one can remain completely inactive even for a moment. Perform your duty selflessly as service to the world, setting a noble example for others." },
  { id: "ch-4", label: "Chapter 4", title: "Jnana Karma Sanyasa Yoga", text: "Whenever Dharma declines, the Divine manifests to protect goodness. Knowledge burns away confusion, and actions performed without ego become sacred offerings." },
  { id: "ch-5", label: "Chapter 5", title: "Karma Sanyasa Yoga", text: "Like a lotus leaf untouched by muddy water, a wise person works fully in the world while remaining inwardly calm, seeing the same Divine spark in all beings." },
  { id: "ch-6", label: "Chapter 6", title: "Dhyana Yoga", text: "Your own mind can be your greatest friend or your worst enemy. Through moderation and daily meditation — practice combined with calm detachment — the mind becomes steady." },
  { id: "ch-7", label: "Chapter 7", title: "Jnana Vijnana Yoga", text: "Krishna reveals how He is the hidden essence behind water, sunlight, intelligence, and courage. The wise seeker who sees unity everywhere is dearest." },
  { id: "ch-8", label: "Chapter 8", title: "Akshara Brahma Yoga", text: "Whatever fills our deepest thoughts shapes our consciousness. Remember the Divine through everyday actions, contemplate Om, and stay steady in purpose." },
  { id: "ch-9", label: "Chapter 9", title: "Raja Vidya Yoga", text: "Whoever offers a leaf, a flower, a fruit, or even water with pure love — Krishna gladly accepts it. Turn every ordinary act into a grateful offering." },
  { id: "ch-10", label: "Chapter 10", title: "Vibhuti Yoga", text: "Wherever you see extraordinary beauty, strength, wisdom, or grace — know it springs from a spark of Divine splendor." },
  { id: "ch-11", label: "Chapter 11", title: "Vishwarupa Darshana Yoga", text: "Granting Arjuna divine sight, Krishna reveals His boundless Universal Form encompassing suns, galaxies, creation, and time itself." },
  { id: "ch-12", label: "Chapter 12", title: "Bhakti Yoga", text: "Dearest to the Divine is one who bears no hatred, is friendly, compassionate, forgiving, steady in joy and sorrow, and content." },
  { id: "ch-13", label: "Chapter 13", title: "Kshetra Kshetrajna Vibhaga Yoga", text: "The body and passing emotions are the Field; the calm awareness observing them is the Knower of the Field, present equally within every creature." },
  { id: "ch-14", label: "Chapter 14", title: "Gunatraya Vibhaga Yoga", text: "Three forces weave our moods and habits: Sattva (clarity), Rajas (restless ambition), and Tamas (heaviness). Gently cultivate harmony." },
  { id: "ch-15", label: "Chapter 15", title: "Purushottama Yoga", text: "Prune unhelpful attachments with steady discernment and take refuge in the Supreme Source seated inside every heart." },
  { id: "ch-16", label: "Chapter 16", title: "Daivasura Sampad Vibhaga Yoga", text: "Cultivate fearlessness, honesty, charity, self-control, and forgiveness. Guard against craving, anger, and greed." },
  { id: "ch-17", label: "Chapter 17", title: "Shraddhatraya Vibhaga Yoga", text: "Speak words that are truthful, pleasant, beneficial, and calm — and give help without expecting praise." },
  { id: "ch-18", label: "Chapter 18", title: "Moksha Sanyasa Yoga", text: "Perform your natural work with integrity, release crushing anxiety, and take calm refuge in the Divine. Where wisdom and action unite, Dharma flourishes." },
];

function fmtTime(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function GitaAudioPlayer() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = GITA_TRACKS[idx];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
      audioRef.current.volume = volume;
    }
  }, [speed, volume, idx]);

  const playIndex = (nextIdx: number, autoStart = true) => {
    setIdx(nextIdx);
    setCurrentTime(0);
    setDuration(0);
    setErrorMsg(null);
    setPlaying(false);
    setTimeout(() => {
      const el = audioRef.current;
      if (!el || !autoStart) return;
      el.playbackRate = speed;
      el.volume = volume;
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setErrorMsg("Tap Play again to enable audio playback in your browser."));
    }, 60);
  };

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    setErrorMsg(null);
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.playbackRate = speed;
      el.volume = volume;
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setErrorMsg("Audio playback was blocked — please click Play directly."));
    }
  };

  const stopAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setCurrentTime(0);
    setPlaying(false);
  };

  return (
    <div className="mb-8 bg-theme-surface border border-theme-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 notranslate" translate="no">
      <audio
        ref={audioRef}
        src={`/audio/gita/${track.id}.wav`}
        preload="auto"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          if (idx + 1 < GITA_TRACKS.length) playIndex(idx + 1, true);
          else setPlaying(false);
        }}
        onError={() => {
          setPlaying(false);
          setErrorMsg("Unable to load audio track. Please refresh the page.");
        }}
      />

      {/* Top Row: Heading + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-full bg-theme-accent text-theme-accent-text flex items-center justify-center shrink-0 shadow">
            <Volume2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-theme-text text-sm sm:text-base">
                Listen to Bhagavad Gita
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-theme-bg border border-theme-border text-theme-accent">
                Indian Voice (en-IN) · 19 Tracks
              </span>
            </div>
            <div className="text-xs text-theme-muted mt-0.5 truncate">
              {playing ? "🔊 Playing: " : "Ready: "}
              <strong className="text-theme-text">{track.label}</strong> — {track.title}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => playIndex(Math.max(0, idx - 1), playing)}
            disabled={idx === 0}
            className="p-2 rounded-xl border border-theme-border bg-theme-bg text-theme-text hover:border-theme-accent disabled:opacity-40 transition-colors"
            title="Previous chapter"
            aria-label="Previous chapter"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity shadow"
          >
            {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            {playing ? "Pause" : "Play Audio"}
          </button>

          {playing || currentTime > 0 ? (
            <button
              type="button"
              onClick={stopAudio}
              className="p-2 rounded-xl border border-theme-border bg-theme-bg text-theme-text hover:border-theme-accent transition-colors"
              title="Stop"
              aria-label="Stop"
            >
              <Square className="w-4 h-4 fill-current" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => playIndex(Math.min(GITA_TRACKS.length - 1, idx + 1), playing)}
            disabled={idx === GITA_TRACKS.length - 1}
            className="p-2 rounded-xl border border-theme-border bg-theme-bg text-theme-text hover:border-theme-accent disabled:opacity-40 transition-colors"
            title="Next chapter"
            aria-label="Next chapter"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrubber */}
      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          onChange={(e) => {
            const v = Number(e.target.value);
            setCurrentTime(v);
            if (audioRef.current) audioRef.current.currentTime = v;
          }}
          aria-label="Audio progress"
          className="w-full accent-[var(--accent)]"
        />
        <div className="flex justify-between text-[11px] font-medium text-theme-muted tabular-nums">
          <span>{fmtTime(currentTime)}</span>
          <span>{fmtTime(duration)}</span>
        </div>
      </div>

      {/* Selector + Speed + Volume + Transcript */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1 border-t border-theme-border/60">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={idx}
            onChange={(e) => playIndex(Number(e.target.value), true)}
            aria-label="Select Gita audio chapter"
            className="px-3 py-1.5 rounded-lg bg-theme-bg border border-theme-border text-theme-text text-xs font-medium focus:outline-none focus:ring-2 focus:ring-theme-accent"
          >
            {GITA_TRACKS.map((t, i) => (
              <option key={t.id} value={i}>
                {t.label}: {t.title}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1">
            {[0.8, 1, 1.25, 1.5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`px-2 py-1 rounded-md border font-semibold ${
                  speed === s
                    ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                    : "bg-theme-bg border-theme-border text-theme-muted hover:text-theme-text"
                }`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-theme-accent" />
            <input
              type="range"
              min={0.15}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="w-20 accent-[var(--accent)]"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="inline-flex items-center gap-1 font-semibold text-theme-accent hover:underline"
          >
            {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {showTranscript ? "Hide Text" : "Read Along"}
          </button>
        </div>
      </div>

      {showTranscript && (
        <div className="bg-theme-bg border border-theme-border rounded-xl p-3.5 text-sm text-theme-text leading-relaxed">
          {track.text}
        </div>
      )}

      {errorMsg && (
        <p className="text-xs text-amber-600 font-medium">{errorMsg}</p>
      )}
    </div>
  );
}
