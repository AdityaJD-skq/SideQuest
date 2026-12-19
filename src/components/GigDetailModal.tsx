import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { Freelancer, Gig, PricingTierKey } from '../types';
import { FreelancerAvatar, GigArtworkBanner } from './EditorialArt';

interface GigDetailModalProps {
  gig: Gig | null;
  freelancer?: Freelancer;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (gigId: string) => void;
  onOpenPortfolio: (freelancerId: string) => void;
  onMessageFreelancer: (freelancerId: string, gigId: string) => void;
  onPlaceOrder: (payload: { gigId: string; tierKey: PricingTierKey; brief: string }) => void;
}

const SLIDE_LABELS = ['01 Cover', '02 Process', '03 Deliverable'];

export const GigDetailModal: React.FC<GigDetailModalProps> = ({
  gig,
  freelancer,
  isSaved,
  onClose,
  onToggleSave,
  onOpenPortfolio,
  onMessageFreelancer,
  onPlaceOrder,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedTierKey, setSelectedTierKey] = useState<PricingTierKey>('basic');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [brief, setBrief] = useState('');

  useEffect(() => {
    if (!gig) return;
    setSlideIndex(0);
    setSelectedTierKey(gig.tiers[0]?.key ?? 'basic');
    setOpenFaqIndex(0);
    setBrief('');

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
  }, [gig, onClose]);

  if (!gig) return null;

  const activeTier = gig.tiers.find((t) => t.key === selectedTierKey) ?? gig.tiers[0];

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    onPlaceOrder({ gigId: gig.id, tierKey: activeTier.key, brief });
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-ink/70 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gig-modal-title"
    >
      <div className="bg-paper border-2 border-ink shadow-nb-lg w-full max-w-4xl max-h-[92vh] overflow-y-auto my-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-white border-b-2 border-ink">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[11px] font-bold uppercase bg-lime border-2 border-ink px-2 py-0.5 shrink-0">
              {gig.category}
            </span>
            <span className="font-mono text-xs text-ink/60 truncate">{gig.campus}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(gig.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? 'Remove from saved' : 'Save gig'}
              className={`px-2.5 py-1.5 border-2 border-ink text-xs font-bold inline-flex items-center gap-1 ${
                isSaved ? 'bg-orange text-white' : 'bg-paper hover:bg-lime'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gig details"
              className="w-8 h-8 border-2 border-ink bg-paper hover:bg-ink hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="lg:col-span-7 border-b-2 lg:border-b-0 lg:border-r-2 border-ink bg-white">
            {/* Multi-slide SVG Gallery */}
            <div className="relative">
              <GigArtworkBanner
                category={gig.category}
                artSeed={gig.artSeed}
                slideIndex={slideIndex}
              />
              <button
                type="button"
                onClick={() => setSlideIndex((i) => (i + 2) % 3)}
                aria-label="Previous gallery slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border-2 border-ink shadow-nb-sm flex items-center justify-center hover:bg-lime"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIndex((i) => (i + 1) % 3)}
                aria-label="Next gallery slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border-2 border-ink shadow-nb-sm flex items-center justify-center hover:bg-lime"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-paper border-b-2 border-ink overflow-x-auto no-scrollbar">
                {SLIDE_LABELS.map((lbl, idx) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`shrink-0 px-2.5 py-1 border-2 border-ink font-mono text-[11px] font-bold ${
                      slideIndex === idx ? 'bg-ink text-white' : 'bg-white hover:bg-lime'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              <div>
                <h2
                  id="gig-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl leading-tight text-ink"
                >
                  {gig.title}
                </h2>
                <p className="text-sm font-medium text-ink/75 mt-2">{gig.tagline}</p>
              </div>

              {/* Freelancer row */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-paper border-2 border-ink">
                <button
                  type="button"
                  onClick={() => freelancer && onOpenPortfolio(freelancer.id)}
                  className="flex items-center gap-2.5 text-left group"
                >
                  <FreelancerAvatar
                    seed={freelancer?.avatarSeed ?? 1}
                    accentColor={freelancer?.accentColor}
                    size={40}
                  />
                  <div>
                    <p className="text-sm font-bold text-ink group-hover:text-purple">
                      {freelancer?.name ?? 'Student Creator'}
                    </p>
                    <p className="text-xs font-mono text-ink/60">
                      {freelancer?.major ?? 'Creator'} ·{' '}
                      <span className="inline-flex items-center gap-0.5 text-ink font-bold">
                        <Star className="w-3 h-3 fill-ink inline" /> {gig.rating.toFixed(1)}
                      </span>{' '}
                      ({gig.reviewCount})
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onMessageFreelancer(gig.freelancerId, gig.id)}
                  className="nb-btn-sm bg-white px-3 py-1.5 text-xs hover:bg-lime"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Message
                </button>
              </div>

              <div>
                <h3 className="font-display font-bold text-base mb-1.5">What you get</h3>
                <p className="text-sm text-ink/80 leading-relaxed">{gig.description}</p>
              </div>

              {/* FAQ Accordion */}
              {gig.faqs.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base">Quick FAQs</h3>
                  <div className="border-2 border-ink divide-y-2 divide-ink">
                    {gig.faqs.map((faq, idx) => {
                      const open = openFaqIndex === idx;
                      return (
                        <div key={faq.question} className="bg-paper">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(open ? null : idx)}
                            aria-expanded={open}
                            className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold text-ink hover:bg-white"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                            />
                          </button>
                          {open && (
                            <div className="px-4 pb-3.5 text-sm text-ink/75 leading-relaxed">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Verified Reviews */}
              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-base">
                  Student Reviews ({gig.reviews.length})
                </h3>
                {gig.reviews.length === 0 ? (
                  <p className="text-xs font-mono text-ink/60 bg-paper border-2 border-ink p-3">
                    Fresh listing — be the first to leave a verified review.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {gig.reviews.map((rev) => (
                      <div key={rev.id} className="p-3.5 bg-paper border-2 border-ink">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="text-xs font-bold text-ink">
                            {rev.authorName}{' '}
                            <span className="font-mono font-normal text-ink/55">
                              · {rev.authorCampus}
                            </span>
                          </p>
                          <span className="font-mono text-xs font-bold inline-flex items-center gap-1">
                            <Star className="w-3 h-3 fill-ink" />
                            {rev.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-sm text-ink/80">{rev.comment}</p>
                        <p className="font-mono text-[10px] text-ink/50 mt-1.5 uppercase">
                          {rev.verified ? 'Verified quest · ' : ''}
                          {rev.date}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Checkout Column */}
          <div className="lg:col-span-5 bg-paper p-5 sm:p-6 flex flex-col gap-5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink/55 mb-2">
                Select Package
              </p>
              {/* Package Tabs */}
              <div className="grid grid-cols-3 border-2 border-ink bg-white" role="tablist">
                {gig.tiers.map((tier) => {
                  const active = tier.key === activeTier.key;
                  return (
                    <button
                      key={tier.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTierKey(tier.key)}
                      className={`py-2.5 text-xs font-bold border-r-2 last:border-r-0 border-ink transition-colors ${
                        active ? 'bg-lime text-ink' : 'bg-white text-ink/70 hover:bg-paper'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="nb-card bg-white p-4 space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-lg text-ink">{activeTier.label} Tier</h3>
                <span className="font-mono font-bold text-2xl text-ink">${activeTier.price}</span>
              </div>

              <p className="text-sm text-ink/80">{activeTier.summary}</p>

              <div className="flex items-center gap-4 font-mono text-xs text-ink/75 border-y-2 border-ink/10 py-2.5">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Clock className="w-3.5 h-3.5" /> {activeTier.turnaroundDays}d delivery
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <RefreshCw className="w-3.5 h-3.5" /> {activeTier.revisions} revisions
                </span>
              </div>

              <ul className="space-y-2">
                {activeTier.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-medium text-ink">
                    <span className="w-4 h-4 bg-lime border border-ink flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleCheckout} className="space-y-3 mt-auto">
              <div>
                <label
                  htmlFor="order-brief-input"
                  className="block text-xs font-bold text-ink mb-1.5"
                >
                  Quick project brief
                </label>
                <textarea
                  id="order-brief-input"
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Share goals, deadline, or vibe references..."
                  className="nb-input text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="nb-btn w-full bg-purple text-white py-3 text-sm font-bold"
              >
                Book Quest · <span className="font-mono">${activeTier.price}</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-ink/60">
                <ShieldCheck className="w-3.5 h-3.5" /> Simulated local checkout · zero real charge
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
