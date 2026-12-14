# Memory Capsule

A config-driven, PIN-protected multimedia keepsake template built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

Designed as a reusable storytelling engine, `memory-capsule` turns a single typed configuration file into an interactive digital time capsule—adaptable for **baby milestones**, **travel journals**, or **anniversary archives** without modifying UI components.

🔗 **Live Demo:** https://memory-capsule-chi.vercel.app/
🔑 **Demo PIN:** `1234`

---

## Key Features

* **Server-Gated PIN Protection:** Verifies a 4-digit PIN via Next.js Server Actions (`verifyPin` / `lockCapsule`) against an environment variable (`CAPSULE_PIN`) and issues an `httpOnly` session cookie.
* **Single-File Config Architecture (`src/config/capsule.ts`):** All metadata, feature toggles, theme presets, timeline chapters, letters, and guestbook entries live in one strictly typed schema.
* **Dynamic Theme Engine:** Instant runtime switching across three curated palettes (`warm-cream`, `editorial-sand`, and `midnight-gold`).
* **Rich Multimedia Timeline:**
  * Swipeable Polaroid photo carousels with captions
  * Inline custom audio waveform player for voice notes and ambient clips
  * Inline video playback support
  * Live ticking duration/age counter calculated from `meta.startDate`
* **Interactive Wax-Sealed Letters:** Tap-to-unfold envelope animations powered by `motion/react`.
* **Family & Friends Guestbook:** Visitors can compose blessings in-browser and copy or share them directly via WhatsApp.

---

## Architecture Overview

```text
src/
├── app/
│   ├── actions/auth.ts       # Server Actions for PIN verification & httpOnly cookie management
│   ├── layout.tsx            # Root layout & typography configuration
│   └── page.tsx              # Suspense-wrapped server entry checking capsule_unlocked cookie
├── components/
│   ├── PinGate.tsx           # 4-digit keypad gate with shake feedback
│   ├── HeroHeader.tsx        # Live duration counter, theme switcher & lock trigger
│   ├── HighlightsStrip.tsx   # Horizontal milestone/stat badges
│   ├── TimelineChapter.tsx   # Scroll-animated cards (Polaroid carousel, audio, video)
│   ├── EnvelopeLetters.tsx   # Interactive unfolding letters
│   ├── GuestbookSection.tsx  # Blessing wall + local composer + WhatsApp share
│   └── MemoryCapsule.tsx     # Main layout orchestrator
└── config/
    └── capsule.ts            # Single source of truth (meta, themes, chapters, letters, flags)