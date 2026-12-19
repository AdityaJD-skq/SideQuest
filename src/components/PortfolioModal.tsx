import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MessageSquare, Star, X } from 'lucide-react';
import { Freelancer, Gig } from '../types';
import { FreelancerAvatar, SampleArt } from './EditorialArt';

interface PortfolioModalProps {
  freelancer: Freelancer | null;
  gigs: Gig[];
  onClose: () => void;
  onOpenGig: (gigId: string) => void;
  onMessageFreelancer: (freelancerId: string) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({
  freelancer,
  gigs,
  onClose,
  onOpenGig,
  onMessageFreelancer,
}) => {
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);

  useEffect(() => {
    if (!freelancer) return;
    setSelectedSampleId(freelancer.samples[0]?.id ?? null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [freelancer, onClose]);

  if (!freelancer) return null;

  const activeGigs = gigs.filter(
    (g) => g.freelancerId === freelancer.id && g.moderationStatus === 'approved'
  );
  const activeSample = freelancer.samples.find((s) => s.id === selectedSampleId) ?? null;

  return (
    <div
      className="fixed inset-0 z-[85] bg-ink/70 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
    >
      <div className="bg-paper border-2 border-ink shadow-nb-lg w-full max-w-3xl max-h-[92vh] overflow-y-auto my-auto">
        {/* Editorial header cover */}
        <div
          className="relative px-5 sm:px-6 pt-5 pb-6 border-b-2 border-ink"
          style={{ backgroundColor: freelancer.accentColor }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close freelancer portfolio"
            className="absolute top-4 right-4 w-9 h-9 bg-white border-2 border-ink shadow-nb-sm flex items-center justify-center hover:bg-lime"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-end gap-4 pt-2 pr-10">
            <FreelancerAvatar
              seed={freelancer.avatarSeed}
              accentColor="#FAF8F5"
              size={76}
              className="shadow-nb-sm"
            />
            <div className="bg-white border-2 border-ink px-4 py-3 shadow-nb-sm max-w-xl">
              <p className="font-mono text-[11px] font-bold text-ink/60">
                {freelancer.handle} · {freelancer.campus}
              </p>
              <h2
                id="portfolio-modal-title"
                className="font-display font-bold text-2xl sm:text-3xl text-ink leading-tight"
              >
                {freelancer.name}
              </h2>
              <p className="text-xs font-medium text-ink/75 mt-0.5">
                {freelancer.major} · Class of {freelancer.gradYear}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Stats & Message */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-ink p-4">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Star className="w-4 h-4 fill-ink" /> {freelancer.rating.toFixed(1)} rating
              </span>
              <span className="inline-flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4" /> {freelancer.completedQuests} quests shipped
              </span>
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Clock className="w-4 h-4" /> Replies {freelancer.responseTime}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onMessageFreelancer(freelancer.id)}
              className="nb-btn-sm bg-lime px-3.5 py-2 text-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Start chat
            </button>
          </div>

          {/* Bio & Traits */}
          <div className="space-y-3">
            <p className="text-sm sm:text-base text-ink/85 leading-relaxed">{freelancer.bio}</p>
            <div className="flex flex-wrap gap-2">
              {freelancer.traits.map((trait) => (
                <span
                  key={trait}
                  className="px-2.5 py-1 bg-white border-2 border-ink font-mono text-[11px] font-bold"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* Clickable Work Samples */}
          {freelancer.samples.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg">Selected Work Samples</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {freelancer.samples.map((sample) => {
                  const selected = sample.id === selectedSampleId;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => setSelectedSampleId(sample.id)}
                      className={`text-left border-2 border-ink bg-white overflow-hidden transition-transform ${
                        selected ? 'shadow-nb-sm ring-2 ring-purple' : 'hover:-translate-y-0.5'
                      }`}
                    >
                      <SampleArt category={sample.category} seed={sample.artSeed} />
                      <div className="p-2.5">
                        <p className="text-xs font-bold text-ink line-clamp-1">{sample.title}</p>
                        <p className="text-[11px] font-mono text-ink/55 truncate">{sample.client}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeSample && (
                <div className="bg-white border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase text-purple">
                      Spotlight · {activeSample.client}
                    </p>
                    <p className="font-display font-bold text-base text-ink">{activeSample.title}</p>
                    <p className="text-sm text-ink/75 mt-0.5">{activeSample.outcome}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Active Gigs */}
          {activeGigs.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg">Active Gigs ({activeGigs.length})</h3>
              <div className="space-y-2.5">
                {activeGigs.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onOpenGig(g.id)}
                    className="w-full text-left p-3.5 bg-white border-2 border-ink shadow-nb-sm flex items-center justify-between gap-3 hover:bg-lime transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm sm:text-base text-ink truncate">
                        {g.title}
                      </p>
                      <p className="font-mono text-xs text-ink/65">
                        From ${g.startingPrice} · {g.turnaroundDays}d turnaround
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          {freelancer.reviews.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="font-display font-bold text-lg">Client Notes</h3>
              {freelancer.reviews.map((rev) => (
                <div key={rev.id} className="p-3.5 bg-white border-2 border-ink">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold">
                      {rev.authorName}{' '}
                      <span className="font-mono font-normal text-ink/55">· {rev.authorCampus}</span>
                    </span>
                    <span className="font-mono text-xs font-bold inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-ink" /> {rev.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm text-ink/80">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
