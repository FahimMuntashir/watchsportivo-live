'use client';

import { useState } from 'react';

// TODO: Replace placeholder with actual stream embed (HLS.js, Video.js, or iframe embed)
export default function VideoPlayer({ match }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative w-full aspect-video bg-dark-900 rounded-xl overflow-hidden border border-dark-500 group">
      {!playing ? (
        // Thumbnail / play state
        <div
          className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-br from-dark-800 to-dark-900"
          onClick={() => setPlaying(true)}
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-64 h-64 bg-brand-primary rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-accent rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative flex flex-col items-center gap-4">
            {/* Play button */}
            <button className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center shadow-lg shadow-brand-primary/30 hover:scale-110 transition-transform duration-200 group-hover:shadow-brand-primary/50">
              <svg className="w-7 h-7 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>

            <div className="text-center">
              <p className="text-white font-bold text-lg">
                {match.homeTeam.flag} {match.homeTeam.name} vs {match.awayTeam.name} {match.awayTeam.flag}
              </p>
              <p className="text-gray-400 text-sm mt-1">{match.competition}</p>
              {match.status === 'live' && (
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                  </span>
                  <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Live Now</span>
                </div>
              )}
            </div>
          </div>

          <p className="absolute bottom-4 text-gray-600 text-xs">Click to watch stream</p>
        </div>
      ) : (
        // TODO: Replace this placeholder iframe with actual stream source
        <iframe
          className="absolute inset-0 w-full h-full"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
          title="Live Stream"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}
