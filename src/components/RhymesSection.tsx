import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Play, Pause, RotateCcw, Music, Volume2, Sparkles} from 'lucide-react';
import {RHYMES, type RhymeItem} from '../data/rhymes';
import {
  playMelodyNote,
  playTapSfx,
  speakText,
  stopAllAudio,
  unlockAudio,
} from '../audio/soundEngine';
import {ExampleArt} from './ExampleArt';

interface RhymesSectionProps {
  soundEnabled: boolean;
  voiceEnabled: boolean;
}

type AudioMode = 'both' | 'melody' | 'voice';

export function RhymesSection({soundEnabled, voiceEnabled}: RhymesSectionProps) {
  const [tab, setTab] = useState<'bn' | 'en'>('bn');
  const tabRhymes = RHYMES.filter((r) => r.lang === tab);
  const [selectedRhymeId, setSelectedRhymeId] = useState<string>(RHYMES[0].id);
  const [currentLineIdx, setCurrentLineIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioMode, setAudioMode] = useState<AudioMode>('both');

  const selectedRhyme: RhymeItem =
    RHYMES.find((r) => r.id === selectedRhymeId) ?? tabRhymes[0];

  const playingRef = useRef(false);
  const lineIdxRef = useRef(0);
  const runTokenRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const clearLocalTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const stopPlayback = useCallback(
    (resetLine = false) => {
      runTokenRef.current += 1;
      playingRef.current = false;
      setIsPlaying(false);
      clearLocalTimers();
      stopAllAudio();
      if (resetLine) {
        lineIdxRef.current = 0;
        setCurrentLineIdx(0);
      }
    },
    [clearLocalTimers],
  );

  // Stop all rhyme audio when leaving screen
  useEffect(() => {
    return () => {
      stopPlayback(false);
    };
  }, [stopPlayback]);

  const scheduleLocal = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  const playLineSequence = useCallback(
    (rhyme: RhymeItem, startIdx: number, mode: AudioMode, token: number) => {
      if (!playingRef.current || token !== runTokenRef.current) return;
      if (startIdx >= rhyme.lines.length) {
        // Finished smoothly
        playingRef.current = false;
        setIsPlaying(false);
        return;
      }

      lineIdxRef.current = startIdx;
      setCurrentLineIdx(startIdx);

      const line = rhyme.lines[startIdx];
      const wantMelody = (mode === 'both' || mode === 'melody') && soundEnabled;
      const wantVoice = (mode === 'both' || mode === 'voice') && voiceEnabled;

      let melodyTotalMs = 0;
      if (wantMelody) {
        line.notes.forEach((note) => {
          const offset = melodyTotalMs;
          scheduleLocal(() => {
            if (!playingRef.current || token !== runTokenRef.current) return;
            playMelodyNote(note.f, note.d / 1000, true, mode === 'both' ? 0.085 : 0.145, 'triangle');
          }, offset);
          melodyTotalMs += note.d;
        });
      } else {
        melodyTotalMs = Math.max(2200, line.text.length * 80);
      }

      if (wantVoice) {
        let voiceDone = false;
        let melodyDone = !wantMelody;

        const maybeAdvance = () => {
          if (!playingRef.current || token !== runTokenRef.current) return;
          if (voiceDone && melodyDone) {
            scheduleLocal(() => playLineSequence(rhyme, startIdx + 1, mode, token), 260);
          }
        };

        speakText(line.text, rhyme.lang === 'bn' ? 'bn-BD' : 'en-US', true, {
          interrupt: false,
          rate: rhyme.lang === 'bn' ? 0.85 : 0.88,
          pitch: 1.08,
          onEnd: () => {
            voiceDone = true;
            maybeAdvance();
          },
        });

        if (wantMelody) {
          scheduleLocal(() => {
            melodyDone = true;
            maybeAdvance();
          }, melodyTotalMs + 100);
        }
      } else {
        scheduleLocal(() => playLineSequence(rhyme, startIdx + 1, mode, token), melodyTotalMs + 220);
      }
    },
    [scheduleLocal, soundEnabled, voiceEnabled],
  );

  const handlePlay = () => {
    unlockAudio();
    if (isPlaying) {
      stopPlayback(false);
      return;
    }
    const startAt = currentLineIdx >= selectedRhyme.lines.length - 1 && !playingRef.current && currentLineIdx > 0
      ? 0
      : currentLineIdx;

    stopAllAudio();
    clearLocalTimers();
    const token = ++runTokenRef.current;
    playingRef.current = true;
    setIsPlaying(true);
    playLineSequence(selectedRhyme, startAt, audioMode, token);
  };

  const handleReplay = () => {
    unlockAudio();
    stopPlayback(true);
    const token = ++runTokenRef.current;
    playingRef.current = true;
    setIsPlaying(true);
    setCurrentLineIdx(0);
    lineIdxRef.current = 0;
    scheduleLocal(() => playLineSequence(selectedRhyme, 0, audioMode, token), 80);
  };

  const handleSwitchTab = (nextTab: 'bn' | 'en') => {
    if (nextTab === tab) return;
    unlockAudio();
    playTapSfx(soundEnabled);
    stopPlayback(true);
    setTab(nextTab);
    const first = RHYMES.find((r) => r.lang === nextTab);
    if (first) setSelectedRhymeId(first.id);
  };

  const handleSelectRhyme = (rhyme: RhymeItem) => {
    unlockAudio();
    playTapSfx(soundEnabled);
    stopPlayback(true);
    setSelectedRhymeId(rhyme.id);
    // Automatically start gently playing when a kid taps a rhyme card
    const token = ++runTokenRef.current;
    playingRef.current = true;
    setIsPlaying(true);
    scheduleLocal(() => playLineSequence(rhyme, 0, audioMode, token), 120);
  };

  return (
    <div className="flex-1 flex flex-col items-center gap-4 py-1 sm:py-2 w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="w-full text-center px-1">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-sky-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]">
          বাংলা ও ইংরেজি ছড়া
        </h2>
        <p className="text-sm sm:text-base font-semibold text-sky-900/75 mt-0.5">
          সুর, এনিমেশন ও ছন্দসহ মজার ছড়া শুনো
        </p>
      </div>

      {/* Separate Bangla / English Tabs */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-md">
        <button
          type="button"
          onClick={() => handleSwitchTab('bn')}
          className={`rounded-2xl py-3 px-4 font-display text-lg font-extrabold cursor-pointer min-h-[50px] ${
            tab === 'bn'
              ? 'toy-btn-pink text-white'
              : 'bg-white/90 text-slate-700 shadow-[0_5px_0_#cbd5e1]'
          }`}
        >
          বাংলা ছড়া
        </button>
        <button
          type="button"
          onClick={() => handleSwitchTab('en')}
          className={`rounded-2xl py-3 px-4 font-display text-lg font-extrabold cursor-pointer min-h-[50px] ${
            tab === 'en'
              ? 'toy-btn-violet text-white'
              : 'bg-white/90 text-slate-700 shadow-[0_5px_0_#cbd5e1]'
          }`}
        >
          English Rhymes
        </button>
      </div>

      {/* Animated 3D Theater Stage */}
      <div
        className={`relative w-full max-w-2xl rounded-[32px] overflow-hidden border-2 border-white shadow-[0_10px_0_rgba(15,23,42,0.18),0_20px_38px_rgba(15,23,42,0.2)] bg-gradient-to-br ${selectedRhyme.stageGradient} p-4 sm:p-6 text-white`}
      >
        {/* Subtle decorative floating music notes & sparkles while playing */}
        {isPlaying && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <Music className="w-7 h-7 text-yellow-200/80 absolute bottom-20 left-6 animate-note-float" />
            <Sparkles className="w-6 h-6 text-white/80 absolute top-8 right-10 animate-note-float" style={{animationDelay: '0.6s'}} />
            <Music className="w-6 h-6 text-pink-200/85 absolute bottom-24 right-8 animate-note-float" style={{animationDelay: '1.1s'}} />
          </div>
        )}

        {/* Title bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold drop-shadow-sm">
              {selectedRhyme.title}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-white/85">
              {selectedRhyme.subtitle}
            </p>
          </div>
          {/* Playback mode toggle */}
          <button
            type="button"
            onClick={() => {
              const nextMode: AudioMode =
                audioMode === 'both' ? 'melody' : audioMode === 'melody' ? 'voice' : 'both';
              setAudioMode(nextMode);
              playTapSfx(soundEnabled);
            }}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl px-3 py-1.5 text-xs font-display font-bold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap min-h-[38px]"
            aria-label="অডিও মোড বদলাও"
          >
            {audioMode === 'melody' ? <Music className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>
              {audioMode === 'both' ? 'সুর + কথা' : audioMode === 'melody' ? 'শুধু সুর' : 'শুধু কথা'}
            </span>
          </button>
        </div>

        {/* Dancing 3D Stage Characters */}
        <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 py-2">
          <div
            className={`w-28 h-28 sm:w-36 sm:h-36 bg-white/20 rounded-full p-2.5 backdrop-blur-sm border border-white/35 flex items-center justify-center ${
              isPlaying ? 'animate-music-bob' : 'animate-float-slow'
            }`}
          >
            <ExampleArt
              itemId={selectedRhyme.heroItemId}
              visualKey={selectedRhyme.heroVisualKey}
              className="w-full h-full drop-shadow-lg"
            />
          </div>

          <div
            className={`w-20 h-20 sm:w-24 sm:h-24 bg-white/15 rounded-full p-2 backdrop-blur-sm border border-white/30 flex items-center justify-center ${
              isPlaying ? 'animate-music-bob' : 'animate-float-sway'
            }`}
            style={{animationDelay: '0.25s'}}
          >
            <ExampleArt
              itemId={selectedRhyme.companionItemId}
              visualKey={selectedRhyme.companionVisualKey}
              className="w-full h-full drop-shadow-md"
            />
          </div>
        </div>

        {/* Synchronized Highlighted Lyrics */}
        <div className="relative z-10 mt-3 bg-white/15 backdrop-blur-sm rounded-[24px] p-3 sm:p-4 border border-white/25 space-y-1.5">
          {selectedRhyme.lines.map((line, idx) => {
            const active = idx === currentLineIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  unlockAudio();
                  stopPlayback(false);
                  const token = ++runTokenRef.current;
                  playingRef.current = true;
                  setIsPlaying(true);
                  setCurrentLineIdx(idx);
                  lineIdxRef.current = idx;
                  playLineSequence(selectedRhyme, idx, audioMode, token);
                }}
                className={`w-full text-center rounded-2xl px-3 py-1.5 font-display transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-white text-sky-950 font-extrabold text-lg sm:text-xl shadow-md scale-[1.02]'
                    : 'text-white/85 font-semibold text-base sm:text-lg hover:bg-white/10'
                }`}
              >
                {line.text}
              </button>
            );
          })}
        </div>

        {/* Big 3D Play / Pause / Replay Controls */}
        <div className="relative z-10 mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePlay}
            className="toy-btn-green flex-1 max-w-[200px] h-14 rounded-2xl px-5 flex items-center justify-center gap-2 text-white font-display text-xl font-extrabold cursor-pointer"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white" />}
            <span>{isPlaying ? 'থামাও' : 'চালু করো'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="toy-btn-amber h-14 rounded-2xl px-5 flex items-center justify-center gap-2 text-amber-950 font-display text-lg font-extrabold cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 stroke-[2.8]" />
            <span>আবার</span>
          </button>
        </div>
      </div>

      {/* Rhyme Picker Cards Grid */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {tabRhymes.map((rhyme) => {
          const isSelected = rhyme.id === selectedRhyme.id;
          return (
            <button
              key={rhyme.id}
              type="button"
              onClick={() => handleSelectRhyme(rhyme)}
              className={`rounded-[24px] p-3 flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer transition-transform ${
                isSelected ? 'toy-card-correct' : 'toy-card'
              }`}
            >
              <div className="w-16 h-16 flex items-center justify-center">
                <ExampleArt
                  itemId={rhyme.heroItemId}
                  visualKey={rhyme.heroVisualKey}
                  className="w-full h-full"
                />
              </div>
              <span className="font-display text-sm sm:text-base font-extrabold text-slate-800 leading-tight">
                {rhyme.title}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                {rhyme.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
