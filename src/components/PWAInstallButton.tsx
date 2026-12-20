import React, {useState} from 'react';
import {Download} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({compact = false}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`toy-btn-sky text-white font-display font-bold rounded-2xl flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'px-3.5 py-2 text-sm min-h-[44px]' : 'w-full px-5 py-3 text-base min-h-[52px]'
        }`}
      >
        <Download className="w-5 h-5" />
        <span>অ্যাপ ইনস্টল</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`toy-btn-sky text-white font-display font-bold rounded-2xl flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
            compact ? 'px-3.5 py-2 text-sm min-h-[44px]' : 'w-full px-5 py-3 text-base min-h-[52px]'
          }`}
        >
          <Download className="w-5 h-5" />
          <span>হোম স্ক্রিনে রাখো</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="toy-surface w-full max-w-sm rounded-3xl p-6 text-center animate-pop-in">
              <h3 className="font-display text-xl font-bold text-slate-800">আইফোনে সেভ করুন</h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                ১. নিচে Safari-র <strong>Share</strong> বোতামে ট্যাপ করুন।
                <br />
                ২. এরপর <strong>Add to Home Screen</strong> সিলেক্ট করুন।
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="toy-btn-green mt-5 w-full rounded-2xl py-3 text-white font-display font-bold text-base cursor-pointer"
              >
                ঠিক আছে
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
