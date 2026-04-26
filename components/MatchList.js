import MatchCard from './MatchCard';
import AdCard from './ads/AdCard';

// Injects an ad card every 3 match cards
// TODO: Replace ad injection with backend-driven ad slots
export default function MatchList({ matches, ads = [] }) {
  if (!matches?.length) {
    return (
      <p className="text-gray-500 text-sm py-8 text-center">No matches available.</p>
    );
  }

  const items = [];
  let adIndex = 0;

  matches.forEach((match, i) => {
    items.push(<MatchCard key={match.id} match={match} />);

    // Insert an in-feed ad after every 3rd match
    if ((i + 1) % 3 === 0 && adIndex < ads.length) {
      items.push(
        <AdCard key={`ad-infeed-${adIndex}`} ad={ads[adIndex]} />
      );
      adIndex++;
    }
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items}
    </div>
  );
}
