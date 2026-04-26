'use client';

// TODO: Replace with Google Ads / Ad network (in-feed native ad format)
// TODO: Replace with backend-driven ads for contextual targeting

export default function AdCard({ ad }) {
  if (!ad) return null;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-end mb-1 px-1">
        <span className="text-[10px] text-dark-400 border border-dark-500 rounded px-1 py-0.5">
          {ad.badge || 'AD'}
        </span>
      </div>

      <a
        href={ad.link || '#'}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className={`
          flex flex-col justify-between
          bg-gradient-to-br ${ad.bgGradient}
          border border-dark-500
          rounded-xl p-4 h-full min-h-[120px]
          transition-all duration-200 hover:scale-[1.02] hover:shadow-xl
          group cursor-pointer
        `}
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color: ad.accentColor }}>
            Sponsored
          </p>
          <p className="text-white font-bold text-sm leading-snug">
            {ad.title}
          </p>
          {ad.subtitle && (
            <p className="text-gray-400 text-xs mt-1">{ad.subtitle}</p>
          )}
        </div>

        <div className="mt-3">
          <span
            className="inline-block text-xs font-bold px-3 py-1.5 rounded-lg transition-all duration-200 group-hover:brightness-110"
            style={{ backgroundColor: ad.accentColor, color: '#000' }}
          >
            {ad.cta}
          </span>
        </div>
      </a>
    </div>
  );
}
