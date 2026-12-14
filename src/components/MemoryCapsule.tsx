"use client";

import { useState } from "react";
import HeroHeader from "@/components/HeroHeader";
import HighlightsStrip from "@/components/HighlightsStrip";
import TimelineChapter from "@/components/TimelineChapter";
import EnvelopeLetters from "@/components/EnvelopeLetters";
import GuestbookSection from "@/components/GuestbookSection";
import type { CapsuleData, CapsuleTheme } from "@/config/capsule";

interface MemoryCapsuleProps {
  data: CapsuleData;
}

export default function MemoryCapsule({ data }: MemoryCapsuleProps) {
  const [theme, setTheme] = useState<CapsuleTheme>(data.meta.theme);

  return (
    <div className={`capsule-theme ${theme} min-h-screen bg-[var(--capsule-bg)] text-[var(--capsule-ink)]`}>
      <HeroHeader meta={data.meta} theme={theme} onThemeChange={setTheme} />

      {data.meta.features.showStats && (
        <HighlightsStrip highlights={data.highlights} />
      )}

      <section className="px-6 pb-16 md:px-12" aria-label="Timeline">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 font-serif text-2xl text-[var(--capsule-ink)]">
            Chapters
          </h2>
          <div className="space-y-12 border-l border-transparent">
            {data.chapters.map((chapter, index) => (
              <TimelineChapter key={chapter.id} chapter={chapter} index={index} />
            ))}
          </div>
        </div>
      </section>

      {data.meta.features.showLetters && (
        <EnvelopeLetters letters={data.letters} />
      )}

      {data.meta.features.showGuestbook && (
        <GuestbookSection
          initialEntries={data.guestbook}
          capsuleTitle={`${data.meta.title} — ${data.meta.subtitle}`}
        />
      )}

      <footer className="border-t border-[var(--capsule-border)] px-6 py-10 text-center text-xs text-[var(--capsule-muted)]">
        A config-driven Memory Capsule — swap `capsule.ts` for another story.
      </footer>
    </div>
  );
}