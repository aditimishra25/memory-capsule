"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Copy, Share2 } from "lucide-react";
import type { GuestbookEntry } from "@/config/capsule";

interface GuestbookSectionProps {
  initialEntries: GuestbookEntry[];
  capsuleTitle: string;
}

export default function GuestbookSection({
  initialEntries,
  capsuleTitle,
}: GuestbookSectionProps) {
  const [entries, setEntries] = useState(initialEntries);
  const [author, setAuthor] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;
    const entry: GuestbookEntry = {
      id: `gb-local-${Date.now()}`,
      author: author.trim(),
      relation: relation.trim() || "Friend",
      message: message.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    setEntries((prev) => [entry, ...prev]);
    setAuthor("");
    setRelation("");
    setMessage("");
  }

  const shareText = entries
    .slice(0, 5)
    .map(
      (e) =>
        `— ${e.author} (${e.relation}): "${e.message}"`,
    )
    .join("\n");
  const fullShare = `${capsuleTitle} — Family Blessings\n\n${shareText}`;

  async function copyShare() {
    try {
      await navigator.clipboard.writeText(fullShare);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  function shareWhatsApp() {
    const url = `https://wa.me/?text=${encodeURIComponent(fullShare)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="px-6 py-12 md:px-12" aria-label="Guestbook">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl text-[var(--capsule-ink)]">Guestbook</h2>
            <p className="mt-1 text-sm text-[var(--capsule-muted)]">
              Blessings from those who love you
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copyShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--capsule-border)] px-4 py-2 text-xs text-[var(--capsule-muted)] hover:text-[var(--capsule-ink)]"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={shareWhatsApp}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--capsule-accent)] px-4 py-2 text-xs text-[var(--capsule-accent-fg)]"
            >
              <Share2 className="h-3.5 w-3.5" />
              Share via WhatsApp
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mb-10 rounded-2xl border border-[var(--capsule-border)] bg-[var(--capsule-surface)] p-6 shadow-[var(--capsule-shadow)]"
        >
          <h3 className="mb-4 text-sm font-medium text-[var(--capsule-ink)]">
            Write a Blessing
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs text-[var(--capsule-muted)]">
              Your name
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--capsule-border)] bg-[var(--capsule-bg)] px-3 py-2 text-sm text-[var(--capsule-ink)] outline-none focus:ring-2 focus:ring-[var(--capsule-accent)]/30"
                required
              />
            </label>
            <label className="block text-xs text-[var(--capsule-muted)]">
              Relation
              <input
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--capsule-border)] bg-[var(--capsule-bg)] px-3 py-2 text-sm text-[var(--capsule-ink)] outline-none focus:ring-2 focus:ring-[var(--capsule-accent)]/30"
                placeholder="Aunt, friend, neighbor…"
              />
            </label>
          </div>
          <label className="mt-4 block text-xs text-[var(--capsule-muted)]">
            Message
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="mt-1 w-full resize-none rounded-xl border border-[var(--capsule-border)] bg-[var(--capsule-bg)] px-3 py-2 text-sm text-[var(--capsule-ink)] outline-none focus:ring-2 focus:ring-[var(--capsule-accent)]/30"
              required
            />
          </label>
          <button
            type="submit"
            className="mt-4 rounded-full bg-[var(--capsule-accent)] px-6 py-2.5 text-sm text-[var(--capsule-accent-fg)] transition active:scale-[0.98]"
          >
            Add blessing
          </button>
        </form>

        <ul className="space-y-4">
          {entries.map((entry, i) => (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="rounded-2xl border border-[var(--capsule-border)] bg-[var(--capsule-surface)] px-5 py-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium text-[var(--capsule-ink)]">{entry.author}</p>
                <p className="text-xs text-[var(--capsule-muted)]">{entry.relation}</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--capsule-ink-soft)]">
                {entry.message}
              </p>
              <time
                dateTime={entry.date}
                className="mt-3 block text-xs text-[var(--capsule-muted)]"
              >
                {new Date(entry.date).toLocaleDateString()}
              </time>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}