import React, { useState } from 'react';

const MASCOT_QUIPS = [
  'Status: caffeinated & shipping.',
  'No group-project freeloaders here.',
  '100% locally brewed talent.',
  'Click again for +1 creative luck.',
];

export const MascotBadge: React.FC = () => {
  const [clicks, setClicks] = useState(0);
  const [open, setOpen] = useState(false);
  const [wiggle, setWiggle] = useState(false);

  const handleClick = () => {
    setClicks((c) => c + 1);
    setOpen(true);
    setWiggle(true);
    window.setTimeout(() => setWiggle(false), 450);
  };

  const quip = MASCOT_QUIPS[clicks % MASCOT_QUIPS.length];
  const bg = clicks % 3 === 1 ? '#7C3AED' : clicks % 3 === 2 ? '#FF5A1F' : '#C8FF2E';
  const eyeFill = clicks % 3 === 1 ? '#C8FF2E' : '#141416';

  return (
    <div
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={`SideQuest mascot stamp. ${quip}`}
        className={`w-9 h-9 border-2 border-ink shadow-nb-sm flex items-center justify-center transition-transform duration-100 hover:-translate-y-0.5 active:translate-y-0.5 ${
          wiggle ? 'mascot-wiggle' : ''
        }`}
        style={{ backgroundColor: bg }}
      >
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" fill="#FFFFFF" stroke="#141416" strokeWidth="2.2" />
          {/* Antenna / spark */}
          <line x1="16" y1="2" x2="16" y2="6" stroke="#141416" strokeWidth="2.2" />
          <circle cx="16" cy="2.5" r="2" fill="#FF5A1F" />
          {/* Expressive eyes */}
          {clicks % 2 === 0 ? (
            <>
              <rect x="9.5" y="12.5" width="4" height="4" fill={eyeFill} />
              <rect x="18.5" y="12.5" width="4" height="4" fill={eyeFill} />
            </>
          ) : (
            <>
              <path d="M9 14.5 Q11.5 11.5 14 14.5" fill="none" stroke="#141416" strokeWidth="2.2" />
              <path d="M18 14.5 Q20.5 11.5 23 14.5" fill="none" stroke="#141416" strokeWidth="2.2" />
            </>
          )}
          {/* Mouth */}
          <path d="M11 20.5 L16 22.5 L21 20.5" fill="none" stroke="#141416" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div
          role="tooltip"
          className="absolute left-0 top-12 z-50 w-56 bg-ink text-white border-2 border-ink shadow-nb-sm px-3 py-2 text-xs font-mono leading-snug"
        >
          {quip}
        </div>
      )}
    </div>
  );
};
