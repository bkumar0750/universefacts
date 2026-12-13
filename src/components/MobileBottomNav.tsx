import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Home, Menu, Rocket, Search } from 'lucide-react';

interface MobileBottomNavProps {
  onOpenSearch: () => void;
  onOpenMore: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onOpenSearch, onOpenMore }) => {
  const location = useLocation();

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#050914]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 pt-1.5 pb-safe shadow-[0_-8px_24px_rgba(2,6,23,0.12)]"
    >
      <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-medium transition-colors ${
            location.pathname === '/'
              ? 'text-sky-600 dark:text-sky-400 font-semibold'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Home className="w-4 h-4 mb-0.5" strokeWidth={1.75} />
          <span>Home</span>
        </Link>

        <Link
          to="/solar-system"
          className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-medium transition-colors ${
            location.pathname === '/solar-system' || location.pathname === '/facts'
              ? 'text-sky-600 dark:text-sky-400 font-semibold'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Compass className="w-4 h-4 mb-0.5" strokeWidth={1.75} />
          <span>Explore</span>
        </Link>

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold text-sky-700 dark:text-sky-300"
          aria-label="Search UniverseFacts"
        >
          <Search className="w-4 h-4 mb-0.5" strokeWidth={2} />
          <span>Search</span>
        </button>

        <Link
          to="/missions"
          className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-medium transition-colors ${
            location.pathname.startsWith('/missions')
              ? 'text-sky-600 dark:text-sky-400 font-semibold'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Rocket className="w-4 h-4 mb-0.5" strokeWidth={1.75} />
          <span>Missions</span>
        </Link>

        <button
          type="button"
          onClick={onOpenMore}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-medium text-slate-600 dark:text-slate-400"
          aria-label="Open full navigation menu"
        >
          <Menu className="w-4 h-4 mb-0.5" strokeWidth={1.75} />
          <span>More</span>
        </button>
      </div>
    </nav>
  );
};
