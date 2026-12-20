export type CategoryId = 'all' | 'animal' | 'flower' | 'tree' | 'other' | 'bangladesh' | 'islamic';

export type SoundKey =
  | 'cat'
  | 'cow'
  | 'elephant'
  | 'lion'
  | 'tiger'
  | 'dog'
  | 'duck'
  | 'frog'
  | 'bird'
  | 'doel'
  | 'fish'
  | 'rickshaw'
  | 'car'
  | 'star'
  | 'bd_chime'
  | 'islamic_chime'
  | 'pop';

export interface QuizItem {
  id: string;
  nameBn: string;
  nameEn: string;
  category: Exclude<CategoryId, 'all'>;
  soundKey: SoundKey;
  soundLabelBn: string;
  hasSpecialSound?: boolean;
  /** Exact generated 3D clay toy render path if available */
  imageUrl?: string;
  tileBg: string;
  praiseBn: string;
  /** Short fun fact for kids/parents shown in Learn & Solved states */
  factBn?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  labelBn: string;
  buttonClass: string;
  iconItemId: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {id: 'all', labelBn: 'সবগুলো', buttonClass: 'toy-btn-amber', iconItemId: 'star'},
  {id: 'animal', labelBn: 'প্রাণী', buttonClass: 'toy-btn-orange', iconItemId: 'cat'},
  {id: 'flower', labelBn: 'ফুল', buttonClass: 'toy-btn-rose', iconItemId: 'rose'},
  {id: 'tree', labelBn: 'গাছ', buttonClass: 'toy-btn-green', iconItemId: 'mango_tree'},
  {id: 'other', labelBn: 'ফল ও জিনিস', buttonClass: 'toy-btn-violet', iconItemId: 'mango'},
  {id: 'bangladesh', labelBn: 'বাংলাদেশ', buttonClass: 'toy-btn-emerald', iconItemId: 'bd_flag'},
  {id: 'islamic', labelBn: 'ইসলামিক', buttonClass: 'toy-btn-teal', iconItemId: 'mosque'},
];

export const QUIZ_ITEMS: QuizItem[] = [
  // ============ ANIMALS (10) ============
  {
    id: 'cat',
    nameBn: 'বিড়াল',
    nameEn: 'Cat',
    category: 'animal',
    soundKey: 'cat',
    soundLabelBn: 'মিউ মিউ',
    hasSpecialSound: true,
    imageUrl: '/src/assets/images/cat_3d_toy_1797758064989.jpg',
    tileBg: '#FFF7ED',
    praiseBn: 'দারুণ! এটা বিড়াল — মিউ মিউ!',
  },
  {
    id: 'cow',
    nameBn: 'গরু',
    nameEn: 'Cow',
    category: 'animal',
    soundKey: 'cow',
    soundLabelBn: 'হাম্বা',
    hasSpecialSound: true,
    imageUrl: '/src/assets/images/cow_3d_toy_1797758069184.jpg',
    tileBg: '#F0FDF4',
    praiseBn: 'সাবাশ! এটা গরু — হাম্বা!',
  },
  {
    id: 'elephant',
    nameBn: 'হাতি',
    nameEn: 'Elephant',
    category: 'animal',
    soundKey: 'elephant',
    soundLabelBn: 'পোঁওও!',
    hasSpecialSound: true,
    imageUrl: '/src/assets/images/elephant_3d_toy_1797758067827.jpg',
    tileBg: '#EFF6FF',
    praiseBn: 'বাহ্! এটা বড় হাতি!',
  },
  {
    id: 'lion',
    nameBn: 'সিংহ',
    nameEn: 'Lion',
    category: 'animal',
    soundKey: 'lion',
    soundLabelBn: 'হালুম!',
    hasSpecialSound: true,
    imageUrl: '/src/assets/images/lion_3d_toy_1797758067380.jpg',
    tileBg: '#FEFCE8',
    praiseBn: 'অসাধারণ! এটা সিংহ — হালুম!',
  },
  {
    id: 'tiger',
    nameBn: 'বাঘ',
    nameEn: 'Tiger',
    category: 'animal',
    soundKey: 'tiger',
    soundLabelBn: 'হালুম হালুম!',
    hasSpecialSound: true,
    tileBg: '#FFF7ED',
    praiseBn: 'সাবাশ! রয়েল বেঙ্গল টাইগার!',
    factBn: 'বাংলাদেশের জাতীয় পশু',
  },
  {
    id: 'dog',
    nameBn: 'কুকুর',
    nameEn: 'Dog',
    category: 'animal',
    soundKey: 'dog',
    soundLabelBn: 'ভৌ ভৌ',
    hasSpecialSound: true,
    tileBg: '#FFF7ED',
    praiseBn: 'খুব ভালো! এটা কুকুর — ভৌ ভৌ!',
  },
  {
    id: 'duck',
    nameBn: 'হাঁস',
    nameEn: 'Duck',
    category: 'animal',
    soundKey: 'duck',
    soundLabelBn: 'প্যাঁক প্যাঁক',
    hasSpecialSound: true,
    tileBg: '#FEFCE8',
    praiseBn: 'সাবাশ! এটা হাঁস — প্যাঁক প্যাঁক!',
  },
  {
    id: 'frog',
    nameBn: 'ব্যাঙ',
    nameEn: 'Frog',
    category: 'animal',
    soundKey: 'frog',
    soundLabelBn: 'ঘ্যাঙর ঘ্যাঙ',
    hasSpecialSound: true,
    tileBg: '#ECFDF5',
    praiseBn: 'বাহ্! লাফানো ব্যাঙ!',
  },
  {
    id: 'bird',
    nameBn: 'পাখি',
    nameEn: 'Bird',
    category: 'animal',
    soundKey: 'bird',
    soundLabelBn: 'কিচিরমিচির',
    hasSpecialSound: true,
    tileBg: '#F0F9FF',
    praiseBn: 'দারুণ! মিষ্টি পাখি!',
  },
  {
    id: 'fish',
    nameBn: 'মাছ',
    nameEn: 'Fish',
    category: 'animal',
    soundKey: 'fish',
    soundLabelBn: 'টুপ টুপ',
    hasSpecialSound: true,
    tileBg: '#ECFEFF',
    praiseBn: 'বাহ্! পানির মাছ!',
  },

  // ============ FLOWERS (7) ============
  {
    id: 'rose',
    nameBn: 'গোলাপ ফুল',
    nameEn: 'Rose',
    category: 'flower',
    soundKey: 'pop',
    soundLabelBn: 'লাল ফুল',
    imageUrl: '/src/assets/images/rose_3d_toy_1797758068683.jpg',
    tileBg: '#FFF1F2',
    praiseBn: 'বাহ্! লাল গোলাপ ফুল!',
  },
  {
    id: 'sunflower',
    nameBn: 'সূর্যমুখী',
    nameEn: 'Sunflower',
    category: 'flower',
    soundKey: 'pop',
    soundLabelBn: 'হলুদ ফুল',
    tileBg: '#FEFCE8',
    praiseBn: 'সাবাশ! হলুদ সূর্যমুখী ফুল!',
  },
  {
    id: 'shapla',
    nameBn: 'শাপলা ফুল',
    nameEn: 'Water Lily',
    category: 'flower',
    soundKey: 'pop',
    soundLabelBn: 'জাতীয় ফুল',
    tileBg: '#FDF2F8',
    praiseBn: 'অসাধারণ! আমাদের জাতীয় ফুল শাপলা!',
    factBn: 'বাংলাদেশের জাতীয় ফুল',
  },
  {
    id: 'marigold',
    nameBn: 'গাঁদা ফুল',
    nameEn: 'Marigold',
    category: 'flower',
    soundKey: 'pop',
    soundLabelBn: 'কমলা ফুল',
    tileBg: '#FFF7ED',
    praiseBn: 'খুব সুন্দর! গাঁদা ফুল!',
  },
  {
    id: 'hibiscus',
    nameBn: 'জবা ফুল',
    nameEn: 'Hibiscus',
    category: 'flower',
    soundKey: 'pop',
    soundLabelBn: 'লাল ফুল',
    tileBg: '#FFF1F2',
    praiseBn: 'দারুণ! এটা জবা ফুল!',
  },
  {
    id: 'lotus',
    nameBn: 'পদ্ম ফুল',
    nameEn: 'Lotus',
    category: 'flower',
    soundKey: 'pop',
    soundLabelBn: 'গোলাপি ফুল',
    tileBg: '#FDF2F8',
    praiseBn: 'বাহ্! সুন্দর পদ্ম ফুল!',
  },
  {
    id: 'kadom',
    nameBn: 'কদম ফুল',
    nameEn: 'Kadom',
    category: 'flower',
    soundKey: 'pop',
    soundLabelBn: 'বর্ষার ফুল',
    tileBg: '#FEFCE8',
    praiseBn: 'সাবাশ! গোল গোল কদম ফুল!',
  },

  // ============ TREES (6) ============
  {
    id: 'mango_tree',
    nameBn: 'আম গাছ',
    nameEn: 'Mango Tree',
    category: 'tree',
    soundKey: 'pop',
    soundLabelBn: 'সবুজ গাছ',
    imageUrl: '/src/assets/images/mango_tree_3d_toy_1797758070555.jpg',
    tileBg: '#F0FDF4',
    praiseBn: 'সাবাশ! পাকা আমের গাছ!',
  },
  {
    id: 'coconut_tree',
    nameBn: 'নারকেল গাছ',
    nameEn: 'Coconut Tree',
    category: 'tree',
    soundKey: 'pop',
    soundLabelBn: 'লম্বা গাছ',
    tileBg: '#ECFDF5',
    praiseBn: 'বাহ্! লম্বা নারকেল গাছ!',
  },
  {
    id: 'banana_tree',
    nameBn: 'কলা গাছ',
    nameEn: 'Banana Tree',
    category: 'tree',
    soundKey: 'pop',
    soundLabelBn: 'বড় পাতা',
    tileBg: '#F7FEE7',
    praiseBn: 'দারুণ! এটা কলা গাছ!',
  },
  {
    id: 'pine_tree',
    nameBn: 'পাইন গাছ',
    nameEn: 'Pine Tree',
    category: 'tree',
    soundKey: 'pop',
    soundLabelBn: 'পাহাড়ি গাছ',
    tileBg: '#ECFDF5',
    praiseBn: 'খুব ভালো! এটা পাইন গাছ!',
  },
  {
    id: 'banyan_tree',
    nameBn: 'বট গাছ',
    nameEn: 'Banyan Tree',
    category: 'tree',
    soundKey: 'pop',
    soundLabelBn: 'ছায়ার গাছ',
    tileBg: '#F0FDF4',
    praiseBn: 'বাহ্! বড় ছায়া দেওয়া বট গাছ!',
  },
  {
    id: 'bamboo_tree',
    nameBn: 'বাঁশ গাছ',
    nameEn: 'Bamboo',
    category: 'tree',
    soundKey: 'pop',
    soundLabelBn: 'সবুজ বাঁশ',
    tileBg: '#F7FEE7',
    praiseBn: 'দারুণ! এটা বাঁশ গাছ!',
  },

  // ============ FRUITS & EVERYDAY THINGS (8) ============
  {
    id: 'mango',
    nameBn: 'আম',
    nameEn: 'Mango',
    category: 'other',
    soundKey: 'pop',
    soundLabelBn: 'ফলের রাজা',
    tileBg: '#FEFCE8',
    praiseBn: 'বাহ্! মিষ্টি পাকা আম!',
  },
  {
    id: 'banana',
    nameBn: 'কলা',
    nameEn: 'Banana',
    category: 'other',
    soundKey: 'pop',
    soundLabelBn: 'হলুদ ফল',
    tileBg: '#FEFCE8',
    praiseBn: 'সাবাশ! হলুদ কলা!',
  },
  {
    id: 'apple',
    nameBn: 'আপেল',
    nameEn: 'Apple',
    category: 'other',
    soundKey: 'pop',
    soundLabelBn: 'লাল ফল',
    tileBg: '#FFF1F2',
    praiseBn: 'দারুণ! লাল আপেল!',
  },
  {
    id: 'watermelon',
    nameBn: 'তরমুজ',
    nameEn: 'Watermelon',
    category: 'other',
    soundKey: 'pop',
    soundLabelBn: 'রসালো ফল',
    tileBg: '#F0FDF4',
    praiseBn: 'সাবাশ! মিষ্টি লাল তরমুজ!',
  },
  {
    id: 'orange',
    nameBn: 'কমলা',
    nameEn: 'Orange',
    category: 'other',
    soundKey: 'pop',
    soundLabelBn: 'কমলা ফল',
    tileBg: '#FFF7ED',
    praiseBn: 'বাহ্! গোল কমলা ফল!',
  },
  {
    id: 'ball',
    nameBn: 'বল',
    nameEn: 'Ball',
    category: 'other',
    soundKey: 'pop',
    soundLabelBn: 'খেলার বল',
    tileBg: '#EFF6FF',
    praiseBn: 'অসাধারণ! খেলার বল!',
  },
  {
    id: 'car',
    nameBn: 'গাড়ি',
    nameEn: 'Car',
    category: 'other',
    soundKey: 'car',
    soundLabelBn: 'প্যাঁপোঁ!',
    hasSpecialSound: true,
    tileBg: '#FFF1F2',
    praiseBn: 'বাহ্! লাল গাড়ি — প্যাঁপোঁ!',
  },
  {
    id: 'star',
    nameBn: 'তারা',
    nameEn: 'Star',
    category: 'other',
    soundKey: 'star',
    soundLabelBn: 'ঝিকিমিকি',
    hasSpecialSound: true,
    tileBg: '#FEFCE8',
    praiseBn: 'সাবাশ! ঝিকিমিকি তারা!',
  },

  // ============ BANGLADESH HERITAGE & NATIONAL SYMBOLS (9) ============
  {
    id: 'bd_flag',
    nameBn: 'জাতীয় পতাকা',
    nameEn: 'Bangladesh Flag',
    category: 'bangladesh',
    soundKey: 'bd_chime',
    soundLabelBn: 'লাল-সবুজ পতাকা',
    imageUrl: '/src/assets/images/bd_flag_3d_1797758707165.jpg',
    tileBg: '#ECFDF5',
    praiseBn: 'সাবাশ! আমাদের লাল-সবুজ জাতীয় পতাকা!',
    factBn: 'আমাদের প্রিয় বাংলাদেশ',
  },
  {
    id: 'smriti_soudho',
    nameBn: 'জাতীয় স্মৃতিসৌধ',
    nameEn: 'National Memorial',
    category: 'bangladesh',
    soundKey: 'bd_chime',
    soundLabelBn: 'সাভার',
    imageUrl: '/src/assets/images/smriti_soudho_3d_1797758706164.jpg',
    tileBg: '#F8FAFC',
    praiseBn: 'অসাধারণ! সাভারের জাতীয় স্মৃতিসৌধ!',
    factBn: 'সাভারে অবস্থিত',
  },
  {
    id: 'shaheed_minar',
    nameBn: 'শহিদ মিনার',
    nameEn: 'Shaheed Minar',
    category: 'bangladesh',
    soundKey: 'bd_chime',
    soundLabelBn: 'ঢাকা',
    imageUrl: '/src/assets/images/shaheed_minar_3d_1797758708643.jpg',
    tileBg: '#FFF1F2',
    praiseBn: 'বাহ্! আমাদের শহিদ মিনার!',
    factBn: 'ভাষা শহিদদের স্মরণে',
  },
  {
    id: 'parliament',
    nameBn: 'সংসদ ভবন',
    nameEn: 'Parliament',
    category: 'bangladesh',
    soundKey: 'bd_chime',
    soundLabelBn: 'ঢাকা',
    tileBg: '#F0F9FF',
    praiseBn: 'সাবাশ! জাতীয় সংসদ ভবন!',
    factBn: 'ঢাকায় অবস্থিত',
  },
  {
    id: 'sundarbans',
    nameBn: 'সুন্দরবন',
    nameEn: 'Sundarbans',
    category: 'bangladesh',
    soundKey: 'tiger',
    soundLabelBn: 'সবুজ বন',
    tileBg: '#ECFDF5',
    praiseBn: 'দারুণ! আমাদের সুন্দরবন!',
    factBn: 'বাঘের বাড়ি সুন্দরবন',
  },
  {
    id: 'coxsbazar',
    nameBn: 'কক্সবাজার',
    nameEn: "Cox's Bazar",
    category: 'bangladesh',
    soundKey: 'bd_chime',
    soundLabelBn: 'সমুদ্র সৈকত',
    tileBg: '#E0F2FE',
    praiseBn: 'বাহ্! কক্সবাজার সমুদ্র সৈকত!',
    factBn: 'বড় সমুদ্র সৈকত',
  },
  {
    id: 'doel',
    nameBn: 'দোয়েল পাখি',
    nameEn: 'Doel Bird',
    category: 'bangladesh',
    soundKey: 'doel',
    soundLabelBn: 'জাতীয় পাখি',
    hasSpecialSound: true,
    tileBg: '#F0F9FF',
    praiseBn: 'সাবাশ! আমাদের জাতীয় পাখি দোয়েল!',
    factBn: 'বাংলাদেশের জাতীয় পাখি',
  },
  {
    id: 'hilsa',
    nameBn: 'ইলিশ মাছ',
    nameEn: 'Hilsa Fish',
    category: 'bangladesh',
    soundKey: 'fish',
    soundLabelBn: 'জাতীয় মাছ',
    hasSpecialSound: true,
    tileBg: '#ECFEFF',
    praiseBn: 'বাহ্! আমাদের জাতীয় মাছ ইলিশ!',
    factBn: 'বাংলাদেশের জাতীয় মাছ',
  },
  {
    id: 'rickshaw',
    nameBn: 'রিকশা',
    nameEn: 'Rickshaw',
    category: 'bangladesh',
    soundKey: 'rickshaw',
    soundLabelBn: 'ক্রিং ক্রিং!',
    hasSpecialSound: true,
    tileBg: '#FFF1F2',
    praiseBn: 'দারুণ! রঙিন রিকশা — ক্রিং ক্রিং!',
  },

  // ============ ISLAMIC EDUCATION (8) ============
  {
    id: 'quran',
    nameBn: 'পবিত্র কুরআন',
    nameEn: 'Holy Quran',
    category: 'islamic',
    soundKey: 'islamic_chime',
    soundLabelBn: 'আল্লাহর কিতাব',
    imageUrl: '/src/assets/images/quran_3d_toy_1797758708956.jpg',
    tileBg: '#ECFDF5',
    praiseBn: 'মাশাআল্লাহ! পবিত্র কুরআন শরীফ!',
    factBn: 'আমাদের পবিত্র গ্রন্থ',
  },
  {
    id: 'mosque',
    nameBn: 'মসজিদ',
    nameEn: 'Mosque',
    category: 'islamic',
    soundKey: 'islamic_chime',
    soundLabelBn: 'নামাজের ঘর',
    imageUrl: '/src/assets/images/mosque_3d_toy_1797758708608.jpg',
    tileBg: '#F0FDFA',
    praiseBn: 'মাশাআল্লাহ! সুন্দর মসজিদ!',
    factBn: 'আমরা মসজিদে নামাজ পড়ি',
  },
  {
    id: 'kaaba',
    nameBn: 'কাবা শরীফ',
    nameEn: 'Kaaba Sharif',
    category: 'islamic',
    soundKey: 'islamic_chime',
    soundLabelBn: 'মক্কা নগরী',
    imageUrl: '/src/assets/images/kaaba_3d_toy_1797758707121.jpg',
    tileBg: '#FEFCE8',
    praiseBn: 'সুবহানাল্লাহ! পবিত্র কাবা শরীফ!',
    factBn: 'আমাদের কিবলা মক্কায়',
  },
  {
    id: 'prayer_mat',
    nameBn: 'জায়নামাজ',
    nameEn: 'Prayer Mat',
    category: 'islamic',
    soundKey: 'islamic_chime',
    soundLabelBn: 'নামাজ',
    tileBg: '#ECFDF5',
    praiseBn: 'মাশাআল্লাহ! এটা জায়নামাজ!',
  },
  {
    id: 'tasbih',
    nameBn: 'তসবিহ',
    nameEn: 'Tasbih',
    category: 'islamic',
    soundKey: 'islamic_chime',
    soundLabelBn: 'জিকির',
    tileBg: '#FEFCE8',
    praiseBn: 'সুবহানাল্লাহ! এটা তসবিহ!',
  },
  {
    id: 'crescent',
    nameBn: 'রমজানের চাঁদ',
    nameEn: 'Crescent Moon',
    category: 'islamic',
    soundKey: 'star',
    soundLabelBn: 'ঈদের চাঁদ',
    hasSpecialSound: true,
    tileBg: '#EFF6FF',
    praiseBn: 'মাশাআল্লাহ! বাঁকা চাঁদ ও তারা!',
  },
  {
    id: 'tupi',
    nameBn: 'টুপি',
    nameEn: 'Islamic Cap',
    category: 'islamic',
    soundKey: 'islamic_chime',
    soundLabelBn: 'নামাজের টুপি',
    tileBg: '#F8FAFC',
    praiseBn: 'বাহ্! সুন্দর সাদা টুপি!',
  },
  {
    id: 'dates',
    nameBn: 'খেজুর',
    nameEn: 'Dates',
    category: 'islamic',
    soundKey: 'islamic_chime',
    soundLabelBn: 'সুন্নতি ফল',
    tileBg: '#FFF7ED',
    praiseBn: 'মাশাআল্লাহ! মিষ্টি খেজুর!',
  },
];

export const QUESTION_TEMPLATES = [
  (name: string) => ({before: '', highlight: name, after: ' কোনটি?'}),
  (name: string) => ({before: 'খুঁজে বের করো ', highlight: name, after: '!'}),
  (name: string) => ({before: 'দেখি তো, ', highlight: name, after: ' কোথায়?'}),
  (name: string) => ({before: 'চলো ', highlight: name, after: ' খুঁজি!'}),
];

export const PRAISE_SHORT_BN = ['সাবাশ!', 'দারুণ!', 'বাহ্!', 'খুব ভালো!', 'অসাধারণ!', 'মাশাআল্লাহ!'];
export const TRY_AGAIN_BN = ['আবার চেষ্টা করো!', 'কাছেই আছো, আরেকবার!', 'ভয় নেই, আবার দাও!'];

export function toBanglaDigits(num: number): string {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(Math.max(0, Math.floor(num)))
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? map[Number(ch)] : ch))
    .join('');
}

export function getItemById(id: string): QuizItem | undefined {
  return QUIZ_ITEMS.find((item) => item.id === id);
}

export function getItemsByCategory(category: CategoryId): QuizItem[] {
  if (category === 'all') return QUIZ_ITEMS;
  return QUIZ_ITEMS.filter((item) => item.category === category);
}
