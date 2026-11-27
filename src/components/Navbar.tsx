import React from 'react';
import { AppSection } from '../types/game';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onStartPlay: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onStartPlay,
}) => {
  const navItems: { id: AppSection; label: string }[] = [
    { id: 'home', label: 'Beranda' },
    { id: 'play', label: 'Mainkan' },
    { id: 'explore', label: 'Eksplorasi' },
    { id: 'profile', label: 'Profil Kakak' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#F4F7F4]/95 backdrop-blur-sm border-b border-[#DCE5DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight text-[#1E3228] whitespace-nowrap shrink-0 hover:text-[#0F766E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] rounded-md"
        >
          Langkah Ceria ke Warung
        </button>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#476054]"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] ${
                  isActive
                    ? 'text-[#0F766E] border-[#0F766E] font-semibold'
                    : 'text-[#476054] border-transparent hover:text-[#1E3228] hover:border-[#B6C9BC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartPlay}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            Mulai Bermain
          </button>
        </div>
      </div>

      {/* Mobile compact secondary navigation row */}
      <nav
        aria-label="Navigasi cepat"
        className="flex md:hidden items-center justify-around border-t border-[#DCE5DC] bg-[#FFFFFF] px-2 py-1.5"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#E6F4EE] text-[#0F766E] font-semibold'
                  : 'text-[#476054] hover:text-[#1E3228]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
