import React from 'react';
import {
  Home,
  Coins,
  LayoutGrid,
  Heart,
  History,
  Settings,
} from 'lucide-react';
import {PageRoute} from '../types';

interface NavigationProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  favoritesCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentRoute,
  onNavigate,
  favoritesCount,
}) => {
  const desktopLinks: {route: PageRoute; label: string}[] = [
    {route: 'home', label: 'Beranda'},
    {route: 'categories', label: 'Kategori'},
    {route: 'favorites', label: 'Favorit'},
    {route: 'history', label: 'Riwayat'},
    {route: 'settings', label: 'Pengaturan'},
  ];

  const mobileTabs: {
    route: PageRoute;
    label: string;
    icon: React.FC<{className?: string}>;
  }[] = [
    {route: 'home', label: 'Beranda', icon: Home},
    {route: 'flip-and-talk', label: 'Flip & Talk', icon: Coins},
    {route: 'categories', label: 'Kategori', icon: LayoutGrid},
    {route: 'favorites', label: 'Favorit', icon: Heart},
    {route: 'history', label: 'Riwayat', icon: History},
    {route: 'settings', label: 'Atur', icon: Settings},
  ];

  const isActive = (r: PageRoute) =>
    currentRoute === r ||
    (r === 'categories' && currentRoute === 'category-detail') ||
    (r === 'flip-and-talk' && currentRoute === 'player-setup');

  return (
    <>
      {/* DESKTOP TOP BAR (3-Zone Contract: Brand — 5 links — 1 CTA) */}
      <header className="hidden md:block sticky top-0 z-40 bg-white border-b-[3px] border-ink">
        <div className="max-w-6xl mx-auto px-6 h-[68px] flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-2xl font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer hover:text-upurple transition-colors"
          >
            BETWEEN US
          </button>

          <nav
            className="flex items-center gap-6 text-sm font-extrabold text-ink/80"
            aria-label="Navigasi utama"
          >
            {desktopLinks.map((item) => {
              const active = isActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-[3px] transition-colors cursor-pointer ${
                    active
                      ? 'text-ink border-upurple'
                      : 'border-transparent hover:text-ink hover:border-eyellow'
                  }`}
                >
                  {item.label}
                  {item.route === 'favorites' && favoritesCount > 0
                    ? ` (${favoritesCount})`
                    : ''}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('flip-and-talk')}
              className="game-btn px-4 py-2 rounded-xl bg-eyellow text-ink font-display font-extrabold text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Flip &amp; Talk
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE COMPACT TOP BAR */}
      <header className="md:hidden sticky top-0 z-30 bg-white border-b-[2.5px] border-ink">
        <div className="px-4 h-12 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-lg font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            BETWEEN US
          </button>
          <span className="font-hand text-base font-bold text-upurple whitespace-nowrap">
            A little game for two
          </span>
        </div>
      </header>

      {/* MOBILE BOTTOM THUMB NAVIGATION */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t-[3px] border-ink pb-safe"
        aria-label="Navigasi bawah"
      >
        <div className="grid grid-cols-6 items-center h-16 px-1">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab.route);
            return (
              <button
                key={tab.route}
                type="button"
                onClick={() => onNavigate(tab.route)}
                className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors cursor-pointer px-0.5 ${
                  active ? 'text-ink font-extrabold' : 'text-ink/60 hover:text-ink'
                }`}
              >
                <div
                  className={`p-1.5 rounded-lg transition-colors ${
                    active
                      ? 'bg-eyellow border-2 border-ink shadow-[2px_2px_0_#171717]'
                      : ''
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] leading-none mt-1 truncate max-w-full">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
