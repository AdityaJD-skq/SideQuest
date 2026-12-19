import React from 'react';
import { ArrowUpRight, Search, Shuffle, Star } from 'lucide-react';
import { TRENDING_TAGS } from '../data/seed';
import { Freelancer, Gig } from '../types';
import { FreelancerAvatar, HeroArtAccent } from './EditorialArt';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
  onSurpriseMe: () => void;
  onTagClick: (tag: string) => void;
  featuredGigs: Gig[];
  freelancers: Freelancer[];
  onOpenGig: (gigId: string) => void;
  onOpenPortfolio: (freelancerId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSurpriseMe,
  onTagClick,
  featuredGigs,
  freelancers,
  onOpenGig,
  onOpenPortfolio,
}) => {
  const spotlightCards = featuredGigs.slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="top" className="border-b-2 border-ink bg-paper overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left editorial copy & live search */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 shadow-nb-sm">
              <span className="w-2 h-2 bg-orange border border-ink" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wide">
                Issue 01 · Campus Creator Dispatch
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.03] tracking-tight text-ink">
              Good ideas deserve ridiculously good people.
            </h1>

            <p className="text-base sm:text-lg text-ink/75 max-w-xl leading-relaxed">
              From tiny tasks to massive dreams. Find local students &amp; creative minds who actually ship.
            </p>

            {/* Primary Live Search Bar */}
            <form onSubmit={handleSubmit} className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-ink/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search pitch decks, Next.js fixes, reels..."
                    aria-label="Search student gigs"
                    className="nb-input pl-10 pr-4 py-3 text-sm font-medium shadow-nb-sm"
                  />
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="submit"
                    className="nb-btn flex-1 sm:flex-none bg-ink text-white px-5 py-3 text-sm whitespace-nowrap"
                  >
                    Explore
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onSurpriseMe}
                    className="nb-btn flex-1 sm:flex-none bg-lime text-ink px-4 py-3 text-sm whitespace-nowrap"
                  >
                    <Shuffle className="w-4 h-4" />
                    Surprise me
                  </button>
                </div>
              </div>

              {/* 5 Trending Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink/55 mr-1">
                  Trending:
                </span>
                {TRENDING_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onTagClick(tag)}
                    className="px-2.5 py-1 bg-white border-2 border-ink text-xs font-semibold hover:bg-lime transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </form>
          </div>

          {/* Right: Max 3 restrained floating student cards (desktop lg+ only) */}
          <div className="hidden lg:block lg:col-span-5 relative min-h-[380px]">
            <div className="absolute -top-3 right-2 z-0">
              <HeroArtAccent />
            </div>

            <div className="relative z-10 space-y-4 pt-6">
              {spotlightCards.map((gig, idx) => {
                const fl = freelancers.find((f) => f.id === gig.freelancerId);
                const offsetClass =
                  idx === 0 ? 'ml-0 mr-10' : idx === 1 ? 'ml-10 mr-0' : 'ml-4 mr-6';
                const accentStrip =
                  idx === 0 ? 'bg-purple' : idx === 1 ? 'bg-cobalt' : 'bg-orange';

                return (
                  <div
                    key={gig.id}
                    className={`nb-card flex items-stretch overflow-hidden ${offsetClass} transition-transform duration-150 hover:-translate-y-0.5`}
                  >
                    <div className={`w-2 shrink-0 border-r-2 border-ink ${accentStrip}`} />
                    <div className="flex-1 p-3.5 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <button
                          type="button"
                          onClick={() => fl && onOpenPortfolio(fl.id)}
                          className="flex items-center gap-2 text-left group min-w-0"
                        >
                          <FreelancerAvatar
                            seed={fl?.avatarSeed ?? idx + 1}
                            accentColor={fl?.accentColor}
                            size={30}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-ink truncate group-hover:text-purple">
                              {fl?.name ?? 'Student Creator'}
                            </p>
                            <p className="text-[11px] font-mono text-ink/55 truncate">
                              {gig.campus}
                            </p>
                          </div>
                        </button>
                        <span className="font-mono text-xs font-bold bg-paper border-2 border-ink px-2 py-0.5 shrink-0">
                          ${gig.startingPrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenGig(gig.id)}
                        className="w-full text-left flex items-center justify-between gap-2 group"
                      >
                        <span className="text-sm font-display font-bold text-ink leading-snug line-clamp-1 group-hover:text-cobalt">
                          {gig.title}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold shrink-0">
                          <Star className="w-3 h-3 fill-ink text-ink" />
                          {gig.rating.toFixed(1)}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
