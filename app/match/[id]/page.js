import { notFound } from 'next/navigation';
import Link from 'next/link';
import { matches, ads } from '../../../lib/mockData';
import VideoPlayer from '../../../components/VideoPlayer';
import StatusBadge from '../../../components/StatusBadge';
import AdBanner from '../../../components/ads/AdBanner';
import StickyAd from '../../../components/ads/StickyAd';

export async function generateStaticParams() {
  return matches.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }) {
  const match = matches.find((m) => m.id === params.id);
  if (!match) return { title: 'Match Not Found' };
  return {
    title: `${match.homeTeam.name} vs ${match.awayTeam.name} — WorldCup Live`,
    description: `Watch ${match.homeTeam.name} vs ${match.awayTeam.name} live stream. ${match.competition}.`,
  };
}

export default function MatchPage({ params }) {
  const match = matches.find((m) => m.id === params.id);
  if (!match) notFound();

  // TODO: Replace with Google Ads mid-page banner
  const midAd = ads.find((a) => a.type === 'banner' && a.id === 'ad4');
  const stickyAd = ads.find((a) => a.type === 'sticky');

  const stats = match.stats;
  const statRows = stats
    ? [
        { label: 'Possession', home: `${stats.possession[0]}%`, away: `${stats.possession[1]}%`, homeVal: stats.possession[0], awayVal: stats.possession[1] },
        { label: 'Shots', home: stats.shots[0], away: stats.shots[1], homeVal: stats.shots[0], awayVal: stats.shots[1] },
        { label: 'Shots on Target', home: stats.shotsOnTarget[0], away: stats.shotsOnTarget[1], homeVal: stats.shotsOnTarget[0], awayVal: stats.shotsOnTarget[1] },
        { label: 'Corners', home: stats.corners[0], away: stats.corners[1], homeVal: stats.corners[0], awayVal: stats.corners[1] },
        { label: 'Fouls', home: stats.fouls[0], away: stats.fouls[1], homeVal: stats.fouls[0], awayVal: stats.fouls[1] },
        { label: 'Yellow Cards', home: stats.yellowCards[0], away: stats.yellowCards[1], homeVal: stats.yellowCards[0], awayVal: stats.yellowCards[1] },
      ]
    : [];

  return (
    <div className="py-6 space-y-6 animate-fade-in">

      {/* ── Back nav ────────────────────────────────── */}
      <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm transition-colors group">
        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to all matches
      </Link>

      {/* ── Match Header ────────────────────────────── */}
      <div className="bg-dark-700 border border-dark-500 rounded-xl p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <StatusBadge status={match.status} minute={match.minute} />
          <span className="text-xs text-gray-500">{match.competition}</span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 flex flex-col items-center gap-2">
            <span className="text-5xl sm:text-6xl">{match.homeTeam.flag}</span>
            <span className="text-white font-bold text-base sm:text-lg text-center">
              {match.homeTeam.name}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1 shrink-0">
            {match.status !== 'upcoming' ? (
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl font-black text-white tabular-nums">
                  {match.homeTeam.score}
                </span>
                <span className="text-gray-500 text-2xl font-light">–</span>
                <span className="text-4xl sm:text-5xl font-black text-white tabular-nums">
                  {match.awayTeam.score}
                </span>
              </div>
            ) : (
              <div className="text-center">
                <span className="text-3xl font-black text-brand-primary">{match.time}</span>
                <p className="text-gray-500 text-sm mt-1">{match.date}</p>
              </div>
            )}
          </div>

          <div className="flex-1 flex flex-col items-center gap-2">
            <span className="text-5xl sm:text-6xl">{match.awayTeam.flag}</span>
            <span className="text-white font-bold text-base sm:text-lg text-center">
              {match.awayTeam.name}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-4">
          <svg className="w-3.5 h-3.5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          <span className="text-sm text-gray-500">{match.venue}</span>
        </div>
      </div>

      {/* ── Video Player ────────────────────────────── */}
      <div>
        <h2 className="text-white font-bold text-lg mb-3">Live Stream</h2>
        <VideoPlayer match={match} />

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button className="flex-1 bg-brand-primary hover:bg-brand-secondary text-black font-bold py-3 rounded-xl transition-all duration-200 hover:scale-[1.01] hover:shadow-lg hover:shadow-brand-primary/20 flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Live
          </button>
          <button className="flex-1 bg-dark-600 hover:bg-dark-500 border border-dark-400 text-white font-bold py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share Match
          </button>
        </div>
      </div>

      {/* ── Mid-page Ad Banner ──────────────────────── */}
      {/* TODO: Replace with Google Ads mid-content banner */}
      <AdBanner ad={midAd} />

      {/* ── Match Stats ─────────────────────────────── */}
      {stats && (
        <section>
          <h2 className="text-white font-bold text-lg mb-4">Match Statistics</h2>
          <div className="bg-dark-700 border border-dark-500 rounded-xl p-5 space-y-4">
            {statRows.map((row) => {
              const total = row.homeVal + row.awayVal || 1;
              const homeWidth = Math.round((row.homeVal / total) * 100);
              return (
                <div key={row.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-white font-bold text-sm tabular-nums">{row.home}</span>
                    <span className="text-gray-500 text-xs">{row.label}</span>
                    <span className="text-white font-bold text-sm tabular-nums">{row.away}</span>
                  </div>
                  <div className="flex h-1.5 rounded-full overflow-hidden bg-dark-500 gap-0.5">
                    <div
                      className="bg-brand-primary rounded-full transition-all duration-700"
                      style={{ width: `${homeWidth}%` }}
                    />
                    <div
                      className="bg-blue-500 rounded-full transition-all duration-700"
                      style={{ width: `${100 - homeWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Sticky Mobile Ad ────────────────────────── */}
      {/* TODO: Replace with Google Ads mobile sticky banner (320x50) */}
      <StickyAd ad={stickyAd} />

    </div>
  );
}
