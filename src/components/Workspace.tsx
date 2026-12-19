import React, { useMemo, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Flag,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
  Star,
  Trash2,
} from 'lucide-react';
import { useSideQuestStore } from '../store/useSideQuestStore';
import { WorkspaceTab } from '../types';
import { GigBuilder } from './GigBuilder';
import { GigCard } from './GigCard';

interface WorkspaceProps {
  activeTab: WorkspaceTab;
  activeConversationId: string | null;
  onTabChange: (tab: WorkspaceTab) => void;
  onSelectConversation: (convId: string) => void;
  onOpenGig: (gigId: string) => void;
  onOpenPortfolio: (freelancerId: string) => void;
}

const EarningsChart: React.FC = () => {
  const { state } = useSideQuestStore();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const points = state.earningsHistory;
  const maxAmount = Math.max(...points.map((p) => p.amount), 200);
  const total = points.reduce((sum, p) => sum + p.amount, 0);
  const totalQuests = points.reduce((sum, p) => sum + p.quests, 0);

  const width = 560;
  const height = 200;
  const padX = 42;
  const padTop = 26;
  const padBottom = 34;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;
  const barW = Math.min(44, plotW / points.length - 16);

  const lineCoords = points
    .map((pt, i) => {
      const cx = padX + (plotW / points.length) * (i + 0.5);
      const cy = padTop + plotH - (pt.amount / maxAmount) * plotH;
      return `${cx},${cy}`;
    })
    .join(' ');

  const hovered = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="nb-card bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/55">
            Student Earnings Tracker
          </p>
          <h3 className="font-display font-bold text-2xl text-ink">
            ${total.toLocaleString()}{' '}
            <span className="font-mono text-xs font-semibold text-ink/60">
              across {totalQuests} quests
            </span>
          </h3>
        </div>
        <div className="font-mono text-xs font-bold bg-lime border-2 border-ink px-3 py-1">
          {hovered ? `${hovered.label}: $${hovered.amount} (${hovered.quests} quests)` : 'Hover bars for details'}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[320px] h-auto"
          role="img"
          aria-label="Weekly student earnings bar and line chart"
        >
          {/* Baseline grid */}
          {[0, 0.5, 1].map((t) => {
            const y = padTop + plotH * (1 - t);
            return (
              <g key={t}>
                <line
                  x1={padX - 6}
                  y1={y}
                  x2={width - padX + 6}
                  y2={y}
                  stroke="#141416"
                  strokeOpacity={t === 0 ? 0.9 : 0.14}
                  strokeWidth={t === 0 ? 2 : 1}
                  strokeDasharray={t === 0 ? undefined : '4 4'}
                />
                <text
                  x={padX - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fill="#141416"
                  fillOpacity="0.65"
                >
                  ${Math.round(maxAmount * t)}
                </text>
              </g>
            );
          })}

          {/* Bars */}
          {points.map((pt, i) => {
            const cx = padX + (plotW / points.length) * (i + 0.5);
            const h = Math.max(4, (pt.amount / maxAmount) * plotH);
            const y = padTop + plotH - h;
            const active = hoveredIdx === i;
            return (
              <g
                key={pt.label}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(i)}
                onBlur={() => setHoveredIdx(null)}
                tabIndex={0}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={cx - barW / 2}
                  y={y}
                  width={barW}
                  height={h}
                  fill={active ? '#C8FF2E' : i === points.length - 1 ? '#7C3AED' : '#1D4ED8'}
                  stroke="#141416"
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={height - 12}
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#141416"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Overlay Trend Line */}
          <polyline
            points={lineCoords}
            fill="none"
            stroke="#FF5A1F"
            strokeWidth="2.5"
            strokeLinejoin="round"
            pointerEvents="none"
          />
          {points.map((pt, i) => {
            const cx = padX + (plotW / points.length) * (i + 0.5);
            const cy = padTop + plotH - (pt.amount / maxAmount) * plotH;
            return (
              <circle
                key={`dot-${pt.label}`}
                cx={cx}
                cy={cy}
                r="4"
                fill="#FFFFFF"
                stroke="#141416"
                strokeWidth="2"
                pointerEvents="none"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export const Workspace: React.FC<WorkspaceProps> = ({
  activeTab,
  activeConversationId,
  onTabChange,
  onSelectConversation,
  onOpenGig,
  onOpenPortfolio,
}) => {
  const {
    state,
    typingConversationIds,
    createGig,
    completeOrder,
    sendMessage,
    toggleSaveGig,
    markConversationRead,
    toggleArchiveConversation,
    moderateGig,
    resetDemoData,
  } = useSideQuestStore();

  const [inboxFilter, setInboxFilter] = useState<'all' | 'unread'>('all');
  const [draftMsg, setDraftMsg] = useState('');

  const freelancerMap = useMemo(
    () => new Map(state.freelancers.map((f) => [f.id, f])),
    [state.freelancers]
  );

  const savedGigs = useMemo(
    () => state.gigs.filter((g) => state.savedGigIds.includes(g.id) && g.moderationStatus === 'approved'),
    [state.gigs, state.savedGigIds]
  );

  const activeOrders = state.orders.filter((o) => o.status === 'active');
  const completedOrders = state.orders.filter((o) => o.status === 'completed');

  const visibleConversations = state.conversations.filter((c) => {
    if (c.archived) return false;
    if (inboxFilter === 'unread') return c.unreadCount > 0;
    return true;
  });

  const selectedConv =
    state.conversations.find((c) => c.id === activeConversationId && !c.archived) ??
    visibleConversations[0] ??
    null;

  const totalUnread = state.conversations
    .filter((c) => !c.archived)
    .reduce((s, c) => s + c.unreadCount, 0);

  const currentSellerFreelancer =
    (state.currentUser?.freelancerId && freelancerMap.get(state.currentUser.freelancerId)) ||
    freelancerMap.get('fl-devon');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedConv || !draftMsg.trim()) return;
    sendMessage(selectedConv.id, draftMsg);
    setDraftMsg('');
  };

  const tabs: Array<{ id: WorkspaceTab; label: string; count?: number }> = [
    { id: 'buyer', label: 'Buyer', count: activeOrders.length },
    { id: 'seller', label: 'Seller' },
    { id: 'messages', label: 'Messages', count: totalUnread },
    { id: 'admin', label: 'Admin', count: state.gigs.length },
  ];

  return (
    <section id="workspace" className="bg-paper border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
        {/* Header & Reset */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink/55 mb-1">
              Multi-role studio · persisted to localStorage
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              Your SideQuest Workspace
            </h2>
          </div>

          <button
            type="button"
            onClick={resetDemoData}
            className="nb-btn-sm bg-white px-3.5 py-2 text-xs self-start sm:self-auto hover:bg-orange hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        </div>

        {/* Role Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Workspace views">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-2.5 border-2 border-ink font-display font-bold text-sm inline-flex items-center gap-2 transition-transform ${
                  active
                    ? 'bg-lime text-ink shadow-nb-sm translate-x-[1px] translate-y-[1px]'
                    : 'bg-white text-ink shadow-nb hover:-translate-y-0.5'
                }`}
              >
                {tab.label}
                {typeof tab.count === 'number' && (
                  <span className="font-mono text-[11px] bg-ink text-white px-1.5 py-0.5 leading-none">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* BUYER TAB */}
        {activeTab === 'buyer' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Orders */}
              <div className="nb-card bg-white p-5 space-y-4">
                <h3 className="font-display font-bold text-xl">
                  Active Quests ({activeOrders.length})
                </h3>
                {activeOrders.length === 0 ? (
                  <p className="text-sm text-ink/65 bg-paper border-2 border-ink p-4">
                    No active briefs yet. Pick a gig above to kick off your next project.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {activeOrders.map((order) => (
                      <div key={order.id} className="p-4 bg-paper border-2 border-ink space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-display font-bold text-base text-ink">
                              {order.gigTitle}
                            </p>
                            <p className="font-mono text-xs text-ink/60">
                              {order.freelancerName} · {order.tierLabel} · {order.turnaroundDays}d
                            </p>
                          </div>
                          <span className="font-mono text-sm font-bold bg-lime border-2 border-ink px-2 py-0.5 shrink-0">
                            ${order.price}
                          </span>
                        </div>
                        <p className="text-xs text-ink/75">{order.brief}</p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-purple text-white border border-ink">
                            In Progress
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const conv = state.conversations.find(
                                (c) => c.freelancerId === order.freelancerId
                              );
                              if (conv) onSelectConversation(conv.id);
                              onTabChange('messages');
                            }}
                            className="text-xs font-bold inline-flex items-center gap-1 hover:text-purple"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> Open chat
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Completed History */}
              <div className="nb-card bg-white p-5 space-y-4">
                <h3 className="font-display font-bold text-xl">
                  Order History ({completedOrders.length})
                </h3>
                {completedOrders.length === 0 ? (
                  <p className="text-sm text-ink/65 bg-paper border-2 border-ink p-4">
                    Completed quests will land here once wrapped up.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {completedOrders.map((order) => (
                      <div key={order.id} className="p-4 bg-paper border-2 border-ink space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-display font-bold text-sm text-ink">{order.gigTitle}</p>
                          <span className="font-mono text-xs font-bold">${order.price}</span>
                        </div>
                        <p className="font-mono text-xs text-ink/60">
                          {order.freelancerName} · Completed {order.completedAt ?? order.createdAt}
                        </p>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase bg-lime border border-ink px-2 py-0.5">
                          <CheckCircle2 className="w-3 h-3" /> Shipped
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Saved Gigs Grid */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-2xl">
                Saved Gigs ({savedGigs.length})
              </h3>
              {savedGigs.length === 0 ? (
                <p className="text-sm text-ink/70 nb-card-flat bg-white p-6">
                  Tap the heart icon on any gig to bookmark it for later.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedGigs.map((gig) => (
                    <GigCard
                      key={gig.id}
                      gig={gig}
                      freelancer={freelancerMap.get(gig.freelancerId)}
                      isSaved={true}
                      onOpenGig={onOpenGig}
                      onOpenPortfolio={onOpenPortfolio}
                      onToggleSave={toggleSaveGig}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SELLER TAB */}
        {activeTab === 'seller' && (
          <div className="space-y-8">
            {/* Guided 4-Field Gig Builder + Live Preview */}
            <GigBuilder
              currentFreelancer={currentSellerFreelancer}
              defaultCampus={state.currentUser?.campus ?? 'RISD · Providence'}
              onPublish={(input) => {
                createGig(input);
              }}
            />

            {/* Active & Completed Orders + Earnings Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 nb-card bg-white p-5 space-y-4">
                <h3 className="font-display font-bold text-xl">
                  Orders Queue ({state.orders.length})
                </h3>
                <div className="space-y-3">
                  {state.orders.map((order) => (
                    <div key={order.id} className="p-4 bg-paper border-2 border-ink space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display font-bold text-sm sm:text-base text-ink truncate">
                            {order.gigTitle}
                          </p>
                          <p className="font-mono text-xs text-ink/60">
                            Buyer: {order.buyerName} · {order.tierLabel} · ${order.price}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-ink ${
                            order.status === 'completed' ? 'bg-lime text-ink' : 'bg-purple text-white'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <p className="text-xs text-ink/75">{order.brief}</p>

                      {order.status === 'active' && (
                        <button
                          type="button"
                          onClick={() => completeOrder(order.id)}
                          className="nb-btn-sm bg-lime text-ink px-3.5 py-1.5 text-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Mark as Completed
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <EarningsChart />
              </div>
            </div>
          </div>
        )}

        {/* MESSAGES TAB (Split-Pane Inbox) */}
        {activeTab === 'messages' && (
          <div className="nb-card bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[440px]">
            {/* Left Thread List */}
            <div className="lg:col-span-4 border-b-2 lg:border-b-0 lg:border-r-2 border-ink bg-paper flex flex-col">
              <div className="p-3 border-b-2 border-ink flex items-center justify-between gap-2 bg-white">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setInboxFilter('all')}
                    className={`px-2.5 py-1 border-2 border-ink font-mono text-[11px] font-bold ${
                      inboxFilter === 'all' ? 'bg-ink text-white' : 'bg-paper hover:bg-lime'
                    }`}
                  >
                    All ({state.conversations.filter((c) => !c.archived).length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setInboxFilter('unread')}
                    className={`px-2.5 py-1 border-2 border-ink font-mono text-[11px] font-bold ${
                      inboxFilter === 'unread' ? 'bg-ink text-white' : 'bg-paper hover:bg-lime'
                    }`}
                  >
                    Unread ({totalUnread})
                  </button>
                </div>
              </div>

              <div className="flex-1 divide-y-2 divide-ink/10 overflow-y-auto">
                {visibleConversations.length === 0 ? (
                  <div className="p-6 text-center space-y-2">
                    <p className="font-display font-bold text-base text-ink">
                      Even your ex isn&apos;t this silent.
                    </p>
                    <p className="text-xs text-ink/60">
                      No matching threads right now.
                    </p>
                  </div>
                ) : (
                  visibleConversations.map((conv) => {
                    const active = selectedConv?.id === conv.id;
                    const lastMsg = conv.messages[conv.messages.length - 1];
                    return (
                      <div
                        key={conv.id}
                        className={`flex items-stretch ${active ? 'bg-lime' : 'bg-white hover:bg-paper'}`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            markConversationRead(conv.id);
                            onSelectConversation(conv.id);
                          }}
                          className="flex-1 text-left p-3.5 min-w-0"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-sm text-ink truncate">
                              {conv.freelancerName}
                            </span>
                            {conv.unreadCount > 0 && (
                              <span className="font-mono text-[10px] font-bold bg-orange text-white border border-ink px-1.5 py-0.5">
                                {conv.unreadCount}
                              </span>
                            )}
                          </div>
                          {conv.gigTitle && (
                            <p className="font-mono text-[10px] text-ink/60 truncate mt-0.5">
                              {conv.gigTitle}
                            </p>
                          )}
                          <p className="text-xs text-ink/75 truncate mt-1">
                            {lastMsg ? lastMsg.text : 'No messages yet'}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleArchiveConversation(conv.id)}
                          aria-label={`Archive conversation with ${conv.freelancerName}`}
                          className="px-2.5 border-l-2 border-ink/10 text-ink/50 hover:text-ink hover:bg-white"
                        >
                          <Archive className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Active Thread */}
            <div className="lg:col-span-8 flex flex-col bg-white">
              {selectedConv ? (
                <>
                  <div className="p-4 border-b-2 border-ink flex flex-wrap items-center justify-between gap-2 bg-paper">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-lg text-ink">
                        {selectedConv.freelancerName}
                      </p>
                      {selectedConv.gigTitle && (
                        <p className="font-mono text-xs text-ink/60 truncate">
                          Re: {selectedConv.gigTitle}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenPortfolio(selectedConv.freelancerId)}
                      className="px-2.5 py-1 border-2 border-ink bg-white text-xs font-bold hover:bg-lime"
                    >
                      View Portfolio
                    </button>
                  </div>

                  <div className="flex-1 p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[340px]">
                    {selectedConv.messages.length === 0 ? (
                      <div className="h-full min-h-[180px] flex flex-col items-center justify-center text-center gap-2">
                        <p className="font-display font-bold text-xl text-ink">
                          Even your ex isn&apos;t this silent.
                        </p>
                        <p className="text-xs text-ink/60">
                          Break the ice below — replies arrive in ~1 second.
                        </p>
                      </div>
                    ) : (
                      selectedConv.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            msg.sender === 'user' ? 'items-end' : 'items-start'
                          }`}
                        >
                          <div
                            className={`max-w-[85%] border-2 border-ink px-3.5 py-2.5 text-sm ${
                              msg.sender === 'user'
                                ? 'bg-lime text-ink shadow-nb-sm'
                                : 'bg-paper text-ink'
                            }`}
                          >
                            <p>{msg.text}</p>
                          </div>
                          <span className="font-mono text-[10px] text-ink/50 mt-1">
                            {msg.senderName} · {msg.timestamp}
                          </span>
                        </div>
                      ))
                    )}

                    {typingConversationIds.includes(selectedConv.id) && (
                      <div className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-mono text-xs text-ink/70">
                        {selectedConv.freelancerName} is typing...
                      </div>
                    )}
                  </div>

                  <form
                    onSubmit={handleSend}
                    className="p-3 border-t-2 border-ink bg-paper flex gap-2"
                  >
                    <input
                      type="text"
                      value={draftMsg}
                      onChange={(e) => setDraftMsg(e.target.value)}
                      placeholder={`Message ${selectedConv.freelancerName}...`}
                      aria-label="Message text"
                      className="nb-input py-2 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={!draftMsg.trim()}
                      className="nb-btn bg-ink text-white px-4 py-2 text-sm shrink-0"
                    >
                      <Send className="w-4 h-4" /> Send
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-2">
                  <p className="font-display font-bold text-2xl text-ink">
                    Even your ex isn&apos;t this silent.
                  </p>
                  <p className="text-sm text-ink/65">
                    Message any student freelancer from a gig card or portfolio to start a thread.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ADMIN TAB */}
        {activeTab === 'admin' && (
          <div className="nb-card bg-white overflow-hidden">
            <div className="px-5 py-4 border-b-2 border-ink flex flex-wrap items-center justify-between gap-2 bg-paper">
              <div>
                <h3 className="font-display font-bold text-xl text-ink">
                  Marketplace Moderation Console
                </h3>
                <p className="text-xs text-ink/65">
                  Changes immediately update the live marketplace and survive page reload.
                </p>
              </div>
              <span className="font-mono text-xs font-bold border-2 border-ink bg-cobalt text-white px-2.5 py-1">
                {state.gigs.filter((g) => g.moderationStatus === 'approved').length} Live /{' '}
                {state.gigs.length} Total
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b-2 border-ink bg-white font-mono text-[11px] uppercase tracking-wider text-ink/65">
                    <th className="px-4 py-3">Gig</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Featured</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-ink/10 text-sm">
                  {state.gigs.map((gig) => (
                    <tr key={gig.id} className="hover:bg-paper/60">
                      <td className="px-4 py-3 font-bold text-ink max-w-[240px]">
                        <p className="truncate">{gig.title}</p>
                        <p className="font-mono text-[11px] font-normal text-ink/55">
                          {gig.campus}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs uppercase">{gig.category}</td>
                      <td className="px-4 py-3 font-mono text-xs font-bold">${gig.startingPrice}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-ink ${
                            gig.moderationStatus === 'approved'
                              ? 'bg-lime text-ink'
                              : gig.moderationStatus === 'flagged'
                                ? 'bg-orange text-white'
                                : 'bg-ink text-white'
                          }`}
                        >
                          {gig.moderationStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => moderateGig(gig.id, 'toggle_featured')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 border-2 border-ink font-mono text-[11px] font-bold ${
                            gig.featured ? 'bg-orange text-white' : 'bg-white hover:bg-lime'
                          }`}
                        >
                          <Star className={`w-3 h-3 ${gig.featured ? 'fill-current' : ''}`} />
                          {gig.featured ? 'Featured' : 'Feature'}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => moderateGig(gig.id, 'approve')}
                            aria-label={`Approve ${gig.title}`}
                            className="p-1.5 border-2 border-ink bg-lime hover:bg-lime/80"
                            title="Approve"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moderateGig(gig.id, 'flag')}
                            aria-label={`Flag ${gig.title}`}
                            className="p-1.5 border-2 border-ink bg-white hover:bg-orange hover:text-white"
                            title="Flag"
                          >
                            <Flag className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moderateGig(gig.id, 'remove')}
                            aria-label={`Remove ${gig.title}`}
                            className="p-1.5 border-2 border-ink bg-white hover:bg-ink hover:text-white"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
