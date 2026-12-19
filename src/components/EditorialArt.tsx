import React from 'react';
import { CategoryId } from '../types';

const PALETTE = ['#7C3AED', '#C8FF2E', '#FF5A1F', '#1D4ED8'];
const INK = '#141416';
const PAPER = '#FAF8F5';
const WHITE = '#FFFFFF';

function pickColor(seed: number, offset = 0): string {
  return PALETTE[Math.abs(seed + offset) % PALETTE.length];
}

function contrastInk(hex: string): string {
  return hex.toUpperCase() === '#C8FF2E' || hex.toUpperCase() === '#FAF8F5' || hex.toUpperCase() === '#FFFFFF'
    ? INK
    : WHITE;
}

export const CategoryIllustration: React.FC<{ category: CategoryId; className?: string }> = ({
  category,
  className = 'w-14 h-14',
}) => {
  switch (category) {
    case 'design':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="10" width="52" height="44" fill={PAPER} stroke={INK} strokeWidth="2.5" />
          <path d="M14 44 C20 20, 44 44, 50 18" fill="none" stroke={INK} strokeWidth="2.5" />
          <line x1="14" y1="44" x2="26" y2="18" stroke="#7C3AED" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="11" y="41" width="6" height="6" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
          <rect x="47" y="15" width="6" height="6" fill="#FF5A1F" stroke={INK} strokeWidth="2" />
          <circle cx="26" cy="18" r="4" fill="#7C3AED" stroke={INK} strokeWidth="2" />
        </svg>
      );
    case 'development':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="10" width="52" height="44" fill={WHITE} stroke={INK} strokeWidth="2.5" />
          <rect x="6" y="10" width="52" height="11" fill="#1D4ED8" stroke={INK} strokeWidth="2.5" />
          <circle cx="13" cy="15.5" r="2" fill="#C8FF2E" />
          <circle cx="20" cy="15.5" r="2" fill={WHITE} />
          <path d="M23 32 L15 39 L23 46" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="square" />
          <path d="M41 32 L49 39 L41 46" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="square" />
          <line x1="35" y1="29" x2="29" y2="49" stroke="#FF5A1F" strokeWidth="3" />
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="8" y="20" width="48" height="34" fill={WHITE} stroke={INK} strokeWidth="2.5" />
          <polygon points="8,20 12,9 56,12 56,20" fill="#FF5A1F" stroke={INK} strokeWidth="2.5" />
          <line x1="19" y1="10" x2="15" y2="20" stroke={INK} strokeWidth="2.5" />
          <line x1="33" y1="11" x2="29" y2="20" stroke={INK} strokeWidth="2.5" />
          <line x1="47" y1="12" x2="43" y2="20" stroke={INK} strokeWidth="2.5" />
          <polygon points="27,30 27,45 41,37.5" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="14" y="18" width="36" height="32" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
          <line x1="32" y1="8" x2="32" y2="18" stroke={INK} strokeWidth="2.5" />
          <circle cx="32" cy="8" r="3.5" fill="#7C3AED" stroke={INK} strokeWidth="2" />
          <rect x="21" y="27" width="8" height="8" fill={WHITE} stroke={INK} strokeWidth="2" />
          <rect x="35" y="27" width="8" height="8" fill={WHITE} stroke={INK} strokeWidth="2" />
          <rect x="24" y="29" width="3" height="3" fill={INK} />
          <rect x="38" y="29" width="3" height="3" fill={INK} />
          <line x1="22" y1="42" x2="42" y2="42" stroke={INK} strokeWidth="2.5" />
          <rect x="7" y="28" width="7" height="12" fill="#1D4ED8" stroke={INK} strokeWidth="2" />
          <rect x="50" y="28" width="7" height="12" fill="#1D4ED8" stroke={INK} strokeWidth="2" />
        </svg>
      );
    case 'marketing':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="10,27 24,27 46,14 46,48 24,35 10,35" fill="#FF5A1F" stroke={INK} strokeWidth="2.5" />
          <rect x="16" y="35" width="7" height="15" fill={PAPER} stroke={INK} strokeWidth="2.5" />
          <path d="M51 22 C56 26, 56 36, 51 40" fill="none" stroke={INK} strokeWidth="2.5" />
          <circle cx="52" cy="31" r="2.5" fill="#C8FF2E" stroke={INK} strokeWidth="1.5" />
          <line x1="12" y1="18" x2="18" y2="22" stroke="#7C3AED" strokeWidth="2.5" />
        </svg>
      );
    case 'writing':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="8" width="38" height="48" fill={WHITE} stroke={INK} strokeWidth="2.5" />
          <line x1="17" y1="19" x2="36" y2="19" stroke={INK} strokeWidth="2.5" />
          <line x1="17" y1="27" x2="41" y2="27" stroke={INK} strokeWidth="2" />
          <line x1="17" y1="35" x2="33" y2="35" stroke={INK} strokeWidth="2" />
          <polygon points="52,18 58,24 38,44 30,46 32,38" fill="#7C3AED" stroke={INK} strokeWidth="2.5" />
          <rect x="17" y="43" width="10" height="6" fill="#C8FF2E" stroke={INK} strokeWidth="1.5" />
        </svg>
      );
    case 'music':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill={INK} stroke={INK} strokeWidth="2.5" />
          <circle cx="32" cy="32" r="16" fill="none" stroke="#FAF8F5" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="32" cy="32" r="9" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
          <circle cx="32" cy="32" r="2.5" fill={INK} />
          <rect x="44" y="8" width="12" height="12" fill="#FF5A1F" stroke={INK} strokeWidth="2" />
        </svg>
      );
    case 'business':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="8" y="10" width="48" height="44" fill={WHITE} stroke={INK} strokeWidth="2.5" />
          <rect x="16" y="34" width="8" height="14" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
          <rect x="28" y="26" width="8" height="22" fill="#7C3AED" stroke={INK} strokeWidth="2" />
          <rect x="40" y="18" width="8" height="30" fill="#1D4ED8" stroke={INK} strokeWidth="2" />
          <polyline points="14,29 28,20 39,23 50,13" fill="none" stroke="#FF5A1F" strokeWidth="2.5" />
        </svg>
      );
  }
};

export const FreelancerAvatar: React.FC<{
  seed: number;
  accentColor?: string;
  size?: number;
  className?: string;
}> = ({ seed, accentColor, size = 36, className = '' }) => {
  const bg = accentColor || pickColor(seed, 0);
  const skinOptions = ['#F6DFC6', '#E5B994', '#C68B59', '#8D5524', '#F0D0B4'];
  const skin = skinOptions[Math.abs(seed) % skinOptions.length];
  const shirt = pickColor(seed, 2);
  const hasGlasses = seed % 2 === 0;
  const hasBeanie = seed % 3 === 1;
  const hairStyle = seed % 4;
  const hairColor = seed % 5 === 0 ? '#7C3AED' : INK;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={`shrink-0 border-2 border-ink bg-white ${className}`}
      aria-hidden="true"
    >
      <rect width="48" height="48" fill={bg} />
      {/* Shoulders */}
      <path d="M6 48 C8 36, 40 36, 42 48 Z" fill={shirt} stroke={INK} strokeWidth="2" />
      {/* Neck */}
      <rect x="20" y="31" width="8" height="8" fill={skin} stroke={INK} strokeWidth="1.5" />
      {/* Hair back */}
      {hairStyle === 2 && (
        <rect x="12" y="13" width="24" height="20" rx="10" fill={hairColor} stroke={INK} strokeWidth="2" />
      )}
      {/* Head */}
      <circle cx="24" cy="22" r="11" fill={skin} stroke={INK} strokeWidth="2" />
      {/* Hair top or beanie */}
      {hasBeanie ? (
        <path d="M12 20 C12 9, 36 9, 36 20 Z" fill="#FF5A1F" stroke={INK} strokeWidth="2" />
      ) : (
        <path
          d={
            hairStyle === 1
              ? 'M12 20 C14 9, 34 8, 36 18 L34 15 L22 17 L13 18 Z'
              : 'M13 19 C13 10, 35 10, 35 19 C30 14, 18 14, 13 19 Z'
          }
          fill={hairColor}
          stroke={INK}
          strokeWidth="1.8"
        />
      )}
      {/* Eyes */}
      <circle cx="20" cy="23" r="1.6" fill={INK} />
      <circle cx="28" cy="23" r="1.6" fill={INK} />
      {/* Glasses */}
      {hasGlasses && (
        <g fill="none" stroke={INK} strokeWidth="1.5">
          <rect x="16.5" y="19.5" width="6.5" height="6" fill="rgba(255,255,255,0.2)" />
          <rect x="25" y="19.5" width="6.5" height="6" fill="rgba(255,255,255,0.2)" />
          <line x1="23" y1="22.5" x2="25" y2="22.5" />
        </g>
      )}
      {/* Smile */}
      <path d="M21 27.5 Q24 30 27 27.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const GigArtworkBanner: React.FC<{
  category: CategoryId;
  artSeed: number;
  slideIndex?: number;
  title?: string;
  compact?: boolean;
}> = ({ category, artSeed, slideIndex = 0, compact = false }) => {
  const categoryAccent: Record<CategoryId, string> = {
    design: '#7C3AED',
    development: '#1D4ED8',
    video: '#FF5A1F',
    ai: '#C8FF2E',
    marketing: '#FF5A1F',
    writing: '#7C3AED',
    music: '#C8FF2E',
    business: '#1D4ED8',
  };

  const primary = categoryAccent[category];
  const secondary = pickColor(artSeed, 1) === primary ? pickColor(artSeed, 2) : pickColor(artSeed, 1);
  const labelInk = contrastInk(primary);
  const patternId = `dots-${category}-${artSeed}-${slideIndex}`;
  const heightClass = compact ? 'h-32' : 'h-40';

  if (slideIndex === 1) {
    // Process / Blueprint slide
    return (
      <div className={`relative w-full ${heightClass} border-b-2 border-ink overflow-hidden bg-paper`}>
        <svg viewBox="0 0 360 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <pattern id={patternId} width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M18 0 L0 0 0 18" fill="none" stroke="#141416" strokeOpacity="0.1" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="360" height="180" fill={PAPER} />
          <rect width="360" height="180" fill={`url(#${patternId})`} />
          <rect x="24" y="24" width="312" height="132" fill={WHITE} stroke={INK} strokeWidth="2.5" />
          <rect x="24" y="24" width="312" height="24" fill={INK} />
          <text x="36" y="40" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" fill={WHITE}>
            PROCESS / 02 — WORKFLOW BLUEPRINT
          </text>
          <rect x="44" y="68" width="74" height="64" fill={primary} stroke={INK} strokeWidth="2" />
          <text x="81" y="104" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" fill={labelInk}>
            01 BRIEF
          </text>
          <line x1="118" y1="100" x2="143" y2="100" stroke={INK} strokeWidth="2.5" />
          <rect x="143" y="68" width="74" height="64" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
          <text x="180" y="104" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" fill={INK}>
            02 DRAFT
          </text>
          <line x1="217" y1="100" x2="242" y2="100" stroke={INK} strokeWidth="2.5" />
          <rect x="242" y="68" width="74" height="64" fill={WHITE} stroke={INK} strokeWidth="2" />
          <text x="279" y="104" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" fill={INK}>
            03 SHIP
          </text>
        </svg>
      </div>
    );
  }

  if (slideIndex === 2) {
    // Deliverable Spec slide
    return (
      <div className={`relative w-full ${heightClass} border-b-2 border-ink overflow-hidden bg-white`}>
        <svg viewBox="0 0 360 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="360" height="180" fill={primary} />
          <rect x="28" y="20" width="304" height="140" fill={WHITE} stroke={INK} strokeWidth="2.5" />
          <rect x="46" y="38" width="128" height="18" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
          <text x="54" y="51" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill={INK}>
            HANDOFF CHECKLIST
          </text>
          <rect x="46" y="72" width="14" height="14" fill={INK} />
          <polyline points="49,79 52,82 57,75" fill="none" stroke="#C8FF2E" strokeWidth="2" />
          <rect x="70" y="74" width="180" height="10" fill={INK} />
          <rect x="46" y="98" width="14" height="14" fill={INK} />
          <polyline points="49,105 52,108 57,101" fill="none" stroke="#C8FF2E" strokeWidth="2" />
          <rect x="70" y="100" width="215" height="10" fill="#7C3AED" />
          <rect x="46" y="124" width="14" height="14" fill={INK} />
          <polyline points="49,131 52,134 57,127" fill="none" stroke="#C8FF2E" strokeWidth="2" />
          <rect x="70" y="126" width="150" height="10" fill="#FF5A1F" />
          <circle cx="295" cy="126" r="20" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
          <text x="295" y="130" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" fill={INK}>
            READY
          </text>
        </svg>
      </div>
    );
  }

  // Slide 0: Deterministic Editorial Cover
  const shiftX = (artSeed % 5) * 14;
  const shiftY = (artSeed % 3) * 8;

  return (
    <div className={`relative w-full ${heightClass} border-b-2 border-ink overflow-hidden bg-paper`}>
      <svg viewBox="0 0 360 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill={INK} fillOpacity="0.16" />
          </pattern>
        </defs>
        <rect width="360" height="180" fill={PAPER} />
        <rect width="360" height="180" fill={`url(#${patternId})`} />

        {/* Accent stripe block */}
        <rect
          x={-6 + shiftX * 0.4}
          y={18 + shiftY * 0.4}
          width="175"
          height="144"
          fill={primary}
          stroke={INK}
          strokeWidth="2.5"
        />

        {/* Category-specific geometric centerpiece */}
        {category === 'design' && (
          <g>
            <rect x="140" y="34" width="182" height="114" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <circle cx="204" cy="91" r="34" fill={secondary} stroke={INK} strokeWidth="2.5" />
            <rect x="234" y="58" width="60" height="60" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
            <line x1="154" y1="48" x2="306" y2="134" stroke={INK} strokeWidth="2" />
          </g>
        )}
        {category === 'development' && (
          <g>
            <rect x="122" y="28" width="206" height="124" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <rect x="122" y="28" width="206" height="22" fill={INK} />
            <circle cx="136" cy="39" r="3.5" fill="#FF5A1F" />
            <circle cx="149" cy="39" r="3.5" fill="#C8FF2E" />
            <rect x="140" y="66" width="84" height="12" fill="#1D4ED8" stroke={INK} strokeWidth="1.5" />
            <rect x="140" y="88" width="142" height="12" fill={PAPER} stroke={INK} strokeWidth="1.5" />
            <rect x="140" y="110" width="110" height="12" fill="#C8FF2E" stroke={INK} strokeWidth="1.5" />
            <rect x="268" y="66" width="42" height="56" fill={secondary} stroke={INK} strokeWidth="2" />
          </g>
        )}
        {category === 'video' && (
          <g>
            <rect x="126" y="34" width="198" height="112" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <polygon points="198,64 198,116 244,90" fill="#FF5A1F" stroke={INK} strokeWidth="2.5" />
            <rect x="140" y="128" width="170" height="10" fill={PAPER} stroke={INK} strokeWidth="2" />
            <rect x="140" y="128" width="102" height="10" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
            <rect x="126" y="34" width="198" height="16" fill={INK} />
          </g>
        )}
        {category === 'ai' && (
          <g>
            <rect x="136" y="30" width="190" height="120" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <line x1="176" y1="68" x2="232" y2="92" stroke={INK} strokeWidth="2.5" />
            <line x1="176" y1="120" x2="232" y2="92" stroke={INK} strokeWidth="2.5" />
            <line x1="232" y1="92" x2="288" y2="68" stroke={INK} strokeWidth="2.5" />
            <line x1="232" y1="92" x2="288" y2="120" stroke={INK} strokeWidth="2.5" />
            <circle cx="176" cy="68" r="12" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
            <circle cx="176" cy="120" r="12" fill="#FF5A1F" stroke={INK} strokeWidth="2.5" />
            <rect x="218" y="78" width="28" height="28" fill="#7C3AED" stroke={INK} strokeWidth="2.5" />
            <circle cx="288" cy="68" r="12" fill="#1D4ED8" stroke={INK} strokeWidth="2.5" />
            <circle cx="288" cy="120" r="12" fill={PAPER} stroke={INK} strokeWidth="2.5" />
          </g>
        )}
        {category === 'marketing' && (
          <g>
            <rect x="130" y="30" width="198" height="120" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <polyline points="150,126 195,96 238,108 298,54" fill="none" stroke="#FF5A1F" strokeWidth="4" />
            <circle cx="298" cy="54" r="10" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
            <rect x="148" y="48" width="66" height="18" fill={INK} />
            <rect x="156" y="54" width="46" height="6" fill="#C8FF2E" />
          </g>
        )}
        {category === 'writing' && (
          <g>
            <rect x="138" y="24" width="174" height="132" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <rect x="154" y="42" width="96" height="18" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
            <rect x="154" y="74" width="138" height="8" fill={INK} />
            <rect x="154" y="92" width="122" height="8" fill={INK} />
            <rect x="154" y="110" width="132" height="8" fill={INK} />
            <rect x="154" y="128" width="84" height="8" fill="#7C3AED" />
          </g>
        )}
        {category === 'music' && (
          <g>
            <circle cx="232" cy="90" r="56" fill={INK} stroke={INK} strokeWidth="2.5" />
            <circle cx="232" cy="90" r="39" fill="none" stroke={PAPER} strokeWidth="2" strokeDasharray="8 6" />
            <circle cx="232" cy="90" r="20" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
            <circle cx="232" cy="90" r="5" fill={INK} />
            <rect x="130" y="114" width="10" height="30" fill="#FF5A1F" stroke={INK} strokeWidth="2" />
            <rect x="146" y="94" width="10" height="50" fill="#7C3AED" stroke={INK} strokeWidth="2" />
            <rect x="162" y="106" width="10" height="38" fill="#1D4ED8" stroke={INK} strokeWidth="2" />
          </g>
        )}
        {category === 'business' && (
          <g>
            <rect x="132" y="30" width="196" height="120" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <rect x="154" y="96" width="28" height="38" fill="#C8FF2E" stroke={INK} strokeWidth="2" />
            <rect x="196" y="74" width="28" height="60" fill="#7C3AED" stroke={INK} strokeWidth="2" />
            <rect x="238" y="54" width="28" height="80" fill="#1D4ED8" stroke={INK} strokeWidth="2" />
            <rect x="280" y="42" width="28" height="92" fill="#FF5A1F" stroke={INK} strokeWidth="2" />
          </g>
        )}

        {/* Corner edition stamp */}
        <rect x="14" y="14" width="66" height="22" fill={INK} />
        <text
          x="47"
          y="29"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          fontWeight="700"
          fill={WHITE}
        >
          {`NO.${String((artSeed % 89) + 10)}`}
        </text>
      </svg>
    </div>
  );
};

export const SampleArt: React.FC<{ category: CategoryId; seed: number }> = ({ category, seed }) => {
  return <GigArtworkBanner category={category} artSeed={seed} slideIndex={0} compact />;
};

export const HeroArtAccent: React.FC = () => (
  <svg
    viewBox="0 0 120 120"
    className="w-24 h-24 select-none pointer-events-none"
    aria-hidden="true"
  >
    <circle cx="60" cy="60" r="52" fill="#C8FF2E" stroke={INK} strokeWidth="2.5" />
    <circle cx="60" cy="60" r="38" fill="none" stroke={INK} strokeWidth="1.8" strokeDasharray="4 4" />
    <path d="M60 18 L66 54 L102 60 L66 66 L60 102 L54 66 L18 60 L54 54 Z" fill={INK} />
    <circle cx="60" cy="60" r="8" fill="#FF5A1F" stroke={WHITE} strokeWidth="2" />
  </svg>
);
