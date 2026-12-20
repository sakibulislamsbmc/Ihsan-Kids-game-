import React, {useCallback, useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Volume2, RotateCcw} from 'lucide-react';
import type {AlphabetEntry} from '../data/alphabets';
import {toBanglaDigits} from '../data/items';
import {
  playLetterChime,
  playTapSfx,
  scheduleAudioTimer,
  speakText,
  stopAllAudio,
  unlockAudio,
  type SpeechLang,
} from '../audio/soundEngine';
import {ExampleArt} from './ExampleArt';

interface AlphabetSectionProps {
  title: string;
  subtitle: string;
  lang: SpeechLang;
  entries: AlphabetEntry[];
  isArabic?: boolean;
  isEnglish?: boolean;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  badgeColorClass: string;
}

export function AlphabetSection({
  title,
  subtitle,
  lang,
  entries,
  isArabic = false,
  isEnglish = false,
  soundEnabled,
  voiceEnabled,
  badgeColorClass,
}: AlphabetSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [bounceKey, setBounceKey] = useState(0);

  const selected = entries[selectedIdx] ?? entries[0];

  const speakEntry = useCallback(
    (entry: AlphabetEntry) => {
      unlockAudio();
      stopAllAudio();
      setSpeakingId(entry.id);
      setBounceKey((k) => k + 1);
      playLetterChime(soundEnabled);

      if (!voiceEnabled) {
        scheduleAudioTimer(() => setSpeakingId((curr) => (curr === entry.id ? null : curr)), 650);
        return;
      }

      // Speak the letter clearly first, then the familiar example word cleanly without overlap
      speakText(entry.speakLetter, lang, true, {
        interrupt: false,
        onEnd: () => {
          scheduleAudioTimer(() => {
            speakText(entry.speakExample, lang, true, {
              interrupt: false,
              onEnd: () => setSpeakingId((curr) => (curr === entry.id ? null : curr)),
            });
          }, 180);
        },
      });
    },
    [lang, soundEnabled, voiceEnabled],
  );

  // Stop any playing speech or audio when switching sections / leaving
  useEffect(() => {
    setSelectedIdx(0);
    setSpeakingId(null);
    return () => {
      stopAllAudio();
    };
  }, [title]);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    const entry = entries[idx];
    if (entry) speakEntry(entry);
  };

  const handlePrev = () => {
    const nextIdx = (selectedIdx - 1 + entries.length) % entries.length;
    playTapSfx(soundEnabled);
    handleSelect(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (selectedIdx + 1) % entries.length;
    playTapSfx(soundEnabled);
    handleSelect(nextIdx);
  };

  const isPlaying = speakingId === selected.id;

  return (
    <div className="flex-1 flex flex-col items-center gap-4 py-1 sm:py-2 w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="w-full text-center px-1">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-sky-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]">
          {title}
        </h2>
        <p className="text-sm sm:text-base font-semibold text-sky-900/75 mt-0.5">
          {subtitle} · {toBanglaDigits(entries.length)}টি বর্ণ
        </p>
      </div>

      {/* Big Interactive 3D Spotlight Card */}
      <div
        className={`w-full max-w-2xl rounded-[32px] p-4 sm:p-6 border-2 border-white transition-all duration-200 ${
          isPlaying ? 'animate-speak-pulse' : ''
        }`}
        style={{
          background: `linear-gradient(180deg, #ffffff 0%, ${selected.bg} 100%)`,
          boxShadow: `0 10px 0 ${selected.accent}, 0 18px 34px rgba(15,23,42,0.12), inset 0 3px 0 rgba(255,255,255,0.95)`,
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_1fr] items-center gap-4">
          {/* Letter Hero Side */}
          <button
            key={`${selected.id}-${bounceKey}`}
            type="button"
            onClick={() => speakEntry(selected)}
            className={`flex flex-col items-center justify-center rounded-[28px] bg-white/85 py-4 px-3 shadow-inner cursor-pointer active:scale-95 transition-transform ${
              isPlaying ? 'animate-happy-jump' : ''
            }`}
            aria-label={`${selected.name} শুনো`}
          >
            <div className="flex items-baseline justify-center gap-2" dir={isArabic ? 'rtl' : 'ltr'}>
              <span
                className={`${isArabic ? 'font-arabic text-7xl sm:text-8xl' : 'font-display text-7xl sm:text-8xl'} font-extrabold leading-none ${selected.textClass} drop-shadow-[0_4px_0_rgba(15,23,42,0.08)]`}
              >
                {selected.letter}
              </span>
              {isEnglish && selected.subLetter && (
                <span className="font-display text-6xl sm:text-7xl font-extrabold leading-none text-slate-700/85">
                  {selected.subLetter}
                </span>
              )}
            </div>

            <div className="mt-2 flex items-center gap-2">
              <span className="font-display text-xl sm:text-2xl font-extrabold text-slate-800">
                {selected.name}
              </span>
              {selected.nameHelper && (
                <span className="text-sm font-bold text-slate-500">({selected.nameHelper})</span>
              )}
            </div>

            {/* Arabic Connected Forms Strip */}
            {isArabic && selected.arabicForms && (
              <div
                dir="rtl"
                className="mt-3 w-full grid grid-cols-4 gap-1.5 text-center"
                aria-label="আরবি হরফের চারটি রূপ"
              >
                {[
                  {label: 'একক', form: selected.arabicForms.isolated},
                  {label: 'শুরু', form: selected.arabicForms.initial},
                  {label: 'মাঝে', form: selected.arabicForms.medial},
                  {label: 'শেষে', form: selected.arabicForms.final},
                ].map((f) => (
                  <div key={f.label} className="bg-slate-50 rounded-xl py-1 px-1 border border-slate-200/80">
                    <div className="font-arabic text-2xl font-bold text-emerald-700 leading-tight">
                      {f.form}
                    </div>
                    <div className="text-[10px] font-bold text-slate-500">{f.label}</div>
                  </div>
                ))}
              </div>
            )}
          </button>

          {/* Example Visual & Word Side */}
          <button
            type="button"
            onClick={() => speakEntry(selected)}
            className="flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center animate-float-slow">
              <ExampleArt
                itemId={selected.itemId}
                visualKey={selected.visualKey}
                className="w-full h-full drop-shadow-md"
              />
            </div>

            <div className="text-center">
              <p
                dir={isArabic ? 'rtl' : 'ltr'}
                className={`${isArabic ? 'font-arabic text-3xl' : 'font-display text-2xl sm:text-3xl'} font-extrabold text-slate-900 leading-tight`}
              >
                {selected.exampleWord}
              </p>
              {selected.exampleMeaningBn && (
                <p className="text-sm sm:text-base font-bold text-slate-600 mt-0.5">
                  অর্থ: {selected.exampleMeaningBn}
                </p>
              )}
            </div>
          </button>
        </div>

        {/* Big Touch Controls: Prev · Repeat Audio · Next */}
        <div className="mt-4 flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="আগের বর্ণ"
            className="toy-btn-sky w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-7 h-7 stroke-[3]" />
          </button>

          <button
            type="button"
            onClick={() => speakEntry(selected)}
            className={`${badgeColorClass} flex-1 max-w-xs h-12 sm:h-14 rounded-2xl px-4 flex items-center justify-center gap-2 text-white font-display text-lg sm:text-xl font-extrabold cursor-pointer`}
          >
            {isPlaying ? <RotateCcw className="w-5 h-5" /> : <Volume2 className="w-6 h-6" />}
            <span className="whitespace-nowrap">আবার শুনো</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="পরের বর্ণ"
            className="toy-btn-sky w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white cursor-pointer shrink-0"
          >
            <ChevronRight className="w-7 h-7 stroke-[3]" />
          </button>
        </div>
      </div>

      {/* Responsive 3D Interactive Letter Tile Grid */}
      <div
        dir={isArabic ? 'rtl' : 'ltr'}
        className={`w-full grid gap-2.5 sm:gap-3 ${
          entries.length <= 12
            ? 'grid-cols-4 sm:grid-cols-6'
            : 'grid-cols-4 sm:grid-cols-6 md:grid-cols-8'
        }`}
      >
        {entries.map((entry, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => handleSelect(idx)}
              style={{
                background: isActive
                  ? `linear-gradient(180deg, #ffffff 0%, ${entry.bg} 100%)`
                  : entry.bg,
                boxShadow: isActive
                  ? undefined
                  : `0 6px 0 ${entry.accent}, 0 10px 18px rgba(15,23,42,0.08), inset 0 2px 0 rgba(255,255,255,0.9)`,
              }}
              className={`rounded-[20px] py-2.5 px-1.5 min-h-[68px] sm:min-h-[76px] flex flex-col items-center justify-center cursor-pointer transition-transform active:translate-y-1 ${
                isActive ? 'toy-letter-active ring-0' : 'hover:-translate-y-0.5'
              }`}
              aria-label={entry.name}
            >
              <span
                className={`${isArabic ? 'font-arabic text-3xl sm:text-4xl' : 'font-display text-2xl sm:text-3xl'} font-extrabold leading-none ${entry.textClass}`}
              >
                {entry.letter}
                {isEnglish && entry.subLetter ? (
                  <span className="text-xl sm:text-2xl text-slate-600 ml-0.5">{entry.subLetter}</span>
                ) : null}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-slate-600 mt-1 truncate max-w-full px-1">
                {isArabic ? entry.name : entry.exampleWord.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
