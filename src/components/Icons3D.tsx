import React from 'react';

interface IconProps {
  className?: string;
}

export const Star3DIcon: React.FC<IconProps> = ({className = 'w-8 h-8'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="st3d_top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="45%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    <path
      d="M32 6 L39.8 22.6 L58 25.1 L44.7 37.8 L48 55.8 L32 47 L16 55.8 L19.3 37.8 L6 25.1 L24.2 22.6 Z"
      fill="#B45309"
      transform="translate(0 4)"
    />
    <path
      d="M32 6 L39.8 22.6 L58 25.1 L44.7 37.8 L48 55.8 L32 47 L16 55.8 L19.3 37.8 L6 25.1 L24.2 22.6 Z"
      fill="url(#st3d_top)"
      stroke="#F59E0B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M32 12 L37 22 L28 28 L16 26 Z"
      fill="#FFFFFF"
      opacity="0.55"
    />
  </svg>
);

export const Speaker3DIcon: React.FC<IconProps> = ({className = 'w-8 h-8'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="spk_body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    <path
      d="M12 24 H22 L37 12 C39 10 42 12 42 15 V49 C42 52 39 54 37 52 L22 40 H12 C9 40 7 38 7 35 V29 C7 26 9 24 12 24 Z"
      fill="#B45309"
      transform="translate(0 3)"
    />
    <path
      d="M12 24 H22 L37 12 C39 10 42 12 42 15 V49 C42 52 39 54 37 52 L22 40 H12 C9 40 7 38 7 35 V29 C7 26 9 24 12 24 Z"
      fill="url(#spk_body)"
    />
    <rect x="11" y="27" width="8" height="4" rx="2" fill="#FFFFFF" opacity="0.6" />
    <path d="M47 22 C52 27 52 37 47 42" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
    <path d="M53 15 C61 24 61 40 53 49" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.88" />
  </svg>
);

export const Play3DIcon: React.FC<IconProps> = ({className = 'w-8 h-8'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path
      d="M18 11 L52 32 L18 53 C14 55 10 52 10 48 V16 C10 12 14 9 18 11 Z"
      fill="#15803D"
      opacity="0.4"
      transform="translate(0 4)"
    />
    <path
      d="M18 11 L52 32 L18 53 C14 55 10 52 10 48 V16 C10 12 14 9 18 11 Z"
      fill="#FFFFFF"
    />
    <path d="M18 16 L38 28 L18 26 Z" fill="#DCFCE7" opacity="0.7" />
  </svg>
);

export const Home3DIcon: React.FC<IconProps> = ({className = 'w-7 h-7'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect x="14" y="29" width="36" height="26" rx="6" fill="#0369A1" opacity="0.25" transform="translate(0 3)" />
    <rect x="14" y="28" width="36" height="26" rx="6" fill="#FFFFFF" />
    <path d="M8 32 L32 10 L56 32 C58 34 56 37 53 37 H11 C8 37 6 34 8 32 Z" fill="#F43F5E" />
    <path d="M12 31 L32 13 L42 23 Z" fill="#FDA4AF" opacity="0.55" />
    <rect x="26" y="38" width="12" height="16" rx="5" fill="#F59E0B" />
    <circle cx="35" cy="46" r="1.8" fill="#FEF08A" />
  </svg>
);

export const Trophy3DIcon: React.FC<IconProps> = ({className = 'w-16 h-16'}) => (
  <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tr_gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="45%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>
    <ellipse cx="48" cy="84" rx="26" ry="7" fill="#94A3B8" opacity="0.35" />
    <path d="M26 24 C10 24 10 46 28 48" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
    <path d="M70 24 C86 24 86 46 68 48" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
    <rect x="38" y="58" width="20" height="16" rx="4" fill="#D97706" />
    <rect x="28" y="72" width="40" height="11" rx="5" fill="#78350F" />
    <rect x="31" y="73" width="34" height="5" rx="2.5" fill="#B45309" />
    <path d="M24 16 H72 V34 C72 52 60 62 48 62 C36 62 24 52 24 34 Z" fill="url(#tr_gold)" />
    <rect x="21" y="13" width="54" height="9" rx="4.5" fill="#FEF08A" />
    <path d="M31 24 V38 C31 44 35 49 39 51" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.6" />
    <path d="M48 28 L51 35 L58.5 36 L53 41 L54.5 48.5 L48 44.5 L41.5 48.5 L43 41 L37.5 36 L45 35 Z" fill="#FFFFFF" />
  </svg>
);

export const Book3DIcon: React.FC<IconProps> = ({className = 'w-7 h-7'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect x="10" y="12" width="44" height="44" rx="10" fill="#5B21B6" opacity="0.3" transform="translate(0 3)" />
    <rect x="10" y="10" width="44" height="44" rx="10" fill="#A78BFA" />
    <rect x="16" y="10" width="38" height="40" rx="8" fill="#FFFFFF" />
    <rect x="10" y="10" width="9" height="44" rx="4.5" fill="#7C3AED" />
    <path d="M34 19 L37.5 26.5 L45.5 27.5 L39.5 33 L41 41 L34 37 L27 41 L28.5 33 L22.5 27.5 L30.5 26.5 Z" fill="#FACC15" />
  </svg>
);

export const Sun3DIcon: React.FC<IconProps> = ({className = 'w-20 h-20'}) => (
  <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="sun3d_g" cx="38%" cy="34%" r="65%">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="55%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#F97316" />
      </radialGradient>
    </defs>
    <g fill="#FDE047">
      <rect x="44" y="4" width="8" height="16" rx="4" />
      <rect x="44" y="76" width="8" height="16" rx="4" />
      <rect x="4" y="44" width="16" height="8" rx="4" />
      <rect x="76" y="44" width="16" height="8" rx="4" />
      <rect x="44" y="4" width="8" height="16" rx="4" transform="rotate(45 48 48)" />
      <rect x="44" y="76" width="8" height="16" rx="4" transform="rotate(45 48 48)" />
      <rect x="4" y="44" width="16" height="8" rx="4" transform="rotate(45 48 48)" />
      <rect x="76" y="44" width="16" height="8" rx="4" transform="rotate(45 48 48)" />
    </g>
    <circle cx="48" cy="48" r="27" fill="url(#sun3d_g)" />
    <ellipse cx="40" cy="36" rx="8" ry="5" fill="#FFFFFF" opacity="0.45" transform="rotate(-25 40 36)" />
  </svg>
);

export const SoundWave3DIcon: React.FC<IconProps> = ({className = 'w-7 h-7'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect x="8" y="24" width="9" height="18" rx="4.5" fill="#FFFFFF" />
    <rect x="21" y="13" width="9" height="40" rx="4.5" fill="#FEF08A" />
    <rect x="34" y="19" width="9" height="28" rx="4.5" fill="#FFFFFF" />
    <rect x="47" y="26" width="9" height="14" rx="4.5" fill="#FEF08A" />
  </svg>
);

export const SoundMute3DIcon: React.FC<IconProps> = ({className = 'w-7 h-7'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path
      d="M12 24 H22 L37 12 C39 10 42 12 42 15 V49 C42 52 39 54 37 52 L22 40 H12 C9 40 7 38 7 35 V29 C7 26 9 24 12 24 Z"
      fill="#CBD5E1"
    />
    <path d="M47 24 L58 40 M58 24 L47 40" stroke="#F43F5E" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

export const Learn3DIcon: React.FC<IconProps> = ({className = 'w-7 h-7'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <ellipse cx="32" cy="54" rx="16" ry="5" fill="#0369A1" opacity="0.25" />
    <path d="M32 8 C19 8 10 17 10 29 C10 38 15 44 21 48 V52 C21 54 23 56 25 56 H39 C41 56 43 54 43 52 V48 C49 44 54 38 54 29 C54 17 45 8 32 8 Z" fill="#FFFFFF" />
    <circle cx="32" cy="29" r="14" fill="#FDE047" />
    <ellipse cx="27" cy="24" rx="5" ry="3.5" fill="#FFFFFF" opacity="0.7" transform="rotate(-25 27 24)" />
    <rect x="23" y="48" width="18" height="7" rx="3.5" fill="#0284C7" />
  </svg>
);

export const Check3DIcon: React.FC<IconProps> = ({className = 'w-8 h-8'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="34" r="25" fill="#15803D" />
    <circle cx="32" cy="30" r="25" fill="#22C55E" />
    <ellipse cx="24" cy="18" rx="9" ry="5" fill="#FFFFFF" opacity="0.35" transform="rotate(-20 24 18)" />
    <path d="M20 31 L29 40 L45 22" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Gear3DIcon: React.FC<IconProps> = ({className = 'w-6 h-6'}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="34" r="19" fill="#475569" opacity="0.25" />
    <path
      d="M27 8 H37 L39 15 C41 16 43 17 45 18 L51 15 L57 22 L53 28 C53.5 30.5 53.5 33.5 53 36 L57 42 L51 49 L45 46 C43 47.5 41 48.5 39 49 L37 56 H27 L25 49 C23 48.5 21 47.5 19 46 L13 49 L7 42 L11 36 C10.5 33.5 10.5 30.5 11 28 L7 22 L13 15 L19 18 C21 17 23 16 25 15 Z"
      fill="#64748B"
    />
    <circle cx="32" cy="32" r="10" fill="#FFFFFF" />
  </svg>
);
