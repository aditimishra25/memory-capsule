"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Pause, Play } from "lucide-react";

interface AudioWaveformPlayerProps {
  audioUrl?: string;
  label?: string;
}

const DEMO_BARS = 32;

export default function AudioWaveformPlayer({
  audioUrl,
  label = "Voice note",
}: AudioWaveformPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [demoMode, setDemoMode] = useState(!audioUrl);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    if (!audioUrl) {
      setDemoMode(true);
      return;
    }
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    const onEnded = () => setPlaying(false);
    const onError = () => {
      setLoadFailed(true);
      setDemoMode(true);
      setPlaying(false);
    };
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.pause();
    };
  }, [audioUrl]);

  function toggle() {
    if (demoMode) {
      setPlaying((p) => !p);
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play().then(() => setPlaying(true)).catch(() => {
        setDemoMode(true);
        setLoadFailed(true);
        setPlaying(true);
      });
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-[var(--capsule-border)] bg-[var(--capsule-surface)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-xs uppercase tracking-wider text-[var(--capsule-muted)]">
          {label}
        </p>
        {(demoMode || loadFailed) && (
          <span className="rounded-full bg-[var(--capsule-glow)] px-2 py-0.5 text-[10px] uppercase tracking-wide text-[var(--capsule-muted)]">
            Demo player
          </span>
        )}
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--capsule-accent)] text-[var(--capsule-accent-fg)] transition active:scale-95"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 pl-0.5" />}
        </button>
        <div className="flex h-10 flex-1 items-end justify-between gap-0.5">
          {Array.from({ length: DEMO_BARS }).map((_, i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full bg-[var(--capsule-accent)]/50"
              animate={
                playing
                  ? {
                      height: [
                        `${20 + (i % 5) * 8}%`,
                        `${50 + ((i * 3) % 7) * 6}%`,
                        `${25 + (i % 4) * 10}%`,
                      ],
                    }
                  : { height: `${22 + (i % 6) * 5}%` }
              }
              transition={
                playing
                  ? {
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.03,
                      ease: "easeInOut",
                    }
                  : { duration: 0.3 }
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}