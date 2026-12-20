import React from 'react';
import {getItemById} from '../data/items';
import {ClayArt} from './ClayArt';

interface ExampleArtProps {
  itemId?: string;
  visualKey?: string;
  className?: string;
  alt?: string;
}

function ToySvg({children, className = 'w-full h-full'}: {children: React.ReactNode; className?: string}) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="60" cy="105" rx="34" ry="8" fill="#0f172a" fillOpacity="0.1" />
      {children}
    </svg>
  );
}

function CustomVisual({visualKey, className = 'w-full h-full'}: {visualKey: string; className?: string}) {
  switch (visualKey) {
    case 'snake':
      return (
        <ToySvg className={className}>
          <path d="M26 88C26 70 92 74 92 54C92 38 66 36 52 44C38 52 40 30 62 28" stroke="#16a34a" strokeWidth="18" strokeLinecap="round" />
          <path d="M26 88C26 70 92 74 92 54C92 38 66 36 52 44C38 52 40 30 62 28" stroke="#4ade80" strokeWidth="10" strokeLinecap="round" />
          <circle cx="72" cy="28" r="14" fill="#22c55e" />
          <circle cx="68" cy="24" r="3" fill="#fff" />
          <circle cx="68" cy="24" r="1.5" fill="#0f172a" />
          <circle cx="77" cy="25" r="3" fill="#fff" />
          <circle cx="77" cy="25" r="1.5" fill="#0f172a" />
          <path d="M84 30L94 28M84 31L94 35" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="46" cy="74" r="4" fill="#facc15" opacity="0.8" />
          <circle cx="68" cy="70" r="4" fill="#facc15" opacity="0.8" />
          <circle cx="88" cy="54" r="4" fill="#facc15" opacity="0.8" />
        </ToySvg>
      );

    case 'mouse':
      return (
        <ToySvg className={className}>
          <path d="M88 84C104 82 108 62 96 56" stroke="#f472b6" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="62" cy="74" rx="30" ry="22" fill="#94a3b8" />
          <ellipse cx="62" cy="78" rx="22" ry="12" fill="#cbd5e1" />
          <circle cx="42" cy="46" r="14" fill="#94a3b8" />
          <circle cx="42" cy="46" r="8" fill="#fbcfe8" />
          <circle cx="68" cy="44" r="14" fill="#94a3b8" />
          <circle cx="68" cy="44" r="8" fill="#fbcfe8" />
          <circle cx="48" cy="64" r="3.5" fill="#0f172a" />
          <circle cx="34" cy="74" r="4.5" fill="#fb7185" />
          <path d="M24 72L32 74M24 78L32 75" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        </ToySvg>
      );

    case 'eagle':
      return (
        <ToySvg className={className}>
          <path d="M16 56C26 32 48 36 60 52C72 36 94 32 104 56C90 60 76 62 60 70C44 62 30 60 16 56Z" fill="#78350f" />
          <path d="M28 50C38 40 50 44 60 54C70 44 82 40 92 50" stroke="#a16207" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="44" r="15" fill="#fefce8" />
          <path d="M60 46L70 51L60 56Z" fill="#f59e0b" />
          <circle cx="55" cy="42" r="2.8" fill="#0f172a" />
          <circle cx="65" cy="42" r="2.8" fill="#0f172a" />
          <ellipse cx="60" cy="74" rx="14" ry="18" fill="#92400e" />
          <path d="M52 90L48 98M68 90L72 98" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        </ToySvg>
      );

    case 'camel':
      return (
        <ToySvg className={className}>
          <rect x="34" y="72" width="9" height="28" rx="4" fill="#d97706" />
          <rect x="52" y="74" width="9" height="26" rx="4" fill="#b45309" />
          <rect x="70" y="74" width="9" height="26" rx="4" fill="#d97706" />
          <rect x="82" y="72" width="9" height="28" rx="4" fill="#b45309" />
          <path d="M30 68C30 48 48 44 58 56C66 36 88 36 92 64C92 78 78 82 60 82C42 82 30 78 30 68Z" fill="#f59e0b" />
          <path d="M36 62C28 52 24 38 30 30L42 32C38 42 40 52 46 58" fill="#f59e0b" />
          <ellipse cx="29" cy="31" rx="14" ry="10" fill="#fbbf24" />
          <circle cx="25" cy="28" r="2.5" fill="#0f172a" />
          <path d="M22 36Q28 39 33 35" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
        </ToySvg>
      );

    case 'sunrise':
      return (
        <ToySvg className={className}>
          <circle cx="60" cy="64" r="26" fill="#fde047" />
          <circle cx="60" cy="64" r="19" fill="#f59e0b" />
          {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 60 + Math.cos(rad) * 32;
            const y1 = 64 - Math.sin(rad) * 32;
            const x2 = 60 + Math.cos(rad) * 44;
            const y2 = 64 - Math.sin(rad) * 44;
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />;
          })}
          <path d="M16 74Q40 58 60 72Q80 58 104 74L104 98L16 98Z" fill="#22c55e" />
          <path d="M16 82Q60 70 104 82L104 98L16 98Z" fill="#0ea5e9" />
        </ToySvg>
      );

    case 'seasons':
      return (
        <ToySvg className={className}>
          <circle cx="42" cy="42" r="20" fill="#fde047" />
          <circle cx="42" cy="42" r="13" fill="#f59e0b" />
          <path d="M62 46C62 36 74 30 82 36C92 32 102 40 98 50C100 58 92 64 82 64L66 64C58 64 56 54 62 46Z" fill="#93c5fd" />
          <path d="M72 72L68 82M86 72L82 82" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="82" r="14" fill="#fb7185" />
          <circle cx="40" cy="82" r="6" fill="#fef08a" />
          <path d="M40 96V102" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        </ToySvg>
      );

    case 'ektara':
      return (
        <ToySvg className={className}>
          <path d="M58 24L40 76M62 24L80 76" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="60" cy="78" rx="24" ry="20" fill="#d97706" />
          <ellipse cx="60" cy="76" rx="18" ry="14" fill="#fef3c7" />
          <circle cx="60" cy="24" r="7" fill="#dc2626" />
          <line x1="60" y1="24" x2="60" y2="86" stroke="#78350f" strokeWidth="2.5" />
          <circle cx="60" cy="76" r="4" fill="#92400e" />
        </ToySvg>
      );

    case 'scale':
      return (
        <ToySvg className={className}>
          <rect x="44" y="88" width="32" height="10" rx="5" fill="#0369a1" />
          <rect x="56" y="30" width="8" height="60" rx="4" fill="#0ea5e9" />
          <rect x="24" y="30" width="72" height="8" rx="4" fill="#38bdf8" />
          <path d="M28 38L18 66H38L28 38Z" stroke="#64748b" strokeWidth="2.5" fill="none" />
          <path d="M92 38L82 66H102L92 38Z" stroke="#64748b" strokeWidth="2.5" fill="none" />
          <path d="M14 66H42C42 76 14 76 14 66Z" fill="#f59e0b" />
          <path d="M78 66H106C106 76 78 76 78 66Z" fill="#f59e0b" />
        </ToySvg>
      );

    case 'medicine':
      return (
        <ToySvg className={className}>
          <rect x="34" y="34" width="52" height="66" rx="16" fill="#38bdf8" />
          <rect x="42" y="20" width="36" height="16" rx="6" fill="#0284c7" />
          <rect x="40" y="50" width="40" height="34" rx="8" fill="#ffffff" />
          <rect x="56" y="56" width="8" height="22" rx="3" fill="#ef4444" />
          <rect x="49" y="63" width="22" height="8" rx="3" fill="#ef4444" />
        </ToySvg>
      );

    case 'pen':
      return (
        <ToySvg className={className}>
          <g transform="rotate(-38 60 60)">
            <rect x="48" y="18" width="24" height="64" rx="10" fill="#0ea5e9" />
            <rect x="48" y="18" width="24" height="18" rx="8" fill="#f59e0b" />
            <rect x="53" y="28" width="6" height="44" rx="3" fill="#7dd3fc" opacity="0.65" />
            <path d="M48 82L60 104L72 82Z" fill="#fde68a" />
            <path d="M55 95L60 104L65 95Z" fill="#0f172a" />
          </g>
        </ToySvg>
      );

    case 'notebook':
      return (
        <ToySvg className={className}>
          <rect x="26" y="18" width="68" height="84" rx="12" fill="#8b5cf6" />
          <rect x="34" y="22" width="56" height="76" rx="8" fill="#fefce8" />
          <rect x="22" y="28" width="14" height="8" rx="4" fill="#cbd5e1" />
          <rect x="22" y="48" width="14" height="8" rx="4" fill="#cbd5e1" />
          <rect x="22" y="68" width="14" height="8" rx="4" fill="#cbd5e1" />
          <line x1="44" y1="42" x2="80" y2="42" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="58" x2="80" y2="58" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="74" x2="72" y2="74" stroke="#93c5fd" strokeWidth="4" strokeLinecap="round" />
        </ToySvg>
      );

    case 'clock':
      return (
        <ToySvg className={className}>
          <circle cx="34" cy="28" r="11" fill="#f59e0b" />
          <circle cx="86" cy="28" r="11" fill="#f59e0b" />
          <circle cx="60" cy="60" r="36" fill="#ef4444" />
          <circle cx="60" cy="60" r="28" fill="#ffffff" />
          <line x1="60" y1="60" x2="60" y2="40" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="60" y1="60" x2="76" y2="66" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="60" r="4" fill="#f59e0b" />
        </ToySvg>
      );

    case 'umbrella':
      return (
        <ToySvg className={className}>
          <path d="M60 56V88C60 98 46 98 46 88" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 58C18 28 102 28 102 58Q90 50 78 58Q60 50 42 58Q30 50 18 58Z" fill="#ec4899" />
          <path d="M60 28C46 34 42 48 42 58Q60 50 78 58C78 48 74 34 60 28Z" fill="#fde047" />
          <circle cx="60" cy="25" r="5" fill="#f43f5e" />
        </ToySvg>
      );

    case 'ship':
      return (
        <ToySvg className={className}>
          <rect x="34" y="48" width="52" height="24" rx="6" fill="#ffffff" />
          <rect x="48" y="30" width="16" height="20" rx="4" fill="#ef4444" />
          <circle cx="46" cy="60" r="4" fill="#38bdf8" />
          <circle cx="60" cy="60" r="4" fill="#38bdf8" />
          <circle cx="74" cy="60" r="4" fill="#38bdf8" />
          <path d="M16 68H104L90 92H30L16 68Z" fill="#0369a1" />
          <path d="M12 94Q36 86 60 94Q84 86 108 94" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
        </ToySvg>
      );

    case 'basket':
      return (
        <ToySvg className={className}>
          <path d="M36 52C36 24 84 24 84 52" stroke="#b45309" strokeWidth="7" strokeLinecap="round" />
          <circle cx="46" cy="52" r="10" fill="#ef4444" />
          <circle cx="60" cy="48" r="11" fill="#f59e0b" />
          <circle cx="74" cy="52" r="10" fill="#22c55e" />
          <path d="M22 54H98L88 94H32L22 54Z" fill="#d97706" />
          <line x1="28" y1="68" x2="92" y2="68" stroke="#92400e" strokeWidth="4" />
          <line x1="32" y1="82" x2="88" y2="82" stroke="#92400e" strokeWidth="4" />
        </ToySvg>
      );

    case 'smile':
      return (
        <ToySvg className={className}>
          <circle cx="60" cy="58" r="38" fill="#facc15" />
          <ellipse cx="48" cy="36" rx="14" ry="8" fill="#fef08a" opacity="0.7" />
          <circle cx="38" cy="62" r="7" fill="#fb7185" opacity="0.65" />
          <circle cx="82" cy="62" r="7" fill="#fb7185" opacity="0.65" />
          <circle cx="46" cy="48" r="5" fill="#0f172a" />
          <circle cx="74" cy="48" r="5" fill="#0f172a" />
          <circle cx="48" cy="46" r="1.8" fill="#fff" />
          <circle cx="76" cy="46" r="1.8" fill="#fff" />
          <path d="M40 66Q60 86 80 66" stroke="#b45309" strokeWidth="6" strokeLinecap="round" fill="none" />
        </ToySvg>
      );

    case 'coconut':
      return (
        <ToySvg className={className}>
          <path d="M60 22C68 16 78 20 80 28" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="60" cy="62" rx="30" ry="34" fill="#22c55e" />
          <ellipse cx="50" cy="54" rx="10" ry="18" fill="#86efac" opacity="0.5" />
          <path d="M44 34L68 28" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <rect x="64" y="14" width="6" height="22" rx="3" transform="rotate(24 64 14)" fill="#f43f5e" />
        </ToySvg>
      );

    case 'drum':
      return (
        <ToySvg className={className}>
          <ellipse cx="60" cy="62" rx="36" ry="26" fill="#d97706" />
          <ellipse cx="32" cy="62" rx="12" ry="22" fill="#fef3c7" stroke="#92400e" strokeWidth="4" />
          <ellipse cx="88" cy="62" rx="12" ry="22" fill="#fef3c7" stroke="#92400e" strokeWidth="4" />
          <path d="M42 42L56 84L70 42L82 82" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
        </ToySvg>
      );

    case 'deer':
      return (
        <ToySvg className={className}>
          <path d="M44 34L36 16M40 24L30 22M76 34L84 16M80 24L90 22" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="34" cy="44" rx="10" ry="6" transform="rotate(-24 34 44)" fill="#d97706" />
          <ellipse cx="86" cy="44" rx="10" ry="6" transform="rotate(24 86 44)" fill="#d97706" />
          <ellipse cx="60" cy="64" rx="26" ry="28" fill="#f59e0b" />
          <ellipse cx="60" cy="76" rx="15" ry="12" fill="#fef3c7" />
          <circle cx="50" cy="56" r="4" fill="#0f172a" />
          <circle cx="70" cy="56" r="4" fill="#0f172a" />
          <ellipse cx="60" cy="72" rx="6" ry="4" fill="#78350f" />
        </ToySvg>
      );

    case 'plate':
      return (
        <ToySvg className={className}>
          <ellipse cx="60" cy="62" rx="44" ry="30" fill="#cbd5e1" />
          <ellipse cx="60" cy="60" rx="42" ry="28" fill="#f8fafc" />
          <ellipse cx="60" cy="60" rx="28" ry="18" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="3" />
          <ellipse cx="48" cy="54" rx="10" ry="4" fill="#ffffff" opacity="0.8" />
        </ToySvg>
      );

    case 'paddy':
      return (
        <ToySvg className={className}>
          <path d="M58 98Q56 54 34 28M60 98Q62 56 84 26M60 98V22" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
          {[32, 42, 52].map((y, i) => (
            <React.Fragment key={y}>
              <ellipse cx={42 + i * 2} cy={y} rx="6" ry="10" transform={`rotate(-30 ${42 + i * 2} ${y})`} fill="#facc15" />
              <ellipse cx={78 - i * 2} cy={y} rx="6" ry="10" transform={`rotate(30 ${78 - i * 2} ${y})`} fill="#facc15" />
            </React.Fragment>
          ))}
        </ToySvg>
      );

    case 'boat':
      return (
        <ToySvg className={className}>
          <path d="M58 24V66" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 26L92 60H60Z" fill="#f43f5e" />
          <path d="M56 32L32 60H56Z" fill="#fde047" />
          <path d="M18 66H102C94 88 26 88 18 66Z" fill="#b45309" />
          <path d="M14 92Q38 84 60 92Q82 84 106 92" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
        </ToySvg>
      );

    case 'bear':
      return (
        <ToySvg className={className}>
          <circle cx="34" cy="36" r="13" fill="#92400e" />
          <circle cx="34" cy="36" r="7" fill="#d97706" />
          <circle cx="86" cy="36" r="13" fill="#92400e" />
          <circle cx="86" cy="36" r="7" fill="#d97706" />
          <circle cx="60" cy="64" r="32" fill="#b45309" />
          <ellipse cx="60" cy="74" rx="16" ry="12" fill="#fde68a" />
          <circle cx="48" cy="56" r="4" fill="#0f172a" />
          <circle cx="72" cy="56" r="4" fill="#0f172a" />
          <ellipse cx="60" cy="70" rx="6" ry="4" fill="#451a03" />
          <path d="M54 78Q60 83 66 78" stroke="#451a03" strokeWidth="3" strokeLinecap="round" fill="none" />
        </ToySvg>
      );

    case 'wheel':
      return (
        <ToySvg className={className}>
          <circle cx="60" cy="60" r="36" fill="#334155" />
          <circle cx="60" cy="60" r="22" fill="#f8fafc" />
          <circle cx="60" cy="60" r="10" fill="#f59e0b" />
          <line x1="60" y1="38" x2="60" y2="82" stroke="#64748b" strokeWidth="5" />
          <line x1="38" y1="60" x2="82" y2="60" stroke="#64748b" strokeWidth="5" />
        </ToySvg>
      );

    case 'spinner':
      return (
        <ToySvg className={className}>
          <rect x="55" y="16" width="10" height="18" rx="4" fill="#f59e0b" />
          <path d="M22 44H98L60 94L22 44Z" fill="#ec4899" />
          <rect x="26" y="44" width="68" height="12" rx="6" fill="#fde047" />
          <rect x="38" y="60" width="44" height="10" rx="5" fill="#38bdf8" />
          <circle cx="60" cy="96" r="5" fill="#475569" />
        </ToySvg>
      );

    case 'sun':
      return (
        <ToySvg className={className}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const r = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={60 + Math.cos(r) * 32}
                y1={58 + Math.sin(r) * 32}
                x2={60 + Math.cos(r) * 44}
                y2={58 + Math.sin(r) * 44}
                stroke="#f59e0b"
                strokeWidth="7"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="60" cy="58" r="26" fill="#fde047" />
          <circle cx="52" cy="54" r="3.5" fill="#92400e" />
          <circle cx="68" cy="54" r="3.5" fill="#92400e" />
          <path d="M51 66Q60 74 69 66" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </ToySvg>
      );

    case 'rain':
      return (
        <ToySvg className={className}>
          <path d="M28 56C22 44 34 30 48 34C56 20 80 24 84 40C96 42 100 58 88 64H34C24 64 20 58 28 56Z" fill="#7dd3fc" />
          <path d="M40 74L34 88M60 74L54 88M80 74L74 88" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
        </ToySvg>
      );

    case 'house':
      return (
        <ToySvg className={className}>
          <path d="M18 56L60 22L102 56Z" fill="#ef4444" />
          <rect x="28" y="54" width="64" height="44" rx="6" fill="#fef3c7" />
          <rect x="50" y="68" width="20" height="30" rx="5" fill="#b45309" />
          <rect x="34" y="64" width="12" height="12" rx="3" fill="#38bdf8" />
          <rect x="74" y="64" width="12" height="12" rx="3" fill="#38bdf8" />
        </ToySvg>
      );

    case 'shirt':
      return (
        <ToySvg className={className}>
          <path d="M36 26L18 42L30 56L40 48V94H80V48L90 56L102 42L84 26H70C68 36 52 36 50 26Z" fill="#38bdf8" />
          <circle cx="60" cy="48" r="4" fill="#ffffff" />
          <circle cx="60" cy="64" r="4" fill="#ffffff" />
        </ToySvg>
      );

    case 'milk':
      return (
        <ToySvg className={className}>
          <rect x="38" y="28" width="44" height="68" rx="10" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="4" />
          <rect x="42" y="48" width="36" height="44" rx="6" fill="#ffffff" />
          <rect x="44" y="18" width="32" height="12" rx="5" fill="#0ea5e9" />
        </ToySvg>
      );

    case 'sheep':
      return (
        <ToySvg className={className}>
          <rect x="40" y="76" width="8" height="22" rx="4" fill="#334155" />
          <rect x="72" y="76" width="8" height="22" rx="4" fill="#334155" />
          <circle cx="44" cy="56" r="18" fill="#f8fafc" />
          <circle cx="62" cy="46" r="20" fill="#ffffff" />
          <circle cx="78" cy="58" r="17" fill="#f1f5f9" />
          <circle cx="58" cy="68" r="18" fill="#ffffff" />
          <ellipse cx="42" cy="62" rx="14" ry="12" fill="#334155" />
          <circle cx="38" cy="60" r="2.6" fill="#fff" />
          <circle cx="46" cy="60" r="2.6" fill="#fff" />
        </ToySvg>
      );

    case 'pomegranate':
      return (
        <ToySvg className={className}>
          <path d="M50 28L56 18L60 28L66 18L70 28Z" fill="#be123c" />
          <circle cx="60" cy="62" r="32" fill="#e11d48" />
          <ellipse cx="46" cy="50" rx="8" ry="14" transform="rotate(-18 46 50)" fill="#fda4af" opacity="0.5" />
          <circle cx="66" cy="68" r="4" fill="#ffe4e6" />
          <circle cx="74" cy="60" r="3" fill="#ffe4e6" />
        </ToySvg>
      );

    case 'grapes':
      return (
        <ToySvg className={className}>
          <path d="M60 20C68 18 76 26 70 32" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
          <circle cx="46" cy="46" r="12" fill="#8b5cf6" />
          <circle cx="64" cy="46" r="12" fill="#7c3aed" />
          <circle cx="78" cy="48" r="11" fill="#8b5cf6" />
          <circle cx="52" cy="64" r="12" fill="#7c3aed" />
          <circle cx="70" cy="64" r="12" fill="#a78bfa" />
          <circle cx="61" cy="80" r="11" fill="#7c3aed" />
        </ToySvg>
      );

    case 'lemon':
      return (
        <ToySvg className={className}>
          <ellipse cx="60" cy="62" rx="36" ry="26" transform="rotate(-24 60 62)" fill="#fde047" />
          <ellipse cx="52" cy="54" rx="14" ry="7" transform="rotate(-24 52 54)" fill="#fef9c3" />
          <path d="M74 32C84 22 96 26 92 38" fill="#22c55e" />
        </ToySvg>
      );

    case 'icecream':
      return (
        <ToySvg className={className}>
          <path d="M40 58L60 100L80 58Z" fill="#f59e0b" />
          <circle cx="60" cy="46" r="22" fill="#f472b6" />
          <circle cx="48" cy="54" r="14" fill="#fde047" />
          <circle cx="72" cy="54" r="14" fill="#7dd3fc" />
          <circle cx="60" cy="24" r="6" fill="#ef4444" />
        </ToySvg>
      );

    case 'kite':
      return (
        <ToySvg className={className}>
          <path d="M60 16L92 50L60 82L28 50Z" fill="#f43f5e" />
          <path d="M60 16L92 50H60Z" fill="#fde047" />
          <path d="M60 50L28 50L60 82Z" fill="#38bdf8" />
          <path d="M60 82Q72 94 58 104" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" fill="none" />
        </ToySvg>
      );

    case 'xylophone':
      return (
        <ToySvg className={className}>
          <rect x="20" y="34" width="14" height="58" rx="6" fill="#ef4444" />
          <rect x="38" y="38" width="14" height="50" rx="6" fill="#f59e0b" />
          <rect x="56" y="42" width="14" height="42" rx="6" fill="#fde047" />
          <rect x="74" y="46" width="14" height="34" rx="6" fill="#22c55e" />
          <rect x="92" y="50" width="12" height="26" rx="6" fill="#38bdf8" />
          <line x1="16" y1="54" x2="108" y2="54" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        </ToySvg>
      );

    case 'zebra':
      return (
        <ToySvg className={className}>
          <ellipse cx="60" cy="64" rx="28" ry="30" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          <path d="M36 52H54M36 66H52M84 52H66M84 66H68M54 36L60 46L66 36" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="60" cy="80" rx="14" ry="10" fill="#334155" />
          <circle cx="48" cy="56" r="4" fill="#0f172a" />
          <circle cx="72" cy="56" r="4" fill="#0f172a" />
        </ToySvg>
      );

    case 'egg':
    default:
      return (
        <ToySvg className={className}>
          <ellipse cx="60" cy="60" rx="28" ry="36" fill="#fefce8" stroke="#fde047" strokeWidth="4" />
          <ellipse cx="50" cy="48" rx="8" ry="14" transform="rotate(-14 50 48)" fill="#ffffff" />
          <circle cx="50" cy="56" r="3.5" fill="#0f172a" />
          <circle cx="70" cy="56" r="3.5" fill="#0f172a" />
          <path d="M52 68Q60 76 68 68" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="42" cy="64" r="5" fill="#fda4af" opacity="0.6" />
          <circle cx="78" cy="64" r="5" fill="#fda4af" opacity="0.6" />
        </ToySvg>
      );
  }
}

export function ExampleArt({itemId, visualKey, className = 'w-full h-full'}: ExampleArtProps) {
  if (itemId) {
    const item = getItemById(itemId);
    if (item) {
      return <ClayArt item={item} className={className} />;
    }
  }
  return <CustomVisual visualKey={visualKey ?? 'egg'} className={className} />;
}
