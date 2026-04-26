import { matches, sponsors, ads } from '../lib/mockData';
import MatchList from '../components/MatchList';
import AdBanner from '../components/ads/AdBanner';
import SponsoredSection from '../components/SponsoredSection';

export default function HomePage() {
  const liveMatches = matches.filter((m) => m.status === 'live');
  const upcomingMatches = matches.filter((m) => m.status === 'upcoming');

  // TODO: Replace with Google Ads / Ad network for banner ads
  const topBannerAd = ads.find((a) => a.type === 'banner' && a.id === 'ad1');
  const midBannerAd = ads.find((a) => a.type === 'banner' && a.id === 'ad4');

  // In-feed ads (card type) injected into match lists
  const infeedAds = ads.filter((a) => a.type === 'card');

  return (
    <div className="py-6 space-y-10 animate-fade-in">

      {/* ── Top Banner Ad ─────────────────────────────── */}
      {/* TODO: Replace with Google Ads leaderboard (728x90) or responsive banner */}
      <AdBanner ad={topBannerAd} />

      {/* ── Live Matches ──────────────────────────────── */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
            </span>
            <h2 className="text-white font-black text-xl tracking-tight">Live Now</h2>
          </div>
          <span className="bg-red-500/15 text-red-400 text-xs font-bold px-2 py-0.5 rounded-full border border-red-500/20">
            {liveMatches.length} matches
          </span>
        </div>

        {liveMatches.length > 0 ? (
          <MatchList matches={liveMatches} ads={infeedAds.slice(0, 2)} />
        ) : (
          <div className="bg-dark-700 border border-dark-500 rounded-xl p-8 text-center">
            <p className="text-gray-500 text-sm">No live matches right now. Check upcoming matches below.</p>
          </div>
        )}
      </section>

      {/* ── Mid-page Banner Ad ────────────────────────── */}
      {/* TODO: Replace with Google Ads responsive banner */}
      <AdBanner ad={midBannerAd} />

      {/* ── Upcoming Matches ──────────────────────────── */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-white font-black text-xl tracking-tight">Upcoming Matches</h2>
          <span className="bg-dark-600 text-gray-400 text-xs font-bold px-2 py-0.5 rounded-full border border-dark-500">
            {upcomingMatches.length} scheduled
          </span>
        </div>

        {upcomingMatches.length > 0 ? (
          <MatchList matches={upcomingMatches} ads={infeedAds.slice(2)} />
        ) : (
          <div className="bg-dark-700 border border-dark-500 rounded-xl p-8 text-center">
            <p className="text-gray-500 text-sm">No upcoming matches scheduled.</p>
          </div>
        )}
      </section>

      {/* ── Sponsored Apps & Partners ─────────────────── */}
      {/* TODO: Replace with backend-driven sponsor data from CMS */}
      <SponsoredSection sponsors={sponsors} />

    </div>
  );
}
