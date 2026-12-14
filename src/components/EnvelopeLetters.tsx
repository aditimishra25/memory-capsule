"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail } from "lucide-react";
import type { Letter } from "@/config/capsule";

interface EnvelopeLettersProps {
  letters: Letter[];
}

function EnvelopeCard({
  letter,
  open,
  onToggle,
}: {
  letter: Letter;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="perspective-[1200px]">
      <button
        type="button"
        onClick={onToggle}
        className="group w-full text-left"
        aria-expanded={open}
      >
        <motion.div
          layout
          className="relative min-h-[11rem] rounded-2xl border border-[var(--capsule-border)] bg-[var(--capsule-surface)] shadow-[var(--capsule-shadow)]"
        >
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.div
                key="sealed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, rotateX: -12 }}
                className="flex flex-col items-center justify-center px-6 py-10"
              >
                <motion.div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--capsule-accent)]/15 ring-2 ring-[var(--capsule-accent)]/40"
                  whileHover={{ scale: 1.05 }}
                >
                  <Mail className="h-6 w-6 text-[var(--capsule-accent)]" />
                </motion.div>
                <p className="font-serif text-lg text-[var(--capsule-ink)]">
                  {letter.from} → {letter.to}
                </p>
                <p className="mt-2 text-xs text-[var(--capsule-muted)]">
                  {letter.unlockLabel}
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[var(--capsule-muted)] group-hover:text-[var(--capsule-accent)]">
                  Tap to unfold
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ opacity: 0, y: 16, rotateX: 8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="px-6 py-8"
              >
                <p className="text-xs uppercase tracking-wider text-[var(--capsule-muted)]">
                  From {letter.from} · To {letter.to}
                </p>
                <p className="mt-4 whitespace-pre-wrap font-serif text-base leading-relaxed text-[var(--capsule-ink-soft)]">
                  {letter.body}
                </p>
                <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-[var(--capsule-muted)]">
                  Tap to fold
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          {!open && (
            <p className="pointer-events-none absolute bottom-0 left-1/2 h-0 w-0 -translate-x-1/2 border-l-[140px] border-r-[140px] border-t-[70px] border-l-transparent border-r-transparent border-t-[var(--capsule-border)] opacity-60" />
          )}
        </motion.div>
      </button>
    </div>
  );
}

export default function EnvelopeLetters({ letters }: EnvelopeLettersProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="px-6 py-12 md:px-12" aria-label="Letters">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-2 font-serif text-2xl text-[var(--capsule-ink)]">Letters</h2>
        <p className="mb-8 text-sm text-[var(--capsule-muted)]">
          Sealed with love — open when your heart asks.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {letters.map((letter) => (
            <EnvelopeCard
              key={letter.id}
              letter={letter}
              open={openId === letter.id}
              onToggle={() =>
                setOpenId((id) => (id === letter.id ? null : letter.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}