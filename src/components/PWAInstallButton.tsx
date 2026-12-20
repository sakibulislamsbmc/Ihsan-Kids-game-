import React, {useState} from 'react';
import {Download, Share, MoreVertical, PlusSquare, Smartphone, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({compact = false}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [tab, setTab] = useState<'android' | 'ios'>(isIOS ? 'ios' : 'android');

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (!ok) {
        setTab(isIOS ? 'ios' : 'android');
        setShowGuide(true);
      }
      return;
    }
    setTab(isIOS ? 'ios' : 'android');
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="অ্যাপ ইনস্টল করো"
        className={
          compact
            ? 'toy-btn-emerald w-full rounded-[20px] py-2.5 px-3 flex items-center justify-center gap-1.5 text-white font-display font-bold text-sm sm:text-base cursor-pointer min-h-[48px] whitespace-nowrap'
            : 'toy-btn-emerald w-full px-5 py-3 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center gap-2 min-h-[52px] cursor-pointer whitespace-nowrap'
        }
      >
        <Download className={compact ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
        <span>ইনস্টল</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full sm:max-w-sm bg-white rounded-t-[28px] sm:rounded-[28px] p-5 pb-safe shadow-2xl animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </span>
                <h3 className="font-display text-xl font-extrabold text-slate-800">
                  মোবাইলে ইনস্টল করুন
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="বন্ধ করুন"
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Android / iOS switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl mb-4">
              <button
                type="button"
                onClick={() => setTab('android')}
                className={`py-2 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                  tab === 'android'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Android
              </button>
              <button
                type="button"
                onClick={() => setTab('ios')}
                className={`py-2 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                  tab === 'ios'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                iOS / iPhone
              </button>
            </div>

            {tab === 'android' ? (
              <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <div className="flex items-start gap-2.5 bg-emerald-50 rounded-2xl p-3">
                  <MoreVertical className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <p>
                    ১. ব্রাউজারের (Chrome) উপরের ডানদিকে <strong>⋮ (মেনু)</strong> বাটনে ট্যাপ করুন।
                  </p>
                </div>
                <div className="flex items-start gap-2.5 bg-emerald-50 rounded-2xl p-3">
                  <Download className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <p>
                    ২. এরপর <strong>“Install app”</strong> বা <strong>“Add to Home screen”</strong> সিলেক্ট করুন।
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <div className="flex items-start gap-2.5 bg-sky-50 rounded-2xl p-3">
                  <Share className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <p>
                    ১. Safari ব্রাউজারের নিচে <strong>Share (↑)</strong> বাটনে ট্যাপ করুন।
                  </p>
                </div>
                <div className="flex items-start gap-2.5 bg-sky-50 rounded-2xl p-3">
                  <PlusSquare className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <p>
                    ২. নিচে স্ক্রল করে <strong>“Add to Home Screen”</strong> সিলেক্ট করুন।
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="toy-btn-green mt-4 w-full rounded-2xl py-3 text-white font-display font-extrabold text-base cursor-pointer"
            >
              বুঝেছি
            </button>
          </div>
        </div>
      )}
    </>
  );
};
