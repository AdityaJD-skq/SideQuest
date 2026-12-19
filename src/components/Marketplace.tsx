import React, { useMemo } from 'react';
import { Bookmark, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CAMPUSES, CATEGORIES } from '../data/seed';
import { CategoryId, Freelancer, Gig, SortOption } from '../types';
import { GigCard } from './GigCard';

interface MarketplaceProps {
  gigs: Gig[];
  freelancers: Freelancer[];
  savedGigIds: string[];
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  selectedCampus: string;
  savedOnly: boolean;
  sortBy: SortOption;
  spotlightGigId: string | null;
  onSearchChange: (val: string) => void;
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onCampusChange: (campus: string) => void;
  onSavedOnlyChange: (val: boolean) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onOpenGig: (gigId: string) => void;
  onOpenPortfolio: (freelancerId: string) => void;
  onToggleSave: (gigId: string) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({
  gigs,
  freelancers,
  savedGigIds,
  searchQuery,
  selectedCategory,
  selectedCampus,
  savedOnly,
  sortBy,
  spotlightGigId,
  onSearchChange,
  onCategoryChange,
  onCampusChange,
  onSavedOnlyChange,
  onSortChange,
  onResetFilters,
  onOpenGig,
  onOpenPortfolio,
  onToggleSave,
}) => {
  const freelancerMap = useMemo(
    () => new Map(freelancers.map((f) => [f.id, f])),
    [freelancers]
  );

  const filteredGigs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = gigs.filter((g) => {
      if (g.moderationStatus !== 'approved') return false;
      if (selectedCategory !== 'all' && g.category !== selectedCategory) return false;
      if (selectedCampus !== 'all' && g.campus !== selectedCampus) return false;
      if (savedOnly && !savedGigIds.includes(g.id)) return false;
      if (!q) return true;
      const fl = freelancerMap.get(g.freelancerId);
      const haystack = [
        g.title,
        g.tagline,
        g.category,
        g.campus,
        g.badge,
        ...g.tags,
        fl?.name ?? '',
        fl?.handle ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.startingPrice - b.startingPrice;
      if (sortBy === 'rating_desc') return b.rating - a.rating || b.reviewCount - a.reviewCount;
      if (sortBy === 'turnaround_asc') return a.turnaroundDays - b.turnaroundDays;
      // Relevance: featured first, then newest/highest rated
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.rating - a.rating;
    });
  }, [
    gigs,
    searchQuery,
    selectedCategory,
    selectedCampus,
    savedOnly,
    savedGigIds,
    sortBy,
    freelancerMap,
  ]);

  const hasFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCampus !== 'all' ||
    savedOnly;

  return (
    <section id="marketplace" className="border-b-2 border-ink bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink/55 mb-1">
              Live discovery feed
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              What&apos;s cooking on the internet?
            </h2>
          </div>
          <p className="font-mono text-xs font-semibold border-2 border-ink bg-white px-3 py-1.5 self-start sm:self-auto">
            Showing {filteredGigs.length} {filteredGigs.length === 1 ? 'quest' : 'quests'}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="nb-card-flat p-4 mb-8 space-y-4 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search */}
            <div className="relative md:col-span-5">
              <Search
                className="w-4 h-4 text-ink/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by skill, tag, or creator..."
                aria-label="Filter marketplace gigs"
                className="nb-input pl-9 py-2 text-sm"
              />
            </div>

            {/* Campus Selector */}
            <div className="md:col-span-3">
              <select
                value={selectedCampus}
                onChange={(e) => onCampusChange(e.target.value)}
                aria-label="Filter by campus or city"
                className="nb-input py-2 text-sm font-medium"
              >
                <option value="all">All Campuses / Cities</option>
                {CAMPUSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="md:col-span-2 relative">
              <SlidersHorizontal
                className="w-3.5 h-3.5 text-ink/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label="Sort gigs"
                className="nb-input pl-8 py-2 text-sm font-medium"
              >
                <option value="relevance">Relevance</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="rating_desc">Highest Rated</option>
                <option value="turnaround_asc">Fastest Turnaround</option>
              </select>
            </div>

            {/* Saved Toggle */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => onSavedOnlyChange(!savedOnly)}
                aria-pressed={savedOnly}
                className={`w-full h-full min-h-[40px] border-2 border-ink px-3 py-2 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                  savedOnly ? 'bg-orange text-white' : 'bg-paper text-ink hover:bg-lime'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : ''}`} />
                Saved ({savedGigIds.length})
              </button>
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`shrink-0 px-3 py-1.5 border-2 border-ink text-xs font-bold transition-colors ${
                selectedCategory === 'all' ? 'bg-ink text-white' : 'bg-paper text-ink hover:bg-lime'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`shrink-0 px-3 py-1.5 border-2 border-ink text-xs font-bold transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-lime text-ink'
                    : 'bg-paper text-ink hover:bg-lime'
                }`}
              >
                {cat.label}
              </button>
            ))}
            {hasFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="shrink-0 ml-auto px-3 py-1.5 border-2 border-ink bg-white text-xs font-bold inline-flex items-center gap-1 hover:bg-orange hover:text-white transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Grid or Empty State */}
        {filteredGigs.length === 0 ? (
          <div className="nb-card bg-white p-10 sm:p-14 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 border-2 border-ink bg-lime mx-auto font-display font-bold text-2xl">
              ?
            </div>
            <h3 className="font-display font-bold text-2xl text-ink">
              We searched everywhere. Even under the internet&apos;s bed.
            </h3>
            <p className="text-sm text-ink/70 max-w-md mx-auto">
              Try loosening your search terms, switching campus filters, or turning off Saved-only mode.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="nb-btn bg-ink text-white px-5 py-2.5 text-sm mx-auto"
            >
              <RotateCcw className="w-4 h-4" /> Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGigs.map((gig) => (
              <GigCard
                key={gig.id}
                gig={gig}
                freelancer={freelancerMap.get(gig.freelancerId)}
                isSaved={savedGigIds.includes(gig.id)}
                isSpotlight={spotlightGigId === gig.id}
                onOpenGig={onOpenGig}
                onOpenPortfolio={onOpenPortfolio}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
