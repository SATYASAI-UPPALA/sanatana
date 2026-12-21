"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, Pause, Headphones, ArrowUpRight, SkipBack, SkipForward } from "lucide-react";

const EPISODES = [
  {
    id: "hanuman-lanka",
    ep: "EP 01",
    title: "Hanuman's Leap to Lanka",
    source: "Valmiki Ramayana · Sundara Kanda",
    emoji: "🔥",
    summary: "Jambavan awakens Hanuman's forgotten power as he leaps across the ocean to find Sita and humble Ravana's pride.",
    storyHref: "/stories/hanuman-lanka",
  },
  {
    id: "yaksha-prashna",
    ep: "EP 02",
    title: "Yaksha Prashna — Riddles of Dharma",
    source: "Mahabharata · Vana Parva",
    emoji: "⚖️",
    summary: "Yudhishthira answers the Yaksha's timeless questions at the enchanted lake to revive his fallen brothers.",
    storyHref: "/stories/yaksha-prashna",
  },
  {
    id: "nachiketa-yama",
    ep: "EP 03",
    title: "Nachiketa & Yama — Secret of the Soul",
    source: "Katha Upanishad",
    emoji: "✨",
    summary: "A fearless boy refuses every worldly pleasure to ask Lord Death himself about the immortal Atman.",
    storyHref: "/stories/nachiketa-yama",
  },
  {
    id: "shabari-rama",
    ep: "EP 04",
    title: "Shabari's Berries of Pure Love",
    source: "Valmiki Ramayana · Aranya Kanda",
    emoji: "🍇",
    summary: "Decades of patient waiting culminate in Lord Rama's tender teaching of Navadha Bhakti.",
    storyHref: "/stories/shabari-rama",
  },
  {
    id: "gajendra-moksha",
    ep: "EP 05",
    title: "Gajendra Moksha — Power of Surrender",
    source: "Srimad Bhagavata Purana",
    emoji: "🪷",
    summary: "When pride melts away, a single wild lotus lifted to the sky brings Lord Vishnu rushing on Garuda.",
    storyHref: "/stories/gajendra-moksha",
  },
  {
    id: "dhruva-tara",
    ep: "EP 06",
    title: "Dhruva — The Child Who Became the Pole Star",
    source: "Srimad Bhagavata Purana",
    emoji: "⭐",
    summary: "Five-year-old Dhruva channels hurt into unwavering devotion and earns an eternal seat in the night sky.",
    storyHref: "/stories/dhruva-tara",
  },
];

function fmtTime(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function StoryPodcastPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const active = EPISODES[activeIdx];

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = speed;
  }, [speed, activeIdx]);

  const selectEpisode = (idx: number, autoPlay = true) => {
    setActiveIdx(idx);
    setCurrentTime(0);
    setDuration(0);
    setPlaying(false);
    setTimeout(() => {
      if (autoPlay && audioRef.current) {
        audioRef.current.playbackRate = speed;
        audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
      }
    }, 60);
  };

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.playbackRate = speed;
      el.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      <audio
        ref={audioRef}
        src={`/audio/podcast/${active.id}.wav`}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          if (activeIdx + 1 < EPISODES.length) selectEpisode(activeIdx + 1, true);
          else setPlaying(false);
        }}
      />

      {/* Hero */}
      <div
        className="py-16 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #171F38 0%, #312E81 55%, #4A1C0A 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-3">🎧</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-[1.4]">
            Story Audio &amp; Podcast
          </h1>
          <p className="text-amber-200 text-sm md:text-base">
            Listen to timeless episodes from the Ramayana, Mahabharata, Upanishads &amp; Puranas — calm audio narration ideal for commuting, relaxing, or bedtime.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        {/* Featured Audio Player */}
        <div className="bg-theme-surface border-2 border-theme-accent rounded-3xl p-6 md:p-8 shadow-lg space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shrink-0 shadow"
                style={{
                  background: "linear-gradient(135deg, var(--accent), var(--accent-secondary))",
                }}
              >
                {active.emoji}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider text-theme-accent">
                  {active.ep} · {active.source}
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-theme-text truncate">
                  {active.title}
                </h2>
                <p className="text-xs text-theme-muted mt-0.5 line-clamp-2">{active.summary}</p>
              </div>
            </div>
            <Link
              href={active.storyHref}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-theme-accent hover:underline shrink-0"
            >
              Read Text <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Scrubber */}
          <div className="space-y-1.5">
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
              className="w-full accent-[var(--accent)]"
              aria-label="Audio timeline"
            />
            <div className="flex justify-between text-[11px] font-medium text-theme-muted tabular-nums">
              <span>{fmtTime(currentTime)}</span>
              <span>{fmtTime(duration)}</span>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => selectEpisode((activeIdx - 1 + EPISODES.length) % EPISODES.length, playing)}
                className="p-2.5 rounded-full bg-theme-bg border border-theme-border text-theme-text hover:border-theme-accent"
                aria-label="Previous episode"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-theme-accent text-theme-accent-text flex items-center justify-center shadow-md hover:opacity-90 transition-opacity"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>
              <button
                onClick={() => selectEpisode((activeIdx + 1) % EPISODES.length, playing)}
                className="p-2.5 rounded-full bg-theme-bg border border-theme-border text-theme-text hover:border-theme-accent"
                aria-label="Next episode"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-theme-muted font-semibold mr-1">Speed:</span>
              {[0.85, 1, 1.25, 1.5].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2.5 py-1 rounded-lg border font-semibold ${
                    speed === s
                      ? "bg-theme-accent text-theme-accent-text border-theme-accent"
                      : "bg-theme-bg border-theme-border text-theme-text"
                  }`}
                >
                  {s}×
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Episode List */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-theme-text flex items-center gap-2">
            <Headphones className="w-5 h-5 text-theme-accent" /> All Audio Episodes ({EPISODES.length})
          </h3>
          <div className="space-y-3">
            {EPISODES.map((ep, i) => {
              const isAct = i === activeIdx;
              return (
                <button
                  key={ep.id}
                  onClick={() => (isAct ? togglePlay() : selectEpisode(i, true))}
                  className={`w-full text-left p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                    isAct
                      ? "bg-theme-surface border-theme-accent shadow-sm"
                      : "bg-theme-surface/70 border-theme-border hover:border-theme-accent"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-3xl shrink-0">{ep.emoji}</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-theme-accent uppercase tracking-wider">
                        {ep.ep} · {ep.source}
                      </div>
                      <div className="font-bold text-theme-text text-sm sm:text-base truncate">
                        {ep.title}
                      </div>
                      <p className="text-xs text-theme-muted line-clamp-1">{ep.summary}</p>
                    </div>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      isAct && playing
                        ? "bg-theme-accent text-theme-accent-text"
                        : "bg-theme-bg border border-theme-border text-theme-accent"
                    }`}
                  >
                    {isAct && playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
