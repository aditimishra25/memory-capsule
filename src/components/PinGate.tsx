"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Lock, Delete } from "lucide-react";
import { verifyPin } from "@/app/actions/auth";
import type { CapsuleMeta } from "@/config/capsule";

interface PinGateProps {
  meta: Pick<CapsuleMeta, "title" | "subtitle" | "initials">;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"] as const;

export default function PinGate({ meta }: PinGateProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleKey(key: string) {
    if (pending) return;
    setError(false);
    if (key === "del") {
      setPin((p) => p.slice(0, -1));
      return;
    }
    if (!key || pin.length >= 4) return;
    const next = pin + key;
    setPin(next);
    if (next.length === 4) {
      startTransition(async () => {
        const result = await verifyPin(next);
        if (!result.success) {
          setError(true);
          setPin("");
        } else {
          router.refresh();
        }
      });
    }
  }

  return (
    <div className="capsule-theme warm-cream flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <motion.div
        className="w-full max-w-sm text-center"
        animate={error ? { x: [0, -12, 12, -8, 8, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--capsule-border)] bg-[var(--capsule-surface)] shadow-[var(--capsule-shadow)]">
          <span className="font-serif text-2xl tracking-widest text-[var(--capsule-accent)]">
            {meta.initials}
          </span>
        </div>
        <div className="mb-2 flex items-center justify-center gap-2 text-[var(--capsule-muted)]">
          <Lock className="h-4 w-4" aria-hidden />
          <span className="text-xs uppercase tracking-[0.25em]">Memory Capsule</span>
        </div>
        <h1 className="font-serif text-3xl text-[var(--capsule-ink)]">{meta.title}</h1>
        <p className="mt-1 text-sm text-[var(--capsule-muted)]">{meta.subtitle}</p>

        <div className="mt-10 flex justify-center gap-3" aria-label="PIN entry">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`h-3 w-3 rounded-full border border-[var(--capsule-border)] transition-colors ${
                pin.length > i
                  ? "bg-[var(--capsule-accent)]"
                  : "bg-transparent"
              }`}
            />
          ))}
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3">
          {KEYS.map((key, idx) => {
            if (key === "") {
              return <motion.div key={`empty-${idx}`} />;
            }
            const isDel = key === "del";
            return (
              <button
                key={key + String(idx)}
                type="button"
                disabled={pending}
                onClick={() => handleKey(key)}
                className="flex h-14 items-center justify-center rounded-2xl border border-[var(--capsule-border)] bg-[var(--capsule-surface)] text-lg font-medium text-[var(--capsule-ink)] transition hover:bg-[var(--capsule-surface-hover)] active:scale-95 disabled:opacity-50"
              >
                {isDel ? <Delete className="h-5 w-5" /> : key}
              </button>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[var(--capsule-muted)]">
          Demo PIN: <span className="font-mono text-[var(--capsule-ink)]">1234</span>
        </p>
      </motion.div>
    </div>
  );
}