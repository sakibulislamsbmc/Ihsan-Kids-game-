import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {onAuthStateChanged, type User} from 'firebase/auth';
import {ArrowRight, Volume2, RotateCcw, Infinity as InfinityIcon, Flag, Medal, RefreshCw, LogIn, LogOut, Users, Film, ExternalLink} from 'lucide-react';
import {
  CATEGORIES,
  PRAISE_SHORT_BN,
  QUESTION_TEMPLATES,
  QUIZ_ITEMS,
  TRY_AGAIN_BN,
  getItemById,
  getItemsByCategory,
  toBanglaDigits,
  type CategoryId,
  type QuizItem,
} from './data/items';
import {ClayArt} from './components/ClayArt';
import {
  Book3DIcon,
  Check3DIcon,
  Gear3DIcon,
  Home3DIcon,
  Learn3DIcon,
  Play3DIcon,
  SoundMute3DIcon,
  SoundWave3DIcon,
  Speaker3DIcon,
  Star3DIcon,
  Trophy3DIcon,
} from './components/Icons3D';
import {ConfettiBurst} from './components/ConfettiBurst';
import {MeadowBackdrop} from './components/MeadowBackdrop';
import {ParentCornerModal} from './components/ParentCornerModal';
import {PWAInstallButton} from './components/PWAInstallButton';
import {StoryIntro} from './components/StoryIntro';
import {AlphabetSection} from './components/AlphabetSection';
import {RhymesSection} from './components/RhymesSection';
import {
  ARABIC_ALPHABET,
  BANGLA_CONSONANTS,
  BANGLA_VOWELS,
  ENGLISH_ALPHABET,
} from './data/alphabets';
import {RHYMES} from './data/rhymes';
import {useOnlineStatus} from './hooks/useOnlineStatus';
import {
  playCelebrateFanfare,
  playCorrectSfx,
  playItemSound,
  playTapSfx,
  playWrongSfx,
  speakBangla,
  stopAllAudio,
  stopSpeaking,
  unlockAudio,
} from './audio/soundEngine';
import {auth, signInWithGooglePopup, signOutAccount, testFirestoreConnection} from './firebase';
import {
  fetchLeaderboard,
  loadCachedLeaderboard,
  setMyPresence,
  subscribeLivePlayerCount,
  syncMyLeaderboardScore,
  type LeaderboardRow,
} from './services/onlineGameService';

type Screen =
  | 'HOME'
  | 'QUIZ'
  | 'LEARN'
  | 'ALBUM'
  | 'LEADERBOARD'
  | 'VICTORY'
  | 'BN_VOWELS'
  | 'BN_CONSONANTS'
  | 'ARABIC'
  | 'ENGLISH'
  | 'RHYMES';
type QuizMode = 'NAME' | 'SOUND';

interface SavedProgress {
  playerName: string;
  totalStars: number;
  bestSession: number;
  stickers: Record<string, number>;
  optionCount: 2 | 4;
  soundEnabled: boolean;
  voiceEnabled: boolean;
}

interface Question {
  uid: number;
  target: QuizItem;
  options: QuizItem[];
  templateIdx: number;
}

const STORAGE_KEY = 'chotoder_khela_v2';

const DEFAULT_PROGRESS: SavedProgress = {
  playerName: 'সোনামণি',
  totalStars: 0,
  bestSession: 0,
  stickers: {},
  optionCount: 2,
  soundEnabled: true,
  voiceEnabled: true,
};

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('chotoder_khela_v1');
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      playerName: typeof parsed.playerName === 'string' && parsed.playerName.trim() ? parsed.playerName.trim() : 'সোনামণি',
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      bestSession: typeof parsed.bestSession === 'number' ? parsed.bestSession : 0,
      stickers: parsed.stickers && typeof parsed.stickers === 'object' ? parsed.stickers : {},
      optionCount: parsed.optionCount === 4 ? 4 : 2,
      soundEnabled: parsed.soundEnabled !== false,
      voiceEnabled: parsed.voiceEnabled !== false,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPool(category: CategoryId, mode: QuizMode): QuizItem[] {
  if (mode === 'SOUND') {
    return QUIZ_ITEMS.filter((it) => it.hasSpecialSound);
  }
  return getItemsByCategory(category);
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(loadProgress);
  const [screen, setScreen] = useState<Screen>('HOME');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [learnCategory, setLearnCategory] = useState<CategoryId>('all');
  const [albumCategory, setAlbumCategory] = useState<CategoryId>('all');
  const [quizMode, setQuizMode] = useState<QuizMode>('NAME');

  // Unlimited anti-repeat quiz engine state
  const bagRef = useRef<QuizItem[]>([]);
  const lastTargetIdRef = useRef<string | null>(null);
  const qCounterRef = useRef(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [sessionStars, setSessionStars] = useState(0);
  const [feedbackBn, setFeedbackBn] = useState<string | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);
  const [floatingStarKey, setFloatingStarKey] = useState(0);

  // Learn / Album bounce state
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  // Settings modal & auto-playing cinematic story intro
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  // Firebase Auth, Live Player Count & Shared Leaderboard state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [livePlayers, setLivePlayers] = useState<number | null>(null);
  const [leaderboardRows, setLeaderboardRows] = useState<LeaderboardRow[]>(loadCachedLeaderboard);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const syncTimerRef = useRef<number | null>(null);

  const isOnline = useOnlineStatus();
  const nextTimerRef = useRef<number | null>(null);

  const clearNextTimer = useCallback(() => {
    if (nextTimerRef.current !== null) {
      window.clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  // Initialize Firebase connection check & Auth state listener
  useEffect(() => {
    testFirestoreConnection();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Subscribe to real-time active player count only when online
  useEffect(() => {
    if (!isOnline) {
      setLivePlayers(null);
      return;
    }
    const unsub = subscribeLivePlayerCount((count) => {
      setLivePlayers(count);
    });
    return unsub;
  }, [isOnline]);

  // Send gentle presence heartbeat when signed in & online (never on every tick)
  useEffect(() => {
    if (!authReady || !user || !isOnline) return;
    setMyPresence(true);
    const heartbeatId = window.setInterval(() => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        setMyPresence(true);
      }
    }, 120000);
    const onHide = () => {
      setMyPresence(false);
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        setMyPresence(true);
      }
    };
    window.addEventListener('pagehide', onHide);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(heartbeatId);
      window.removeEventListener('pagehide', onHide);
      document.removeEventListener('visibilitychange', onVisibility);
      setMyPresence(false);
    };
  }, [authReady, user, isOnline]);

  // Debounced sync of own score to shared Firestore leaderboard
  const unlockedCountForSync = useMemo(
    () => QUIZ_ITEMS.filter((it) => (progress.stickers[it.id] ?? 0) > 0).length,
    [progress.stickers],
  );

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified || !isOnline) return;
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(() => {
      syncMyLeaderboardScore({
        displayName: progress.playerName,
        totalStars: progress.totalStars,
        bestSession: progress.bestSession,
        unlockedCount: unlockedCountForSync,
      }).catch((err) => console.warn('Score sync error:', err));
    }, 2000);
    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, [authReady, user, isOnline, progress.playerName, progress.totalStars, progress.bestSession, unlockedCountForSync]);

  const refreshLeaderboard = useCallback(async () => {
    setLeaderboardLoading(true);
    try {
      if (auth.currentUser && auth.currentUser.emailVerified && navigator.onLine) {
        await syncMyLeaderboardScore({
          displayName: progress.playerName,
          totalStars: progress.totalStars,
          bestSession: progress.bestSession,
          unlockedCount: unlockedCountForSync,
        }).catch(() => {});
      }
      const rows = await fetchLeaderboard();
      setLeaderboardRows(rows);
    } finally {
      setLeaderboardLoading(false);
    }
  }, [progress.playerName, progress.totalStars, progress.bestSession, unlockedCountForSync]);

  useEffect(() => {
    if (screen === 'LEADERBOARD') {
      refreshLeaderboard();
    }
  }, [screen, refreshLeaderboard]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGooglePopup();
    } catch {
      setAuthError('লগইন করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।');
    }
  };

  const handleGoogleSignOut = async () => {
    try {
      await setMyPresence(false);
      await signOutAccount();
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    return () => {
      clearNextTimer();
      stopAllAudio();
    };
  }, [clearNextTimer]);

  const drawNextQuestion = useCallback(
    (category: CategoryId, mode: QuizMode, optionCount: 2 | 4): Question => {
      const pool = getPool(category, mode);
      const safePool = pool.length >= 2 ? pool : QUIZ_ITEMS;

      // Refill shuffled bag when empty; prevent immediate repeat across refill boundary
      if (bagRef.current.length === 0) {
        let fresh = shuffle(safePool);
        if (fresh.length > 1 && fresh[0].id === lastTargetIdRef.current) {
          [fresh[0], fresh[fresh.length - 1]] = [fresh[fresh.length - 1], fresh[0]];
        }
        bagRef.current = fresh;
      }

      const target = bagRef.current.shift()!;
      lastTargetIdRef.current = target.id;

      // Build completely fresh randomized distractors every single time
      const distractorPool = safePool.length >= optionCount ? safePool : QUIZ_ITEMS;
      const needed = Math.min(optionCount - 1, distractorPool.length - 1);
      const distractors = shuffle(distractorPool.filter((it) => it.id !== target.id)).slice(0, needed);

      qCounterRef.current += 1;
      const templateIdx = Math.floor(Math.random() * QUESTION_TEMPLATES.length);

      return {
        uid: qCounterRef.current,
        target,
        options: shuffle([target, ...distractors]),
        templateIdx,
      };
    },
    [],
  );

  const playQuestionPrompt = useCallback(
    (q: Question, mode: QuizMode, soundOn: boolean, voiceOn: boolean) => {
      if (mode === 'SOUND') {
        playItemSound(q.target.soundKey, soundOn);
        if (voiceOn) {
          window.setTimeout(() => speakBangla('এই আওয়াজ কার?', true), 650);
        }
      } else {
        const tpl = QUESTION_TEMPLATES[q.templateIdx](q.target.nameBn);
        const sentence = `${tpl.before}${tpl.highlight}${tpl.after}`;
        if (voiceOn) {
          speakBangla(sentence, true);
        } else {
          playTapSfx(soundOn);
        }
      }
    },
    [],
  );

  // Auto-play prompt whenever a new question appears
  useEffect(() => {
    if (screen !== 'QUIZ' || !currentQuestion) return;
    const t = window.setTimeout(() => {
      playQuestionPrompt(currentQuestion, quizMode, progress.soundEnabled, progress.voiceEnabled);
    }, 240);
    return () => window.clearTimeout(t);
  }, [screen, currentQuestion?.uid, quizMode, playQuestionPrompt, progress.soundEnabled, progress.voiceEnabled]);

  const startQuiz = (category: CategoryId, mode: QuizMode = 'NAME') => {
    unlockAudio();
    stopAllAudio();
    playTapSfx(progress.soundEnabled);
    clearNextTimer();
    bagRef.current = [];
    lastTargetIdRef.current = null;
    setSelectedCategory(category);
    setQuizMode(mode);
    setSessionStars(0);
    setWrongIds([]);
    setShakingId(null);
    setSolved(false);
    setFeedbackBn(null);
    setCurrentQuestion(drawNextQuestion(category, mode, progress.optionCount));
    setScreen('QUIZ');
  };

  const openLearningScreen = (next: Screen) => {
    unlockAudio();
    stopAllAudio();
    playTapSfx(progress.soundEnabled);
    clearNextTimer();
    setScreen(next);
  };

  const goHome = () => {
    unlockAudio();
    stopAllAudio();
    playTapSfx(progress.soundEnabled);
    clearNextTimer();
    setScreen('HOME');
  };

  const finishSession = () => {
    clearNextTimer();
    stopSpeaking();
    playCelebrateFanfare(progress.soundEnabled);
    setConfettiKey((k) => k + 1);
    if (progress.voiceEnabled) {
      speakBangla('সাবাশ! তুমি দারুণ খেলেছো!', true);
    }
    setScreen('VICTORY');
  };

  const goToNextQuestion = useCallback(() => {
    clearNextTimer();
    stopSpeaking();
    setWrongIds([]);
    setShakingId(null);
    setSolved(false);
    setFeedbackBn(null);
    setCurrentQuestion(drawNextQuestion(selectedCategory, quizMode, progress.optionCount));
  }, [clearNextTimer, drawNextQuestion, selectedCategory, quizMode, progress.optionCount]);

  const handleAnswerTap = (item: QuizItem) => {
    if (!currentQuestion || solved) return;
    unlockAudio();

    if (item.id === currentQuestion.target.id) {
      setSolved(true);
      const nextSessionStars = sessionStars + 1;
      setSessionStars(nextSessionStars);
      setConfettiKey((k) => k + 1);
      setFloatingStarKey((k) => k + 1);

      const shortPraise = PRAISE_SHORT_BN[Math.floor(Math.random() * PRAISE_SHORT_BN.length)];
      setFeedbackBn(
        nextSessionStars % 5 === 0
          ? `${shortPraise} টানা ${toBanglaDigits(nextSessionStars)}টি তারা!`
          : `${shortPraise} এটা ${item.nameBn}`,
      );

      setProgress((prev) => ({
        ...prev,
        totalStars: prev.totalStars + 1,
        bestSession: Math.max(prev.bestSession, nextSessionStars),
        stickers: {
          ...prev.stickers,
          [item.id]: (prev.stickers[item.id] ?? 0) + 1,
        },
      }));

      if (nextSessionStars % 5 === 0) {
        playCelebrateFanfare(progress.soundEnabled);
      } else {
        playCorrectSfx(progress.soundEnabled);
      }

      if (item.hasSpecialSound) {
        window.setTimeout(() => playItemSound(item.soundKey, progress.soundEnabled), 300);
      } else {
        window.setTimeout(() => playItemSound(item.soundKey, progress.soundEnabled), 280);
      }
      if (progress.voiceEnabled) {
        window.setTimeout(() => speakBangla(item.praiseBn, true), item.hasSpecialSound ? 850 : 320);
      }

      clearNextTimer();
      nextTimerRef.current = window.setTimeout(() => {
        goToNextQuestion();
      }, 2700);
    } else {
      playWrongSfx(progress.soundEnabled);
      const tryAgainMsg = TRY_AGAIN_BN[Math.floor(Math.random() * TRY_AGAIN_BN.length)];
      setFeedbackBn(tryAgainMsg);
      setShakingId(item.id);
      setWrongIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
      if (progress.voiceEnabled) {
        speakBangla('আবার চেষ্টা করো!', true);
      }
      window.setTimeout(() => {
        setShakingId((curr) => (curr === item.id ? null : curr));
      }, 450);
    }
  };

  const handleCardExplore = (item: QuizItem) => {
    unlockAudio();
    setActiveCardId(item.id);
    playItemSound(item.soundKey, progress.soundEnabled);
    if (progress.voiceEnabled) {
      window.setTimeout(
        () =>
          speakBangla(
            item.factBn
              ? `${item.nameBn}। ${item.factBn}`
              : item.hasSpecialSound
              ? `${item.nameBn}, ${item.soundLabelBn}`
              : item.nameBn,
            true,
          ),
        item.hasSpecialSound ? 450 : 120,
      );
    }
    window.setTimeout(() => {
      setActiveCardId((curr) => (curr === item.id ? null : curr));
    }, 650);
  };

  const unlockedCount = useMemo(
    () => QUIZ_ITEMS.filter((it) => (progress.stickers[it.id] ?? 0) > 0).length,
    [progress.stickers],
  );

  const learnItems = useMemo(() => getItemsByCategory(learnCategory), [learnCategory]);
  const albumItems = useMemo(() => getItemsByCategory(albumCategory), [albumCategory]);

  const showcaseItems = useMemo(
    () => ['cat', 'bd_flag', 'mosque', 'rose'].map((id) => getItemById(id)!).filter(Boolean),
    [],
  );

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === selectedCategory);
  const promptParts = currentQuestion
    ? QUESTION_TEMPLATES[currentQuestion.templateIdx](currentQuestion.target.nameBn)
    : null;

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col overflow-x-hidden">
      <MeadowBackdrop />
      <ConfettiBurst activeKey={confettiKey} />

      {/* Top compact game HUD bar */}
      <header className="relative z-20 w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-safe pt-3 pb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 shrink-0">
          {screen !== 'HOME' ? (
            <button
              type="button"
              onClick={goHome}
              aria-label="হোম"
              className="toy-btn-sky w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer"
            >
              <Home3DIcon className="w-7 h-7" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-2xl bg-[#fbfaf7] shadow-md flex items-center justify-center overflow-hidden border border-white shrink-0">
                <img
                  src="/assets/aistudio/20261220_153043_cafdbd00.jpg"
                  alt="ihsan Kids"
                  className="w-full h-full object-contain scale-[1.55] select-none pointer-events-none"
                />
              </div>
              <span className="font-display text-xl sm:text-2xl font-extrabold text-sky-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.85)] whitespace-nowrap">
                ihsan Kids
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Star score counter — NEVER decreases */}
          <div className="relative flex items-center gap-1.5 bg-white/95 rounded-2xl px-3 py-1.5 shadow-[0_4px_0_rgba(148,163,184,0.35)] min-h-[44px]">
            <Star3DIcon className="w-7 h-7 shrink-0" />
            <span className="font-display font-extrabold text-lg sm:text-xl text-amber-600 tabular-nums leading-none">
              {toBanglaDigits(progress.totalStars)}
            </span>
            {floatingStarKey > 0 && (
              <span
                key={floatingStarKey}
                className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 font-display font-extrabold text-lg text-amber-500 animate-star-up whitespace-nowrap"
              >
                +১
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              unlockAudio();
              setProgress((p) => ({...p, soundEnabled: !p.soundEnabled}));
            }}
            aria-label={progress.soundEnabled ? 'আওয়াজ বন্ধ করো' : 'আওয়াজ চালু করো'}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer ${
              progress.soundEnabled ? 'toy-btn-amber' : 'bg-white/90 shadow-[0_4px_0_#cbd5e1]'
            }`}
          >
            {progress.soundEnabled ? (
              <SoundWave3DIcon className="w-6 h-6" />
            ) : (
              <SoundMute3DIcon className="w-6 h-6" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              unlockAudio();
              playTapSfx(progress.soundEnabled);
              setSettingsOpen(true);
            }}
            aria-label="সেটিংস"
            className="w-12 h-12 rounded-2xl bg-white/95 shadow-[0_4px_0_rgba(148,163,184,0.45)] flex items-center justify-center cursor-pointer active:translate-y-1 transition-transform"
          >
            <Gear3DIcon className="w-7 h-7" />
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pb-8 flex flex-col">
        {/* ==================== HOME SCREEN ==================== */}
        {screen === 'HOME' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-5 py-2 sm:py-5">
            {/* Brand Logo Card & Hero Title */}
            <div className="flex flex-col items-center text-center max-w-2xl">
              <div className="toy-surface bg-[#fbfaf7] rounded-[28px] px-3 py-1 mb-3 overflow-hidden w-52 sm:w-60 h-32 sm:h-36 flex items-center justify-center border-2 border-white">
                <img
                  src="/assets/aistudio/20261220_153043_cafdbd00.jpg"
                  alt="ihsan Kids — Islamic quiz game for kids"
                  className="w-full h-full object-contain scale-[1.5] select-none pointer-events-none"
                />
              </div>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-sky-950 tracking-tight leading-tight drop-shadow-[0_3px_0_rgba(255,255,255,0.9)]">
                আনলিমিটেড ৩ডি কুইজ ও শেখা!
              </h1>
              <p className="mt-1 text-sm sm:text-lg font-semibold text-sky-900/80">
                প্রাণী, ফুল, গাছ, বাংলাদেশ ও ইসলামিক শিক্ষা · {toBanglaDigits(QUIZ_ITEMS.length)}টি বিষয়
                {isOnline && livePlayers !== null && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold align-baseline">
                      <Users className="w-4 h-4 inline" />
                      <span>লাইভ {toBanglaDigits(Math.max(livePlayers, user ? 1 : 0))} জন</span>
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* 4 Bouncing 3D Toy Showcase Cards */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-5 w-full max-w-2xl">
              {showcaseItems.map((it, idx) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => handleCardExplore(it)}
                  style={{animationDelay: `${idx * 0.22}s`}}
                  className={`toy-card rounded-3xl p-2 sm:p-3 aspect-square flex items-center justify-center cursor-pointer ${
                    activeCardId === it.id
                      ? 'animate-happy-jump'
                      : idx % 2 === 0
                      ? 'animate-float-slow'
                      : 'animate-float-sway'
                  }`}
                  aria-label={it.nameBn}
                >
                  <ClayArt item={it} className="w-full h-full" />
                </button>
              ))}
            </div>

            {/* Primary Giant 3D Action Buttons */}
            <div className="w-full max-w-md flex flex-col gap-3">
              <button
                type="button"
                onClick={() => startQuiz('all', 'NAME')}
                className="toy-btn-green w-full rounded-[26px] py-4 px-6 flex items-center justify-center gap-3 text-white cursor-pointer"
              >
                <Play3DIcon className="w-9 h-9" />
                <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-wide">
                  খেলো
                </span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => startQuiz('animal', 'SOUND')}
                  className="toy-btn-orange rounded-[22px] py-3.5 px-3 flex items-center justify-center gap-2 text-white cursor-pointer min-h-[58px]"
                >
                  <Speaker3DIcon className="w-7 h-7 shrink-0" />
                  <span className="font-display text-lg font-extrabold whitespace-nowrap">
                    আওয়াজ কুইজ
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    playTapSfx(progress.soundEnabled);
                    setLearnCategory('all');
                    setScreen('LEARN');
                  }}
                  className="toy-btn-sky rounded-[22px] py-3.5 px-3 flex items-center justify-center gap-2 text-white cursor-pointer min-h-[58px]"
                >
                  <Learn3DIcon className="w-7 h-7 shrink-0" />
                  <span className="font-display text-lg font-extrabold whitespace-nowrap">
                    শিখো ও শোনো
                  </span>
                </button>
              </div>
            </div>

            {/* All 6 Unlimited Category 3D Blocks */}
            <section className="w-full max-w-4xl">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                  const iconItem = getItemById(cat.iconItemId)!;
                  const count = getItemsByCategory(cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => startQuiz(cat.id, 'NAME')}
                      className="toy-card rounded-[24px] p-3 flex flex-col items-center justify-center gap-1 cursor-pointer"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                        <ClayArt item={iconItem} className="w-full h-full" />
                      </div>
                      <span className="font-display text-base sm:text-lg font-extrabold text-slate-800 whitespace-nowrap">
                        {cat.labelBn}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                        {toBanglaDigits(count)}টি · আনলিমিটেড
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 5 New Interactive Alphabet & Rhymes 3D Blocks */}
            <section className="w-full max-w-4xl">
              <div className="flex items-center justify-center gap-2 mb-2.5">
                <span className="font-display text-lg sm:text-xl font-extrabold text-sky-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]">
                  বর্ণমালা ও ছড়া
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <button
                  type="button"
                  onClick={() => openLearningScreen('BN_VOWELS')}
                  className="toy-card rounded-[24px] p-3 flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-100 to-amber-100 flex items-center justify-center shadow-inner">
                    <span className="font-display text-4xl font-extrabold text-rose-600 leading-none">অ</span>
                  </div>
                  <span className="font-display text-base sm:text-lg font-extrabold text-slate-800 whitespace-nowrap">
                    স্বরবর্ণ
                  </span>
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    অ–ঔ · {toBanglaDigits(BANGLA_VOWELS.length)}টি
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openLearningScreen('BN_CONSONANTS')}
                  className="toy-card rounded-[24px] p-3 flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 flex items-center justify-center shadow-inner">
                    <span className="font-display text-4xl font-extrabold text-sky-600 leading-none">ক</span>
                  </div>
                  <span className="font-display text-base sm:text-lg font-extrabold text-slate-800 whitespace-nowrap">
                    ব্যঞ্জনবর্ণ
                  </span>
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    ক–ঁ · {toBanglaDigits(BANGLA_CONSONANTS.length)}টি
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openLearningScreen('ARABIC')}
                  className="toy-card rounded-[24px] p-3 flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center shadow-inner">
                    <span className="font-arabic text-4xl font-bold text-emerald-700 leading-none">ا ب</span>
                  </div>
                  <span className="font-display text-base sm:text-lg font-extrabold text-slate-800 whitespace-nowrap">
                    আরবি বর্ণমালা
                  </span>
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    ا–ي · {toBanglaDigits(ARABIC_ALPHABET.length)}টি
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openLearningScreen('ENGLISH')}
                  className="toy-card rounded-[24px] p-3 flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center shadow-inner">
                    <span className="font-display text-3xl font-extrabold text-violet-600 leading-none">Aa</span>
                  </div>
                  <span className="font-display text-base sm:text-lg font-extrabold text-slate-800 whitespace-nowrap">
                    English
                  </span>
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    A–Z · {toBanglaDigits(ENGLISH_ALPHABET.length)}টি
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openLearningScreen('RHYMES')}
                  className="toy-card rounded-[24px] p-3 col-span-2 sm:col-span-1 flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-100 to-yellow-100 flex items-center justify-center shadow-inner">
                    <span className="font-display text-3xl font-extrabold text-pink-600 leading-none">♪♫</span>
                  </div>
                  <span className="font-display text-base sm:text-lg font-extrabold text-slate-800 text-center leading-tight">
                    ছড়া
                  </span>
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    বাংলা ও ইংরেজি · {toBanglaDigits(RHYMES.length)}টি
                  </span>
                </button>
              </div>
            </section>

            {/* Leaderboard, Sticker Album & Install bar */}
            <div className="w-full max-w-xl grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playTapSfx(progress.soundEnabled);
                  setScreen('ALBUM');
                }}
                className="toy-btn-violet rounded-[22px] py-3 px-4 flex items-center justify-center gap-2 text-white cursor-pointer min-h-[54px]"
              >
                <Book3DIcon className="w-7 h-7 shrink-0" />
                <span className="font-display text-base sm:text-lg font-extrabold whitespace-nowrap">
                  স্টিকার ({toBanglaDigits(unlockedCount)}/{toBanglaDigits(QUIZ_ITEMS.length)})
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playTapSfx(progress.soundEnabled);
                  setScreen('LEADERBOARD');
                }}
                className="toy-btn-amber rounded-[22px] py-3 px-4 flex items-center justify-center gap-2 text-amber-950 cursor-pointer min-h-[54px]"
              >
                <Medal className="w-6 h-6 shrink-0" />
                <span className="font-display text-base sm:text-lg font-extrabold whitespace-nowrap">
                  লিডারবোর্ড
                </span>
              </button>
            </div>

            {/* Compact Utility Strip: Story · Facebook · Install (Android & iOS) */}
            <div className="w-full max-w-xl grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playTapSfx(progress.soundEnabled);
                  setShowIntro(true);
                }}
                className="toy-btn-rose rounded-[20px] py-2.5 px-2.5 flex items-center justify-center gap-1.5 text-white font-display font-bold text-sm sm:text-base cursor-pointer min-h-[48px] whitespace-nowrap"
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>গল্প দেখো</span>
              </button>

              <a
                href="https://www.facebook.com/share/1ABPvopMNo/"
                target="_blank"
                rel="noopener noreferrer"
                className="toy-btn-sky rounded-[20px] py-2.5 px-2.5 flex items-center justify-center gap-1.5 text-white font-display font-bold text-sm sm:text-base min-h-[48px] whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>Facebook</span>
              </a>

              <PWAInstallButton compact />
            </div>
          </div>
        )}

        {/* ==================== UNLIMITED QUIZ SCREEN ==================== */}
        {screen === 'QUIZ' && currentQuestion && (
          <div className="flex-1 flex flex-col items-center justify-between gap-3.5 py-1 sm:py-2">
            {/* Unlimited Session Bar */}
            <div className="w-full max-w-xl flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-sky-950 font-display font-bold text-base">
                <InfinityIcon className="w-5 h-5 text-emerald-600" />
                <span>{quizMode === 'SOUND' ? 'আওয়াজ কুইজ' : activeCategoryMeta?.labelBn ?? 'সবগুলো'}</span>
                <span aria-hidden="true" className="text-sky-400">·</span>
                <span className="text-amber-700 tabular-nums">
                  এই পর্বে {toBanglaDigits(sessionStars)} তারা
                </span>
              </div>

              <button
                type="button"
                onClick={finishSession}
                className="bg-white/90 hover:bg-white shadow-[0_3px_0_rgba(148,163,184,0.4)] rounded-xl px-3 py-1.5 text-sm font-display font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer min-h-[40px]"
              >
                <Flag className="w-4 h-4 text-emerald-600" />
                <span>শেষ ও ফলাফল</span>
              </button>
            </div>

            {/* Big Friendly Prompt Banner */}
            <div className="toy-surface w-full max-w-xl rounded-[28px] px-4 py-4 sm:py-5 flex items-center justify-between gap-3 animate-pop-in">
              <div className="min-w-0 flex-1">
                {quizMode === 'SOUND' ? (
                  <>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-sky-950 leading-tight">
                      এই আওয়াজ কার?
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-orange-600 mt-0.5">
                      স্পিকারে ট্যাপ করে আবার শোনো!
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-2xl sm:text-4xl font-extrabold text-sky-950 leading-tight">
                      {promptParts?.before}
                      <span className="text-rose-500">{promptParts?.highlight}</span>
                      {promptParts?.after}
                    </p>
                    {currentQuestion.target.hasSpecialSound ? (
                      <p className="text-sm sm:text-base font-semibold text-slate-500 mt-0.5">
                        আওয়াজ: {currentQuestion.target.soundLabelBn}
                      </p>
                    ) : currentQuestion.target.factBn ? (
                      <p className="text-sm sm:text-base font-semibold text-emerald-700 mt-0.5">
                        {currentQuestion.target.factBn}
                      </p>
                    ) : null}
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playQuestionPrompt(
                    currentQuestion,
                    quizMode,
                    progress.soundEnabled,
                    progress.voiceEnabled,
                  );
                }}
                aria-label="আবার শোনো"
                className="toy-btn-amber w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full flex items-center justify-center shrink-0 cursor-pointer animate-pulse-gentle"
              >
                <Speaker3DIcon className="w-9 h-9 sm:w-10 sm:h-10" />
              </button>
            </div>

            {/* Big Tactile 3D Answer Cards */}
            <div
              className={`w-full max-w-3xl grid gap-3.5 sm:gap-5 my-auto ${
                currentQuestion.options.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl'
                  : 'grid-cols-2'
              }`}
            >
              {currentQuestion.options.map((opt) => {
                const isWrong = wrongIds.includes(opt.id);
                const isRightSolved = solved && opt.id === currentQuestion.target.id;
                const isShaking = shakingId === opt.id;

                return (
                  <button
                    key={`${currentQuestion.uid}_${opt.id}`}
                    type="button"
                    onClick={() => handleAnswerTap(opt)}
                    disabled={solved}
                    className={`relative rounded-[30px] p-3 sm:p-5 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      currentQuestion.options.length === 2
                        ? 'aspect-[5/4] sm:aspect-square max-h-[265px] sm:max-h-[320px] w-full'
                        : 'aspect-square max-h-[210px] sm:max-h-[250px] w-full'
                    } ${
                      isRightSolved
                        ? 'toy-card-correct animate-happy-jump z-10'
                        : isWrong
                        ? 'toy-card-wrong opacity-65'
                        : 'toy-card'
                    } ${isShaking ? 'animate-wobble' : ''}`}
                    style={
                      !isRightSolved && !isWrong
                        ? {background: `linear-gradient(180deg, #ffffff 0%, ${opt.tileBg} 100%)`}
                        : undefined
                    }
                  >
                    {isRightSolved && (
                      <div className="absolute top-3 right-3 z-10 animate-pop-in">
                        <Check3DIcon className="w-9 h-9 sm:w-11 sm:h-11" />
                      </div>
                    )}

                    <div className="flex-1 w-full min-h-0 flex items-center justify-center p-1">
                      <ClayArt item={opt} className="w-full h-full max-h-[190px] sm:max-h-[230px]" />
                    </div>

                    {isRightSolved && (
                      <span className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-emerald-700 whitespace-nowrap animate-pop-in">
                        {opt.nameBn}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Warm Feedback & Big Next Button */}
            <div className="w-full max-w-xl min-h-[70px] flex items-center justify-center">
              {feedbackBn && !solved && (
                <div className="toy-surface rounded-2xl px-6 py-3 animate-pop-in text-center">
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-orange-600">
                    {feedbackBn}
                  </p>
                </div>
              )}

              {solved && (
                <button
                  type="button"
                  onClick={goToNextQuestion}
                  className="toy-btn-green w-full sm:w-auto rounded-[24px] py-3.5 px-8 flex items-center justify-center gap-3 text-white cursor-pointer animate-pop-in"
                >
                  <span className="font-display text-xl sm:text-2xl font-extrabold">
                    {feedbackBn || 'পরের প্রশ্ন'}
                  </span>
                  <ArrowRight className="w-7 h-7 stroke-[3]" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* ==================== LEARN / EXPLORE SCREEN ==================== */}
        {screen === 'LEARN' && (
          <div className="flex-1 flex flex-col gap-4 py-2">
            <div className="text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-sky-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.85)]">
                ট্যাপ করো ও শোনো!
              </h2>
            </div>

            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    playTapSfx(progress.soundEnabled);
                    setLearnCategory(cat.id);
                  }}
                  className={`px-4 py-2.5 rounded-2xl font-display font-bold text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer min-h-[46px] ${
                    learnCategory === cat.id
                      ? `${cat.buttonClass} text-white`
                      : 'bg-white/90 text-slate-700 shadow-[0_4px_0_rgba(148,163,184,0.4)]'
                  }`}
                >
                  {cat.labelBn}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-5 pb-6">
              {learnItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleCardExplore(item)}
                  style={{background: `linear-gradient(180deg, #ffffff 0%, ${item.tileBg} 100%)`}}
                  className={`toy-card rounded-[26px] p-3 flex flex-col items-center justify-between gap-1.5 cursor-pointer ${
                    activeCardId === item.id ? 'animate-happy-jump ring-4 ring-amber-400' : ''
                  }`}
                >
                  <div className="w-full aspect-square flex items-center justify-center p-1">
                    <ClayArt item={item} className="w-full h-full" />
                  </div>
                  <div className="w-full flex items-center justify-between gap-1 px-1">
                    <div className="text-left min-w-0">
                      <p className="font-display text-base sm:text-lg font-extrabold text-slate-800 truncate leading-tight">
                        {item.nameBn}
                      </p>
                      <p className="text-xs font-semibold text-slate-500 truncate">
                        {item.factBn || item.soundLabelBn}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                      <Volume2 className="w-5 h-5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ==================== STICKER ALBUM SCREEN ==================== */}
        {screen === 'ALBUM' && (
          <div className="flex-1 flex flex-col gap-4 py-2">
            <div className="toy-surface rounded-[28px] p-4 sm:p-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-sky-950">
                  আমার স্টিকার বই
                </h2>
                <p className="text-sm sm:text-base font-semibold text-slate-600">
                  সঠিক উত্তর দিলে স্টিকার খুলে যাবে!
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Trophy3DIcon className="w-12 h-12 sm:w-14 sm:h-14" />
                <span className="font-display text-2xl font-extrabold text-amber-600 tabular-nums">
                  {toBanglaDigits(unlockedCount)}/{toBanglaDigits(QUIZ_ITEMS.length)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    playTapSfx(progress.soundEnabled);
                    setAlbumCategory(cat.id);
                  }}
                  className={`px-3.5 py-2 rounded-2xl font-display font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] ${
                    albumCategory === cat.id
                      ? `${cat.buttonClass} text-white`
                      : 'bg-white/90 text-slate-700 shadow-[0_3px_0_rgba(148,163,184,0.4)]'
                  }`}
                >
                  {cat.labelBn}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pb-6">
              {albumItems.map((item) => {
                const count = progress.stickers[item.id] ?? 0;
                const unlocked = count > 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCardExplore(item)}
                    className={`rounded-[22px] p-2.5 flex flex-col items-center justify-between gap-1 cursor-pointer transition-transform ${
                      unlocked ? 'toy-card' : 'bg-white/55 border-2 border-dashed border-sky-300'
                    } ${activeCardId === item.id ? 'animate-happy-jump' : ''}`}
                  >
                    <div
                      className={`w-full aspect-square flex items-center justify-center ${
                        unlocked ? '' : 'grayscale opacity-35'
                      }`}
                    >
                      <ClayArt item={item} className="w-full h-full" />
                    </div>
                    <p className="font-display text-xs sm:text-sm font-bold text-slate-800 truncate w-full text-center">
                      {item.nameBn}
                    </p>
                    {unlocked && (
                      <div className="flex items-center gap-0.5 text-amber-600 text-xs font-extrabold">
                        <Star3DIcon className="w-4 h-4" />
                        <span>{toBanglaDigits(count)}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== LEADERBOARD SCREEN ==================== */}
        {screen === 'LEADERBOARD' && (
          <div className="flex-1 flex flex-col items-center gap-4 py-3 max-w-xl w-full mx-auto">
            <div className="toy-surface w-full rounded-[28px] p-5 text-center">
              <Trophy3DIcon className="w-20 h-20 mx-auto mb-2" />
              <h2 className="font-display text-3xl font-extrabold text-sky-950">লিডারবোর্ড</h2>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                {progress.playerName} · মোট {toBanglaDigits(progress.totalStars)} তারা · সর্বোচ্চ{' '}
                {toBanglaDigits(progress.bestSession)}
                {isOnline && livePlayers !== null && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="text-emerald-700 font-bold">
                      লাইভ {toBanglaDigits(Math.max(livePlayers, user ? 1 : 0))} জন
                    </span>
                  </>
                )}
              </p>

              {/* Auth & Refresh Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {!user ? (
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={!isOnline}
                    className="toy-btn-green rounded-2xl px-4 py-2.5 text-white font-display font-bold text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Google দিয়ে স্কোর যুক্ত করো</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={refreshLeaderboard}
                      disabled={leaderboardLoading}
                      className="toy-btn-sky rounded-2xl px-4 py-2.5 text-white font-display font-bold text-sm flex items-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className={`w-4 h-4 ${leaderboardLoading ? 'animate-spin' : ''}`} />
                      <span>রিফ্রেশ</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleGoogleSignOut}
                      className="bg-slate-100 hover:bg-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-700 font-display font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>লগআউট</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  className="bg-amber-100 hover:bg-amber-200 rounded-2xl px-3.5 py-2.5 text-amber-900 font-display font-bold text-sm cursor-pointer"
                >
                  নাম বদলাও
                </button>
              </div>
              {authError && (
                <p className="mt-2 text-xs font-bold text-rose-600">{authError}</p>
              )}
            </div>

            {/* Online Leaderboard List */}
            <div className="w-full space-y-2.5 pb-4">
              {leaderboardRows.length > 0 ? (
                leaderboardRows.map((row, idx) => {
                  const isMe = user?.uid === row.ownerUid;
                  return (
                    <div
                      key={row.id}
                      className={`rounded-[22px] px-4 py-3.5 flex items-center justify-between gap-3 ${
                        isMe
                          ? 'toy-card-correct'
                          : 'toy-card'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-2xl font-display font-extrabold text-lg flex items-center justify-center shrink-0 ${
                            idx === 0
                              ? 'bg-amber-200 text-amber-900'
                              : idx === 1
                              ? 'bg-slate-200 text-slate-800'
                              : idx === 2
                              ? 'bg-orange-200 text-orange-900'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {toBanglaDigits(idx + 1)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-lg font-extrabold text-slate-800 truncate">
                            {row.displayName} {isMe ? '(তুমি)' : ''}
                          </p>
                          <p className="text-xs font-semibold text-slate-500">
                            স্টিকার: {toBanglaDigits(row.unlockedCount)} · সেরা: {toBanglaDigits(row.bestSession)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 font-display text-xl font-extrabold text-amber-600 tabular-nums shrink-0">
                        <Star3DIcon className="w-6 h-6" />
                        <span>{toBanglaDigits(row.totalStars)}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="toy-card w-full rounded-[24px] p-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 font-display font-extrabold text-xl flex items-center justify-center">
                      ১
                    </div>
                    <div>
                      <p className="font-display text-xl font-extrabold text-slate-800">
                        {progress.playerName}
                      </p>
                      <p className="text-xs font-semibold text-slate-500">
                        {isOnline
                          ? 'প্রথম স্কোর যোগ করতে Google দিয়ে যুক্ত হও!'
                          : 'অফলাইন স্কোর সংরক্ষিত আছে'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 font-display text-2xl font-extrabold text-amber-600 tabular-nums">
                    <Star3DIcon className="w-7 h-7" />
                    <span>{toBanglaDigits(progress.totalStars)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== VICTORY SCREEN ==================== */}
        {screen === 'VICTORY' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 py-6 animate-pop-in">
            <Trophy3DIcon className="w-36 h-36 sm:w-44 sm:h-44 animate-float-slow" />

            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-sky-950 drop-shadow-[0_3px_0_rgba(255,255,255,0.9)]">
                সাবাশ! চ্যাম্পিয়ন!
              </h2>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-amber-600 flex items-center justify-center gap-2">
                <Star3DIcon className="w-9 h-9" />
                <span>এই পর্বে {toBanglaDigits(sessionStars)}টি তারা!</span>
              </p>
            </div>

            <div className="w-full max-w-sm flex flex-col gap-3 mt-2">
              <button
                type="button"
                onClick={() => startQuiz(selectedCategory, quizMode)}
                className="toy-btn-green w-full rounded-[24px] py-4 px-6 flex items-center justify-center gap-3 text-white cursor-pointer"
              >
                <RotateCcw className="w-7 h-7 stroke-[3]" />
                <span className="font-display text-2xl sm:text-3xl font-extrabold">আবার খেলো</span>
              </button>

              <button
                type="button"
                onClick={() => setScreen('LEADERBOARD')}
                className="toy-btn-amber w-full rounded-[24px] py-3.5 px-6 flex items-center justify-center gap-2 text-amber-950 cursor-pointer"
              >
                <Medal className="w-6 h-6" />
                <span className="font-display text-xl font-extrabold">লিডারবোর্ড দেখো</span>
              </button>

              <button
                type="button"
                onClick={goHome}
                className="toy-btn-sky w-full rounded-[24px] py-3.5 px-6 flex items-center justify-center gap-3 text-white cursor-pointer"
              >
                <Home3DIcon className="w-7 h-7" />
                <span className="font-display text-xl sm:text-2xl font-extrabold">হোমে যাও</span>
              </button>
            </div>
          </div>
        )}

        {/* ==================== ALPHABET & RHYMES SCREENS ==================== */}
        {screen === 'BN_VOWELS' && (
          <AlphabetSection
            title="বাংলা স্বরবর্ণ"
            subtitle="বর্ণে চাপ দিয়ে উচ্চারণ ও উদাহরণ শুনো"
            lang="bn-BD"
            entries={BANGLA_VOWELS}
            soundEnabled={progress.soundEnabled}
            voiceEnabled={progress.voiceEnabled}
            badgeColorClass="toy-btn-rose"
          />
        )}

        {screen === 'BN_CONSONANTS' && (
          <AlphabetSection
            title="বাংলা ব্যঞ্জনবর্ণ"
            subtitle="বর্ণে চাপ দিয়ে সঠিক উচ্চারণ ও ছবি দেখো"
            lang="bn-BD"
            entries={BANGLA_CONSONANTS}
            soundEnabled={progress.soundEnabled}
            voiceEnabled={progress.voiceEnabled}
            badgeColorClass="toy-btn-sky"
          />
        )}

        {screen === 'ARABIC' && (
          <AlphabetSection
            title="আরবি বর্ণমালা"
            subtitle="হরফ ও তার চারটি রূপ সহজে শিখো"
            lang="ar-SA"
            entries={ARABIC_ALPHABET}
            isArabic
            soundEnabled={progress.soundEnabled}
            voiceEnabled={progress.voiceEnabled}
            badgeColorClass="toy-btn-emerald"
          />
        )}

        {screen === 'ENGLISH' && (
          <AlphabetSection
            title="English Alphabet"
            subtitle="বড় ও ছোট হাতের বর্ণ ও শব্দ শিখো"
            lang="en-US"
            entries={ENGLISH_ALPHABET}
            isEnglish
            soundEnabled={progress.soundEnabled}
            voiceEnabled={progress.voiceEnabled}
            badgeColorClass="toy-btn-violet"
          />
        )}

        {screen === 'RHYMES' && (
          <RhymesSection
            soundEnabled={progress.soundEnabled}
            voiceEnabled={progress.voiceEnabled}
          />
        )}
      </main>

      {!isOnline && (
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 bg-emerald-600 text-white font-display font-bold text-sm px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
          অফলাইন মোডে চলছে
        </div>
      )}

      <ParentCornerModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        playerName={progress.playerName}
        onChangePlayerName={(name) => setProgress((p) => ({...p, playerName: name || 'সোনামণি'}))}
        soundEnabled={progress.soundEnabled}
        onToggleSound={() => setProgress((p) => ({...p, soundEnabled: !p.soundEnabled}))}
        voiceEnabled={progress.voiceEnabled}
        onToggleVoice={() => setProgress((p) => ({...p, voiceEnabled: !p.voiceEnabled}))}
        optionCount={progress.optionCount}
        onChangeOptionCount={(count) => setProgress((p) => ({...p, optionCount: count}))}
        onResetProgress={() =>
          setProgress((p) => ({...p, totalStars: 0, bestSession: 0, stickers: {}}))
        }
      />
      <StoryIntro
        open={showIntro}
        soundEnabled={progress.soundEnabled}
        voiceEnabled={progress.voiceEnabled}
        onFinish={() => setShowIntro(false)}
      />
    </div>
  );
}
