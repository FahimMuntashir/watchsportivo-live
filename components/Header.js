'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Live', href: '/?filter=live' },
  { label: 'Upcoming', href: '/?filter=upcoming' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-dark-900/95 backdrop-blur-sm border-b border-dark-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-black font-black text-sm shadow-lg shadow-brand-primary/30 group-hover:shadow-brand-primary/50 transition-shadow">
              ⚽
            </div>
            <span className="font-black text-white text-base sm:text-lg tracking-tight">
              WorldCup<span className="text-brand-primary">Live</span>
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150
                    ${isActive
                      ? 'bg-brand-primary/15 text-brand-primary'
                      : 'text-gray-400 hover:text-white hover:bg-dark-600'
                    }
                    ${item.label === 'Live' ? 'flex items-center gap-1.5' : ''}
                  `}
                >
                  {item.label === 'Live' && (
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
                    </span>
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
