import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Shield,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useSideQuestStore } from '../store/useSideQuestStore';
import { UserRole } from '../types';
import { MascotBadge } from './MascotBadge';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSaved: () => void;
  onOpenMessages: () => void;
  onOpenOrders: () => void;
  onOpenPostGig: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onRoleSwitched: (role: UserRole) => void;
}

const ROLE_META: Record<UserRole, { label: string; bg: string; text: string }> = {
  buyer: { label: 'Buyer', bg: 'bg-lime', text: 'text-ink' },
  seller: { label: 'Seller', bg: 'bg-purple', text: 'text-white' },
  admin: { label: 'Admin', bg: 'bg-cobalt', text: 'text-white' },
};

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateSection,
  onOpenSaved,
  onOpenMessages,
  onOpenOrders,
  onOpenPostGig,
  onOpenAuth,
  onRoleSwitched,
}) => {
  const { state, switchDemoRole, logout } = useSideQuestStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const savedCount = state.savedGigIds.length;
  const unreadCount = state.conversations
    .filter((c) => !c.archived)
    .reduce((sum, c) => sum + c.unreadCount, 0);
  const activeOrdersCount = state.orders.filter((o) => o.status === 'active').length;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setRoleMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRoleMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleRoleSwitch = (role: UserRole) => {
    switchDemoRole(role);
    setRoleMenuOpen(false);
    setMobileOpen(false);
    onRoleSwitched(role);
  };

  const navLinks = [
    { label: 'Explore', action: () => onNavigateSection('marketplace') },
    { label: 'Categories', action: () => onNavigateSection('categories') },
    { label: 'How it works', action: () => onNavigateSection('how-it-works') },
    { label: 'Post a gig', action: onOpenPostGig },
  ];

  const user = state.currentUser;

  return (
    <header className="sticky top-0 z-50 bg-paper border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Wordmark + Mascot */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display font-bold text-xl sm:text-2xl tracking-tight text-ink flex items-center gap-1"
          >
            SideQuest
            <span className="inline-block w-2 h-2 bg-orange border border-ink mb-2.5" aria-hidden="true" />
          </a>
          <MascotBadge />
        </div>

        {/* Center: Desktop single-row links */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={link.action}
              className="text-sm font-semibold text-ink hover:text-purple transition-colors whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right: Quick counters + Auth/Role switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label={`Saved gigs (${savedCount})`}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border-2 border-ink text-xs font-mono font-semibold hover:bg-lime transition-colors"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{savedCount}</span>
          </button>

          <button
            type="button"
            onClick={onOpenMessages}
            aria-label={`Messages (${unreadCount} unread)`}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border-2 border-ink text-xs font-mono font-semibold hover:bg-lime transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{unreadCount}</span>
          </button>

          <button
            type="button"
            onClick={onOpenOrders}
            aria-label={`Active orders (${activeOrdersCount})`}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border-2 border-ink text-xs font-mono font-semibold hover:bg-lime transition-colors"
          >
            <Package className="w-3.5 h-3.5" />
            <span>{activeOrdersCount}</span>
          </button>

          {user ? (
            <div className="relative hidden md:block" ref={menuRef}>
              <button
                type="button"
                onClick={() => setRoleMenuOpen((v) => !v)}
                aria-expanded={roleMenuOpen}
                aria-haspopup="menu"
                className="nb-btn-sm bg-white px-3 py-1.5 text-xs"
              >
                <span
                  className={`inline-block w-2 h-2 border border-ink ${ROLE_META[user.role].bg}`}
                  aria-hidden="true"
                />
                <span className="max-w-[92px] truncate font-semibold">{user.name.split(' ')[0]}</span>
                <span className="font-mono text-[11px] text-ink/60">· {ROLE_META[user.role].label}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {roleMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 bg-white border-2 border-ink shadow-nb p-2 z-50"
                >
                  <div className="px-2.5 py-2 border-b-2 border-ink/10 mb-1.5">
                    <p className="text-xs font-bold text-ink truncate">{user.name}</p>
                    <p className="text-[11px] font-mono text-ink/60 truncate">{user.email}</p>
                  </div>
                  <p className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-ink/55">
                    1-Click Demo Role
                  </p>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleRoleSwitch('buyer')}
                    className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-semibold border-2 mb-1 ${
                      user.role === 'buyer' ? 'bg-lime border-ink' : 'border-transparent hover:bg-paper'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5" /> Demo Buyer
                    </span>
                    <span className="font-mono text-[10px]">Maya</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleRoleSwitch('seller')}
                    className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-semibold border-2 mb-1 ${
                      user.role === 'seller'
                        ? 'bg-purple text-white border-ink'
                        : 'border-transparent hover:bg-paper'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" /> Demo Seller
                    </span>
                    <span className="font-mono text-[10px]">Devon</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleRoleSwitch('admin')}
                    className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-semibold border-2 mb-1.5 ${
                      user.role === 'admin'
                        ? 'bg-cobalt text-white border-ink'
                        : 'border-transparent hover:bg-paper'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5" /> Demo Admin
                    </span>
                    <span className="font-mono text-[10px]">Samira</span>
                  </button>
                  <div className="border-t-2 border-ink/10 pt-1.5 flex flex-col gap-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setRoleMenuOpen(false);
                        onOpenAuth('signup');
                      }}
                      className="w-full text-left px-2.5 py-1.5 text-xs font-semibold hover:bg-paper"
                    >
                      New account / Sign up
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setRoleMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-semibold text-orange hover:bg-paper"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-3 py-1.5 text-xs font-semibold border-2 border-ink bg-white hover:bg-paper"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="nb-btn-sm px-3 py-1.5 text-xs bg-lime text-ink"
              >
                Join
              </button>
            </div>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 bg-white border-2 border-ink shadow-nb-sm flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-ink bg-paper px-4 py-4 space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSaved();
              }}
              className="flex items-center justify-center gap-1.5 py-2 bg-white border-2 border-ink text-xs font-mono font-semibold"
            >
              <Bookmark className="w-3.5 h-3.5" /> {savedCount}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMessages();
              }}
              className="flex items-center justify-center gap-1.5 py-2 bg-white border-2 border-ink text-xs font-mono font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5" /> {unreadCount}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrders();
              }}
              className="flex items-center justify-center gap-1.5 py-2 bg-white border-2 border-ink text-xs font-mono font-semibold"
            >
              <Package className="w-3.5 h-3.5" /> {activeOrdersCount}
            </button>
          </div>

          <div className="flex flex-col border-2 border-ink bg-white divide-y-2 divide-ink/10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  link.action();
                }}
                className="text-left px-4 py-3 text-sm font-bold hover:bg-lime transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-wider text-ink/60">
              Demo Role Switcher
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(['buyer', 'seller', 'admin'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleSwitch(r)}
                  className={`py-2 text-xs font-bold border-2 border-ink ${
                    user?.role === r
                      ? `${ROLE_META[r].bg} ${ROLE_META[r].text} shadow-nb-sm`
                      : 'bg-white text-ink'
                  }`}
                >
                  {ROLE_META[r].label}
                </button>
              ))}
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="flex-1 py-2 text-xs font-bold border-2 border-ink bg-white"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
                className="flex-1 py-2 text-xs font-bold border-2 border-ink bg-lime"
              >
                Join
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
