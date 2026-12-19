import React from 'react';
import { CATEGORIES } from '../data/seed';
import { CategoryId, Gig } from '../types';
import { CategoryIllustration } from './EditorialArt';

interface CategoryGridProps {
  selectedCategory: CategoryId | 'all';
  gigs: Gig[];
  onSelectCategory: (category: CategoryId) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategory,
  gigs,
  onSelectCategory,
}) => {
  const approvedGigs = gigs.filter((g) => g.moderationStatus === 'approved');

  return (
    <section id="categories" className="border-b-2 border-ink bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink/55 mb-1">
              Browse by discipline
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              8 ways to ship faster.
            </h2>
          </div>
          <p className="text-sm text-ink/70 max-w-sm">
            Pick a lane to filter the live catalog below. Click again to clear.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const count = approvedGigs.filter((g) => g.category === cat.id).length;
            const active = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={active}
                className={`text-left p-5 border-2 border-ink transition-transform duration-100 flex flex-col justify-between gap-4 ${
                  active
                    ? 'bg-lime shadow-nb-sm translate-x-[2px] translate-y-[2px]'
                    : 'bg-paper shadow-nb hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <CategoryIllustration category={cat.id} className="w-12 h-12 shrink-0" />
                  <span className="font-mono text-xs font-bold px-2 py-0.5 border-2 border-ink bg-white">
                    {count} {count === 1 ? 'gig' : 'gigs'}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-ink leading-tight">
                    {cat.label}
                  </h3>
                  <p className="text-sm text-ink/75 mt-1">{cat.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
