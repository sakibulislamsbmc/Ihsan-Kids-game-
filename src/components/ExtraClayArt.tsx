import React from 'react';

interface ExtraClayArtProps {
  id: string;
  className?: string;
  label: string;
}

export const ExtraClayArt: React.FC<ExtraClayArtProps> = ({id, className, label}) => {
  const uid = `eca_${id}`;
  switch (id) {
    case 'tiger':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_f`} cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="44" ry="9" fill="#0F172A" opacity="0.1" />
          {/* Tail */}
          <path d="M110 118 Q138 106 130 82" fill="none" stroke="#EA580C" strokeWidth="13" strokeLinecap="round" />
          <path d="M126 98 L134 94 M124 88 L133 85" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="80" cy="112" rx="36" ry="30" fill={`url(#${uid}_f)`} />
          <ellipse cx="80" cy="118" rx="20" ry="18" fill="#FFF7ED" />
          <path d="M48 106 H60 M100 106 H112 M48 118 H59 M101 118 H112" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx="62" cy="136" rx="13" ry="9" fill="#FDBA74" />
          <ellipse cx="98" cy="136" rx="13" ry="9" fill="#FDBA74" />
          {/* Ears */}
          <circle cx="48" cy="36" r="14" fill="#EA580C" />
          <circle cx="112" cy="36" r="14" fill="#EA580C" />
          <circle cx="48" cy="36" r="7" fill="#FEF3C7" />
          <circle cx="112" cy="36" r="7" fill="#FEF3C7" />
          {/* Head */}
          <circle cx="80" cy="60" r="38" fill={`url(#${uid}_f)`} />
          {/* Stripes */}
          <path d="M80 23 V35 M66 26 L70 36 M94 26 L90 36" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M44 58 H55 M46 68 H56 M105 58 H116 M104 68 H114" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          {/* Muzzle */}
          <ellipse cx="80" cy="74" rx="19" ry="13" fill="#FFF7ED" />
          <path d="M74 66 H86 L80 73 Z" fill="#FB7185" />
          <path d="M68 76 Q80 84 92 76" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="63" cy="54" r="7.5" fill="#1E293B" />
          <circle cx="97" cy="54" r="7.5" fill="#1E293B" />
          <circle cx="60.5" cy="51.5" r="2.8" fill="#FFFFFF" />
          <circle cx="94.5" cy="51.5" r="2.8" fill="#FFFFFF" />
        </svg>
      );

    case 'fish':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_fs`} cx="35%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="52%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#0E7490" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="134" rx="46" ry="8" fill="#0F172A" opacity="0.08" />
          {/* Bubbles */}
          <circle cx="24" cy="52" r="6" fill="#BAE6FD" />
          <circle cx="34" cy="36" r="4" fill="#E0F2FE" />
          {/* Tail */}
          <path d="M108 82 L144 52 C142 74 142 92 144 112 Z" fill="#F97316" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          {/* Top fin */}
          <path d="M64 52 Q86 24 108 58 Z" fill="#FB923C" />
          {/* Bottom fin */}
          <path d="M72 110 Q86 130 100 106 Z" fill="#FB923C" />
          {/* Body */}
          <ellipse cx="74" cy="82" rx="48" ry="33" fill={`url(#${uid}_fs)`} />
          {/* Stripes */}
          <path d="M74 51 Q66 82 74 113 M92 54 Q86 82 92 110" fill="none" stroke="#FFFFFF" strokeWidth="5" opacity="0.45" strokeLinecap="round" />
          {/* Side fin */}
          <path d="M70 84 Q88 76 92 94 Q78 100 70 84 Z" fill="#FDE047" />
          {/* Eye */}
          <circle cx="48" cy="74" r="10" fill="#FFFFFF" />
          <circle cx="45" cy="74" r="5.5" fill="#0F172A" />
          <circle cx="43" cy="72" r="2.2" fill="#FFFFFF" />
          <path d="M32 88 Q40 94 48 88" fill="none" stroke="#083344" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="64" cy="60" rx="16" ry="6" fill="#FFFFFF" opacity="0.38" transform="rotate(-10 64 60)" />
        </svg>
      );

    case 'kadom':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_k`} cx="35%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="144" rx="28" ry="6" fill="#0F172A" opacity="0.1" />
          <rect x="74" y="88" width="12" height="56" rx="6" fill="#16A34A" />
          <ellipse cx="50" cy="118" rx="22" ry="11" fill="#22C55E" transform="rotate(-24 50 118)" />
          <ellipse cx="110" cy="118" rx="22" ry="11" fill="#16A34A" transform="rotate(24 110 118)" />
          {/* Spiky fuzzy rays */}
          {Array.from({length: 20}).map((_, i) => {
            const ang = (i * 2 * Math.PI) / 20;
            return (
              <line
                key={i}
                x1={80 + Math.cos(ang) * 28}
                y1={64 + Math.sin(ang) * 28}
                x2={80 + Math.cos(ang) * 44}
                y2={64 + Math.sin(ang) * 44}
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="80" cy="64" r="34" fill={`url(#${uid}_k)`} />
          <circle cx="68" cy="52" r="10" fill="#FEF9C3" opacity="0.6" />
        </svg>
      );

    case 'banyan_tree':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="142" rx="58" ry="10" fill="#22C55E" opacity="0.35" />
          {/* Hanging aerial roots */}
          <path d="M40 78 V130 M52 84 V128 M108 84 V128 M120 78 V130" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          {/* Wide trunk */}
          <path d="M62 140 Q68 100 58 76 H102 Q92 100 98 140 Z" fill="#92400E" />
          {/* Wide lush canopy */}
          <circle cx="42" cy="68" r="28" fill="#15803D" />
          <circle cx="118" cy="68" r="28" fill="#15803D" />
          <circle cx="62" cy="48" r="32" fill="#16A34A" />
          <circle cx="98" cy="48" r="32" fill="#16A34A" />
          <circle cx="80" cy="62" r="34" fill="#22C55E" />
          <circle cx="66" cy="44" r="14" fill="#4ADE80" opacity="0.5" />
          <circle cx="96" cy="56" r="12" fill="#4ADE80" opacity="0.45" />
        </svg>
      );

    case 'bamboo_tree':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="144" rx="48" ry="8" fill="#16A34A" opacity="0.3" />
          {/* 3 segmented stalks */}
          {[
            {x: 48, rot: -6, c: '#65A30D'},
            {x: 78, rot: 2, c: '#4D7C0F'},
            {x: 108, rot: 7, c: '#65A30D'},
          ].map((s, idx) => (
            <g key={idx} transform={`rotate(${s.rot} ${s.x} 138)`}>
              <rect x={s.x - 8} y="26" width="16" height="114" rx="6" fill={s.c} />
              <rect x={s.x - 5} y="28" width="4" height="108" rx="2" fill="#A3E635" opacity="0.55" />
              {[50, 78, 106].map((ny) => (
                <rect key={ny} x={s.x - 10} y={ny} width="20" height="5" rx="2.5" fill="#365314" />
              ))}
            </g>
          ))}
          <ellipse cx="32" cy="52" rx="18" ry="6" fill="#22C55E" transform="rotate(-28 32 52)" />
          <ellipse cx="128" cy="48" rx="18" ry="6" fill="#22C55E" transform="rotate(26 128 48)" />
          <ellipse cx="96" cy="36" rx="16" ry="5" fill="#4ADE80" transform="rotate(-20 96 36)" />
          <ellipse cx="64" cy="76" rx="16" ry="5" fill="#4ADE80" transform="rotate(22 64 76)" />
        </svg>
      );

    case 'watermelon':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="134" rx="48" ry="9" fill="#0F172A" opacity="0.1" />
          {/* Green rind half circle */}
          <path d="M18 68 A62 62 0 0 0 142 68 Z" fill="#15803D" />
          <path d="M26 68 A54 54 0 0 0 134 68 Z" fill="#DCFCE7" />
          <path d="M32 68 A48 48 0 0 0 128 68 Z" fill="#F43F5E" />
          <path d="M36 68 A44 20 0 0 0 124 68 Z" fill="#FB7185" opacity="0.4" />
          {/* Cute black seeds */}
          {[
            [56, 84],
            [80, 92],
            [104, 84],
            [68, 102],
            [92, 102],
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="3.5" ry="6" fill="#1E293B" />
          ))}
        </svg>
      );

    case 'orange':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <radialGradient id={`${uid}_or`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
          </defs>
          <ellipse cx="80" cy="142" rx="40" ry="8" fill="#0F172A" opacity="0.1" />
          <rect x="76" y="20" width="8" height="22" rx="4" fill="#78350F" />
          <ellipse cx="102" cy="30" rx="22" ry="11" fill="#22C55E" transform="rotate(-18 102 30)" />
          <circle cx="80" cy="86" r="48" fill={`url(#${uid}_or)`} />
          <ellipse cx="60" cy="64" rx="14" ry="8" fill="#FFFFFF" opacity="0.38" transform="rotate(-25 60 64)" />
          <circle cx="96" cy="100" r="2.2" fill="#C2410C" opacity="0.4" />
          <circle cx="106" cy="86" r="2" fill="#C2410C" opacity="0.4" />
          <circle cx="86" cy="112" r="2" fill="#C2410C" opacity="0.4" />
        </svg>
      );

    case 'parliament':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          {/* Water reflection */}
          <rect x="14" y="114" width="132" height="24" rx="8" fill="#38BDF8" opacity="0.45" />
          <path d="M26 124 H134 M40 132 H120" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          {/* Iconic Sangsad Bhaban geometric blocks */}
          <rect x="20" y="58" width="120" height="58" rx="4" fill="#CBD5E1" />
          <rect x="34" y="42" width="92" height="74" rx="4" fill="#E2E8F0" />
          <rect x="52" y="34" width="56" height="82" rx="4" fill="#F1F5F9" />
          {/* Iconic triangle & circle cut-outs */}
          <path d="M80 48 L96 76 H64 Z" fill="#475569" />
          <circle cx="80" cy="96" r="11" fill="#475569" />
          <rect x="42" y="60" width="10" height="44" rx="2" fill="#475569" />
          <rect x="108" y="60" width="10" height="44" rx="2" fill="#475569" />
          <circle cx="27" cy="82" r="5" fill="#475569" />
          <circle cx="133" cy="82" r="5" fill="#475569" />
        </svg>
      );

    case 'sundarbans':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          {/* River */}
          <path d="M12 110 Q52 98 84 114 T148 106 V136 Q148 144 140 144 H20 Q12 144 12 136 Z" fill="#0EA5E9" />
          <path d="M26 126 Q52 118 76 126 M94 132 Q116 126 134 132" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Forest bank */}
          <rect x="14" y="96" width="132" height="20" rx="8" fill="#15803D" />
          {/* Dense mangrove trees */}
          <rect x="34" y="74" width="10" height="30" rx="4" fill="#78350F" />
          <rect x="74" y="64" width="12" height="40" rx="4" fill="#78350F" />
          <rect x="114" y="74" width="10" height="30" rx="4" fill="#78350F" />
          <circle cx="38" cy="64" r="24" fill="#16A34A" />
          <circle cx="118" cy="62" r="24" fill="#16A34A" />
          <circle cx="80" cy="48" r="30" fill="#22C55E" />
          <circle cx="66" cy="42" r="12" fill="#4ADE80" opacity="0.55" />
          <circle cx="102" cy="54" r="10" fill="#4ADE80" opacity="0.45" />
          {/* Little sunrise sun */}
          <circle cx="122" cy="24" r="12" fill="#FACC15" />
        </svg>
      );

    case 'coxsbazar':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          {/* Sky */}
          <rect x="14" y="20" width="132" height="120" rx="26" fill="#BAE6FD" />
          {/* Golden sun */}
          <circle cx="112" cy="52" r="20" fill="#FACC15" />
          <circle cx="106" cy="46" r="7" fill="#FEF9C3" opacity="0.7" />
          {/* Deep sea */}
          <rect x="14" y="78" width="132" height="36" fill="#0EA5E9" />
          <path d="M22 92 Q48 84 74 92 T138 92" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
          {/* Warm golden sandy beach */}
          <path d="M14 108 Q64 96 146 118 V124 A18 18 0 0 1 128 140 H32 A18 18 0 0 1 14 122 Z" fill="#FDE68A" />
          {/* Cute beach umbrella */}
          <path d="M48 84 L48 122" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M22 86 A26 22 0 0 1 74 86 Z" fill="#F43F5E" />
          <path d="M38 86 A10 22 0 0 1 58 86 Z" fill="#FFFFFF" />
        </svg>
      );

    case 'doel':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="142" rx="34" ry="8" fill="#0F172A" opacity="0.1" />
          {/* Branch */}
          <path d="M26 128 Q80 120 134 128" stroke="#78350F" strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Iconic upright tail */}
          <path d="M104 94 L144 48 L142 68 L112 108 Z" fill="#0F172A" />
          {/* Black upper body */}
          <ellipse cx="78" cy="84" rx="34" ry="30" fill="#0F172A" />
          {/* Crisp white belly */}
          <path d="M50 86 Q60 116 96 108 Q82 88 50 86 Z" fill="#FFFFFF" />
          {/* Iconic white wing stripe */}
          <path d="M68 82 Q92 78 106 94 Q88 102 68 82 Z" fill="#FFFFFF" />
          {/* Head */}
          <circle cx="58" cy="54" r="22" fill="#0F172A" />
          {/* Beak */}
          <path d="M38 54 L20 60 L38 66 Z" fill="#334155" />
          {/* Eye */}
          <circle cx="50" cy="50" r="6" fill="#FFFFFF" />
          <circle cx="48" cy="50" r="3.4" fill="#0F172A" />
          <circle cx="47" cy="48.5" r="1.3" fill="#FFFFFF" />
          {/* Feet */}
          <path d="M68 112 V124 M86 112 V124" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'hilsa':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_hl`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="38%" stopColor="#E2E8F0" />
              <stop offset="72%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
          </defs>
          <ellipse cx="80" cy="134" rx="52" ry="8" fill="#0F172A" opacity="0.1" />
          {/* Forked silver tail */}
          <path d="M114 82 L148 54 L138 82 L148 110 Z" fill="#94A3B8" stroke="#64748B" strokeWidth="2" strokeLinejoin="round" />
          {/* Fins */}
          <path d="M64 56 L84 36 L98 56 Z" fill="#94A3B8" />
          <path d="M74 108 L90 124 L98 106 Z" fill="#CBD5E1" />
          {/* Sleek diamond body */}
          <path d="M14 82 Q64 36 122 82 Q64 128 14 82 Z" fill={`url(#${uid}_hl)`} stroke="#94A3B8" strokeWidth="2" />
          {/* Subtle shimmer line */}
          <path d="M36 74 Q74 60 108 78" fill="none" stroke="#38BDF8" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
          {/* Gill */}
          <path d="M46 66 Q56 82 46 98" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          {/* Eye */}
          <circle cx="34" cy="78" r="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="33" cy="78" r="3.8" fill="#0F172A" />
          <circle cx="32" cy="76.5" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'rickshaw':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="138" rx="60" ry="8" fill="#0F172A" opacity="0.12" />
          {/* Colorful hood canopy */}
          <path d="M22 84 C22 36 76 28 96 52 L88 86 Z" fill="#F43F5E" stroke="#FACC15" strokeWidth="5" />
          <path d="M36 52 Q56 44 74 56" fill="none" stroke="#4ADE80" strokeWidth="6" strokeLinecap="round" />
          {/* Passenger seat */}
          <rect x="28" y="82" width="60" height="22" rx="8" fill="#0EA5E9" />
          {/* Handlebar */}
          <path d="M102 104 L120 62 H132" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          {/* Frame */}
          <path d="M54 114 H116" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          {/* Wheels */}
          <circle cx="48" cy="116" r="24" fill="none" stroke="#1E293B" strokeWidth="7" />
          <circle cx="48" cy="116" r="7" fill="#FACC15" />
          <circle cx="118" cy="116" r="24" fill="none" stroke="#1E293B" strokeWidth="7" />
          <circle cx="118" cy="116" r="7" fill="#FACC15" />
          {/* Little bell */}
          <circle cx="122" cy="56" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        </svg>
      );

    case 'prayer_mat':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="144" rx="50" ry="7" fill="#0F172A" opacity="0.1" />
          {/* Tassels */}
          {[42, 56, 70, 84, 98, 112].map((x) => (
            <path key={`t${x}`} d={`M${x} 20 V12 M${x} 140 V148`} stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          ))}
          {/* Emerald rug body */}
          <rect x="34" y="20" width="92" height="120" rx="10" fill="#0D9488" />
          <rect x="42" y="28" width="76" height="104" rx="6" fill="none" stroke="#FDE047" strokeWidth="4" />
          {/* Mihrab arch */}
          <path d="M54 118 V66 Q80 34 106 66 V118 Z" fill="#0F766E" stroke="#FEF08A" strokeWidth="3.5" />
          {/* Golden diamond motif */}
          <path d="M80 72 L92 88 L80 104 L68 88 Z" fill="#FACC15" />
          <circle cx="80" cy="54" r="5" fill="#FEF08A" />
        </svg>
      );

    case 'tasbih':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="142" rx="40" ry="7" fill="#0F172A" opacity="0.08" />
          {/* String loop */}
          <circle cx="80" cy="70" r="46" fill="none" stroke="#B45309" strokeWidth="3" />
          {/* Hanging tassel */}
          <rect x="75" y="116" width="10" height="16" rx="5" fill="#059669" />
          <path d="M72 132 L66 146 M80 132 V148 M88 132 L94 146" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" />
          {/* Glossy wooden/emerald beads */}
          {Array.from({length: 14}).map((_, i) => {
            const ang = (i * 2 * Math.PI) / 14 - Math.PI / 2;
            const cx = 80 + Math.cos(ang) * 46;
            const cy = 70 + Math.sin(ang) * 46;
            const isMarker = i === 0 || i === 7;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={isMarker ? 11 : 9.5} fill={isMarker ? '#F59E0B' : '#10B981'} stroke={isMarker ? '#B45309' : '#065F46'} strokeWidth="1.5" />
                <circle cx={cx - 3} cy={cy - 3} r="2.8" fill="#FFFFFF" opacity="0.55" />
              </g>
            );
          })}
        </svg>
      );

    case 'crescent':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <defs>
            <linearGradient id={`${uid}_cr`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <circle cx="80" cy="80" r="60" fill="#1E3A8A" />
          <circle cx="80" cy="80" r="54" fill="#1D4ED8" opacity="0.6" />
          {/* Golden crescent */}
          <path
            d="M94 34 A46 46 0 1 0 120 112 A36 36 0 1 1 94 34 Z"
            fill={`url(#${uid}_cr)`}
          />
          {/* Big bright star */}
          <path
            d="M108 54 L112.5 64 L123 65 L115 72 L117.5 82.5 L108 77 L98.5 82.5 L101 72 L93 65 L103.5 64 Z"
            fill="#FEF08A"
          />
          <circle cx="48" cy="48" r="2.5" fill="#FFFFFF" opacity="0.85" />
          <circle cx="52" cy="112" r="2" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );

    case 'tupi':
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="126" rx="56" ry="12" fill="#0F172A" opacity="0.1" />
          {/* Dome cap */}
          <path d="M26 106 V78 C26 42 50 28 80 28 C110 28 134 42 134 78 V106 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          {/* Decorative teal embroidery rim */}
          <rect x="26" y="88" width="108" height="18" rx="4" fill="#0D9488" />
          {/* Geometric pattern */}
          {[42, 61, 80, 99, 118].map((x) => (
            <path key={x} d={`M${x} 90 L${x + 7} 97 L${x} 104 L${x - 7} 97 Z`} fill="#FEF08A" />
          ))}
          <ellipse cx="64" cy="52" rx="18" ry="8" fill="#E2E8F0" opacity="0.5" transform="rotate(-14 64 52)" />
        </svg>
      );

    case 'dates':
    default:
      return (
        <svg viewBox="0 0 160 160" className={className} role="img" aria-label={label}>
          <ellipse cx="80" cy="132" rx="50" ry="9" fill="#0F172A" opacity="0.12" />
          {/* 3 plump glossy dates */}
          {[
            {cx: 56, cy: 96, rot: -26},
            {cx: 106, cy: 96, rot: 26},
            {cx: 80, cy: 76, rot: 6},
          ].map((d, i) => (
            <g key={i} transform={`rotate(${d.rot} ${d.cx} ${d.cy})`}>
              <ellipse cx={d.cx} cy={d.cy} rx="22" ry="32" fill="#78350F" />
              <ellipse cx={d.cx} cy={d.cy} rx="18" ry="27" fill="#92400E" />
              <ellipse cx={d.cx - 6} cy={d.cy - 10} rx="5" ry="12" fill="#D97706" opacity="0.5" />
              <ellipse cx={d.cx} cy={d.cy - 30} rx="6" ry="3.5" fill="#FDE68A" />
            </g>
          ))}
        </svg>
      );
  }
};
