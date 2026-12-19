import React, { useEffect, useState } from 'react';
import { Shield, Sparkles, User, X } from 'lucide-react';
import { CAMPUSES } from '../data/seed';
import { useSideQuestStore } from '../store/useSideQuestStore';
import { UserRole } from '../types';

interface AuthModalProps {
  open: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onAuthenticated: (role: UserRole) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  initialMode,
  onClose,
  onAuthenticated,
}) => {
  const { switchDemoRole, loginOrSignup } = useSideQuestStore();
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [role, setRole] = useState<UserRole>('buyer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [campus, setCampus] = useState(CAMPUSES[0]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setError('');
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
  }, [open, initialMode, onClose]);

  if (!open) return null;

  const handleDemo = (target: UserRole) => {
    switchDemoRole(target);
    onAuthenticated(target);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Add your name so creators know who they are working with.');
      return;
    }
    if (password.length < 4) {
      setError('Use at least 4 characters for the demo password.');
      return;
    }
    loginOrSignup({
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
      role,
      campus,
    });
    onAuthenticated(role);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[85] bg-ink/70 flex items-center justify-center p-4 overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-paper border-2 border-ink shadow-nb-lg w-full max-w-lg my-auto overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b-2 border-ink">
          <h2 id="auth-modal-title" className="font-display font-bold text-xl">
            {mode === 'signup' ? 'Join SideQuest' : 'Welcome back'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="w-8 h-8 border-2 border-ink bg-paper hover:bg-ink hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* 1-Click Demo Role Switcher */}
          <div className="p-3.5 bg-white border-2 border-ink space-y-2.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/60">
              Instant Demo Access (No typing required)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemo('buyer')}
                className="nb-btn-sm bg-lime text-ink py-2 px-2.5 text-xs"
              >
                <User className="w-3.5 h-3.5" /> Demo Buyer
              </button>
              <button
                type="button"
                onClick={() => handleDemo('seller')}
                className="nb-btn-sm bg-purple text-white py-2 px-2.5 text-xs"
              >
                <Sparkles className="w-3.5 h-3.5" /> Demo Seller
              </button>
              <button
                type="button"
                onClick={() => handleDemo('admin')}
                className="nb-btn-sm bg-cobalt text-white py-2 px-2.5 text-xs"
              >
                <Shield className="w-3.5 h-3.5" /> Demo Admin
              </button>
            </div>
          </div>

          {/* Mode tabs */}
          <div className="grid grid-cols-2 border-2 border-ink bg-white">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 text-xs font-bold border-r-2 border-ink ${
                mode === 'login' ? 'bg-ink text-white' : 'hover:bg-paper'
              }`}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2 text-xs font-bold ${
                mode === 'signup' ? 'bg-ink text-white' : 'hover:bg-paper'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('buyer')}
                    className={`py-2 text-xs font-bold border-2 border-ink ${
                      role === 'buyer' ? 'bg-lime text-ink' : 'bg-white'
                    }`}
                  >
                    I&apos;m hiring (Buyer)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('seller')}
                    className={`py-2 text-xs font-bold border-2 border-ink ${
                      role === 'seller' ? 'bg-purple text-white' : 'bg-white'
                    }`}
                  >
                    I&apos;m shipping (Student)
                  </button>
                </div>

                <div>
                  <label htmlFor="auth-name" className="block text-xs font-bold mb-1">
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="nb-input text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="auth-campus" className="block text-xs font-bold mb-1">
                    Campus / City
                  </label>
                  <select
                    id="auth-campus"
                    value={campus}
                    onChange={(e) => setCampus(e.target.value)}
                    className="nb-input text-sm"
                  >
                    {CAMPUSES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-bold mb-1">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@campus.edu"
                className="nb-input text-sm"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-bold mb-1">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="nb-input text-sm"
              />
            </div>

            {error && (
              <p className="text-xs font-bold text-orange bg-white border-2 border-orange px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="nb-btn w-full bg-ink text-white py-2.5 text-sm"
            >
              {mode === 'signup' ? 'Join SideQuest' : 'Log in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
