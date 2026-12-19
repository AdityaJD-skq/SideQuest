import React, { useMemo, useState } from 'react';
import { Check, CheckSquare, Rocket, Square } from 'lucide-react';
import { BADGE_OPTIONS, CAMPUSES, CATEGORIES } from '../data/seed';
import { CreateGigInput } from '../store/useSideQuestStore';
import { BadgeLabel, CategoryId, Freelancer, Gig, PricingTier } from '../types';
import { GigCard } from './GigCard';

interface GigBuilderProps {
  currentFreelancer?: Freelancer;
  defaultCampus: string;
  onPublish: (input: CreateGigInput) => void;
}

export const GigBuilder: React.FC<GigBuilderProps> = ({
  currentFreelancer,
  defaultCampus,
  onPublish,
}) => {
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState<CategoryId>('design');
  const [campus, setCampus] = useState(
    CAMPUSES.includes(defaultCampus) ? defaultCampus : CAMPUSES[0]
  );
  const [turnaroundDays, setTurnaroundDays] = useState(2);
  const [badge, setBadge] = useState<BadgeLabel>('Actually Good at This');

  const [basicPrice, setBasicPrice] = useState(45);
  const [basicSummary, setBasicSummary] = useState('Focused starter deliverable with crisp handoff.');
  const [includeStandard, setIncludeStandard] = useState(true);
  const [standardPrice, setStandardPrice] = useState(95);
  const [includePro, setIncludePro] = useState(false);
  const [proPrice, setProPrice] = useState(165);
  const [hasSampleChecked, setHasSampleChecked] = useState(true);
  const [error, setError] = useState('');

  const builtTiers: PricingTier[] = useMemo(() => {
    const tiers: PricingTier[] = [
      {
        key: 'basic',
        label: 'Basic',
        price: Math.max(10, Number(basicPrice) || 45),
        turnaroundDays: Math.max(1, Number(turnaroundDays) || 2),
        revisions: 2,
        summary: basicSummary.trim() || 'Clean starter deliverable.',
        deliverables: ['Primary deliverable file', 'Source handoff included', '2 revision rounds'],
      },
    ];
    if (includeStandard) {
      tiers.push({
        key: 'standard',
        label: 'Standard',
        price: Math.max(tiers[0].price + 10, Number(standardPrice) || 95),
        turnaroundDays: Math.max(2, (Number(turnaroundDays) || 2) + 1),
        revisions: 3,
        summary: 'Expanded scope with extra variations and priority support.',
        deliverables: ['Everything in Basic', 'Extra variation / polish pass', 'Priority feedback loop'],
      });
    }
    if (includePro) {
      tiers.push({
        key: 'pro',
        label: 'Pro',
        price: Math.max((tiers[tiers.length - 1]?.price ?? 95) + 20, Number(proPrice) || 165),
        turnaroundDays: Math.max(3, (Number(turnaroundDays) || 2) + 2),
        revisions: 4,
        summary: 'Full studio package with strategy call and full archive.',
        deliverables: ['Full production suite', 'All editable source packs', '30-min walkthrough call'],
      });
    }
    return tiers;
  }, [basicPrice, basicSummary, includeStandard, standardPrice, includePro, proPrice, turnaroundDays]);

  const previewGig: Gig = useMemo(
    () => ({
      id: 'preview-gig',
      title: title.trim() || 'Editorial Poster & Event Kit for Campus Launches',
      tagline: tagline.trim() || 'Clean design systems delivered before your deadline.',
      description: tagline.trim(),
      category,
      freelancerId: currentFreelancer?.id ?? 'fl-devon',
      campus,
      badge,
      rating: 5.0,
      reviewCount: 0,
      turnaroundDays: Math.max(1, Number(turnaroundDays) || 2),
      startingPrice: builtTiers[0].price,
      tiers: builtTiers,
      faqs: [],
      reviews: [],
      tags: [category],
      artSeed: 404,
      featured: false,
      moderationStatus: 'approved',
      createdAt: '2026-12-19',
    }),
    [title, tagline, category, campus, badge, turnaroundDays, builtTiers, currentFreelancer]
  );

  // First-Seller Launch Checklist
  const checkSample = hasSampleChecked;
  const checkScope = basicSummary.trim().length >= 12 && title.trim().length >= 6;
  const checkTurnaround = turnaroundDays >= 1 && turnaroundDays <= 14;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5) {
      setError('Give your gig a clear title (at least 5 characters).');
      return;
    }
    setError('');
    onPublish({
      title: title.trim(),
      tagline: tagline.trim() || 'Built fast, delivered clean, zero fluff.',
      description:
        tagline.trim() ||
        'Custom student-built deliverable scoped clearly with clean source handoff and crisp revisions.',
      category,
      campus,
      badge,
      turnaroundDays: Math.max(1, Math.min(30, Number(turnaroundDays) || 2)),
      tiers: builtTiers,
      tags: [category, ...title.trim().split(' ').filter((w) => w.length > 3).slice(0, 2)],
    });
    setTitle('');
    setTagline('');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Guided 4-Field Form */}
      <form onSubmit={handleSubmit} className="xl:col-span-8 nb-card bg-white p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-ink/10">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-purple">
              Guided 4-Field Builder
            </p>
            <h3 className="font-display font-bold text-2xl text-ink">Launch a new gig</h3>
          </div>
          <span className="font-mono text-[11px] font-bold bg-lime border-2 border-ink px-2.5 py-1">
            Live to Marketplace
          </span>
        </div>

        {/* Field 1: Title & Pitch */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-ink text-white font-mono text-xs font-bold flex items-center justify-center">
              1
            </span>
            <label htmlFor="builder-title" className="text-sm font-bold text-ink">
              Title &amp; quick pitch
            </label>
          </div>
          <input
            id="builder-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Custom Portfolio Site Built in React & Tailwind"
            className="nb-input text-sm font-medium"
          />
          <input
            id="builder-tagline"
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="One crisp line explaining why it's awesome"
            aria-label="Short pitch tagline"
            className="nb-input text-sm"
          />
        </div>

        {/* Field 2: Category */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-ink text-white font-mono text-xs font-bold flex items-center justify-center">
              2
            </span>
            <span className="text-sm font-bold text-ink">Category</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 border-2 border-ink text-xs font-bold transition-colors ${
                  category === cat.id ? 'bg-lime text-ink' : 'bg-paper hover:bg-lime/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Field 3: Pricing Tiers (1-3) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-ink text-white font-mono text-xs font-bold flex items-center justify-center">
              3
            </span>
            <span className="text-sm font-bold text-ink">Pricing tiers (1–3 packages)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Basic */}
            <div className="p-3 bg-paper border-2 border-ink space-y-2">
              <p className="font-mono text-xs font-bold uppercase">Basic (Required)</p>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs font-bold">$</span>
                <input
                  type="number"
                  min={10}
                  max={2000}
                  value={basicPrice}
                  onChange={(e) => setBasicPrice(Number(e.target.value))}
                  aria-label="Basic tier price"
                  className="nb-input pl-6 py-1.5 font-mono text-sm font-bold"
                />
              </div>
              <input
                type="text"
                value={basicSummary}
                onChange={(e) => setBasicSummary(e.target.value)}
                aria-label="Basic scope summary"
                placeholder="Scope summary"
                className="nb-input py-1.5 text-xs"
              />
            </div>

            {/* Standard */}
            <div className="p-3 bg-paper border-2 border-ink space-y-2">
              <label className="flex items-center gap-2 font-mono text-xs font-bold uppercase cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeStandard}
                  onChange={(e) => setIncludeStandard(e.target.checked)}
                  className="w-4 h-4 accent-ink"
                />
                Standard
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs font-bold">$</span>
                <input
                  type="number"
                  min={20}
                  max={3000}
                  disabled={!includeStandard}
                  value={standardPrice}
                  onChange={(e) => setStandardPrice(Number(e.target.value))}
                  aria-label="Standard tier price"
                  className="nb-input pl-6 py-1.5 font-mono text-sm font-bold disabled:opacity-45"
                />
              </div>
            </div>

            {/* Pro */}
            <div className="p-3 bg-paper border-2 border-ink space-y-2">
              <label className="flex items-center gap-2 font-mono text-xs font-bold uppercase cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePro}
                  onChange={(e) => setIncludePro(e.target.checked)}
                  className="w-4 h-4 accent-ink"
                />
                Pro
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs font-bold">$</span>
                <input
                  type="number"
                  min={40}
                  max={5000}
                  disabled={!includePro}
                  value={proPrice}
                  onChange={(e) => setProPrice(Number(e.target.value))}
                  aria-label="Pro tier price"
                  className="nb-input pl-6 py-1.5 font-mono text-sm font-bold disabled:opacity-45"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Field 4: Turnaround, Campus, Badge */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-ink text-white font-mono text-xs font-bold flex items-center justify-center">
              4
            </span>
            <span className="text-sm font-bold text-ink">Turnaround, campus &amp; badge</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="builder-turnaround" className="block text-[11px] font-mono font-bold mb-1">
                Turnaround (days)
              </label>
              <input
                id="builder-turnaround"
                type="number"
                min={1}
                max={30}
                value={turnaroundDays}
                onChange={(e) => setTurnaroundDays(Number(e.target.value))}
                className="nb-input py-2 font-mono text-sm font-bold"
              />
            </div>
            <div>
              <label htmlFor="builder-campus" className="block text-[11px] font-mono font-bold mb-1">
                Campus / City
              </label>
              <select
                id="builder-campus"
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                className="nb-input py-2 text-sm"
              >
                {CAMPUSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="builder-badge" className="block text-[11px] font-mono font-bold mb-1">
                Earned Badge (max 1)
              </label>
              <select
                id="builder-badge"
                value={badge}
                onChange={(e) => setBadge(e.target.value as BadgeLabel)}
                className="nb-input py-2 text-sm"
              >
                {BADGE_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* First-Seller Launch Checklist */}
        <div className="p-4 bg-paper border-2 border-ink space-y-2.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
            First-Seller Launch Checklist
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setHasSampleChecked((v) => !v)}
              className="flex items-center gap-2 text-left"
            >
              {checkSample ? (
                <CheckSquare className="w-4 h-4 text-purple shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-ink/50 shrink-0" />
              )}
              <span>Add a work sample</span>
            </button>
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 border border-ink flex items-center justify-center shrink-0 ${
                  checkScope ? 'bg-lime' : 'bg-white'
                }`}
              >
                {checkScope && <Check className="w-3 h-3" />}
              </span>
              <span>Define clear scope</span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 border border-ink flex items-center justify-center shrink-0 ${
                  checkTurnaround ? 'bg-lime' : 'bg-white'
                }`}
              >
                {checkTurnaround && <Check className="w-3 h-3" />}
              </span>
              <span>Realistic turnaround</span>
            </div>
          </div>
        </div>

        {error && (
          <p className="text-xs font-bold text-orange border-2 border-orange bg-white px-3 py-2">
            {error}
          </p>
        )}

        <button type="submit" className="nb-btn bg-purple text-white px-6 py-3 text-sm w-full sm:w-auto">
          <Rocket className="w-4 h-4" /> Publish Gig to Marketplace
        </button>
      </form>

      {/* Live Card Preview */}
      <div className="xl:col-span-4 space-y-3 xl:sticky xl:top-24">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            Live Card Preview
          </p>
          <span className="font-mono text-[10px] font-bold bg-white border-2 border-ink px-2 py-0.5">
            {builtTiers.length} {builtTiers.length === 1 ? 'tier' : 'tiers'}
          </span>
        </div>
        <GigCard
          gig={previewGig}
          freelancer={currentFreelancer}
          isSaved={false}
          previewMode
          onOpenGig={() => {}}
          onOpenPortfolio={() => {}}
          onToggleSave={() => {}}
        />
      </div>
    </div>
  );
};
