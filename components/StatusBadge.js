export default function StatusBadge({ status, minute }) {
  if (status === 'live') {
    return (
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>
        <span className="text-xs font-bold text-red-400 uppercase tracking-wider">
          Live {minute ? `${minute}'` : ''}
        </span>
      </div>
    );
  }

  if (status === 'upcoming') {
    return (
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Upcoming
      </span>
    );
  }

  if (status === 'finished') {
    return (
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Full Time
      </span>
    );
  }

  return null;
}
