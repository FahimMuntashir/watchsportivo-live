import Link from 'next/link';
import StatusBadge from './StatusBadge';

export default function MatchCard({ match }) {
  const isLive = match.status === 'live';

  return (
    <Link href={`/match/${match.id}`} className="block group">
      <div className={`
        relative bg-dark-700 hover:bg-dark-600
        border transition-all duration-200
        ${isLive ? 'border-red-500/30 hover:border-red-500/60' : 'border-dark-500 hover:border-dark-400'}
        rounded-xl p-4 cursor-pointer
        hover:scale-[1.01] hover:shadow-xl animate-fade-in
      `}>
        {isLive && (
          <div className="absolute inset-0 rounded-xl bg-red-500/5 pointer-events-none" />
        )}

        {/* Top row */}
        <div className="flex items-center justify-between mb-3">
          <StatusBadge status={match.status} minute={match.minute} />
          <span className="text-[11px] text-gray-500 truncate max-w-[160px]">{match.competition}</span>
        </div>

        {/* Teams & Score */}
        <div className="flex items-center justify-between gap-2">
          {/* Home team */}
          <div className="flex-1 flex flex-col items-start gap-1 min-w-0">
            <span className="text-2xl leading-none">{match.homeTeam.flag}</span>
            <span className="text-sm font-semibold text-white truncate w-full">
              {match.homeTeam.name}
            </span>
          </div>

          {/* Score / Time */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            {isLive || match.status === 'finished' ? (
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-white tabular-nums">
                  {match.homeTeam.score}
                </span>
                <span className="text-gray-500 text-lg font-light">–</span>
                <span className="text-2xl font-black text-white tabular-nums">
                  {match.awayTeam.score}
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold text-brand-primary">{match.time}</span>
                <span className="text-[11px] text-gray-500">{match.date}</span>
              </div>
            )}
          </div>

          {/* Away team */}
          <div className="flex-1 flex flex-col items-end gap-1 min-w-0">
            <span className="text-2xl leading-none">{match.awayTeam.flag}</span>
            <span className="text-sm font-semibold text-white truncate w-full text-right">
              {match.awayTeam.name}
            </span>
          </div>
        </div>

        {/* Venue */}
        <div className="mt-3 flex items-center gap-1">
          <svg className="w-3 h-3 text-gray-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          <span className="text-[11px] text-gray-500 truncate">{match.venue}</span>
        </div>

        {/* Watch arrow indicator */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <svg className="w-4 h-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
