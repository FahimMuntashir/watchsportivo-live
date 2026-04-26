'use client';

// TODO: Replace with backend-driven sponsor data (CMS / API)

export default function SponsoredCard({ sponsor }) {
  if (!sponsor) return null;

  return (
    <div className="
      relative flex flex-col justify-between
      bg-dark-700 hover:bg-dark-600
      border border-dark-500 hover:border-dark-400
      rounded-xl p-5
      transition-all duration-200 hover:scale-[1.02] hover:shadow-xl
      group animate-fade-in
    ">
      {sponsor.badge && (
        <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-brand-primary/20 text-brand-primary border border-brand-primary/30 rounded px-1.5 py-0.5">
          {sponsor.badge}
        </span>
      )}

      <div>
        <div className="text-3xl mb-3">{sponsor.logo}</div>
        <h3 className="text-white font-bold text-base mb-1 group-hover:text-brand-primary transition-colors">
          {sponsor.name}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          {sponsor.description}
        </p>
      </div>

      <a
        href={sponsor.buttonLink || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="
          mt-4 inline-block text-center text-xs font-bold
          bg-dark-500 hover:bg-brand-primary
          text-gray-300 hover:text-black
          border border-dark-400 hover:border-brand-primary
          px-4 py-2 rounded-lg
          transition-all duration-200
        "
      >
        {sponsor.buttonText}
      </a>
    </div>
  );
}
