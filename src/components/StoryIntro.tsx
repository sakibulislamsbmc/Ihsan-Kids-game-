import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Volume2, VolumeX, FastForward, Play} from 'lucide-react';
import {getItemById} from '../data/items';
import {ClayArt} from './ClayArt';
import {Star3DIcon, Trophy3DIcon} from './Icons3D';
import {
  playCelebrateFanfare,
  playCorrectSfx,
  playItemSound,
  speakBangla,
  stopSpeaking,
  unlockAudio,
} from '../audio/soundEngine';

interface StoryIntroProps {
  open: boolean;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onFinish: () => void;
}

interface StoryScene {
  id: string;
  durationMs: number;
  bgGradient: string;
  headlineBn: string;
  sublineBn: string;
  voiceBn: string;
  soundAction: 'islamic' | 'animal' | 'nature' | 'bd_islamic' | 'victory';
  itemIds: string[];
  showLogo?: boolean;
  showTrophy?: boolean;
}

const SCENES: StoryScene[] = [
  {
    id: 'welcome',
    durationMs: 3200,
    bgGradient: 'linear-gradient(180deg, #38BDF8 0%, #BAE6FD 52%, #DCFCE7 100%)',
    headlineBn: 'আসসালামু আলাইকুম!',
    sublineBn: 'স্বাগতম ihsan Kids-এ — ছোটদের মজার জগৎ',
    voiceBn: 'আসসালামু আলাইকুম! স্বাগতম ইহসান কিডস-এ!',
    soundAction: 'islamic',
    itemIds: [],
    showLogo: true,
  },
  {
    id: 'animals',
    durationMs: 3200,
    bgGradient: 'linear-gradient(180deg, #FDE68A 0%, #FED7AA 55%, #DCFCE7 100%)',
    headlineBn: 'প্রাণী আর মিষ্টি আওয়াজ!',
    sublineBn: 'বিড়াল, গরু, হাতি, সিংহ ও পাখির ডাক শোনো',
    voiceBn: 'এখানে আছে মজার সব প্রাণী আর তাদের মিষ্টি আওয়াজ!',
    soundAction: 'animal',
    itemIds: ['cat', 'cow', 'elephant', 'lion'],
  },
  {
    id: 'nature',
    durationMs: 3200,
    bgGradient: 'linear-gradient(180deg, #A7F3D0 0%, #DCFCE7 55%, #FEF9C3 100%)',
    headlineBn: 'ফুল, গাছ আর মিষ্টি ফল!',
    sublineBn: 'গোলাপ, শাপলা, আম গাছ ও রকমারি ফল চেনো',
    voiceBn: 'চিনবে সুন্দর ফুল, সবুজ গাছ আর মিষ্টি ফল!',
    soundAction: 'nature',
    itemIds: ['rose', 'shapla', 'mango_tree', 'mango'],
  },
  {
    id: 'bd_islamic',
    durationMs: 3600,
    bgGradient: 'linear-gradient(180deg, #6EE7B7 0%, #CCFBF1 52%, #E0F2FE 100%)',
    headlineBn: 'বাংলাদেশ ও ইসলামিক শিক্ষা!',
    sublineBn: 'জাতীয় প্রতীক, স্মৃতিসৌধ, মসজিদ, কাবা ও কুরআন',
    voiceBn: 'শিখবে প্রিয় বাংলাদেশ আর সুন্দর ইসলামিক শিক্ষা!',
    soundAction: 'bd_islamic',
    itemIds: ['bd_flag', 'smriti_soudho', 'mosque', 'quran'],
  },
  {
    id: 'play',
    durationMs: 3200,
    bgGradient: 'linear-gradient(180deg, #60A5FA 0%, #C4B5FD 50%, #FDE68A 100%)',
    headlineBn: 'খেলে খেলে তারা জেতো!',
    sublineBn: 'ভুল উত্তরে পয়েন্ট কাটে না — আনলিমিটেড মজা!',
    voiceBn: 'খেলে খেলে তারা জেতো, চলো শুরু করি!',
    soundAction: 'victory',
    itemIds: ['kaaba', 'shaheed_minar'],
    showTrophy: true,
  },
];

export const StoryIntro: React.FC<StoryIntroProps> = ({
  open,
  soundEnabled,
  voiceEnabled,
  onFinish,
}) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [muted, setMuted] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const startedAtRef = useRef(0);

  const currentScene = SCENES[sceneIdx];

  const sceneItems = useMemo(
    () => currentScene.itemIds.map((id) => getItemById(id)).filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [currentScene],
  );

  // Reset when opened
  useEffect(() => {
    if (!open) return;
    setSceneIdx(0);
    setProgressPct(0);
    startedAtRef.current = Date.now();
    return () => {
      stopSpeaking();
    };
  }, [open]);

  // Play gentle cartoon SFX & Bengali voiceover per scene
  useEffect(() => {
    if (!open || muted) return;
    const allowSfx = soundEnabled;
    const allowVoice = voiceEnabled;

    const timer = window.setTimeout(() => {
      if (currentScene.soundAction === 'islamic') {
        playItemSound('islamic_chime', allowSfx);
      } else if (currentScene.soundAction === 'animal') {
        playItemSound('cat', allowSfx);
      } else if (currentScene.soundAction === 'nature') {
        playItemSound('bird', allowSfx);
      } else if (currentScene.soundAction === 'bd_islamic') {
        playItemSound('bd_chime', allowSfx);
      } else {
        playCelebrateFanfare(allowSfx);
      }

      if (allowVoice) {
        window.setTimeout(() => {
          speakBangla(currentScene.voiceBn, true);
        }, 280);
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [open, sceneIdx, muted, soundEnabled, voiceEnabled, currentScene]);

  // Auto-advance scenes smoothly with progress bar
  useEffect(() => {
    if (!open) return;
    startedAtRef.current = Date.now();
    setProgressPct(0);

    const tick = window.setInterval(() => {
      const elapsed = Date.now() - startedAtRef.current;
      const pct = Math.min(100, (elapsed / currentScene.durationMs) * 100);
      setProgressPct(pct);
    }, 45);

    const advance = window.setTimeout(() => {
      if (sceneIdx + 1 >= SCENES.length) {
        stopSpeaking();
        onFinish();
      } else {
        setSceneIdx((idx) => idx + 1);
      }
    }, currentScene.durationMs);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(advance);
    };
  }, [open, sceneIdx, currentScene.durationMs, onFinish]);

  if (!open) return null;

  const handleToggleSound = () => {
    unlockAudio();
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (nextMuted) {
      stopSpeaking();
    } else {
      playCorrectSfx(true);
      if (voiceEnabled) {
        speakBangla(currentScene.voiceBn, true);
      }
    }
  };

  const handleSkip = () => {
    unlockAudio();
    stopSpeaking();
    onFinish();
  };

  const handleTapStage = () => {
    // Helps unlock Web Audio & Speech on first mobile tap
    unlockAudio();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col overflow-hidden select-none"
      style={{background: currentScene.bgGradient, transition: 'background 500ms ease'}}
      onClick={handleTapStage}
      role="dialog"
      aria-label="ihsan Kids গল্পের পরিচিতি"
    >
      {/* Cinematic rotating sunburst rays */}
      <div
        className="pointer-events-none absolute inset-[-40%] opacity-25 animate-cine-rays"
        style={{
          background:
            'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.9) 0deg 14deg, transparent 14deg 30deg)',
        }}
        aria-hidden="true"
      />

      {/* Top Cinematic Progress Bars + Controls */}
      <div className="relative z-20 pt-safe pt-3 px-4 max-w-2xl w-full mx-auto flex flex-col gap-3">
        <div className="grid grid-cols-5 gap-1.5">
          {SCENES.map((s, idx) => (
            <div key={s.id} className="h-2 rounded-full bg-white/45 overflow-hidden shadow-xs">
              <div
                className="h-full rounded-full bg-amber-400 transition-[width] duration-75 ease-linear"
                style={{
                  width: idx < sceneIdx ? '100%' : idx === sceneIdx ? `${progressPct}%` : '0%',
                }}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleToggleSound();
            }}
            aria-label={muted ? 'আওয়াজ চালু করো' : 'আওয়াজ বন্ধ করো'}
            className="bg-white/90 hover:bg-white rounded-2xl px-3.5 py-2 shadow-md flex items-center gap-1.5 font-display font-bold text-sm text-sky-950 cursor-pointer min-h-[42px]"
          >
            {muted ? <VolumeX className="w-5 h-5 text-rose-500" /> : <Volume2 className="w-5 h-5 text-emerald-600" />}
            <span>{muted ? 'সাউন্ড চালু' : 'সাউন্ড'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSkip();
            }}
            className="toy-btn-amber rounded-2xl px-4 py-2 font-display font-extrabold text-sm text-amber-950 flex items-center gap-1.5 cursor-pointer min-h-[42px]"
          >
            <span>স্কিপ করো</span>
            <FastForward className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Animated Cartoon Stage */}
      <div
        key={currentScene.id}
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 text-center gap-6 animate-cine-scene"
      >
        {/* Floating decorative 3D stars */}
        <div className="pointer-events-none absolute top-[18%] left-[10%] animate-float-slow opacity-90">
          <Star3DIcon className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>
        <div className="pointer-events-none absolute top-[22%] right-[10%] animate-float-sway opacity-90">
          <Star3DIcon className="w-9 h-9 sm:w-11 sm:h-11" />
        </div>

        {/* Scene Visual Centerpiece */}
        {currentScene.showLogo && (
          <div className="animate-cine-actor toy-surface bg-[#fbfaf7] rounded-[36px] p-3 w-64 h-44 sm:w-80 sm:h-52 flex items-center justify-center border-4 border-white shadow-2xl overflow-hidden">
            <img
              src="/assets/aistudio/20261220_153043_cafdbd00.jpg"
              alt="ihsan Kids"
              className="w-full h-full object-contain scale-[1.48] select-none pointer-events-none"
            />
          </div>
        )}

        {!currentScene.showLogo && !currentScene.showTrophy && (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 w-full max-w-sm sm:max-w-md">
            {sceneItems.map((item, idx) => (
              <div
                key={item.id}
                style={{animationDelay: `${idx * 140}ms`}}
                className="animate-cine-actor toy-card rounded-[28px] p-3 aspect-square flex flex-col items-center justify-center gap-1"
              >
                <div className="flex-1 w-full min-h-0 flex items-center justify-center">
                  <ClayArt item={item} className="w-full h-full" />
                </div>
                <span className="font-display text-sm sm:text-base font-extrabold text-slate-800 whitespace-nowrap">
                  {item.nameBn}
                </span>
              </div>
            ))}
          </div>
        )}

        {currentScene.showTrophy && (
          <div className="flex flex-col items-center gap-4">
            <div className="animate-cine-actor">
              <Trophy3DIcon className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-xl" />
            </div>
            <div className="flex items-center gap-4">
              {sceneItems.map((item, idx) => (
                <div
                  key={item.id}
                  style={{animationDelay: `${220 + idx * 140}ms`}}
                  className="animate-cine-actor toy-card rounded-3xl p-2 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center"
                >
                  <ClayArt item={item} className="w-full h-full" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cinematic Subtitle Card */}
        <div className="animate-cine-caption max-w-lg w-full toy-surface bg-white/95 rounded-[28px] px-6 py-4 border-2 border-white">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-sky-950 leading-tight">
            {currentScene.headlineBn}
          </h2>
          <p className="mt-1 text-base sm:text-lg font-semibold text-slate-600">
            {currentScene.sublineBn}
          </p>
        </div>
      </div>

      {/* Bottom quick Play CTA */}
      <div className="relative z-20 pb-safe pb-5 px-5 flex justify-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          className="toy-btn-green rounded-[24px] px-8 py-3.5 text-white font-display font-extrabold text-xl flex items-center gap-2.5 cursor-pointer"
        >
          <Play className="w-6 h-6 fill-white" />
          <span>{sceneIdx === SCENES.length - 1 ? 'এখনই খেলো!' : 'খেলতে যাও'}</span>
        </button>
      </div>

      {/* Rolling meadow foreground */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-24 sm:h-32 z-0 opacity-85"
        aria-hidden="true"
      >
        <path d="M0,75 C320,10 680,120 1040,55 C1240,20 1380,65 1440,50 L1440,160 L0,160 Z" fill="#4ADE80" />
        <path d="M0,115 C360,70 760,145 1120,100 C1280,82 1380,110 1440,102 L1440,160 L0,160 Z" fill="#22C55E" />
      </svg>
    </div>
  );
};
