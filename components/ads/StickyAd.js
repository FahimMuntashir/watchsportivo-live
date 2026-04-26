'use client';

import { useState } from 'react';

// TODO: Replace with Google Ads mobile sticky banner (320x50 or 320x100)
// TODO: Replace with backend-driven ads

export default function StickyAd({ ad }) {
  const [dismissed, setDismissed] = useState(false);

  if (!ad || dismissed) return null;

  return (
    // Visible only on mobile (md:hidden)
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 animate-fade-in">
      <div className={`bg-gradient-to-r ${ad.bgGradient} border-t border-dark-500 shadow-2xl`}>
        <div className="flex items-center justify-between px-4 py-3 gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm truncate">{ad.title}</p>
            {ad.subtitle && (
              <p className="text-gray-300 text-xs">{ad.subtitle}</p>
            )}
          </div>

          <a
            href={ad.link || '#'}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="shrink-0 text-xs font-bold px-3 py-2 rounded-lg"
            style={{ backgroundColor: ad.accentColor, color: '#000' }}
          >
            {ad.cta}
          </a>

          <button
            onClick={() => setDismissed(true)}
            className="shrink-0 text-gray-400 hover:text-white p-1 rounded transition-colors"
            aria-label="Close ad"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="text-center pb-1">
          <span className="text-[9px] text-gray-500 uppercase tracking-widest">Advertisement</span>
        </div>
      </div>
    </div>
  );
}
