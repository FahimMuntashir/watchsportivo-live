'use client';

// TODO: Replace with Google Ads / Ad network (e.g. Google Ad Manager, AdSense)
// TODO: Replace with backend-driven ads for user targeting

export default function AdBanner({ ad }) {
  if (!ad) return null;

  return (
    <div className="w-full my-4 animate-fade-in">
      {/* Ad disclosure */}
      <div className="flex items-center justify-between mb-1 px-1">
        <span className="text-[10px] text-dark-400 uppercase tracking-widest font-medium">
          Advertisement
        </span>
        <span className="text-[10px] text-dark-400 border border-dark-500 rounded px-1 py-0.5">
          {ad.badge || 'AD'}
        </span>
      </div>

      <a
        href={ad.link || '#'}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className={`
          flex items-center justify-between gap-4 w-full
          bg-gradient-to-r ${ad.bgGradient}
          border border-dark-500 hover:border-opacity-60
          rounded-xl px-5 py-4
          transition-all duration-200 hover:scale-[1.005] hover:shadow-lg
          group
        `}
        style={{ '--accent': ad.accentColor }}
      >
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest mb-0.5" style={{ color: ad.accentColor }}>
            {ad.subtitle}
          </p>
          <p className="text-white font-bold text-sm sm:text-base leading-snug truncate">
            {ad.title}
          </p>
        </div>

        <div
          className="shrink-0 text-xs font-bold px-4 py-2 rounded-lg transition-all duration-200 group-hover:brightness-110"
          style={{ backgroundColor: ad.accentColor, color: '#000' }}
        >
          {ad.cta}
        </div>
      </a>
    </div>
  );
}
