import React from 'react';
import { X } from 'lucide-react';
import { ToastItem } from '../types';

const ACCENT_BG: Record<NonNullable<ToastItem['accent']>, string> = {
  lime: 'bg-lime',
  purple: 'bg-purple',
  orange: 'bg-orange',
  cobalt: 'bg-cobalt',
};

export const ToastStack: React.FC<{
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-[95] flex flex-col gap-2.5 max-w-sm ml-auto pointer-events-none"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="toast-in pointer-events-auto flex items-stretch bg-white border-2 border-ink shadow-nb"
        >
          <div className={`w-2.5 shrink-0 border-r-2 border-ink ${ACCENT_BG[toast.accent ?? 'lime']}`} />
          <p className="flex-1 px-3.5 py-2.5 text-sm font-semibold text-ink leading-snug">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="px-2.5 flex items-center text-ink/60 hover:text-ink hover:bg-paper border-l-2 border-ink/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
