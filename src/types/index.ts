export type CategoryId =
  | 'design'
  | 'development'
  | 'video'
  | 'ai'
  | 'marketing'
  | 'writing'
  | 'music'
  | 'business';

export type BadgeLabel =
  | 'Certified Wizard'
  | 'Pixel Perfectionist'
  | 'Deadline Destroyer'
  | 'AI Whisperer'
  | 'Actually Good at This';

export type UserRole = 'buyer' | 'seller' | 'admin';

export type ModerationStatus = 'approved' | 'flagged' | 'removed';

export type PricingTierKey = 'basic' | 'standard' | 'pro';

export interface PricingTier {
  key: PricingTierKey;
  label: string;
  price: number;
  turnaroundDays: number;
  revisions: number;
  summary: string;
  deliverables: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorCampus: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface PortfolioSample {
  id: string;
  title: string;
  client: string;
  outcome: string;
  category: CategoryId;
  artSeed: number;
}

export interface Freelancer {
  id: string;
  name: string;
  handle: string;
  campus: string;
  city: string;
  major: string;
  gradYear: string;
  bio: string;
  traits: string[];
  avatarSeed: number;
  accentColor: string;
  responseTime: string;
  completedQuests: number;
  rating: number;
  samples: PortfolioSample[];
  reviews: Review[];
}

export interface Gig {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: CategoryId;
  freelancerId: string;
  campus: string;
  badge: BadgeLabel;
  rating: number;
  reviewCount: number;
  turnaroundDays: number;
  startingPrice: number;
  tiers: PricingTier[];
  faqs: FAQItem[];
  reviews: Review[];
  tags: string[];
  artSeed: number;
  featured: boolean;
  moderationStatus: ModerationStatus;
  createdAt: string;
}

export type OrderStatus = 'active' | 'completed';

export interface Order {
  id: string;
  gigId: string;
  gigTitle: string;
  freelancerId: string;
  freelancerName: string;
  buyerName: string;
  tierKey: PricingTierKey;
  tierLabel: string;
  price: number;
  turnaroundDays: number;
  brief: string;
  status: OrderStatus;
  createdAt: string;
  completedAt?: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'freelancer';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  freelancerId: string;
  freelancerName: string;
  gigId?: string;
  gigTitle?: string;
  orderId?: string;
  unreadCount: number;
  archived?: boolean;
  messages: Message[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  campus: string;
  freelancerId?: string;
}

export interface EarningsPoint {
  label: string;
  amount: number;
  quests: number;
}

export type SortOption = 'relevance' | 'price_asc' | 'rating_desc' | 'turnaround_asc';

export type WorkspaceTab = 'buyer' | 'seller' | 'messages' | 'admin';

export interface ToastItem {
  id: string;
  message: string;
  accent?: 'lime' | 'purple' | 'orange' | 'cobalt';
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  tagline: string;
  accent: string;
  accentText: string;
}

export interface AppState {
  version: number;
  currentUser: UserProfile | null;
  gigs: Gig[];
  freelancers: Freelancer[];
  orders: Order[];
  savedGigIds: string[];
  conversations: Conversation[];
  earningsHistory: EarningsPoint[];
}
