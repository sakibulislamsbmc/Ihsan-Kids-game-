export interface MelodyNote {
  /** Frequency in Hz (0 = rest) */
  f: number;
  /** Duration in milliseconds */
  d: number;
}

export interface RhymeLine {
  text: string;
  /** Optional simple Web Audio melody phrase played while this line is highlighted */
  notes: MelodyNote[];
}

export interface RhymeItem {
  id: string;
  lang: 'bn' | 'en';
  title: string;
  subtitle: string;
  stageGradient: string;
  accentClass: string;
  /** Primary & companion 3D visuals shown dancing on the rhyme stage */
  heroItemId?: string;
  heroVisualKey?: string;
  companionItemId?: string;
  companionVisualKey?: string;
  /** Extra twinkling visual mode */
  mood: 'night' | 'sunny' | 'garden' | 'playful';
  lines: RhymeLine[];
}

// Note frequency helpers (C major / joyful nursery range)
const C4 = 261.63;
const D4 = 293.66;
const E4 = 329.63;
const F4 = 349.23;
const G4 = 392.0;
const A4 = 440.0;
const B4 = 493.88;
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const F5 = 698.46;
const G5 = 783.99;

export const RHYMES: RhymeItem[] = [
  // ============ বাংলা ছড়া (5 Traditional Bangla Rhymes) ============
  {
    id: 'bn_chand_mama',
    lang: 'bn',
    title: 'আয় আয় চাঁদ মামা',
    subtitle: 'মজার চাঁদের ছড়া',
    stageGradient: 'from-indigo-900 via-sky-800 to-violet-900',
    accentClass: 'toy-btn-amber',
    heroItemId: 'crescent',
    companionItemId: 'star',
    mood: 'night',
    lines: [
      {
        text: 'আয় আয় চাঁদ মামা টিপ দিয়ে যা,',
        notes: [
          {f: C5, d: 340}, {f: C5, d: 340}, {f: D5, d: 340}, {f: E5, d: 420},
          {f: D5, d: 300}, {f: C5, d: 420},
        ],
      },
      {
        text: 'চাঁদের কপালে চাঁদ টিপ দিয়ে যা।',
        notes: [
          {f: E5, d: 340}, {f: E5, d: 340}, {f: G5, d: 360}, {f: E5, d: 340},
          {f: D5, d: 320}, {f: C5, d: 480},
        ],
      },
      {
        text: 'ধান ভানলে কুঁড়ো দেবো,',
        notes: [
          {f: G4, d: 320}, {f: A4, d: 320}, {f: C5, d: 340}, {f: D5, d: 360},
          {f: C5, d: 460},
        ],
      },
      {
        text: 'মাছ কাটলে মুড়ো দেবো।',
        notes: [
          {f: G4, d: 320}, {f: A4, d: 320}, {f: C5, d: 340}, {f: E5, d: 360},
          {f: D5, d: 460},
        ],
      },
      {
        text: 'কালো গাইয়ের দুধ দেবো,',
        notes: [
          {f: E5, d: 320}, {f: D5, d: 320}, {f: C5, d: 320}, {f: A4, d: 340},
          {f: G4, d: 460},
        ],
      },
      {
        text: 'দুধ খাবার বাটি দেবো।',
        notes: [
          {f: A4, d: 300}, {f: C5, d: 300}, {f: D5, d: 300}, {f: E5, d: 340},
          {f: C5, d: 520},
        ],
      },
    ],
  },
  {
    id: 'bn_hattimatim',
    lang: 'bn',
    title: 'হাট্টিমাটিম টিম',
    subtitle: 'হাসির খেলার ছড়া',
    stageGradient: 'from-amber-400 via-orange-400 to-rose-400',
    accentClass: 'toy-btn-orange',
    heroItemId: 'duck',
    companionVisualKey: 'egg',
    mood: 'playful',
    lines: [
      {
        text: 'হাট্টিমাটিম টিম,',
        notes: [
          {f: C5, d: 280}, {f: C5, d: 280}, {f: D5, d: 280}, {f: E5, d: 320},
          {f: G5, d: 480},
        ],
      },
      {
        text: 'তারা মাঠে পাড়ে ডিম!',
        notes: [
          {f: E5, d: 280}, {f: D5, d: 280}, {f: C5, d: 280}, {f: D5, d: 280},
          {f: E5, d: 320}, {f: C5, d: 460},
        ],
      },
      {
        text: 'তাদের খাড়া দুটো শিং,',
        notes: [
          {f: G4, d: 280}, {f: A4, d: 280}, {f: C5, d: 300}, {f: D5, d: 300},
          {f: E5, d: 440},
        ],
      },
      {
        text: 'তারা হাট্টিমাটিম টিম!',
        notes: [
          {f: E5, d: 280}, {f: G5, d: 300}, {f: E5, d: 280}, {f: D5, d: 280},
          {f: C5, d: 520},
        ],
      },
    ],
  },
  {
    id: 'bn_ata_gache',
    lang: 'bn',
    title: 'আতা গাছে তোতা পাখি',
    subtitle: 'মিষ্টি পাখির ছড়া',
    stageGradient: 'from-emerald-500 via-teal-400 to-sky-400',
    accentClass: 'toy-btn-green',
    heroItemId: 'bird',
    companionVisualKey: 'pomegranate',
    mood: 'garden',
    lines: [
      {
        text: 'আতা গাছে তোতা পাখি,',
        notes: [
          {f: C5, d: 290}, {f: D5, d: 290}, {f: E5, d: 300}, {f: E5, d: 280},
          {f: D5, d: 280}, {f: C5, d: 420},
        ],
      },
      {
        text: 'ডালিম গাছে মৌ।',
        notes: [
          {f: D5, d: 300}, {f: E5, d: 300}, {f: G5, d: 360}, {f: E5, d: 460},
        ],
      },
      {
        text: 'এত ডাকি তবু কথা,',
        notes: [
          {f: E5, d: 280}, {f: D5, d: 280}, {f: C5, d: 280}, {f: A4, d: 300},
          {f: C5, d: 300}, {f: D5, d: 380},
        ],
      },
      {
        text: 'কও না কেন বৌ?',
        notes: [
          {f: E5, d: 300}, {f: D5, d: 300}, {f: C5, d: 340}, {f: G4, d: 280},
          {f: C5, d: 520},
        ],
      },
    ],
  },
  {
    id: 'bn_chand_utheche',
    lang: 'bn',
    title: 'চাঁদ উঠেছে ফুল ফুটেছে',
    subtitle: 'রাতের ফুলের ছড়া',
    stageGradient: 'from-sky-600 via-indigo-600 to-purple-700',
    accentClass: 'toy-btn-violet',
    heroItemId: 'crescent',
    companionItemId: 'shapla',
    mood: 'night',
    lines: [
      {
        text: 'চাঁদ উঠেছে ফুল ফুটেছে,',
        notes: [
          {f: G4, d: 300}, {f: C5, d: 300}, {f: D5, d: 300}, {f: E5, d: 320},
          {f: D5, d: 280}, {f: C5, d: 420},
        ],
      },
      {
        text: 'কদম তলায় কে?',
        notes: [
          {f: E5, d: 300}, {f: G5, d: 300}, {f: E5, d: 320}, {f: D5, d: 460},
        ],
      },
      {
        text: 'হাতি নাচছে ঘোড়া নাচছে,',
        notes: [
          {f: C5, d: 280}, {f: D5, d: 280}, {f: E5, d: 280}, {f: F5, d: 280},
          {f: E5, d: 280}, {f: D5, d: 380},
        ],
      },
      {
        text: 'সোনামণির বে!',
        notes: [
          {f: C5, d: 300}, {f: D5, d: 300}, {f: E5, d: 320}, {f: C5, d: 540},
        ],
      },
    ],
  },
  {
    id: 'bn_bak_bakum',
    lang: 'bn',
    title: 'বাক বাকুম পায়রা',
    subtitle: 'মিষ্টি পায়রার ছড়া',
    stageGradient: 'from-sky-400 via-cyan-400 to-emerald-400',
    accentClass: 'toy-btn-sky',
    heroItemId: 'doel',
    companionItemId: 'tupi',
    mood: 'sunny',
    lines: [
      {
        text: 'বাক বাকুম পায়রা,',
        notes: [
          {f: C5, d: 280}, {f: E5, d: 280}, {f: G5, d: 300}, {f: E5, d: 280},
          {f: D5, d: 420},
        ],
      },
      {
        text: 'মাথায় দিয়ে টায়রা।',
        notes: [
          {f: D5, d: 280}, {f: F5, d: 280}, {f: E5, d: 300}, {f: D5, d: 280},
          {f: C5, d: 420},
        ],
      },
      {
        text: 'বউ সাজবে কাল কি,',
        notes: [
          {f: G4, d: 280}, {f: C5, d: 280}, {f: D5, d: 300}, {f: E5, d: 300},
          {f: D5, d: 420},
        ],
      },
      {
        text: 'চড়বে সোনার পালকি!',
        notes: [
          {f: E5, d: 280}, {f: D5, d: 280}, {f: C5, d: 300}, {f: G4, d: 260},
          {f: C5, d: 520},
        ],
      },
    ],
  },

  // ============ English Rhymes (5 Classic Toddler Nursery Rhymes) ============
  {
    id: 'en_twinkle',
    lang: 'en',
    title: 'Twinkle Twinkle Little Star',
    subtitle: 'রাতের ঝিকিমিকি তারা',
    stageGradient: 'from-slate-900 via-indigo-900 to-sky-900',
    accentClass: 'toy-btn-amber',
    heroItemId: 'star',
    companionItemId: 'crescent',
    mood: 'night',
    lines: [
      {
        text: 'Twinkle, twinkle, little star,',
        notes: [
          {f: C4, d: 320}, {f: C4, d: 320}, {f: G4, d: 320}, {f: G4, d: 320},
          {f: A4, d: 320}, {f: A4, d: 320}, {f: G4, d: 560},
        ],
      },
      {
        text: 'How I wonder what you are!',
        notes: [
          {f: F4, d: 320}, {f: F4, d: 320}, {f: E4, d: 320}, {f: E4, d: 320},
          {f: D4, d: 320}, {f: D4, d: 320}, {f: C4, d: 560},
        ],
      },
      {
        text: 'Up above the world so high,',
        notes: [
          {f: G4, d: 320}, {f: G4, d: 320}, {f: F4, d: 320}, {f: F4, d: 320},
          {f: E4, d: 320}, {f: E4, d: 320}, {f: D4, d: 560},
        ],
      },
      {
        text: 'Like a diamond in the sky.',
        notes: [
          {f: G4, d: 320}, {f: G4, d: 320}, {f: F4, d: 320}, {f: F4, d: 320},
          {f: E4, d: 320}, {f: E4, d: 320}, {f: D4, d: 560},
        ],
      },
      {
        text: 'Twinkle, twinkle, little star,',
        notes: [
          {f: C4, d: 320}, {f: C4, d: 320}, {f: G4, d: 320}, {f: G4, d: 320},
          {f: A4, d: 320}, {f: A4, d: 320}, {f: G4, d: 560},
        ],
      },
      {
        text: 'How I wonder what you are!',
        notes: [
          {f: F4, d: 320}, {f: F4, d: 320}, {f: E4, d: 320}, {f: E4, d: 320},
          {f: D4, d: 320}, {f: D4, d: 320}, {f: C4, d: 640},
        ],
      },
    ],
  },
  {
    id: 'en_baa_baa',
    lang: 'en',
    title: 'Baa Baa Black Sheep',
    subtitle: 'কিউট ভেড়ার ছড়া',
    stageGradient: 'from-emerald-400 via-teal-400 to-lime-400',
    accentClass: 'toy-btn-emerald',
    heroVisualKey: 'sheep',
    companionVisualKey: 'basket',
    mood: 'garden',
    lines: [
      {
        text: 'Baa, baa, black sheep, have you any wool?',
        notes: [
          {f: C4, d: 320}, {f: C4, d: 320}, {f: G4, d: 320}, {f: G4, d: 320},
          {f: A4, d: 220}, {f: B4, d: 220}, {f: C5, d: 220}, {f: A4, d: 240}, {f: G4, d: 520},
        ],
      },
      {
        text: 'Yes sir, yes sir, three bags full!',
        notes: [
          {f: F4, d: 320}, {f: F4, d: 320}, {f: E4, d: 320}, {f: E4, d: 320},
          {f: D4, d: 320}, {f: D4, d: 320}, {f: C4, d: 560},
        ],
      },
      {
        text: 'One for the master, and one for the dame,',
        notes: [
          {f: G4, d: 290}, {f: G4, d: 240}, {f: G4, d: 240}, {f: F4, d: 290}, {f: F4, d: 290},
          {f: E4, d: 290}, {f: E4, d: 240}, {f: E4, d: 240}, {f: D4, d: 520},
        ],
      },
      {
        text: 'And one for the little boy who lives down the lane.',
        notes: [
          {f: G4, d: 280}, {f: G4, d: 220}, {f: G4, d: 220}, {f: F4, d: 260}, {f: F4, d: 260},
          {f: E4, d: 260}, {f: E4, d: 220}, {f: D4, d: 240}, {f: C4, d: 600},
        ],
      },
    ],
  },
  {
    id: 'en_johny',
    lang: 'en',
    title: 'Johny Johny Yes Papa',
    subtitle: 'মজার খেলার ছড়া',
    stageGradient: 'from-rose-400 via-pink-400 to-amber-300',
    accentClass: 'toy-btn-pink',
    heroVisualKey: 'smile',
    companionItemId: 'apple',
    mood: 'playful',
    lines: [
      {
        text: 'Johny, Johny! Yes, Papa.',
        notes: [
          {f: C5, d: 260}, {f: C5, d: 260}, {f: D5, d: 280}, {f: E5, d: 340},
          {f: D5, d: 260}, {f: C5, d: 420},
        ],
      },
      {
        text: 'Eating sugar? No, Papa.',
        notes: [
          {f: C5, d: 260}, {f: C5, d: 260}, {f: D5, d: 280}, {f: E5, d: 340},
          {f: D5, d: 260}, {f: C5, d: 420},
        ],
      },
      {
        text: 'Telling lies? No, Papa.',
        notes: [
          {f: E5, d: 260}, {f: E5, d: 260}, {f: F5, d: 280}, {f: G5, d: 340},
          {f: E5, d: 260}, {f: D5, d: 420},
        ],
      },
      {
        text: 'Open your mouth! Ha, ha, ha!',
        notes: [
          {f: G5, d: 260}, {f: F5, d: 240}, {f: E5, d: 260}, {f: D5, d: 280},
          {f: C5, d: 240}, {f: E5, d: 240}, {f: G5, d: 520},
        ],
      },
    ],
  },
  {
    id: 'en_humpty',
    lang: 'en',
    title: 'Humpty Dumpty',
    subtitle: 'মজার ডিমের ছড়া',
    stageGradient: 'from-sky-400 via-blue-400 to-indigo-400',
    accentClass: 'toy-btn-sky',
    heroVisualKey: 'egg',
    companionVisualKey: 'house',
    mood: 'sunny',
    lines: [
      {
        text: 'Humpty Dumpty sat on a wall,',
        notes: [
          {f: E5, d: 260}, {f: C5, d: 260}, {f: E5, d: 260}, {f: C5, d: 260},
          {f: D5, d: 240}, {f: E5, d: 240}, {f: D5, d: 440},
        ],
      },
      {
        text: 'Humpty Dumpty had a great fall.',
        notes: [
          {f: F5, d: 260}, {f: D5, d: 260}, {f: F5, d: 260}, {f: D5, d: 260},
          {f: E5, d: 240}, {f: D5, d: 240}, {f: C5, d: 460},
        ],
      },
      {
        text: "All the king's horses and all the king's men,",
        notes: [
          {f: G5, d: 240}, {f: G5, d: 240}, {f: E5, d: 240}, {f: C5, d: 240},
          {f: D5, d: 240}, {f: D5, d: 240}, {f: E5, d: 240}, {f: C5, d: 380},
        ],
      },
      {
        text: "Couldn't put Humpty together again!",
        notes: [
          {f: A4, d: 240}, {f: A4, d: 240}, {f: B4, d: 240}, {f: C5, d: 260},
          {f: D5, d: 260}, {f: G4, d: 260}, {f: C5, d: 560},
        ],
      },
    ],
  },
  {
    id: 'en_wheels_bus',
    lang: 'en',
    title: 'Wheels on the Bus',
    subtitle: 'ঘুরন্ত বাসের ছড়া',
    stageGradient: 'from-amber-400 via-yellow-400 to-sky-400',
    accentClass: 'toy-btn-orange',
    heroItemId: 'car',
    companionVisualKey: 'wheel',
    mood: 'playful',
    lines: [
      {
        text: 'The wheels on the bus go round and round,',
        notes: [
          {f: C4, d: 260}, {f: F4, d: 260}, {f: F4, d: 200}, {f: F4, d: 200},
          {f: F4, d: 260}, {f: A4, d: 260}, {f: C5, d: 260}, {f: A4, d: 260}, {f: F4, d: 440},
        ],
      },
      {
        text: 'Round and round, round and round.',
        notes: [
          {f: G4, d: 260}, {f: E4, d: 260}, {f: C4, d: 380},
          {f: A4, d: 260}, {f: F4, d: 260}, {f: C4, d: 380},
        ],
      },
      {
        text: 'The wheels on the bus go round and round,',
        notes: [
          {f: C4, d: 260}, {f: F4, d: 260}, {f: F4, d: 200}, {f: F4, d: 200},
          {f: F4, d: 260}, {f: A4, d: 260}, {f: C5, d: 260}, {f: A4, d: 260}, {f: F4, d: 420},
        ],
      },
      {
        text: 'All through the town!',
        notes: [
          {f: G4, d: 300}, {f: E4, d: 280}, {f: C4, d: 320}, {f: F4, d: 560},
        ],
      },
    ],
  },
];
