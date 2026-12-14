"use client";

import { motion } from "motion/react";
import { getHighlightIcon } from "@/lib/icons";
import type { Highlight } from "@/config/capsule";

interface HighlightsStripProps {
  highlights: Highlight[];
}

export default function HighlightsStrip({ highlights }: HighlightsStripProps) {
  return (
    <section className="px-6 pb-10 md:px-12" aria-label="Milestone highlights">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 font-serif text-xl text-[var(--capsule-ink)]">Firsts & figures</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {highlights.map((item, i) => {
            const Icon = getHighlightIcon(item.icon);
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
                className="min-w-[9.5rem] shrink-0 rounded-2xl border border-[var(--capsule-border)] bg-[var(--capsule-surface)] px-4 py-4 shadow-[var(--capsule-shadow)]"
              >
                <Icon
                  className="mb-3 h-5 w-5 text-[var(--capsule-accent)]"
                  aria-hidden
                />
                <p className="text-xs uppercase tracking-wider text-[var(--capsule-muted)]">
                  {item.label}
                </p>
                <p className="mt-1 font-serif text-lg text-[var(--capsule-ink)]">
                  {item.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}