import SponsoredCard from './ads/SponsoredCard';

// TODO: Replace with backend-driven sponsor data from CMS or API

export default function SponsoredSection({ sponsors }) {
  if (!sponsors?.length) return null;

  return (
    <section className="mt-12">
      <div className="flex items-center gap-3 mb-5">
        <div>
          <h2 className="text-white font-black text-xl tracking-tight">
            Sponsored Apps & Partners
          </h2>
          <p className="text-gray-500 text-sm mt-0.5">
            Official partners and featured apps for football fans
          </p>
        </div>
        <div className="ml-auto shrink-0">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 border border-dark-500 rounded px-2 py-1">
            Sponsored
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {sponsors.map((sponsor) => (
          <SponsoredCard key={sponsor.id} sponsor={sponsor} />
        ))}
      </div>
    </section>
  );
}
