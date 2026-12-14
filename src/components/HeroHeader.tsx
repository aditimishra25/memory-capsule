"use client";

import { useEffect, useState, useTransition } from "react";
import { motion } from "motion/react";
import { Lock } from "lucide-react";
import { lockCapsule } from "@/app/actions/auth";
import { formatDurationSince } from "@/lib/duration";
import {
  capsuleThemes,
  type CapsuleMeta,
  type CapsuleTheme,
} from "@/config/capsule";

interface HeroHeaderProps {
  meta: CapsuleMeta;
  theme: CapsuleTheme;
  onThemeChange: (theme: CapsuleTheme) => void;
}

export default function HeroHeader({
  meta,
  theme,
  onThemeChange,
}: HeroHeaderProps) {
  const [duration, setDuration] = useState("");
  const [locking, startLock] = useTransition();

  useEffect(() => {
    function tick() {
      setDuration(formatDurationSince(meta.startDate, new Date()));
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [meta.startDate]);

  function handleLock() {
    startLock(async () => {
      await lockCapsule();
      window.location.reload();
    });
  }

  return (
    <header className="relative overflow-hidden px-6 pb-12 pt-10 md:px-12 md:pt-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--capsule-glow)_0%,_transparent_60%)] opacity-80" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex rounded-full border border-[var(--capsule-border)] bg-[var(--capsule-surface)] p-1 shadow-sm">
            {capsuleThemes.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onThemeChange(t)}
                className={`rounded-full px-3 py-1.5 text-xs capitalize transition ${
                  theme === t
                    ? "bg-[var(--capsule-accent)] text-[var(--capsule-accent-fg)]"
                    : "text-[var(--capsule-muted)] hover:text-[var(--capsule-ink)]"
                }`}
              >
                {t.replace("-", " ")}
              </button>
            ))}
          </div>
          {meta.features.requirePin && (
            <button
              type="button"
              disabled={locking}
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--capsule-border)] bg-[var(--capsule-surface)] px-4 py-2 text-xs text-[var(--capsule-muted)] transition hover:text-[var(--capsule-ink)] disabled:opacity-50"
            >
              <Lock className="h-3.5 w-3.5" />
              Lock
            </button>
          )}
        </div>

        <p className="text-xs uppercase tracking-[0.35em] text-[var(--capsule-muted)]">
          {meta.initials}
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[var(--capsule-ink)] md:text-5xl">
          {meta.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--capsule-muted)]">{meta.subtitle}</p>

        <p
          className="mt-6 font-mono text-sm tabular-nums text-[var(--capsule-accent)]"
          aria-live="polite"
        >
          {duration}
        </p>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[var(--capsule-ink-soft)]">
          {meta.welcomeNote}
        </p>
      </motion.div>
    </header>
  );
}