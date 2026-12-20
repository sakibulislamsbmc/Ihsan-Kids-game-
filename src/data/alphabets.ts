export interface AlphabetEntry {
  id: string;
  /** Primary displayed letter (e.g., অ, ক, ا, A) */
  letter: string;
  /** Optional secondary form (e.g., lowercase 'a' for English) */
  subLetter?: string;
  /** Human-readable name (e.g., আলিফ, অ, A) */
  name: string;
  /** Extra transliteration or short subtitle (e.g., Alif for Arabic) */
  nameHelper?: string;
  /** Text spoken by Web Speech API for the letter itself */
  speakLetter: string;
  /** Text spoken for the familiar example */
  speakExample: string;
  /** Example word shown on card */
  exampleWord: string;
  /** Optional meaning in Bangla (used for English & Arabic examples) */
  exampleMeaningBn?: string;
  /** Optional connected Arabic forms shown in spotlight card */
  arabicForms?: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  /** Optional existing QuizItem ID to reuse crisp 3D ClayArt */
  itemId?: string;
  /** Fallback 3D inline SVG illustration key handled by ExampleArt */
  visualKey?: string;
  /** Soft pastel 3D tile background */
  bg: string;
  /** Deeper bottom shadow / accent color */
  accent: string;
  /** Text color class for primary letter */
  textClass: string;
}

const PALETTE = [
  {bg: '#FFF1F2', accent: '#fda4af', textClass: 'text-rose-600'},
  {bg: '#FFF7ED', accent: '#fdba74', textClass: 'text-orange-600'},
  {bg: '#FEFCE8', accent: '#fde047', textClass: 'text-amber-600'},
  {bg: '#F0FDF4', accent: '#86efac', textClass: 'text-emerald-600'},
  {bg: '#ECFEFF', accent: '#67e8f9', textClass: 'text-cyan-700'},
  {bg: '#EFF6FF', accent: '#93c5fd', textClass: 'text-sky-600'},
  {bg: '#F5F3FF', accent: '#c4b5fd', textClass: 'text-violet-600'},
  {bg: '#FDF2F8', accent: '#f9a8d4', textClass: 'text-pink-600'},
];

const pal = (i: number) => PALETTE[i % PALETTE.length];

// ============ 1. বাংলা স্বরবর্ণ (All 11 Vowels) ============
export const BANGLA_VOWELS: AlphabetEntry[] = [
  {id: 'bv_1', letter: 'অ', name: 'অ', speakLetter: 'অ', speakExample: 'অ-তে অজগর', exampleWord: 'অজগর', visualKey: 'snake', ...pal(0)},
  {id: 'bv_2', letter: 'আ', name: 'আ', speakLetter: 'আ', speakExample: 'আ-তে আম', exampleWord: 'আম', itemId: 'mango', ...pal(1)},
  {id: 'bv_3', letter: 'ই', name: 'ই', speakLetter: 'হ্রস্ব ই', speakExample: 'ই-তে ইঁদুর', exampleWord: 'ইঁদুর', visualKey: 'mouse', ...pal(2)},
  {id: 'bv_4', letter: 'ঈ', name: 'ঈ', speakLetter: 'দীর্ঘ ঈ', speakExample: 'ঈ-তে ঈগল', exampleWord: 'ঈগল', visualKey: 'eagle', ...pal(3)},
  {id: 'bv_5', letter: 'উ', name: 'উ', speakLetter: 'হ্রস্ব উ', speakExample: 'উ-তে উট', exampleWord: 'উট', visualKey: 'camel', ...pal(4)},
  {id: 'bv_6', letter: 'ঊ', name: 'ঊ', speakLetter: 'দীর্ঘ ঊ', speakExample: 'ঊ-তে ঊষা', exampleWord: 'ঊষা', visualKey: 'sunrise', ...pal(5)},
  {id: 'bv_7', letter: 'ঋ', name: 'ঋ', speakLetter: 'ঋ', speakExample: 'ঋ-তে ঋতু', exampleWord: 'ঋতু', visualKey: 'seasons', ...pal(6)},
  {id: 'bv_8', letter: 'এ', name: 'এ', speakLetter: 'এ', speakExample: 'এ-তে একতারা', exampleWord: 'একতারা', visualKey: 'ektara', ...pal(7)},
  {id: 'bv_9', letter: 'ঐ', name: 'ঐ', speakLetter: 'ঐ', speakExample: 'ঐ-তে ঐরাবত', exampleWord: 'ঐরাবত', itemId: 'elephant', ...pal(0)},
  {id: 'bv_10', letter: 'ও', name: 'ও', speakLetter: 'ও', speakExample: 'ও-তে ওজন', exampleWord: 'ওজন', visualKey: 'scale', ...pal(1)},
  {id: 'bv_11', letter: 'ঔ', name: 'ঔ', speakLetter: 'ঔ', speakExample: 'ঔ-তে ঔষধ', exampleWord: 'ঔষধ', visualKey: 'medicine', ...pal(2)},
];

// ============ 2. বাংলা ব্যঞ্জনবর্ণ (All 39 Consonants) ============
export const BANGLA_CONSONANTS: AlphabetEntry[] = [
  {id: 'bc_1', letter: 'ক', name: 'ক', speakLetter: 'ক', speakExample: 'ক-তে কলম', exampleWord: 'কলম', visualKey: 'pen', ...pal(0)},
  {id: 'bc_2', letter: 'খ', name: 'খ', speakLetter: 'খ', speakExample: 'খ-তে খাতা', exampleWord: 'খাতা', visualKey: 'notebook', ...pal(1)},
  {id: 'bc_3', letter: 'গ', name: 'গ', speakLetter: 'গ', speakExample: 'গ-তে গরু', exampleWord: 'গরু', itemId: 'cow', ...pal(2)},
  {id: 'bc_4', letter: 'ঘ', name: 'ঘ', speakLetter: 'ঘ', speakExample: 'ঘ-তে ঘড়ি', exampleWord: 'ঘড়ি', visualKey: 'clock', ...pal(3)},
  {id: 'bc_5', letter: 'ঙ', name: 'ঙ', speakLetter: 'উঙো', speakExample: 'ঙ-তে ব্যাঙ', exampleWord: 'ব্যাঙ', itemId: 'frog', ...pal(4)},
  {id: 'bc_6', letter: 'চ', name: 'চ', speakLetter: 'চ', speakExample: 'চ-তে চাঁদ', exampleWord: 'চাঁদ', itemId: 'crescent', ...pal(5)},
  {id: 'bc_7', letter: 'ছ', name: 'ছ', speakLetter: 'ছ', speakExample: 'ছ-তে ছাতা', exampleWord: 'ছাতা', visualKey: 'umbrella', ...pal(6)},
  {id: 'bc_8', letter: 'জ', name: 'জ', speakLetter: 'বর্গীয় জ', speakExample: 'জ-তে জাহাজ', exampleWord: 'জাহাজ', visualKey: 'ship', ...pal(7)},
  {id: 'bc_9', letter: 'ঝ', name: 'ঝ', speakLetter: 'ঝ', speakExample: 'ঝ-তে ঝুড়ি', exampleWord: 'ঝুড়ি', visualKey: 'basket', ...pal(0)},
  {id: 'bc_10', letter: 'ঞ', name: 'ঞ', speakLetter: 'ইঁয়', speakExample: 'ঞ-তে মিয়া', exampleWord: 'মিঞা (বিড়াল)', itemId: 'cat', ...pal(1)},
  {id: 'bc_11', letter: 'ট', name: 'ট', speakLetter: 'ট', speakExample: 'ট-তে টুপি', exampleWord: 'টুপি', itemId: 'tupi', ...pal(2)},
  {id: 'bc_12', letter: 'ঠ', name: 'ঠ', speakLetter: 'ঠ', speakExample: 'ঠ-তে ঠোঁট', exampleWord: 'ঠোঁট', visualKey: 'smile', ...pal(3)},
  {id: 'bc_13', letter: 'ড', name: 'ড', speakLetter: 'ড', speakExample: 'ড-তে ডাব', exampleWord: 'ডাব', visualKey: 'coconut', ...pal(4)},
  {id: 'bc_14', letter: 'ঢ', name: 'ঢ', speakLetter: 'ঢ', speakExample: 'ঢ-তে ঢোল', exampleWord: 'ঢোল', visualKey: 'drum', ...pal(5)},
  {id: 'bc_15', letter: 'ণ', name: 'ণ', speakLetter: 'মূর্ধন্য ণ', speakExample: 'ণ-তে হরিণ', exampleWord: 'হরিণ', visualKey: 'deer', ...pal(6)},
  {id: 'bc_16', letter: 'ত', name: 'ত', speakLetter: 'ত', speakExample: 'ত-তে তরমুজ', exampleWord: 'তরমুজ', itemId: 'watermelon', ...pal(7)},
  {id: 'bc_17', letter: 'থ', name: 'থ', speakLetter: 'থ', speakExample: 'থ-তে থালা', exampleWord: 'থালা', visualKey: 'plate', ...pal(0)},
  {id: 'bc_18', letter: 'দ', name: 'দ', speakLetter: 'দ', speakExample: 'দ-তে দোয়েল', exampleWord: 'দোয়েল', itemId: 'doel', ...pal(1)},
  {id: 'bc_19', letter: 'ধ', name: 'ধ', speakLetter: 'ধ', speakExample: 'ধ-তে ধান', exampleWord: 'ধান', visualKey: 'paddy', ...pal(2)},
  {id: 'bc_20', letter: 'ন', name: 'ন', speakLetter: 'ন', speakExample: 'ন-তে নৌকা', exampleWord: 'নৌকা', visualKey: 'boat', ...pal(3)},
  {id: 'bc_21', letter: 'প', name: 'প', speakLetter: 'প', speakExample: 'প-তে পাখি', exampleWord: 'পাখি', itemId: 'bird', ...pal(4)},
  {id: 'bc_22', letter: 'ফ', name: 'ফ', speakLetter: 'ফ', speakExample: 'ফ-তে ফুল', exampleWord: 'ফুল', itemId: 'rose', ...pal(5)},
  {id: 'bc_23', letter: 'ব', name: 'ব', speakLetter: 'ব', speakExample: 'ব-তে বাঘ', exampleWord: 'বাঘ', itemId: 'tiger', ...pal(6)},
  {id: 'bc_24', letter: 'ভ', name: 'ভ', speakLetter: 'ভ', speakExample: 'ভ-তে ভাল্লুক', exampleWord: 'ভাল্লুক', visualKey: 'bear', ...pal(7)},
  {id: 'bc_25', letter: 'ম', name: 'ম', speakLetter: 'ম', speakExample: 'ম-তে মাছ', exampleWord: 'মাছ', itemId: 'fish', ...pal(0)},
  {id: 'bc_26', letter: 'য', name: 'য', speakLetter: 'অন্তঃস্থ য', speakExample: 'য-তে জাঁতা', exampleWord: 'যাঁতা', visualKey: 'wheel', ...pal(1)},
  {id: 'bc_27', letter: 'র', name: 'র', speakLetter: 'র', speakExample: 'র-তে রিকশা', exampleWord: 'রিকশা', itemId: 'rickshaw', ...pal(2)},
  {id: 'bc_28', letter: 'ল', name: 'ল', speakLetter: 'ল', speakExample: 'ল-তে লাটিম', exampleWord: 'লাটিম', visualKey: 'spinner', ...pal(3)},
  {id: 'bc_29', letter: 'শ', name: 'শ', speakLetter: 'তালব্য শ', speakExample: 'শ-তে শাপলা', exampleWord: 'শাপলা', itemId: 'shapla', ...pal(4)},
  {id: 'bc_30', letter: 'ষ', name: 'ষ', speakLetter: 'মূর্ধন্য ষ', speakExample: 'ষ-তে ষাঁড়', exampleWord: 'ষাঁড়', itemId: 'cow', ...pal(5)},
  {id: 'bc_31', letter: 'স', name: 'স', speakLetter: 'দন্ত্য স', speakExample: 'স-তে সূর্য', exampleWord: 'সূর্য', visualKey: 'sun', ...pal(6)},
  {id: 'bc_32', letter: 'হ', name: 'হ', speakLetter: 'হ', speakExample: 'হ-তে হাঁস', exampleWord: 'হাঁস', itemId: 'duck', ...pal(7)},
  {id: 'bc_33', letter: 'ড়', name: 'ড়', speakLetter: 'ড-এ শূন্য ড়', speakExample: 'ড়-তে গাড়ি', exampleWord: 'গাড়ি', itemId: 'car', ...pal(0)},
  {id: 'bc_34', letter: 'ঢ়', name: 'ঢ়', speakLetter: 'ঢ-এ শূন্য ঢ়', speakExample: 'ঢ়-তে আষাঢ়', exampleWord: 'আষাঢ় (বৃষ্টি)', visualKey: 'rain', ...pal(1)},
  {id: 'bc_35', letter: 'য়', name: 'য়', speakLetter: 'অন্তঃস্থ য়', speakExample: 'য়-তে পায়রা', exampleWord: 'পায়রা', itemId: 'bird', ...pal(2)},
  {id: 'bc_36', letter: 'ৎ', name: 'ৎ', speakLetter: 'খণ্ড ত', speakExample: 'ৎ-তে মৎস্য', exampleWord: 'মৎস্য (মাছ)', itemId: 'hilsa', ...pal(3)},
  {id: 'bc_37', letter: 'ং', name: 'ং', speakLetter: 'অনুস্বার', speakExample: 'ং-তে সিংহ', exampleWord: 'সিংহ', itemId: 'lion', ...pal(4)},
  {id: 'bc_38', letter: 'ঃ', name: 'ঃ', speakLetter: 'বিসর্গ', speakExample: 'ঃ-তে দুঃখ', exampleWord: 'দুঃখ নয়, হাসি', visualKey: 'smile', ...pal(5)},
  {id: 'bc_39', letter: 'ঁ', name: 'ঁ', speakLetter: 'চন্দ্রবিন্দু', speakExample: 'ঁ-তে চাঁদ', exampleWord: 'চাঁদ', itemId: 'crescent', ...pal(6)},
];

// ============ 3. আরবি বর্ণমালা (Complete 28 Letters with RTL Forms) ============
export const ARABIC_ALPHABET: AlphabetEntry[] = [
  {id: 'ar_1', letter: 'ا', name: 'আলিফ', nameHelper: 'Alif', speakLetter: 'أَلِف', speakExample: 'أَسَد', exampleWord: 'أَسَدٌ', exampleMeaningBn: 'সিংহ', arabicForms: {isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا'}, itemId: 'lion', ...pal(3)},
  {id: 'ar_2', letter: 'ب', name: 'বা', nameHelper: 'Ba', speakLetter: 'بَاء', speakExample: 'بَيْت', exampleWord: 'بَيْتٌ', exampleMeaningBn: 'ঘর', arabicForms: {isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب'}, visualKey: 'house', ...pal(4)},
  {id: 'ar_3', letter: 'ت', name: 'তা', nameHelper: 'Ta', speakLetter: 'تَاء', speakExample: 'تُفَّاح', exampleWord: 'تُفَّاحٌ', exampleMeaningBn: 'আপেল', arabicForms: {isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت'}, itemId: 'apple', ...pal(0)},
  {id: 'ar_4', letter: 'ث', name: 'ছা', nameHelper: 'Tha', speakLetter: 'ثَاء', speakExample: 'ثَوْب', exampleWord: 'ثَوْبٌ', exampleMeaningBn: 'পোশাক', arabicForms: {isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث'}, visualKey: 'shirt', ...pal(5)},
  {id: 'ar_5', letter: 'ج', name: 'জীম', nameHelper: 'Jeem', speakLetter: 'جِيم', speakExample: 'جَمَل', exampleWord: 'جَمَلٌ', exampleMeaningBn: 'উট', arabicForms: {isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج'}, visualKey: 'camel', ...pal(1)},
  {id: 'ar_6', letter: 'ح', name: 'হা', nameHelper: 'Ha', speakLetter: 'حَاء', speakExample: 'حَلِيب', exampleWord: 'حَلِيبٌ', exampleMeaningBn: 'দুধ', arabicForms: {isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح'}, visualKey: 'milk', ...pal(4)},
  {id: 'ar_7', letter: 'خ', name: 'খা', nameHelper: 'Kha', speakLetter: 'خَاء', speakExample: 'خَرُوف', exampleWord: 'خَرُوفٌ', exampleMeaningBn: 'ভেড়া', arabicForms: {isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ'}, visualKey: 'sheep', ...pal(6)},
  {id: 'ar_8', letter: 'د', name: 'দাল', nameHelper: 'Dal', speakLetter: 'دَال', speakExample: 'دُبّ', exampleWord: 'دُبٌّ', exampleMeaningBn: 'ভাল্লুক', arabicForms: {isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد'}, visualKey: 'bear', ...pal(2)},
  {id: 'ar_9', letter: 'ذ', name: 'যাল', nameHelper: 'Dhal', speakLetter: 'ذَال', speakExample: 'ذَهَب', exampleWord: 'ذَهَبٌ', exampleMeaningBn: 'সোনা', arabicForms: {isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ'}, itemId: 'star', ...pal(2)},
  {id: 'ar_10', letter: 'ر', name: 'রা', nameHelper: 'Ra', speakLetter: 'رَاء', speakExample: 'رُمَّان', exampleWord: 'رُمَّانٌ', exampleMeaningBn: 'ডালিম', arabicForms: {isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر'}, visualKey: 'pomegranate', ...pal(0)},
  {id: 'ar_11', letter: 'ز', name: 'যা', nameHelper: 'Zay', speakLetter: 'زَاي', speakExample: 'زَهْرَة', exampleWord: 'زَهْرَةٌ', exampleMeaningBn: 'ফুল', arabicForms: {isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز'}, itemId: 'rose', ...pal(7)},
  {id: 'ar_12', letter: 'س', name: 'সীন', nameHelper: 'Seen', speakLetter: 'سِين', speakExample: 'سَمَك', exampleWord: 'سَمَكٌ', exampleMeaningBn: 'মাছ', arabicForms: {isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس'}, itemId: 'fish', ...pal(4)},
  {id: 'ar_13', letter: 'ش', name: 'শীন', nameHelper: 'Sheen', speakLetter: 'شِين', speakExample: 'شَمْس', exampleWord: 'شَمْسٌ', exampleMeaningBn: 'সূর্য', arabicForms: {isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش'}, visualKey: 'sun', ...pal(2)},
  {id: 'ar_14', letter: 'ص', name: 'সোয়াদ', nameHelper: 'Sad', speakLetter: 'صَاد', speakExample: 'صَلاة', exampleWord: 'صَلَاةٌ', exampleMeaningBn: 'নামাজ', arabicForms: {isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص'}, itemId: 'prayer_mat', ...pal(3)},
  {id: 'ar_15', letter: 'ض', name: 'দোয়াদ', nameHelper: 'Dad', speakLetter: 'ضَاد', speakExample: 'ضِفْدَع', exampleWord: 'ضِفْدَعٌ', exampleMeaningBn: 'ব্যাঙ', arabicForms: {isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض'}, itemId: 'frog', ...pal(3)},
  {id: 'ar_16', letter: 'ط', name: 'ত্বোয়া', nameHelper: 'Ta', speakLetter: 'طَاء', speakExample: 'طَيْر', exampleWord: 'طَيْرٌ', exampleMeaningBn: 'পাখি', arabicForms: {isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط'}, itemId: 'bird', ...pal(5)},
  {id: 'ar_17', letter: 'ظ', name: 'য্বোয়া', nameHelper: 'Zha', speakLetter: 'ظَاء', speakExample: 'ظَرْف', exampleWord: 'ظَرْفٌ', exampleMeaningBn: 'খাম', arabicForms: {isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ'}, visualKey: 'notebook', ...pal(6)},
  {id: 'ar_18', letter: 'ع', name: 'আইন', nameHelper: 'Ayn', speakLetter: 'عَيْن', speakExample: 'عِنَب', exampleWord: 'عِنَبٌ', exampleMeaningBn: 'আঙুর', arabicForms: {isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع'}, visualKey: 'grapes', ...pal(6)},
  {id: 'ar_19', letter: 'غ', name: 'গাইন', nameHelper: 'Ghayn', speakLetter: 'غَيْن', speakExample: 'غَزَال', exampleWord: 'غَزَالٌ', exampleMeaningBn: 'হরিণ', arabicForms: {isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ'}, visualKey: 'deer', ...pal(1)},
  {id: 'ar_20', letter: 'ف', name: 'ফা', nameHelper: 'Fa', speakLetter: 'فَاء', speakExample: 'فِيل', exampleWord: 'فِيلٌ', exampleMeaningBn: 'হাতি', arabicForms: {isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف'}, itemId: 'elephant', ...pal(5)},
  {id: 'ar_21', letter: 'ق', name: 'ক্বাফ', nameHelper: 'Qaf', speakLetter: 'قَاف', speakExample: 'قُرْآن', exampleWord: 'قُرْآنٌ', exampleMeaningBn: 'কুরআন', arabicForms: {isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق'}, itemId: 'quran', ...pal(3)},
  {id: 'ar_22', letter: 'ك', name: 'কাফ', nameHelper: 'Kaf', speakLetter: 'كَاف', speakExample: 'كَعْبَة', exampleWord: 'كَعْبَةٌ', exampleMeaningBn: 'কাবা শরীফ', arabicForms: {isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك'}, itemId: 'kaaba', ...pal(2)},
  {id: 'ar_23', letter: 'ل', name: 'লাম', nameHelper: 'Lam', speakLetter: 'لَام', speakExample: 'لَيْمُون', exampleWord: 'لَيْمُونٌ', exampleMeaningBn: 'লেবু', arabicForms: {isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل'}, visualKey: 'lemon', ...pal(2)},
  {id: 'ar_24', letter: 'م', name: 'মীম', nameHelper: 'Meem', speakLetter: 'مِيم', speakExample: 'مَسْجِد', exampleWord: 'مَسْجِدٌ', exampleMeaningBn: 'মসজিদ', arabicForms: {isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم'}, itemId: 'mosque', ...pal(3)},
  {id: 'ar_25', letter: 'ن', name: 'নূন', nameHelper: 'Noon', speakLetter: 'نُون', speakExample: 'نَجْمَة', exampleWord: 'نَجْمَةٌ', exampleMeaningBn: 'তারা', arabicForms: {isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن'}, itemId: 'star', ...pal(5)},
  {id: 'ar_26', letter: 'ه', name: 'হা', nameHelper: 'Ha', speakLetter: 'هَاء', speakExample: 'هِلَال', exampleWord: 'هِلَالٌ', exampleMeaningBn: 'চাঁদ', arabicForms: {isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه'}, itemId: 'crescent', ...pal(5)},
  {id: 'ar_27', letter: 'و', name: 'ওয়াও', nameHelper: 'Waw', speakLetter: 'وَاو', speakExample: 'وَرْدَة', exampleWord: 'وَرْدَةٌ', exampleMeaningBn: 'গোলাপ', arabicForms: {isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو'}, itemId: 'rose', ...pal(7)},
  {id: 'ar_28', letter: 'ي', name: 'ইয়া', nameHelper: 'Ya', speakLetter: 'يَاء', speakExample: 'يَاسَمِين', exampleWord: 'يَاسَمِينٌ', exampleMeaningBn: 'ফুল', arabicForms: {isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي'}, itemId: 'shapla', ...pal(0)},
];

// ============ 4. English Alphabet (All 26 Letters A–Z) ============
export const ENGLISH_ALPHABET: AlphabetEntry[] = [
  {id: 'en_a', letter: 'A', subLetter: 'a', name: 'A', speakLetter: 'A', speakExample: 'A is for Apple', exampleWord: 'Apple', exampleMeaningBn: 'আপেল', itemId: 'apple', ...pal(0)},
  {id: 'en_b', letter: 'B', subLetter: 'b', name: 'B', speakLetter: 'B', speakExample: 'B is for Ball', exampleWord: 'Ball', exampleMeaningBn: 'বল', itemId: 'ball', ...pal(5)},
  {id: 'en_c', letter: 'C', subLetter: 'c', name: 'C', speakLetter: 'C', speakExample: 'C is for Cat', exampleWord: 'Cat', exampleMeaningBn: 'বিড়াল', itemId: 'cat', ...pal(1)},
  {id: 'en_d', letter: 'D', subLetter: 'd', name: 'D', speakLetter: 'D', speakExample: 'D is for Dog', exampleWord: 'Dog', exampleMeaningBn: 'কুকুর', itemId: 'dog', ...pal(2)},
  {id: 'en_e', letter: 'E', subLetter: 'e', name: 'E', speakLetter: 'E', speakExample: 'E is for Elephant', exampleWord: 'Elephant', exampleMeaningBn: 'হাতি', itemId: 'elephant', ...pal(5)},
  {id: 'en_f', letter: 'F', subLetter: 'f', name: 'F', speakLetter: 'F', speakExample: 'F is for Fish', exampleWord: 'Fish', exampleMeaningBn: 'মাছ', itemId: 'fish', ...pal(4)},
  {id: 'en_g', letter: 'G', subLetter: 'g', name: 'G', speakLetter: 'G', speakExample: 'G is for Grapes', exampleWord: 'Grapes', exampleMeaningBn: 'আঙুর', visualKey: 'grapes', ...pal(6)},
  {id: 'en_h', letter: 'H', subLetter: 'h', name: 'H', speakLetter: 'H', speakExample: 'H is for House', exampleWord: 'House', exampleMeaningBn: 'বাড়ি', visualKey: 'house', ...pal(1)},
  {id: 'en_i', letter: 'I', subLetter: 'i', name: 'I', speakLetter: 'I', speakExample: 'I is for Ice Cream', exampleWord: 'Ice Cream', exampleMeaningBn: 'আইসক্রিম', visualKey: 'icecream', ...pal(7)},
  {id: 'en_j', letter: 'J', subLetter: 'j', name: 'J', speakLetter: 'J', speakExample: 'J is for Juice', exampleWord: 'Juice', exampleMeaningBn: 'জুস', visualKey: 'milk', ...pal(2)},
  {id: 'en_k', letter: 'K', subLetter: 'k', name: 'K', speakLetter: 'K', speakExample: 'K is for Kite', exampleWord: 'Kite', exampleMeaningBn: 'ঘুড়ি', visualKey: 'kite', ...pal(4)},
  {id: 'en_l', letter: 'L', subLetter: 'l', name: 'L', speakLetter: 'L', speakExample: 'L is for Lion', exampleWord: 'Lion', exampleMeaningBn: 'সিংহ', itemId: 'lion', ...pal(2)},
  {id: 'en_m', letter: 'M', subLetter: 'm', name: 'M', speakLetter: 'M', speakExample: 'M is for Mango', exampleWord: 'Mango', exampleMeaningBn: 'আম', itemId: 'mango', ...pal(1)},
  {id: 'en_n', letter: 'N', subLetter: 'n', name: 'N', speakLetter: 'N', speakExample: 'N is for Notebook', exampleWord: 'Notebook', exampleMeaningBn: 'খাতা', visualKey: 'notebook', ...pal(3)},
  {id: 'en_o', letter: 'O', subLetter: 'o', name: 'O', speakLetter: 'O', speakExample: 'O is for Orange', exampleWord: 'Orange', exampleMeaningBn: 'কমলা', itemId: 'orange', ...pal(1)},
  {id: 'en_p', letter: 'P', subLetter: 'p', name: 'P', speakLetter: 'P', speakExample: 'P is for Pen', exampleWord: 'Pen', exampleMeaningBn: 'কলম', visualKey: 'pen', ...pal(5)},
  {id: 'en_q', letter: 'Q', subLetter: 'q', name: 'Q', speakLetter: 'Q', speakExample: 'Q is for Quran', exampleWord: 'Quran', exampleMeaningBn: 'কুরআন', itemId: 'quran', ...pal(3)},
  {id: 'en_r', letter: 'R', subLetter: 'r', name: 'R', speakLetter: 'R', speakExample: 'R is for Rose', exampleWord: 'Rose', exampleMeaningBn: 'গোলাপ', itemId: 'rose', ...pal(0)},
  {id: 'en_s', letter: 'S', subLetter: 's', name: 'S', speakLetter: 'S', speakExample: 'S is for Star', exampleWord: 'Star', exampleMeaningBn: 'তারা', itemId: 'star', ...pal(2)},
  {id: 'en_t', letter: 'T', subLetter: 't', name: 'T', speakLetter: 'T', speakExample: 'T is for Tiger', exampleWord: 'Tiger', exampleMeaningBn: 'বাঘ', itemId: 'tiger', ...pal(1)},
  {id: 'en_u', letter: 'U', subLetter: 'u', name: 'U', speakLetter: 'U', speakExample: 'U is for Umbrella', exampleWord: 'Umbrella', exampleMeaningBn: 'ছাতা', visualKey: 'umbrella', ...pal(6)},
  {id: 'en_v', letter: 'V', subLetter: 'v', name: 'V', speakLetter: 'V', speakExample: 'V is for Vase', exampleWord: 'Vase', exampleMeaningBn: 'ফুলদানি', visualKey: 'basket', ...pal(7)},
  {id: 'en_w', letter: 'W', subLetter: 'w', name: 'W', speakLetter: 'W', speakExample: 'W is for Watermelon', exampleWord: 'Watermelon', exampleMeaningBn: 'তরমুজ', itemId: 'watermelon', ...pal(3)},
  {id: 'en_x', letter: 'X', subLetter: 'x', name: 'X', speakLetter: 'X', speakExample: 'X is for Xylophone', exampleWord: 'Xylophone', exampleMeaningBn: 'জাইলোফোন', visualKey: 'xylophone', ...pal(4)},
  {id: 'en_y', letter: 'Y', subLetter: 'y', name: 'Y', speakLetter: 'Y', speakExample: 'Y is for Yo-Yo', exampleWord: 'Yo-Yo', exampleMeaningBn: 'ইয়ো-ইয়ো', visualKey: 'spinner', ...pal(0)},
  {id: 'en_z', letter: 'Z', subLetter: 'z', name: 'Z', speakLetter: 'Z', speakExample: 'Z is for Zebra', exampleWord: 'Zebra', exampleMeaningBn: 'জেব্রা', visualKey: 'zebra', ...pal(5)},
];
