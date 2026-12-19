import React, { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState } from 'react';
import {
  AUTO_REPLIES,
  createInitialState,
  DEMO_USERS,
  STATE_VERSION,
  STORAGE_KEY,
} from '../data/seed';
import {
  AppState,
  BadgeLabel,
  CategoryId,
  Conversation,
  Freelancer,
  Gig,
  Message,
  Order,
  PricingTier,
  ToastItem,
  UserRole,
} from '../types';

export interface CreateGigInput {
  title: string;
  tagline: string;
  description: string;
  category: CategoryId;
  campus: string;
  badge: BadgeLabel;
  turnaroundDays: number;
  tiers: PricingTier[];
  tags: string[];
}

export interface PlaceOrderInput {
  gigId: string;
  tierKey: 'basic' | 'standard' | 'pro';
  brief: string;
}

export interface AuthPayload {
  name: string;
  email: string;
  role: UserRole;
  campus: string;
}

type Action =
  | { type: 'SWITCH_DEMO_ROLE'; role: UserRole }
  | { type: 'LOGIN_OR_SIGNUP'; payload: AuthPayload }
  | { type: 'LOGOUT' }
  | { type: 'TOGGLE_SAVE'; gigId: string }
  | { type: 'CREATE_GIG'; input: CreateGigInput; id: string }
  | { type: 'PLACE_ORDER'; input: PlaceOrderInput; orderId: string; convId: string; timestamp: string }
  | { type: 'COMPLETE_ORDER'; orderId: string; completedAt: string }
  | { type: 'SEND_MESSAGE'; conversationId: string; message: Message }
  | { type: 'RECEIVE_AUTO_REPLY'; conversationId: string; message: Message }
  | { type: 'START_CONVERSATION'; conversation: Conversation }
  | { type: 'MARK_CONVERSATION_READ'; conversationId: string }
  | { type: 'TOGGLE_ARCHIVE_CONVERSATION'; conversationId: string }
  | { type: 'MODERATE_GIG'; gigId: string; action: 'approve' | 'flag' | 'remove' | 'toggle_featured' }
  | { type: 'RESET_DEMO_DATA' };

function loadState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (
      parsed &&
      parsed.version === STATE_VERSION &&
      Array.isArray(parsed.gigs) &&
      Array.isArray(parsed.freelancers) &&
      Array.isArray(parsed.orders) &&
      Array.isArray(parsed.savedGigIds) &&
      Array.isArray(parsed.conversations) &&
      Array.isArray(parsed.earningsHistory)
    ) {
      return parsed as AppState;
    }
    return createInitialState();
  } catch {
    return createInitialState();
  }
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function ensureSellerFreelancer(
  state: AppState
): { freelancerId: string; nextFreelancers: Freelancer[] } {
  const user = state.currentUser;
  if (user?.freelancerId) {
    const exists = state.freelancers.find((f) => f.id === user.freelancerId);
    if (exists) return { freelancerId: exists.id, nextFreelancers: state.freelancers };
  }
  if (!user) {
    return { freelancerId: 'fl-devon', nextFreelancers: state.freelancers };
  }
  const newId = `fl-${user.id}`;
  const existing = state.freelancers.find((f) => f.id === newId);
  if (existing) return { freelancerId: existing.id, nextFreelancers: state.freelancers };
  const handleBase = user.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'builder';
  const created: Freelancer = {
    id: newId,
    name: user.name,
    handle: `@${handleBase}`,
    campus: user.campus,
    city: user.campus.split('·')[1]?.trim() || 'Campus',
    major: 'Creative Builder',
    gradYear: '2026',
    bio: 'New to SideQuest and shipping crisp, dependable student work with zero fluff.',
    traits: ['Quick replies', 'Clean handoffs', 'Ships on time'],
    avatarSeed: state.freelancers.length + 11,
    accentColor: '#7C3AED',
    responseTime: '< 2 hrs',
    completedQuests: 0,
    rating: 5.0,
    samples: [],
    reviews: [],
  };
  return { freelancerId: newId, nextFreelancers: [created, ...state.freelancers] };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SWITCH_DEMO_ROLE': {
      return { ...state, currentUser: DEMO_USERS[action.role] };
    }

    case 'LOGIN_OR_SIGNUP': {
      const { name, email, role, campus } = action.payload;
      const cleanName = name.trim() || email.split('@')[0] || 'Student Builder';
      const newUserId = `user-${Date.now().toString(36)}`;
      const user = {
        id: newUserId,
        name: cleanName,
        email: email.trim(),
        role,
        campus,
        freelancerId: role === 'seller' ? `fl-${newUserId}` : undefined,
      };
      const nextState: AppState = { ...state, currentUser: user };
      if (role === 'seller') {
        const { nextFreelancers } = ensureSellerFreelancer(nextState);
        return { ...nextState, freelancers: nextFreelancers };
      }
      return nextState;
    }

    case 'LOGOUT':
      return { ...state, currentUser: null };

    case 'TOGGLE_SAVE': {
      const exists = state.savedGigIds.includes(action.gigId);
      return {
        ...state,
        savedGigIds: exists
          ? state.savedGigIds.filter((id) => id !== action.gigId)
          : [action.gigId, ...state.savedGigIds],
      };
    }

    case 'CREATE_GIG': {
      const { freelancerId, nextFreelancers } = ensureSellerFreelancer(state);
      const sortedTiers = [...action.input.tiers].sort((a, b) => a.price - b.price);
      const startingPrice = sortedTiers[0]?.price ?? 45;
      const minTurnaround = Math.max(
        1,
        action.input.turnaroundDays || sortedTiers[0]?.turnaroundDays || 2
      );
      const newGig: Gig = {
        id: action.id,
        title: action.input.title.trim(),
        tagline: action.input.tagline.trim() || 'Fresh drop from a verified student builder.',
        description:
          action.input.description.trim() ||
          'Built with care, sharp scope, and clean final delivery ready to ship.',
        category: action.input.category,
        freelancerId,
        campus: action.input.campus,
        badge: action.input.badge,
        rating: 5.0,
        reviewCount: 0,
        turnaroundDays: minTurnaround,
        startingPrice,
        tiers: sortedTiers,
        faqs: [
          {
            question: 'What should I include in my brief?',
            answer: 'Share your goal, deadline, and 1–2 links or references so I can hit the ground running.',
          },
          {
            question: 'Are revisions included?',
            answer: 'Yes—every tier includes crisp revision rounds before final handoff.',
          },
        ],
        reviews: [],
        tags: action.input.tags.length > 0 ? action.input.tags : [action.input.category],
        artSeed: Math.floor(200 + Math.random() * 700),
        featured: false,
        moderationStatus: 'approved',
        createdAt: todayISO(),
      };
      return {
        ...state,
        freelancers: nextFreelancers,
        gigs: [newGig, ...state.gigs],
        currentUser: state.currentUser
          ? {
              ...state.currentUser,
              freelancerId:
                state.currentUser.role === 'seller'
                  ? freelancerId
                  : state.currentUser.freelancerId,
            }
          : DEMO_USERS.seller,
      };
    }

    case 'PLACE_ORDER': {
      const gig = state.gigs.find((g) => g.id === action.input.gigId);
      if (!gig) return state;
      const tier = gig.tiers.find((t) => t.key === action.input.tierKey) ?? gig.tiers[0];
      const freelancer = state.freelancers.find((f) => f.id === gig.freelancerId);
      const freelancerName = freelancer?.name ?? 'Student Creator';
      const buyerName = state.currentUser?.name ?? 'Guest Buyer';
      const newOrder: Order = {
        id: action.orderId,
        gigId: gig.id,
        gigTitle: gig.title,
        freelancerId: gig.freelancerId,
        freelancerName,
        buyerName,
        tierKey: tier.key,
        tierLabel: tier.label,
        price: tier.price,
        turnaroundDays: tier.turnaroundDays,
        brief: action.input.brief.trim() || `Booked ${tier.label} tier for ${gig.title}.`,
        status: 'active',
        createdAt: todayISO(),
      };

      const existingConv = state.conversations.find((c) => c.freelancerId === gig.freelancerId);
      const orderMsg: Message = {
        id: `msg-${Date.now().toString(36)}`,
        sender: 'user',
        senderName: buyerName,
        text: `Booked "${tier.label}" ($${tier.price}) for ${gig.title}. Brief: ${newOrder.brief}`,
        timestamp: action.timestamp,
      };

      const nextConversations = existingConv
        ? state.conversations.map((c) =>
            c.id === existingConv.id
              ? {
                  ...c,
                  archived: false,
                  orderId: newOrder.id,
                  gigId: gig.id,
                  gigTitle: gig.title,
                  messages: [...c.messages, orderMsg],
                }
              : c
          )
        : [
            {
              id: action.convId,
              freelancerId: gig.freelancerId,
              freelancerName,
              gigId: gig.id,
              gigTitle: gig.title,
              orderId: newOrder.id,
              unreadCount: 0,
              archived: false,
              messages: [orderMsg],
            },
            ...state.conversations,
          ];

      return {
        ...state,
        orders: [newOrder, ...state.orders],
        conversations: nextConversations,
      };
    }

    case 'COMPLETE_ORDER': {
      const target = state.orders.find((o) => o.id === action.orderId);
      if (!target || target.status === 'completed') return state;
      const nextOrders = state.orders.map((o) =>
        o.id === action.orderId
          ? { ...o, status: 'completed' as const, completedAt: action.completedAt }
          : o
      );
      const nextEarnings = state.earningsHistory.map((pt, idx, arr) =>
        idx === arr.length - 1
          ? { ...pt, amount: pt.amount + target.price, quests: pt.quests + 1 }
          : pt
      );
      const nextFreelancers = state.freelancers.map((f) =>
        f.id === target.freelancerId ? { ...f, completedQuests: f.completedQuests + 1 } : f
      );
      return {
        ...state,
        orders: nextOrders,
        earningsHistory: nextEarnings,
        freelancers: nextFreelancers,
      };
    }

    case 'SEND_MESSAGE': {
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId
            ? { ...c, archived: false, unreadCount: 0, messages: [...c.messages, action.message] }
            : c
        ),
      };
    }

    case 'RECEIVE_AUTO_REPLY': {
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId
            ? { ...c, messages: [...c.messages, action.message] }
            : c
        ),
      };
    }

    case 'START_CONVERSATION': {
      const exists = state.conversations.find((c) => c.id === action.conversation.id);
      if (exists) {
        return {
          ...state,
          conversations: state.conversations.map((c) =>
            c.id === exists.id ? { ...c, archived: false } : c
          ),
        };
      }
      return {
        ...state,
        conversations: [action.conversation, ...state.conversations],
      };
    }

    case 'MARK_CONVERSATION_READ': {
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId ? { ...c, unreadCount: 0 } : c
        ),
      };
    }

    case 'TOGGLE_ARCHIVE_CONVERSATION': {
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId ? { ...c, archived: !c.archived } : c
        ),
      };
    }

    case 'MODERATE_GIG': {
      return {
        ...state,
        gigs: state.gigs.map((g) => {
          if (g.id !== action.gigId) return g;
          if (action.action === 'approve') return { ...g, moderationStatus: 'approved' };
          if (action.action === 'flag') return { ...g, moderationStatus: 'flagged' };
          if (action.action === 'remove') return { ...g, moderationStatus: 'removed' };
          return { ...g, featured: !g.featured };
        }),
      };
    }

    case 'RESET_DEMO_DATA':
      return createInitialState();

    default:
      return state;
  }
}

interface SideQuestContextValue {
  state: AppState;
  toasts: ToastItem[];
  confettiKey: number;
  typingConversationIds: string[];
  addToast: (message: string, accent?: ToastItem['accent']) => void;
  dismissToast: (id: string) => void;
  triggerConfetti: () => void;
  switchDemoRole: (role: UserRole) => void;
  loginOrSignup: (payload: AuthPayload) => void;
  logout: () => void;
  toggleSaveGig: (gigId: string) => void;
  createGig: (input: CreateGigInput) => string;
  placeOrder: (input: PlaceOrderInput) => string;
  completeOrder: (orderId: string) => void;
  sendMessage: (conversationId: string, text: string) => void;
  startConversation: (freelancerId: string, gigId?: string) => string;
  markConversationRead: (conversationId: string) => void;
  toggleArchiveConversation: (conversationId: string) => void;
  moderateGig: (gigId: string, action: 'approve' | 'flag' | 'remove' | 'toggle_featured') => void;
  resetDemoData: () => void;
}

const SideQuestContext = createContext<SideQuestContextValue | null>(null);

export const SideQuestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);
  const [typingConversationIds, setTypingConversationIds] = useState<string[]>([]);
  const replyTimers = useRef<number[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }, [state]);

  useEffect(() => {
    const timers = replyTimers.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, accent: ToastItem['accent'] = 'lime') => {
      const id = `toast-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, accent }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast]
  );

  const triggerConfetti = useCallback(() => {
    setConfettiKey((k) => k + 1);
  }, []);

  const switchDemoRole = useCallback(
    (role: UserRole) => {
      dispatch({ type: 'SWITCH_DEMO_ROLE', role });
      const labels: Record<UserRole, string> = {
        buyer: 'Switched to Demo Buyer (Maya Lin).',
        seller: 'Switched to Demo Student Seller (Devon Park).',
        admin: 'Switched to Demo Admin (Samira Patel).',
      };
      addToast(labels[role], role === 'admin' ? 'cobalt' : role === 'seller' ? 'purple' : 'lime');
    },
    [addToast]
  );

  const loginOrSignup = useCallback(
    (payload: AuthPayload) => {
      dispatch({ type: 'LOGIN_OR_SIGNUP', payload });
      addToast(`Welcome to SideQuest, ${payload.name || 'builder'}.`, 'lime');
    },
    [addToast]
  );

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
    addToast('Signed out. Browse freely or jump back in with a demo role.', 'orange');
  }, [addToast]);

  const toggleSaveGig = useCallback(
    (gigId: string) => {
      const alreadySaved = state.savedGigIds.includes(gigId);
      dispatch({ type: 'TOGGLE_SAVE', gigId });
      addToast(alreadySaved ? 'Removed from saved gigs.' : 'Saved for your next side quest.', alreadySaved ? 'orange' : 'purple');
    },
    [state.savedGigIds, addToast]
  );

  const createGig = useCallback(
    (input: CreateGigInput): string => {
      const id = `gig-${Date.now().toString(36)}`;
      dispatch({ type: 'CREATE_GIG', input, id });
      addToast('Gig published live to the marketplace.', 'lime');
      return id;
    },
    [addToast]
  );

  const placeOrder = useCallback(
    (input: PlaceOrderInput): string => {
      const orderId = `ord-${Date.now().toString(36).slice(-5)}`;
      const convId = `conv-${Date.now().toString(36)}`;
      dispatch({ type: 'PLACE_ORDER', input, orderId, convId, timestamp: nowTimeLabel() });
      addToast('Money talks. This project is officially happening.', 'lime');
      triggerConfetti();
      return orderId;
    },
    [addToast, triggerConfetti]
  );

  const completeOrder = useCallback(
    (orderId: string) => {
      dispatch({ type: 'COMPLETE_ORDER', orderId, completedAt: todayISO() });
      addToast('Another side quest completed.', 'lime');
      triggerConfetti();
    },
    [addToast, triggerConfetti]
  );

  const sendMessage = useCallback(
    (conversationId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const conv = state.conversations.find((c) => c.id === conversationId);
      if (!conv) return;

      const userMsg: Message = {
        id: `msg-${Date.now().toString(36)}`,
        sender: 'user',
        senderName: state.currentUser?.name ?? 'You',
        text: trimmed,
        timestamp: nowTimeLabel(),
      };
      dispatch({ type: 'SEND_MESSAGE', conversationId, message: userMsg });

      setTypingConversationIds((prev) =>
        prev.includes(conversationId) ? prev : [...prev, conversationId]
      );

      const lower = trimmed.toLowerCase();
      let replyText = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      if (lower.includes('price') || lower.includes('cost') || lower.includes('budget')) {
        replyText =
          'Pricing stays transparent on the tier card—happy to scope a lighter Basic pass if you are on a student budget.';
      } else if (lower.includes('deadline') || lower.includes('fast') || lower.includes('rush') || lower.includes('tomorrow')) {
        replyText =
          'If you send assets tonight, I can lock in a priority turnaround and keep you updated at every checkpoint.';
      } else if (lower.includes('figma') || lower.includes('file') || lower.includes('source')) {
        replyText =
          'Yep, clean editable source files are always part of the handoff so your team is never locked in.';
      }

      const timer = window.setTimeout(() => {
        const autoMsg: Message = {
          id: `msg-auto-${Date.now().toString(36)}`,
          sender: 'freelancer',
          senderName: conv.freelancerName,
          text: replyText,
          timestamp: nowTimeLabel(),
        };
        dispatch({ type: 'RECEIVE_AUTO_REPLY', conversationId, message: autoMsg });
        setTypingConversationIds((prev) => prev.filter((id) => id !== conversationId));
      }, 1100);
      replyTimers.current.push(timer);
    },
    [state.conversations, state.currentUser]
  );

  const startConversation = useCallback(
    (freelancerId: string, gigId?: string): string => {
      const existing = state.conversations.find((c) => c.freelancerId === freelancerId);
      if (existing) {
        dispatch({ type: 'MARK_CONVERSATION_READ', conversationId: existing.id });
        return existing.id;
      }
      const freelancer = state.freelancers.find((f) => f.id === freelancerId);
      const gig = gigId ? state.gigs.find((g) => g.id === gigId) : undefined;
      const newConv: Conversation = {
        id: `conv-${freelancerId}`,
        freelancerId,
        freelancerName: freelancer?.name ?? 'Student Creator',
        gigId: gig?.id,
        gigTitle: gig?.title,
        unreadCount: 0,
        archived: false,
        messages: [],
      };
      dispatch({ type: 'START_CONVERSATION', conversation: newConv });
      return newConv.id;
    },
    [state.conversations, state.freelancers, state.gigs]
  );

  const markConversationRead = useCallback((conversationId: string) => {
    dispatch({ type: 'MARK_CONVERSATION_READ', conversationId });
  }, []);

  const toggleArchiveConversation = useCallback(
    (conversationId: string) => {
      dispatch({ type: 'TOGGLE_ARCHIVE_CONVERSATION', conversationId });
      addToast('Updated conversation inbox.', 'cobalt');
    },
    [addToast]
  );

  const moderateGig = useCallback(
    (gigId: string, action: 'approve' | 'flag' | 'remove' | 'toggle_featured') => {
      dispatch({ type: 'MODERATE_GIG', gigId, action });
      const label =
        action === 'approve'
          ? 'Gig approved and live in marketplace.'
          : action === 'flag'
            ? 'Gig flagged and hidden from marketplace.'
            : action === 'remove'
              ? 'Gig removed from public catalog.'
              : 'Updated Featured spotlight status.';
      addToast(label, action === 'remove' || action === 'flag' ? 'orange' : 'cobalt');
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    dispatch({ type: 'RESET_DEMO_DATA' });
    addToast('Demo data restored to fresh seed state.', 'purple');
  }, [addToast]);

  return (
    <SideQuestContext.Provider
      value={{
        state,
        toasts,
        confettiKey,
        typingConversationIds,
        addToast,
        dismissToast,
        triggerConfetti,
        switchDemoRole,
        loginOrSignup,
        logout,
        toggleSaveGig,
        createGig,
        placeOrder,
        completeOrder,
        sendMessage,
        startConversation,
        markConversationRead,
        toggleArchiveConversation,
        moderateGig,
        resetDemoData,
      }}
    >
      {children}
    </SideQuestContext.Provider>
  );
};

export function useSideQuestStore(): SideQuestContextValue {
  const ctx = useContext(SideQuestContext);
  if (!ctx) throw new Error('useSideQuestStore must be used inside SideQuestProvider');
  return ctx;
}
