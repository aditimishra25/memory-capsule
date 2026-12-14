export type CapsuleTheme = "warm-cream" | "editorial-sand" | "midnight-gold";

export interface CapsuleFeatures {
  requirePin: boolean;
  showStats: boolean;
  showLetters: boolean;
  showGuestbook: boolean;
}

export interface CapsuleMeta {
  title: string;
  subtitle: string;
  initials: string;
  startDate: string;
  welcomeNote: string;
  theme: CapsuleTheme;
  features: CapsuleFeatures;
}

export interface Highlight {
  label: string;
  value: string;
  icon: string;
}

export interface ChapterPhoto {
  url: string;
  caption: string;
}

export interface Chapter {
  id: string;
  badge: string;
  date: string;
  title: string;
  story: string;
  photos: ChapterPhoto[];
  audioUrl?: string;
  videoUrl?: string;
}

export interface Letter {
  id: string;
  from: string;
  to: string;
  unlockLabel: string;
  body: string;
}

export interface GuestbookEntry {
  id: string;
  author: string;
  relation: string;
  message: string;
  date: string;
}

export interface CapsuleData {
  meta: CapsuleMeta;
  highlights: Highlight[];
  chapters: Chapter[];
  letters: Letter[];
  guestbook: GuestbookEntry[];
}

export const capsuleThemes: CapsuleTheme[] = [
  "warm-cream",
  "editorial-sand",
  "midnight-gold",
];

export const capsuleData: CapsuleData = {
  meta: {
    title: "Little Chapters",
    subtitle: "Baby's First Year",
    initials: "LC",
    startDate: "2024-03-15T08:42:00.000Z",
    welcomeNote:
      "Every smile, every first, every quiet midnight hush — this capsule holds the story of your first trip around the sun. Open gently. Read often. Love always.",
    theme: "warm-cream",
    features: {
      requirePin: true,
      showStats: true,
      showLetters: true,
      showGuestbook: true,
    },
  },
  highlights: [
    { label: "Birth Weight", value: "3.2 kg", icon: "Scale" },
    { label: "First Smile", value: "6 weeks", icon: "Smile" },
    { label: "First Word", value: '"Mama"', icon: "MessageCircle" },
    { label: "First Trip", value: "Grandma's", icon: "MapPin" },
    { label: "Teeth", value: "2 pearls", icon: "Sparkles" },
    { label: "Favorite Song", value: "Twinkle", icon: "Music" },
  ],
  chapters: [
    {
      id: "ch-birth",
      badge: "Day 1",
      date: "2024-03-15",
      title: "Hello, Little One",
      story:
        "You arrived on a soft spring morning, blinking at the world with curious eyes. The room smelled like lavender and hope. We whispered your name like a prayer.",
      photos: [
        {
          url: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&h=1000&fit=crop",
          caption: "First blanket nest",
        },
        {
          url: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&h=1000&fit=crop",
          caption: "Tiny fingers, big wonder",
        },
      ],
      audioUrl: undefined,
    },
    {
      id: "ch-month-1",
      badge: "Month 1",
      date: "2024-04-15",
      title: "Learning the Rhythm",
      story:
        "Sleepless nights became our lullaby. You found your voice — not words yet, but songs of need and comfort that we learned to answer by heart.",
      photos: [
        {
          url: "https://images.unsplash.com/photo-1604580864964-0470af5f47a1?w=800&h=1000&fit=crop",
          caption: "One month of wonder",
        },
      ],
    },
    {
      id: "ch-month-3",
      badge: "Month 3",
      date: "2024-06-15",
      title: "The First Real Smile",
      story:
        "It wasn't gas — we promise. That grin melted every worry. You reached for our faces like we were the whole sky.",
      photos: [
        {
          url: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=800&h=1000&fit=crop",
          caption: "Smiles that stop time",
        },
        {
          url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=1000&fit=crop",
          caption: "Tummy time champion",
        },
      ],
      audioUrl: "/audio/demo-lullaby.mp3",
    },
    {
      id: "ch-month-6",
      badge: "Month 6",
      date: "2024-09-15",
      title: "Halfway to One",
      story:
        "Sitting up, sampling the universe one toy at a time. You laughed at the dog, clapped at your own jokes, and tried solid food with heroic skepticism.",
      photos: [
        {
          url: "https://images.unsplash.com/photo-1522771930-7882d754b122?w=800&h=1000&fit=crop",
          caption: "Six months of joy",
        },
      ],
      videoUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    {
      id: "ch-month-12",
      badge: "Month 12",
      date: "2025-03-15",
      title: "One Candle, Infinite Light",
      story:
        "You walked into your first birthday with wobbly confidence and a crown of crumbs. We sang off-key and meant every note. Year one: complete. The story continues.",
      photos: [
        {
          url: "https://images.unsplash.com/photo-1530103043960-ef387eb12f2d?w=800&h=1000&fit=crop",
          caption: "Birthday glow",
        },
        {
          url: "https://images.unsplash.com/photo-1519689373023-dd07c752fd43?w=800&h=1000&fit=crop",
          caption: "Cake committee approves",
        },
      ],
    },
  ],
  letters: [
    {
      id: "letter-mama",
      from: "Mama",
      to: "Little One",
      unlockLabel: "Open on a rainy day",
      body:
        "Before you were born, I dreamed of your laugh. Now it is the sound that rewrites every hard day. You are braver than you know, softer than the world deserves, and loved beyond measure.",
    },
    {
      id: "letter-papa",
      from: "Papa",
      to: "Little One",
      unlockLabel: "Open before your first day of school",
      body:
        "I will teach you to ride a bike, to say sorry, to stand up for kindness. But you are already teaching me — patience, wonder, and how to notice light in small places.",
    },
    {
      id: "letter-grandma",
      from: "Grandma",
      to: "Our Sunshine",
      unlockLabel: "Open when you need a hug",
      body:
        "My arms remember holding your parent. Now they remember you. Come to my kitchen anytime; the cookies and stories are always warm.",
    },
  ],
  guestbook: [
    {
      id: "gb-1",
      author: "Aunt Priya",
      relation: "Aunt",
      message:
        "May your curiosity never shrink and your kindness never tire. So proud to know you already.",
      date: "2024-04-02",
    },
    {
      id: "gb-2",
      author: "Uncle James",
      relation: "Uncle",
      message:
        "Future camping buddy reporting for duty. The stars are waiting for our first trip.",
      date: "2024-07-18",
    },
    {
      id: "gb-3",
      author: "Nina & Leo",
      relation: "Godparents",
      message:
        "We promise board games, bad jokes, and backup hugs whenever you need them.",
      date: "2025-01-10",
    },
  ],
};