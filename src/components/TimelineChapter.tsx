"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AudioWaveformPlayer from "@/components/AudioWaveformPlayer";
import ChapterVideoPlayer from "@/components/ChapterVideoPlayer";
import type { Chapter } from "@/config/capsule";

interface TimelineChapterProps {
  chapter: Chapter;
  index: number;
}

export default function TimelineChapter({ chapter, index }: TimelineChapterProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const photos = chapter.photos;
  const hasMultiple = photos.length > 1;

  function prevPhoto() {
    setPhotoIndex((i) => (i === 0 ? photos.length - 1 : i - 1));
  }
  function nextPhoto() {
    setPhotoIndex((i) => (i === photos.length - 1 ? 0 : i + 1));
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-8 md:pl-10"
    >
      <span
        className="absolute left-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[var(--capsule-accent)] bg-[var(--capsule-bg)]"
        aria-hidden
      />
      <span
        className="absolute left-0 top-5 bottom-0 w-px -translate-x-1/2 bg-[var(--capsule-border)]"
        aria-hidden
      />

      <div className="rounded-3xl border border-[var(--capsule-border)] bg-[var(--capsule-surface)] p-6 shadow-[var(--capsule-shadow)] md:p-8">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="rounded-full bg-[var(--capsule-glow)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--capsule-accent)]">
            {chapter.badge}
          </span>
          <time
            dateTime={chapter.date}
            className="text-sm text-[var(--capsule-muted)]"
          >
            {new Date(chapter.date).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
        <h3 className="mt-4 font-serif text-2xl text-[var(--capsule-ink)]">
          {chapter.title}
        </h3>
        <p className="mt-3 leading-relaxed text-[var(--capsule-ink-soft)]">
          {chapter.story}
        </p>

        {photos.length > 0 && (
          <div className="relative mt-8 overflow-hidden">
            <motion.div
              drag={hasMultiple ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) nextPhoto();
                else if (info.offset.x > 50) prevPhoto();
              }}
              className="mx-auto max-w-md"
            >
              <div className="rotate-[-1.5deg] rounded-sm bg-white p-3 pb-10 shadow-lg ring-1 ring-black/5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={photos[photoIndex].url}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-100"
                  >
                    <Image
                      src={photos[photoIndex].url}
                      alt={photos[photoIndex].caption}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                  </motion.div>
                </AnimatePresence>
                <p className="mt-4 text-center font-serif text-sm text-zinc-600">
                  {photos[photoIndex].caption}
                </p>
              </div>
            </motion.div>
            {hasMultiple && (
              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevPhoto}
                  className="rounded-full border border-[var(--capsule-border)] p-2 text-[var(--capsule-muted)] hover:text-[var(--capsule-ink)]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-xs text-[var(--capsule-muted)]">
                  {photoIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={nextPhoto}
                  className="rounded-full border border-[var(--capsule-border)] p-2 text-[var(--capsule-muted)] hover:text-[var(--capsule-ink)]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {chapter.audioUrl !== undefined && (
          <AudioWaveformPlayer audioUrl={chapter.audioUrl} />
        )}

        {chapter.videoUrl && (
          <ChapterVideoPlayer
            videoUrl={chapter.videoUrl}
            title={chapter.title}
          />
        )}
      </div>
    </motion.article>
  );
}