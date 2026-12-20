import React, {useEffect, useState} from 'react';
import {X, RotateCcw, Volume2, VolumeX, Mic, MicOff, Sparkles} from 'lucide-react';
import {PWAInstallButton} from './PWAInstallButton';
import {
  getOfflineAudioDiagnostics,
  playCorrectSfx,
  speakBangla,
  unlockAudio,
  type OfflineAudioDiagnostics,
} from '../audio/soundEngine';

interface ParentCornerModalProps {
  open: boolean;
  onClose: () => void;
  playerName: string;
  onChangePlayerName: (name: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  optionCount: 2 | 4;
  onChangeOptionCount: (count: 2 | 4) => void;
  onResetProgress: () => void;
}

export const ParentCornerModal: React.FC<ParentCornerModalProps> = ({
  open,
  onClose,
  playerName,
  onChangePlayerName,
  soundEnabled,
  onToggleSound,
  voiceEnabled,
  onToggleVoice,
  optionCount,
  onChangeOptionCount,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [diag, setDiag] = useState<OfflineAudioDiagnostics | null>(null);
  const [tested, setTested] = useState(false);

  useEffect(() => {
    if (open) {
      setDiag(getOfflineAudioDiagnostics());
      setTested(false);
    }
  }, [open]);

  if (!open) return null;

  const handleTestAudio = () => {
    unlockAudio();
    playCorrectSfx(true);
    window.setTimeout(() => {
      speakBangla('আসসালামু আলাইকুম! শব্দ ঠিকভাবে কাজ করছে।', true);
    }, 320);
    setDiag(getOfflineAudioDiagnostics());
    setTested(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/45 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md max-h-[90dvh] overflow-y-auto bg-white rounded-t-[28px] sm:rounded-[28px] p-6 pb-safe shadow-2xl animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-extrabold text-slate-800">সেটিংস</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Player Name */}
          <div className="bg-amber-50 rounded-2xl p-4">
            <label htmlFor="player-name-input" className="block font-display font-bold text-slate-700 mb-2 text-base">
              বাচ্চার নাম (লিডারবোর্ডের জন্য)
            </label>
            <input
              id="player-name-input"
              type="text"
              maxLength={20}
              value={playerName}
              onChange={(e) => onChangePlayerName(e.target.value)}
              placeholder="যেমন: আয়ান / মীরা"
              className="w-full rounded-xl border-2 border-amber-200 bg-white px-4 py-2.5 text-base font-semibold text-slate-800 focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Option count for toddler age */}
          <div className="bg-sky-50 rounded-2xl p-4">
            <p className="font-display font-bold text-slate-700 mb-3 text-base">
              কুইজে ছবির সংখ্যা (বয়স অনুযায়ী)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeOptionCount(2)}
                className={`py-3 px-3 rounded-2xl font-display font-bold text-sm cursor-pointer transition-transform active:scale-95 ${
                  optionCount === 2 ? 'toy-btn-green text-white' : 'bg-white text-slate-700 border-2 border-slate-200'
                }`}
              >
                ২টি ছবি (১–২ বছর)
              </button>
              <button
                type="button"
                onClick={() => onChangeOptionCount(4)}
                className={`py-3 px-3 rounded-2xl font-display font-bold text-sm cursor-pointer transition-transform active:scale-95 ${
                  optionCount === 4 ? 'toy-btn-green text-white' : 'bg-white text-slate-700 border-2 border-slate-200'
                }`}
              >
                ৪টি ছবি (২–৪ বছর)
              </button>
            </div>
          </div>

          {/* Sound & Voice switches */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onToggleSound}
              className={`rounded-2xl p-3.5 flex flex-col items-center justify-center gap-1.5 font-display font-bold text-sm cursor-pointer min-h-[76px] ${
                soundEnabled ? 'toy-btn-amber text-amber-950' : 'bg-slate-100 text-slate-500 border-2 border-slate-200'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              <span>আওয়াজ {soundEnabled ? 'চালু' : 'বন্ধ'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleVoice}
              className={`rounded-2xl p-3.5 flex flex-col items-center justify-center gap-1.5 font-display font-bold text-sm cursor-pointer min-h-[76px] ${
                voiceEnabled ? 'toy-btn-sky text-white' : 'bg-slate-100 text-slate-500 border-2 border-slate-200'
              }`}
            >
              {voiceEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
              <span>কথা {voiceEnabled ? 'চালু' : 'বন্ধ'}</span>
            </button>
          </div>

          {/* Offline Audio & Voice Check */}
          <div className="bg-emerald-50 rounded-2xl p-4 space-y-2.5">
            <button
              type="button"
              onClick={handleTestAudio}
              className="toy-btn-emerald w-full py-2.5 px-4 rounded-xl text-white font-display font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>শব্দ ও ভয়েস পরীক্ষা করো</span>
            </button>
            {diag && (
              <div className="text-xs font-semibold text-emerald-900/85 space-y-1 leading-relaxed">
                <p>
                  • অফলাইন সাউন্ড এফেক্ট: {diag.webAudioReady ? 'সচল আছে' : 'পাওয়া যায়নি'}
                </p>
                <p>
                  • অফলাইন বাংলা ভয়েস:{' '}
                  {diag.hasLocalBanglaVoice
                    ? 'ইনস্টল আছে (অফলাইনেও কথা বলবে)'
                    : diag.hasAnyBanglaVoice
                    ? 'অনলাইনে সচল (অফলাইনের জন্য ফোনে বাংলা ভয়েস ডাউনলোড করতে পারেন)'
                    : 'এই ডিভাইসে নেই — প্রাণীর ও খেলার সব সাউন্ড এফেক্ট অফলাইনে সচল থাকবে'}
                </p>
                {tested && <p className="text-emerald-700 font-bold">পরীক্ষার শব্দ বাজানো হয়েছে!</p>}
              </div>
            )}
          </div>

          <a
            href="https://www.facebook.com/share/1ABPvopMNo/"
            target="_blank"
            rel="noopener noreferrer"
            className="toy-btn-sky w-full py-3 px-4 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center gap-2"
          >
            <span>Facebook পেজ ভিজিট করুন</span>
          </a>

          <PWAInstallButton />

          {/* Reset stars with inline confirm */}
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full py-3 rounded-2xl bg-rose-50 text-rose-600 font-display font-bold text-sm flex items-center justify-center gap-2 hover:bg-rose-100 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>তারা ও স্টিকার নতুন করে শুরু</span>
            </button>
          ) : (
            <div className="bg-rose-50 rounded-2xl p-3.5 text-center">
              <p className="text-sm font-semibold text-rose-700 mb-3">
                সব তারা ও স্টিকার মুছে নতুন করে শুরু করবেন?
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="py-2.5 rounded-xl bg-white text-slate-700 font-display font-bold text-sm border border-slate-200 cursor-pointer"
                >
                  না থাক
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="toy-btn-rose py-2.5 rounded-xl text-white font-display font-bold text-sm cursor-pointer"
                >
                  হ্যাঁ, মুছুন
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
