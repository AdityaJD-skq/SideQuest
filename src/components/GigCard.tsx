import React from 'react';
import { Clock, Heart, Star } from 'lucide-react';
import { BadgeLabel, Freelancer, Gig } from '../types';
import { FreelancerAvatar, GigArtworkBanner } from './EditorialArt';

interface GigCardProps {
  gig: Gig;
  freelancer?: Freelancer;
  isSaved: boolean;
  isSpotlight?: boolean;
  onOpenGig: (gigId: string) => void;
  onOpenPortfolio: (freelancerId: string) => void;
  onToggleSave: (gigId: string) => void;
  previewMode?: boolean;
}

const BADGE_STYLE: Record<BadgeLabel, string> = {
  'Certified Wizard': 'bg-purple text-white',
  'Pixel Perfectionist': 'bg-cobalt text-white',
  'Deadline Destroyer': 'bg-orange text-white',
  'AI Whisperer': 'bg-lime text-ink',
  'Actually Good at This': 'bg-ink text-white',
};

export const GigCard: React.FC<GigCardProps> = ({
  gig,
  freelancer,
  isSaved,
  isSpotlight = false,
  onOpenGig,
  onOpenPortfolio,
  onToggleSave,
  previewMode = false,
}) => {
  const handleCardOpen = () => {
    if (!previewMode) onOpenGig(gig.id);
  };

  return (
    <article
      className={`nb-card flex flex-col overflow-hidden transition-transform duration-100 ${
        previewMode ? '' : 'hover:-translate-y-0.5'
      } ${isSpotlight ? 'ring-4 ring-lime spotlight-pop' : ''}`}
    >
      {/* Artwork Banner */}
      <button
        type="button"
        onClick={handleCardOpen}
        disabled={previewMode}
        aria-label={`View ${gig.title}`}
        className="w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt disabled:cursor-default"
      >
        <GigArtworkBanner category={gig.category} artSeed={gig.artSeed} slideIndex={0} />
      </button>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Freelancer Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => !previewMode && freelancer && onOpenPortfolio(freelancer.id)}
            disabled={previewMode || !freelancer}
            className="flex items-center gap-2 text-left group min-w-0 disabled:cursor-default"
          >
            <FreelancerAvatar
              seed={freelancer?.avatarSeed ?? 1}
              accentColor={freelancer?.accentColor}
              size={32}
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-ink truncate group-hover:text-purple transition-colors">
                {freelancer?.name ?? 'You (Preview)'}
              </p>
              <p className="text-[11px] font-mono text-ink/55 truncate">{gig.campus}</p>
            </div>
          </button>

          {!previewMode && (
            <button
              type="button"
              onClick={() => onToggleSave(gig.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? `Unsave ${gig.title}` : `Save ${gig.title}`}
              className={`w-8 h-8 border-2 border-ink flex items-center justify-center shrink-0 transition-colors ${
                isSaved ? 'bg-orange text-white' : 'bg-paper text-ink hover:bg-lime'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        {/* Title */}
        <button
          type="button"
          onClick={handleCardOpen}
          disabled={previewMode}
          className="text-left group flex-1 disabled:cursor-default"
        >
          <h3 className="font-display font-bold text-[1.05rem] leading-snug text-ink group-hover:text-cobalt transition-colors line-clamp-2">
            {gig.title || 'Your gig title goes here'}
          </h3>
        </button>

        {/* Strictly MAX ONE earned badge per card */}
        <div className="pt-0.5">
          <span
            className={`inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${BADGE_STYLE[gig.badge]}`}
          >
            {gig.badge}
          </span>
        </div>

        {/* Meta Footer */}
        <div className="pt-3 mt-auto border-t-2 border-ink/10 flex items-center justify-between gap-2 font-mono text-xs">
          <div className="flex items-center gap-3 text-ink/80">
            <span className="inline-flex items-center gap-1 font-bold text-ink">
              <Star className={`w-3.5 h-3.5 ${gig.featured ? 'fill-orange text-orange' : 'fill-ink text-ink'}`} />
              {gig.rating.toFixed(1)}
            </span>
            <span className="inline-flex items-center gap-1 text-ink/65">
              <Clock className="w-3.5 h-3.5" />
              {gig.turnaroundDays}d
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase text-ink/50 mr-1">From</span>
            <span className="text-sm font-bold text-ink">${gig.startingPrice}</span>
          </div>
        </div>
      </div>
    </article>
  );
};
