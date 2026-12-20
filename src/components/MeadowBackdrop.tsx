import React from 'react';
import {Sun3DIcon} from './Icons3D';

export const MeadowBackdrop: React.FC = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
    {/* Soft radiant sky */}
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #7DD3FC 0%, #BAE6FD 36%, #E0F2FE 66%, #DCFCE7 100%)',
      }}
    />

    {/* Spinning smiling 3D Sun */}
    <div className="absolute -top-4 -right-4 sm:top-4 sm:right-6 opacity-95">
      <Sun3DIcon className="w-24 h-24 sm:w-32 sm:h-32 animate-spin-sun" />
    </div>

    {/* Drifting puffy 3D clouds */}
    <div className="absolute top-12 sm:top-16 left-0 cloud-drift-1">
      <CloudShape className="w-24 sm:w-36 opacity-90" />
    </div>
    <div className="absolute top-28 sm:top-32 left-0 cloud-drift-2">
      <CloudShape className="w-20 sm:w-28 opacity-80" />
    </div>
    <div className="absolute top-6 left-0 cloud-drift-3 hidden sm:block">
      <CloudShape className="w-28 opacity-85" />
    </div>

    {/* Layered soft green rolling hills at bottom */}
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-36 sm:h-48"
    >
      <path
        d="M0,120 C240,30 480,190 780,100 C1040,25 1260,115 1440,65 L1440,260 L0,260 Z"
        fill="#86EFAC"
      />
      <path
        d="M0,165 C300,85 560,210 900,145 C1150,98 1310,160 1440,130 L1440,260 L0,260 Z"
        fill="#4ADE80"
      />
      <path
        d="M0,205 C360,155 720,235 1100,190 C1280,168 1380,195 1440,185 L1440,260 L0,260 Z"
        fill="#22C55E"
        opacity="0.72"
      />
    </svg>
  </div>
);

const CloudShape: React.FC<{className?: string}> = ({className = 'w-28'}) => (
  <svg viewBox="0 0 180 86" className={className}>
    <ellipse cx="90" cy="64" rx="76" ry="18" fill="#BAE6FD" opacity="0.6" />
    <circle cx="52" cy="52" r="24" fill="#FFFFFF" />
    <circle cx="90" cy="36" r="32" fill="#FFFFFF" />
    <circle cx="128" cy="52" r="22" fill="#FFFFFF" />
    <rect x="44" y="46" width="90" height="30" rx="15" fill="#FFFFFF" />
  </svg>
);
