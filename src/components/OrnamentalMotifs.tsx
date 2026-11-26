import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Traditional South Indian Mangala Kalasha (Sacred Copper/Gold Pot with Mango Leaves & Coconut)
 */
export const MangalaKalasha: React.FC<MotifProps> = ({ className = 'w-14 h-16' }) => (
  <svg
    viewBox="0 0 80 92"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Auspicious Mango Leaves */}
    <path
      d="M40 34 C29 23, 17 20, 11 26 C18 31, 27 36, 36 39 Z"
      fill="#265A3C"
      stroke="#C89B3C"
      strokeWidth="1"
    />
    <path
      d="M40 34 C51 23, 63 20, 69 26 C62 31, 53 36, 44 39 Z"
      fill="#265A3C"
      stroke="#C89B3C"
      strokeWidth="1"
    />
    <path
      d="M37 33 C28 19, 24 10, 28 5 C34 11, 37 22, 39 32 Z"
      fill="#1E4E34"
      stroke="#DFC078"
      strokeWidth="0.9"
    />
    <path
      d="M43 33 C52 19, 56 10, 52 5 C46 11, 43 22, 41 32 Z"
      fill="#1E4E34"
      stroke="#DFC078"
      strokeWidth="0.9"
    />
    {/* Sacred Coconut */}
    <ellipse cx="40" cy="28" rx="10" ry="12" fill="#8C5327" stroke="#DFC078" strokeWidth="1.2" />
    <path d="M40 16 C39 11, 41 9, 40 7" stroke="#DFC078" strokeWidth="1.4" strokeLinecap="round" />
    {/* Kumkuma & Vibhuti Tilak on Coconut */}
    <path d="M35 26 H45 M35 28.5 H45" stroke="#FAF5EB" strokeWidth="0.9" strokeLinecap="round" />
    <circle cx="40" cy="27.2" r="1.7" fill="#A6192E" />
    {/* Kalasha Rim */}
    <path
      d="M27 39 Q40 43 53 39 L50 45 Q40 48 30 45 Z"
      fill="url(#kalashaGold)"
      stroke="#8A5F1A"
      strokeWidth="1"
    />
    {/* Kalasha Pot Body */}
    <path
      d="M30 45 C18 52, 16 70, 26 80 C32 85, 48 85, 54 80 C64 70, 62 52, 50 45 Z"
      fill="url(#kalashaGold)"
      stroke="#8A5F1A"
      strokeWidth="1.2"
    />
    {/* Decorative Sacred Band on Pot */}
    <path d="M22 61 Q40 67 58 61" stroke="#6E1622" strokeWidth="1.4" fill="none" />
    <path d="M23 65 Q40 71 57 65" stroke="#8A5F1A" strokeWidth="0.9" fill="none" />
    <circle cx="40" cy="64" r="2.2" fill="#6E1622" />
    {/* Base Stand */}
    <path d="M29 83 H51 L54 88 H26 Z" fill="#9A6E21" stroke="#6B4810" strokeWidth="1" />
    <defs>
      <linearGradient id="kalashaGold" x1="20" y1="40" x2="60" y2="84" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F5E3B3" />
        <stop offset="0.45" stopColor="#D4A446" />
        <stop offset="1" stopColor="#9A6B1C" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Traditional South Indian Brass Kuthuvilakku / Deepa (Ceremonial Lamp)
 */
export const BrassWeddingLamp: React.FC<MotifProps> = ({ className = 'w-16 h-24' }) => (
  <svg
    viewBox="0 0 80 118"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft Radial Glow */}
    <circle cx="40" cy="22" r="21" fill="url(#lampAura)" />
    {/* Flame */}
    <g className="animate-flame">
      <path
        d="M40 6 C45 15, 47 22, 40 28 C33 22, 35 15, 40 6 Z"
        fill="url(#flameOuter)"
      />
      <path
        d="M40 13 C42.5 18, 43 22.5, 40 26 C37 22.5, 37.5 18, 40 13 Z"
        fill="#FFF9E0"
      />
    </g>
    {/* Top Finial & Oil Bowl */}
    <path
      d="M20 34 C25 45, 55 45, 60 34 C51 37, 29 37, 20 34 Z"
      fill="url(#brassGrad)"
      stroke="#8A5F1A"
      strokeWidth="1"
    />
    <ellipse cx="40" cy="34" rx="20" ry="3.5" fill="#F0D48C" stroke="#8A5F1A" strokeWidth="0.9" />
    {/* Turned Brass Stem */}
    <path
      d="M36 43 H44 L42 54 H38 Z"
      fill="url(#brassGrad)"
    />
    <ellipse cx="40" cy="56" rx="7" ry="3" fill="#E9CB7D" stroke="#8A5F1A" strokeWidth="0.8" />
    <path
      d="M37.5 59 H42.5 L44 82 H36 Z"
      fill="url(#brassGrad)"
    />
    <ellipse cx="40" cy="84" rx="9" ry="3.2" fill="#E9CB7D" stroke="#8A5F1A" strokeWidth="0.8" />
    <path
      d="M34 87 H46 L52 102 H28 Z"
      fill="url(#brassGrad)"
      stroke="#8A5F1A"
      strokeWidth="1"
    />
    {/* Pedestal Base */}
    <rect x="22" y="102" width="36" height="5" rx="2" fill="#B8872B" stroke="#7A5212" strokeWidth="0.9" />
    <rect x="18" y="107" width="44" height="5" rx="2.5" fill="#9A6B1C" stroke="#6B4810" strokeWidth="0.9" />
    <defs>
      <radialGradient id="lampAura" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(40 22) rotate(90) scale(21)">
        <stop stopColor="#FFE99B" stopOpacity="0.65" />
        <stop offset="0.55" stopColor="#DFB04C" stopOpacity="0.2" />
        <stop offset="1" stopColor="#DFB04C" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="flameOuter" x1="40" y1="6" x2="40" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF4BD" />
        <stop offset="0.55" stopColor="#F5A623" />
        <stop offset="1" stopColor="#D65A18" />
      </linearGradient>
      <linearGradient id="brassGrad" x1="20" y1="34" x2="60" y2="105" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F7E4B4" />
        <stop offset="0.45" stopColor="#D4A243" />
        <stop offset="1" stopColor="#8A5E18" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Gold Ornamental Filigree Divider with Central Lotus Medallion
 */
export const OrnamentalDivider: React.FC<{ className?: string; light?: boolean }> = ({
  className = 'w-full max-w-md mx-auto my-6',
  light = false,
}) => {
  const stroke = light ? '#E5C77B' : '#B8872B';
  const accent = light ? '#FAF5EB' : '#6E1622';
  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 360 28" fill="none" className="w-full h-7">
        <line x1="10" y1="14" x2="138" y2="14" stroke={stroke} strokeOpacity="0.55" strokeWidth="1" />
        <line x1="222" y1="14" x2="350" y2="14" stroke={stroke} strokeOpacity="0.55" strokeWidth="1" />
        <path d="M138 14 C146 6, 156 6, 164 14 C156 22, 146 22, 138 14 Z" stroke={stroke} strokeWidth="1" fill="none" />
        <path d="M222 14 C214 6, 204 6, 196 14 C204 22, 214 22, 222 14 Z" stroke={stroke} strokeWidth="1" fill="none" />
        {/* Central Lotus Diamond */}
        <path d="M180 3 L191 14 L180 25 L169 14 Z" stroke={stroke} strokeWidth="1.2" fill={accent} fillOpacity="0.14" />
        <circle cx="180" cy="14" r="3" fill={stroke} />
        <circle cx="122" cy="14" r="1.8" fill={stroke} fillOpacity="0.7" />
        <circle cx="238" cy="14" r="1.8" fill={stroke} fillOpacity="0.7" />
      </svg>
    </div>
  );
};

/**
 * Delicate Corner Filigree Ornament for Heirloom Card Frames
 */
export const FiligreeCorner: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  light?: boolean;
}> = ({ position, light = false }) => {
  const color = light ? '#E5C77B' : '#B8872B';
  const posClass = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 scale-x-[-1]',
    bl: 'bottom-2.5 left-2.5 scale-y-[-1]',
    br: 'bottom-2.5 right-2.5 scale-[-1]',
  }[position];

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`pointer-events-none absolute w-9 h-9 sm:w-11 sm:h-11 ${posClass}`}
      aria-hidden="true"
    >
      <path d="M2 2 H34 C24 2, 16 10, 14 14 C10 16, 2 24, 2 34 Z" stroke={color} strokeOpacity="0.65" strokeWidth="1.2" />
      <path d="M7 7 H22 C16 8, 12 12, 11 16 C8 17, 7 20, 7 22 Z" stroke={color} strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="6.5" cy="6.5" r="2" fill={color} fillOpacity="0.75" />
    </svg>
  );
};

/**
 * South Indian Temple Arch Header Crown
 */
export const TempleArchCrown: React.FC<{ className?: string; light?: boolean }> = ({
  className = 'w-48 h-10 mx-auto',
  light = false,
}) => {
  const color = light ? '#E5C77B' : '#B8872B';
  return (
    <svg viewBox="0 0 220 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 38 C42 38, 62 32, 82 20 C96 12, 104 6, 110 3 C116 6, 124 12, 138 20 C158 32, 178 38, 208 38"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.85"
      />
      <path
        d="M30 38 C58 38, 76 32, 92 22 C102 16, 107 12, 110 10 C113 12, 118 16, 128 22 C144 32, 162 38, 190 38"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <circle cx="110" cy="18" r="3" fill={color} />
      <circle cx="96" cy="25" r="1.6" fill={color} fillOpacity="0.75" />
      <circle cx="124" cy="25" r="1.6" fill={color} fillOpacity="0.75" />
    </svg>
  );
};
