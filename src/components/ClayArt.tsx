import React, {useState} from 'react';
import type {QuizItem} from '../data/items';
import {ExtraClayArt} from './ExtraClayArt';

interface ClayArtProps {
  item: QuizItem;
  className?: string;
  /** Disable inner box bg when shown inside custom colored tile */
  transparentBg?: boolean;
}

/**
 * Renders ultra-clear 3D-style toddler toy artwork:
 * - For the 6 hero generated 3D clay toy renders: renders local <img> with fallback.
 * - For all other items: renders rich multi-layered 3D-shaded SVG toy illustrations
 *   (gradients, contact shadows, specular highlights, cute expressive features).
 */
export const ClayArt: React.FC<ClayArtProps> = ({item, className = 'w-full h-full'}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.imageUrl && !imgFailed) {
    return (
      <img
        src={item.imageUrl}
        alt={item.nameBn}
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() => setImgFailed(true)}
        className={`${className} object-contain select-none pointer-events-none mix-blend-multiply`}
      />
    );
  }

  return <SvgClayArt id={item.id} className={className} label={item.nameBn} />;
};

const SvgClayArt: React.FC<{id: string; className?: string; label: string}> = ({
  id,
  className,
  label,
}) => {
  const uid = `ca_${id}`;
  switch (id) {
    case 'dog':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_fur`} cx="40%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
            <radialGradient id={`${uid}_ear`} cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="44" ry="9" fill="#0F172A" opacity="0.1" />
          {/* Body */}
          <ellipse cx="80" cy="112" rx="34" ry="30" fill={`url(#${uid}_fur)`} />
          <ellipse cx="80" cy="117" rx="18" ry="18" fill="#FEF3C7" />
          {/* Tail */}
          <path d="M110 116 Q132 104 128 84" fill="none" stroke="#D97706" strokeWidth="14" strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx="62" cy="136" rx="13" ry="9" fill="#FDE68A" />
          <ellipse cx="98" cy="136" rx="13" ry="9" fill="#FDE68A" />
          {/* Collar */}
          <rect x="52" y="88" width="56" height="10" rx="5" fill="#EF4444" />
          <circle cx="80" cy="98" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          {/* Floppy Ears */}
          <ellipse cx="42" cy="64" rx="14" ry="26" fill={`url(#${uid}_ear)`} transform="rotate(18 42 64)" />
          <ellipse cx="118" cy="64" rx="14" ry="26" fill={`url(#${uid}_ear)`} transform="rotate(-18 118 64)" />
          {/* Head */}
          <circle cx="80" cy="60" r="36" fill={`url(#${uid}_fur)`} />
          <ellipse cx="68" cy="40" rx="14" ry="8" fill="#FFFFFF" opacity="0.3" transform="rotate(-15 68 40)" />
          {/* Snout */}
          <ellipse cx="80" cy="72" rx="17" ry="12" fill="#FEF3C7" />
          <ellipse cx="80" cy="66" rx="8" ry="6" fill="#451A03" />
          <ellipse cx="78" cy="64" rx="2.5" ry="1.5" fill="#FFFFFF" opacity="0.65" />
          {/* Tongue */}
          <path d="M75 78 C75 88 85 88 85 78 Z" fill="#FB7185" />
          <path d="M68 74 Q80 82 92 74" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="65" cy="54" r="7.5" fill="#451A03" />
          <circle cx="95" cy="54" r="7.5" fill="#451A03" />
          <circle cx="62.5" cy="51.5" r="2.8" fill="#FFFFFF" />
          <circle cx="92.5" cy="51.5" r="2.8" fill="#FFFFFF" />
          <ellipse cx="52" cy="65" rx="6" ry="4" fill="#FB7185" opacity="0.45" />
          <ellipse cx="108" cy="65" rx="6" ry="4" fill="#FB7185" opacity="0.45" />
        </svg>
      );

    case 'duck':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_body`} cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
            <linearGradient id={`${uid}_beak`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="46" ry="9" fill="#0F172A" opacity="0.1" />
          {/* Feet */}
          <ellipse cx="64" cy="136" rx="14" ry="7" fill={`url(#${uid}_beak)`} />
          <ellipse cx="96" cy="136" rx="14" ry="7" fill={`url(#${uid}_beak)`} />
          {/* Body */}
          <ellipse cx="82" cy="108" rx="42" ry="30" fill={`url(#${uid}_body)`} />
          {/* Wing */}
          <path d="M58 106 C58 92 92 90 108 104 C96 122 66 124 58 106 Z" fill="#F59E0B" />
          <path d="M64 106 C70 98 86 98 94 104" fill="none" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
          {/* Head */}
          <circle cx="72" cy="58" r="30" fill={`url(#${uid}_body)`} />
          <ellipse cx="62" cy="40" rx="11" ry="6" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 62 40)" />
          {/* Cute hair tuft */}
          <path d="M66 30 Q72 16 78 28 Q84 18 84 32" fill="#FACC15" stroke="#EAB308" strokeWidth="2" strokeLinecap="round" />
          {/* Beak */}
          <ellipse cx="44" cy="66" rx="18" ry="10" fill={`url(#${uid}_beak)`} />
          <path d="M30 66 Q44 72 58 66" fill="none" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="62" cy="52" r="6.5" fill="#1E293B" />
          <circle cx="82" cy="52" r="6.5" fill="#1E293B" />
          <circle cx="60" cy="50" r="2.4" fill="#FFFFFF" />
          <circle cx="80" cy="50" r="2.4" fill="#FFFFFF" />
          <ellipse cx="78" cy="64" rx="6" ry="4" fill="#FB7185" opacity="0.45" />
        </svg>
      );

    case 'frog':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_g`} cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="55%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="48" ry="9" fill="#0F172A" opacity="0.1" />
          {/* Back legs */}
          <ellipse cx="42" cy="122" rx="20" ry="16" fill="#16A34A" />
          <ellipse cx="118" cy="122" rx="20" ry="16" fill="#16A34A" />
          {/* Feet */}
          <ellipse cx="46" cy="136" rx="18" ry="7" fill="#4ADE80" />
          <ellipse cx="114" cy="136" rx="18" ry="7" fill="#4ADE80" />
          {/* Body */}
          <ellipse cx="80" cy="108" rx="42" ry="30" fill={`url(#${uid}_g)`} />
          <ellipse cx="80" cy="116" rx="26" ry="18" fill="#DCFCE7" />
          {/* Eye bumps */}
          <circle cx="52" cy="48" r="20" fill={`url(#${uid}_g)`} />
          <circle cx="108" cy="48" r="20" fill={`url(#${uid}_g)`} />
          {/* Head */}
          <ellipse cx="80" cy="70" rx="48" ry="32" fill={`url(#${uid}_g)`} />
          <ellipse cx="66" cy="54" rx="16" ry="7" fill="#FFFFFF" opacity="0.32" transform="rotate(-12 66 54)" />
          {/* Eyes */}
          <circle cx="52" cy="48" r="12" fill="#FFFFFF" />
          <circle cx="108" cy="48" r="12" fill="#FFFFFF" />
          <circle cx="53" cy="49" r="6.5" fill="#0F172A" />
          <circle cx="107" cy="49" r="6.5" fill="#0F172A" />
          <circle cx="50" cy="46" r="2.6" fill="#FFFFFF" />
          <circle cx="104" cy="46" r="2.6" fill="#FFFFFF" />
          {/* Smile & Cheeks */}
          <path d="M52 74 Q80 96 108 74" fill="none" stroke="#14532D" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="44" cy="74" rx="8" ry="5" fill="#FB7185" opacity="0.5" />
          <ellipse cx="116" cy="74" rx="8" ry="5" fill="#FB7185" opacity="0.5" />
        </svg>
      );

    case 'bird':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_b`} cx="36%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="34" ry="8" fill="#0F172A" opacity="0.1" />
          {/* Legs */}
          <path d="M68 118 V135 M62 135 H74 M92 118 V135 M86 135 H98" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          {/* Tail feathers */}
          <path d="M114 96 L142 82 L138 104 L144 114 L112 112 Z" fill="#0284C7" />
          {/* Round plump body */}
          <ellipse cx="80" cy="88" rx="42" ry="38" fill={`url(#${uid}_b)`} />
          <ellipse cx="70" cy="100" rx="22" ry="20" fill="#E0F2FE" />
          {/* Wing */}
          <path d="M74 78 C98 72 116 92 104 108 C88 116 68 102 74 78 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          {/* Crown tuft */}
          <path d="M68 52 Q72 34 80 48 Q86 32 90 52" fill="#0EA5E9" />
          {/* Beak */}
          <path d="M38 78 L20 86 L40 94 Z" fill="#FACC15" stroke="#D97706" strokeWidth="2" strokeLinejoin="round" />
          {/* Eye */}
          <circle cx="58" cy="74" r="9.5" fill="#FFFFFF" />
          <circle cx="56" cy="74" r="5.5" fill="#0F172A" />
          <circle cx="54" cy="72" r="2.2" fill="#FFFFFF" />
          <ellipse cx="64" cy="90" rx="7" ry="4.5" fill="#FB7185" opacity="0.5" />
          <ellipse cx="72" cy="60" rx="14" ry="7" fill="#FFFFFF" opacity="0.35" transform="rotate(-15 72 60)" />
        </svg>
      );

    case 'sunflower':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_c`} cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#451A03" />
            </radialGradient>
            <linearGradient id={`${uid}_p`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="146" rx="26" ry="6" fill="#0F172A" opacity="0.1" />
          {/* Stem & Leaves */}
          <rect x="74" y="88" width="12" height="58" rx="6" fill="#16A34A" />
          <ellipse cx="56" cy="122" rx="18" ry="9" fill="#22C55E" transform="rotate(-24 56 122)" />
          <ellipse cx="104" cy="116" rx="18" ry="9" fill="#22C55E" transform="rotate(24 104 116)" />
          {/* 12 plump petals */}
          {Array.from({length: 12}).map((_, i) => (
            <ellipse
              key={i}
              cx="80"
              cy="28"
              rx="12"
              ry="24"
              fill={`url(#${uid}_p)`}
              stroke="#EA580C"
              strokeWidth="1"
              transform={`rotate(${i * 30} 80 64)`}
            />
          ))}
          {/* Center disk */}
          <circle cx="80" cy="64" r="26" fill={`url(#${uid}_c)`} />
          <circle cx="71" cy="54" r="7" fill="#B45309" opacity="0.55" />
          {/* Cute tiny seed dots */}
          <circle cx="72" cy="60" r="2.5" fill="#F59E0B" opacity="0.5" />
          <circle cx="88" cy="60" r="2.5" fill="#F59E0B" opacity="0.5" />
          <circle cx="80" cy="70" r="2.5" fill="#F59E0B" opacity="0.5" />
          <circle cx="70" cy="72" r="2" fill="#F59E0B" opacity="0.45" />
          <circle cx="90" cy="72" r="2" fill="#F59E0B" opacity="0.45" />
          <circle cx="80" cy="54" r="2" fill="#F59E0B" opacity="0.45" />
        </svg>
      );

    case 'shapla':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#FBCFE8" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          {/* Water lily pad */}
          <ellipse cx="80" cy="118" rx="60" ry="20" fill="#16A34A" />
          <ellipse cx="80" cy="114" rx="56" ry="17" fill="#4ADE80" />
          <path d="M80 114 L132 104 L124 126 Z" fill="#E0F2FE" />
          {/* Back petals */}
          {[-56, -28, 0, 28, 56].map((deg, idx) => (
            <path
              key={idx}
              d="M80 106 C64 78 68 44 80 30 C92 44 96 78 80 106 Z"
              fill={`url(#${uid}_w)`}
              stroke="#F9A8D4"
              strokeWidth="1.5"
              transform={`rotate(${deg} 80 106)`}
            />
          ))}
          {/* Front inner petals */}
          {[-34, 0, 34].map((deg, idx) => (
            <path
              key={`f${idx}`}
              d="M80 106 C68 84 72 58 80 46 C88 58 92 84 80 106 Z"
              fill="#FFFFFF"
              stroke="#FBCFE8"
              strokeWidth="1.2"
              transform={`rotate(${deg} 80 106)`}
            />
          ))}
          {/* Yellow core */}
          <ellipse cx="80" cy="96" rx="18" ry="10" fill="#FACC15" />
          <ellipse cx="76" cy="93" rx="8" ry="4" fill="#FEF9C3" opacity="0.8" />
        </svg>
      );

    case 'marigold':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_m`} cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="52%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="146" rx="26" ry="6" fill="#0F172A" opacity="0.1" />
          <rect x="74" y="88" width="12" height="58" rx="6" fill="#16A34A" />
          <ellipse cx="56" cy="120" rx="17" ry="9" fill="#22C55E" transform="rotate(-28 56 120)" />
          <ellipse cx="104" cy="116" rx="17" ry="9" fill="#22C55E" transform="rotate(28 104 116)" />
          {/* Ruffled marigold rings */}
          {Array.from({length: 14}).map((_, i) => (
            <circle
              key={`o${i}`}
              cx={80 + Math.cos((i * 2 * Math.PI) / 14) * 32}
              cy={62 + Math.sin((i * 2 * Math.PI) / 14) * 30}
              r="14"
              fill="#EA580C"
            />
          ))}
          {Array.from({length: 10}).map((_, i) => (
            <circle
              key={`m${i}`}
              cx={80 + Math.cos((i * 2 * Math.PI) / 10) * 20}
              cy={60 + Math.sin((i * 2 * Math.PI) / 10) * 19}
              r="14"
              fill="#FB923C"
            />
          ))}
          <circle cx="80" cy="58" r="20" fill={`url(#${uid}_m)`} />
          <circle cx="74" cy="52" r="8" fill="#FEF08A" opacity="0.6" />
        </svg>
      );

    case 'hibiscus':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_h`} cx="50%" cy="68%" r="72%">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="40%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#FB7185" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="144" rx="28" ry="6" fill="#0F172A" opacity="0.1" />
          <ellipse cx="48" cy="112" rx="24" ry="13" fill="#16A34A" transform="rotate(-30 48 112)" />
          <ellipse cx="114" cy="112" rx="24" ry="13" fill="#22C55E" transform="rotate(30 114 112)" />
          {Array.from({length: 5}).map((_, i) => (
            <ellipse
              key={i}
              cx="80"
              cy="44"
              rx="25"
              ry="34"
              fill={`url(#${uid}_h)`}
              stroke="#BE123C"
              strokeWidth="1"
              transform={`rotate(${i * 72} 80 76)`}
            />
          ))}
          {/* Center stamen */}
          <path d="M80 76 L80 42" stroke="#FEF08A" strokeWidth="6" strokeLinecap="round" />
          <circle cx="80" cy="40" r="6" fill="#FACC15" />
          <circle cx="72" cy="48" r="3.5" fill="#FDE047" />
          <circle cx="88" cy="48" r="3.5" fill="#FDE047" />
          <circle cx="74" cy="57" r="3" fill="#FEF08A" />
          <circle cx="86" cy="57" r="3" fill="#FEF08A" />
        </svg>
      );

    case 'lotus':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_l`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDF2F8" />
              <stop offset="50%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#DB2777" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="122" rx="58" ry="16" fill="#22C55E" />
          <ellipse cx="80" cy="118" rx="52" ry="13" fill="#4ADE80" />
          {[-64, -36, -12, 12, 36, 64].map((deg, idx) => (
            <path
              key={idx}
              d="M80 112 C60 80 62 42 80 26 C98 42 100 80 80 112 Z"
              fill={`url(#${uid}_l)`}
              stroke="#FBCFE8"
              strokeWidth="1.5"
              transform={`rotate(${deg} 80 112)`}
            />
          ))}
          <path
            d="M80 112 C64 84 66 48 80 30 C94 48 96 84 80 112 Z"
            fill="#F9A8D4"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <ellipse cx="80" cy="100" rx="14" ry="8" fill="#FACC15" />
        </svg>
      );

    case 'coconut_tree':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_t`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <ellipse cx="82" cy="142" rx="44" ry="10" fill="#22C55E" opacity="0.5" />
          {/* Curved trunk */}
          <path d="M84 140 Q94 98 76 52" fill="none" stroke={`url(#${uid}_t)`} strokeWidth="20" strokeLinecap="round" />
          <path d="M77 122 H92 M78 104 H93 M76 86 H90 M73 68 H86" stroke="#78350F" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
          {/* Leaves */}
          <path d="M76 50 Q38 14 14 52 Q46 42 76 50 Z" fill="#16A34A" />
          <path d="M76 50 Q114 12 146 48 Q112 40 76 50 Z" fill="#16A34A" />
          <path d="M76 50 Q30 46 22 92 Q48 68 76 50 Z" fill="#22C55E" />
          <path d="M76 50 Q124 44 138 92 Q110 68 76 50 Z" fill="#22C55E" />
          <path d="M76 50 Q56 10 86 12 Q88 32 76 50 Z" fill="#4ADE80" />
          {/* Coconuts */}
          <circle cx="67" cy="59" r="10" fill="#78350F" />
          <circle cx="85" cy="60" r="10" fill="#92400E" />
          <circle cx="76" cy="70" r="9.5" fill="#78350F" />
          <circle cx="64" cy="56" r="3" fill="#FFFFFF" opacity="0.25" />
        </svg>
      );

    case 'banana_tree':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="142" rx="44" ry="10" fill="#22C55E" opacity="0.45" />
          {/* Thick green stem */}
          <rect x="70" y="64" width="20" height="78" rx="9" fill="#65A30D" />
          <rect x="73" y="66" width="6" height="72" rx="3" fill="#A3E635" opacity="0.6" />
          {/* Big paddle banana leaves */}
          <ellipse cx="42" cy="54" rx="38" ry="15" fill="#22C55E" transform="rotate(-24 42 54)" />
          <ellipse cx="118" cy="54" rx="38" ry="15" fill="#16A34A" transform="rotate(24 118 54)" />
          <ellipse cx="48" cy="80" rx="32" ry="12" fill="#4ADE80" transform="rotate(-14 48 80)" />
          <ellipse cx="112" cy="80" rx="32" ry="12" fill="#22C55E" transform="rotate(14 112 80)" />
          <ellipse cx="80" cy="36" rx="16" ry="26" fill="#4ADE80" />
          {/* Hanging yellow banana bunch */}
          <path d="M88 76 C104 82 108 102 96 108" fill="none" stroke="#FACC15" strokeWidth="10" strokeLinecap="round" />
          <path d="M94 74 C112 82 116 104 102 110" fill="none" stroke="#EAB308" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'pine_tree':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="142" rx="44" ry="10" fill="#16A34A" opacity="0.3" />
          <rect x="68" y="110" width="24" height="32" rx="6" fill="#92400E" />
          <path d="M80 62 L134 118 H26 Z" fill="#15803D" stroke="#15803D" strokeWidth="8" strokeLinejoin="round" />
          <path d="M80 40 L122 88 H38 Z" fill="#16A34A" stroke="#16A34A" strokeWidth="8" strokeLinejoin="round" />
          <path d="M80 18 L110 60 H50 Z" fill="#22C55E" stroke="#22C55E" strokeWidth="8" strokeLinejoin="round" />
          <path d="M74 28 L60 52 L72 52 Z" fill="#86EFAC" opacity="0.45" />
          <path d="M70 54 L52 80 L66 80 Z" fill="#86EFAC" opacity="0.35" />
        </svg>
      );

    case 'mango':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_mg`} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="48%" stopColor="#FACC15" />
              <stop offset="85%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="40" ry="8" fill="#0F172A" opacity="0.1" />
          <rect x="77" y="18" width="9" height="22" rx="4.5" fill="#78350F" />
          <ellipse cx="106" cy="30" rx="26" ry="12" fill="#22C55E" transform="rotate(-18 106 30)" />
          <path d="M82 36 C122 36 130 78 108 112 C90 138 56 142 46 118 C36 96 46 36 82 36 Z" fill={`url(#${uid}_mg)`} />
          <ellipse cx="68" cy="68" rx="11" ry="22" fill="#FFFFFF" opacity="0.35" transform="rotate(14 68 68)" />
        </svg>
      );

    case 'banana':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_bn`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <ellipse cx="84" cy="140" rx="46" ry="8" fill="#0F172A" opacity="0.1" />
          <path d="M36 42 C32 96 76 130 132 114 C138 112 138 102 130 98 C92 104 62 78 58 38 C56 30 38 30 36 42 Z" fill={`url(#${uid}_bn)`} stroke="#EAB308" strokeWidth="2" />
          <path d="M40 34 C44 26 52 26 56 34 L56 42 L40 42 Z" fill="#78350F" />
          <circle cx="132" cy="105" r="5" fill="#78350F" />
          <path d="M52 54 C56 88 84 110 118 104" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
        </svg>
      );

    case 'apple':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_ap`} cx="36%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="40%" stopColor="#F43F5E" />
              <stop offset="100%" stopColor="#9F1239" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="42" ry="8" fill="#0F172A" opacity="0.1" />
          <rect x="75" y="16" width="10" height="28" rx="5" fill="#78350F" />
          <ellipse cx="104" cy="30" rx="22" ry="11" fill="#22C55E" transform="rotate(-22 104 30)" />
          <path d="M80 46 C56 30 28 50 32 88 C36 122 60 142 80 132 C100 142 124 122 128 88 C132 50 104 30 80 46 Z" fill={`url(#${uid}_ap)`} />
          <ellipse cx="56" cy="74" rx="10" ry="20" fill="#FFFFFF" opacity="0.38" transform="rotate(14 56 74)" />
        </svg>
      );

    case 'ball':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_bl`} cx="35%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="46" ry="9" fill="#0F172A" opacity="0.12" />
          <circle cx="80" cy="80" r="56" fill={`url(#${uid}_bl)`} />
          <path d="M80 24 A56 56 0 0 1 134 66 Q94 70 80 80 Z" fill="#F43F5E" />
          <path d="M80 24 A56 56 0 0 0 26 66 Q66 70 80 80 Z" fill="#3B82F6" />
          <path d="M80 136 A56 56 0 0 0 134 94 Q96 92 80 80 Z" fill="#FACC15" />
          <path d="M80 136 A56 56 0 0 1 26 94 Q64 92 80 80 Z" fill="#22C55E" />
          <circle cx="80" cy="80" r="14" fill="#FFFFFF" />
          <ellipse cx="58" cy="48" rx="16" ry="9" fill="#FFFFFF" opacity="0.45" transform="rotate(-28 58 48)" />
        </svg>
      );

    case 'car':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_cr`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="134" rx="60" ry="9" fill="#0F172A" opacity="0.12" />
          {/* Roof */}
          <path d="M40 76 L54 44 C58 36 66 34 74 34 H96 C106 34 114 38 118 46 L128 76 Z" fill="#E11D48" />
          {/* Windows */}
          <path d="M49 74 L60 47 C62 43 66 42 70 42 H80 V74 Z" fill="#BAE6FD" />
          <path d="M86 42 H98 C104 42 108 44 111 48 L120 74 H86 Z" fill="#BAE6FD" />
          {/* Body */}
          <rect x="14" y="72" width="132" height="42" rx="18" fill={`url(#${uid}_cr)`} />
          <rect x="26" y="78" width="44" height="6" rx="3" fill="#FFFFFF" opacity="0.35" />
          {/* Headlight */}
          <circle cx="136" cy="90" r="8" fill="#FEF08A" />
          {/* Wheels */}
          <circle cx="48" cy="116" r="19" fill="#1E293B" />
          <circle cx="48" cy="116" r="9" fill="#E2E8F0" />
          <circle cx="114" cy="116" r="19" fill="#1E293B" />
          <circle cx="114" cy="116" r="9" fill="#E2E8F0" />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_sr`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="38" ry="8" fill="#0F172A" opacity="0.1" />
          <path
            d="M80 18 L99 58 L142 64 L110 94 L118 136 L80 115 L42 136 L50 94 L18 64 L61 58 Z"
            fill="#B45309"
            transform="translate(0 7)"
          />
          <path
            d="M80 18 L99 58 L142 64 L110 94 L118 136 L80 115 L42 136 L50 94 L18 64 L61 58 Z"
            fill={`url(#${uid}_sr)`}
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="76" r="6" fill="#78350F" />
          <circle cx="96" cy="76" r="6" fill="#78350F" />
          <circle cx="62" cy="74" r="2.2" fill="#FFFFFF" />
          <circle cx="94" cy="74" r="2.2" fill="#FFFFFF" />
          <path d="M66 94 Q80 108 94 94" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="52" cy="88" rx="8" ry="4.5" fill="#FB7185" opacity="0.5" />
          <ellipse cx="108" cy="88" rx="8" ry="4.5" fill="#FB7185" opacity="0.5" />
        </svg>
      );

    default:
      return <ExtraClayArt id={id} className={className} label={label} />;
  }
};
