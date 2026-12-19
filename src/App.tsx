import React, { useCallback, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { AuthModal } from './components/AuthModal';
import { CategoryGrid } from './components/CategoryGrid';
import { ConfettiBurst } from './components/ConfettiBurst';
import { GigDetailModal } from './components/GigDetailModal';
import { Hero } from './components/Hero';
import { Marketplace } from './components/Marketplace';
import { Navbar } from './components/Navbar';
import { PortfolioModal } from './components/PortfolioModal';
import { ToastStack } from './components/Toast';
import { Workspace } from './components/Workspace';
import { SideQuestProvider, useSideQuestStore } from './store/useSideQuestStore';
import { CategoryId, PricingTierKey, SortOption, UserRole, WorkspaceTab } from './types';

const SideQuestApp: React.FC = () => {
  const {
    state,
    toasts,
    confettiKey,
    dismissToast,
    toggleSaveGig,
    placeOrder,
    startConversation,
    switchDemoRole,
    resetDemoData,
  } = useSideQuestStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCampus, setSelectedCampus] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  const [activeGigId, setActiveGigId] = useState<string | null>(null);
  const [activePortfolioId, setActivePortfolioId] = useState<string | null>(null);
  const [spotlightGigId, setSpotlightGigId] = useState<string | null>(null);
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'signup' }>({
    open: false,
    mode: 'login',
  });

  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('buyer');
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    state.conversations[0]?.id ?? null
  );

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const approvedGigs = useMemo(
    () => state.gigs.filter((g) => g.moderationStatus === 'approved'),
    [state.gigs]
  );

  const featuredGigs = useMemo(
    () => approvedGigs.filter((g) => g.featured).concat(approvedGigs.filter((g) => !g.featured)),
    [approvedGigs]
  );

  const activeGig = useMemo(
    () => state.gigs.find((g) => g.id === activeGigId) ?? null,
    [state.gigs, activeGigId]
  );

  const activeGigFreelancer = useMemo(
    () => state.freelancers.find((f) => f.id === activeGig?.freelancerId),
    [state.freelancers, activeGig]
  );

  const activePortfolio = useMemo(
    () => state.freelancers.find((f) => f.id === activePortfolioId) ?? null,
    [state.freelancers, activePortfolioId]
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedCampus('all');
    setSavedOnly(false);
    setSortBy('relevance');
  }, []);

  const handleCategoryPick = useCallback(
    (cat: CategoryId) => {
      setSelectedCategory((prev) => (prev === cat ? 'all' : cat));
      setSavedOnly(false);
      scrollTo('marketplace');
    },
    [scrollTo]
  );

  const handleTagClick = useCallback(
    (tag: string) => {
      setSearchQuery(tag);
      setSelectedCategory('all');
      setSavedOnly(false);
      scrollTo('marketplace');
    },
    [scrollTo]
  );

  const handleSurpriseMe = useCallback(() => {
    if (approvedGigs.length === 0) return;
    const pool =
      approvedGigs.length > 1
        ? approvedGigs.filter((g) => g.id !== spotlightGigId)
        : approvedGigs;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSpotlightGigId(pick.id);
    setActiveGigId(pick.id);
    window.setTimeout(() => setSpotlightGigId(null), 1600);
  }, [approvedGigs, spotlightGigId]);

  const handleOpenPostGig = useCallback(() => {
    if (state.currentUser?.role !== 'seller') {
      switchDemoRole('seller');
    }
    setWorkspaceTab('seller');
    scrollTo('workspace');
  }, [state.currentUser?.role, switchDemoRole, scrollTo]);

  const handleOpenSaved = useCallback(() => {
    setSavedOnly(true);
    setSelectedCategory('all');
    scrollTo('marketplace');
  }, [scrollTo]);

  const handleOpenMessages = useCallback(() => {
    setWorkspaceTab('messages');
    scrollTo('workspace');
  }, [scrollTo]);

  const handleOpenOrders = useCallback(() => {
    setWorkspaceTab(state.currentUser?.role === 'seller' ? 'seller' : 'buyer');
    scrollTo('workspace');
  }, [state.currentUser?.role, scrollTo]);

  const handleRoleSwitched = useCallback(
    (role: UserRole) => {
      setWorkspaceTab(role);
      scrollTo('workspace');
    },
    [scrollTo]
  );

  const handleMessageFreelancer = useCallback(
    (freelancerId: string, gigId?: string) => {
      const convId = startConversation(freelancerId, gigId);
      setActiveGigId(null);
      setActivePortfolioId(null);
      setActiveConversationId(convId);
      setWorkspaceTab('messages');
      scrollTo('workspace');
    },
    [startConversation, scrollTo]
  );

  const handlePlaceOrder = useCallback(
    (payload: { gigId: string; tierKey: PricingTierKey; brief: string }) => {
      placeOrder(payload);
      setActiveGigId(null);
      setWorkspaceTab('buyer');
      scrollTo('workspace');
    },
    [placeOrder, scrollTo]
  );

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Low-opacity SVG noise grain */}
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar
        onNavigateSection={scrollTo}
        onOpenSaved={handleOpenSaved}
        onOpenMessages={handleOpenMessages}
        onOpenOrders={handleOpenOrders}
        onOpenPostGig={handleOpenPostGig}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onRoleSwitched={handleRoleSwitched}
      />

      <main className="flex-1">
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => scrollTo('marketplace')}
          onSurpriseMe={handleSurpriseMe}
          onTagClick={handleTagClick}
          featuredGigs={featuredGigs}
          freelancers={state.freelancers}
          onOpenGig={setActiveGigId}
          onOpenPortfolio={setActivePortfolioId}
        />

        <CategoryGrid
          selectedCategory={selectedCategory}
          gigs={state.gigs}
          onSelectCategory={handleCategoryPick}
        />

        <Marketplace
          gigs={state.gigs}
          freelancers={state.freelancers}
          savedGigIds={state.savedGigIds}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedCampus={selectedCampus}
          savedOnly={savedOnly}
          sortBy={sortBy}
          spotlightGigId={spotlightGigId}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onCampusChange={setSelectedCampus}
          onSavedOnlyChange={setSavedOnly}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onOpenGig={setActiveGigId}
          onOpenPortfolio={setActivePortfolioId}
          onToggleSave={toggleSaveGig}
        />

        {/* How It Works + Seller CTA Banner */}
        <section id="how-it-works" className="border-b-2 border-ink bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  num: '01',
                  title: 'Pick a real builder',
                  copy: 'Filter by skill, campus, or turnaround. Inspect actual portfolios and verified student notes.',
                  bg: 'bg-paper',
                },
                {
                  num: '02',
                  title: 'Lock scope in seconds',
                  copy: 'Choose Basic, Standard, or Pro with upfront pricing, clear deliverables, and direct chat.',
                  bg: 'bg-paper',
                },
                {
                  num: '03',
                  title: 'Ship the side quest',
                  copy: 'Track active briefs, message inline, and wrap up projects without corporate agency friction.',
                  bg: 'bg-paper',
                },
              ].map((step) => (
                <div key={step.num} className={`nb-card ${step.bg} p-5 space-y-2.5`}>
                  <span className="inline-block font-mono text-xs font-bold bg-ink text-white px-2 py-0.5">
                    STEP {step.num}
                  </span>
                  <h3 className="font-display font-bold text-xl text-ink">{step.title}</h3>
                  <p className="text-sm text-ink/75 leading-relaxed">{step.copy}</p>
                </div>
              ))}
            </div>

            {/* Seller CTA Banner */}
            <div className="nb-card bg-purple text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-lime inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> For student creators
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight">
                  Your skills deserve more than a group project.
                </h2>
                <p className="text-sm sm:text-base text-white/85">
                  Publish a crisp gig in 60 seconds with our guided 4-field builder and live card preview.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenPostGig}
                className="nb-btn bg-lime text-ink px-6 py-3.5 text-sm shrink-0 self-start lg:self-auto"
              >
                Post a gig now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        <Workspace
          activeTab={workspaceTab}
          activeConversationId={activeConversationId}
          onTabChange={setWorkspaceTab}
          onSelectConversation={setActiveConversationId}
          onOpenGig={setActiveGigId}
          onOpenPortfolio={setActivePortfolioId}
        />
      </main>

      {/* Footer */}
      <footer className="bg-ink text-white border-t-2 border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display font-bold text-2xl flex items-center gap-1">
              SideQuest
              <span className="inline-block w-2 h-2 bg-lime mb-2.5" aria-hidden="true" />
            </p>
            <p className="text-xs font-mono text-white/65">
              Editorial student marketplace demo · Zero external images · Local state persisted under{' '}
              <code className="text-lime">sidequest_state_v1</code>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('marketplace')}
              className="px-3 py-1.5 border-2 border-white/30 text-xs font-semibold hover:bg-white hover:text-ink transition-colors"
            >
              Explore Gigs
            </button>
            <button
              type="button"
              onClick={handleOpenPostGig}
              className="px-3 py-1.5 border-2 border-white/30 text-xs font-semibold hover:bg-white hover:text-ink transition-colors"
            >
              Post a Gig
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-lime bg-lime text-ink text-xs font-bold hover:bg-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <GigDetailModal
        gig={activeGig}
        freelancer={activeGigFreelancer}
        isSaved={activeGig ? state.savedGigIds.includes(activeGig.id) : false}
        onClose={() => setActiveGigId(null)}
        onToggleSave={toggleSaveGig}
        onOpenPortfolio={(id) => {
          setActiveGigId(null);
          setActivePortfolioId(id);
        }}
        onMessageFreelancer={handleMessageFreelancer}
        onPlaceOrder={handlePlaceOrder}
      />

      <PortfolioModal
        freelancer={activePortfolio}
        gigs={state.gigs}
        onClose={() => setActivePortfolioId(null)}
        onOpenGig={(id) => {
          setActivePortfolioId(null);
          setActiveGigId(id);
        }}
        onMessageFreelancer={(id) => handleMessageFreelancer(id)}
      />

      <AuthModal
        open={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onAuthenticated={handleRoleSwitched}
      />

      {/* Celebrations & Toasts */}
      <ConfettiBurst triggerKey={confettiKey} />
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export function App() {
  return (
    <SideQuestProvider>
      <SideQuestApp />
    </SideQuestProvider>
  );
}

export default App;
