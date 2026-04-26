import './globals.css';
import Header from '../components/Header';

export const metadata = {
  title: 'WorldCup Live — Watch Football Live Streaming',
  description: 'Watch FIFA World Cup 2026 live streams, scores, and match highlights. Free HD football streaming.',
  keywords: 'world cup live, football streaming, FIFA 2026, live scores, match stream',
  openGraph: {
    title: 'WorldCup Live',
    description: 'Watch FIFA World Cup 2026 live streams and scores',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-dark-900">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
          {children}
        </main>

        <footer className="border-t border-dark-600 mt-16 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-lg">⚽</span>
                <span className="font-black text-white text-sm">
                  WorldCup<span className="text-brand-primary">Live</span>
                </span>
              </div>
              <p className="text-gray-600 text-xs text-center">
                © 2026 WorldCupLive. For entertainment purposes. All rights to respective broadcasters.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Privacy</a>
                <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Terms</a>
                <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
