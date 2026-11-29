import React from 'react';
import { MISSION_PARTS, PartNumber, SectionId } from '../data/stemContent';

interface TopNavProps {
  activeSection: SectionId;
  completedParts: PartNumber[];
  onNavigate: (section: SectionId) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  completedParts,
  onNavigate,
}) => {
  const nextIncompletePart = MISSION_PARTS.find(
    (part) => !completedParts.includes(part.number)
  );

  const primaryActionLabel = nextIncompletePart
    ? completedParts.length === 0
      ? 'Mulai Misi'
      : `Lanjut Bagian ${nextIncompletePart.number}`
    : 'Lihat Ringkasan';

  const handlePrimaryAction = () => {
    if (nextIncompletePart) {
      onNavigate(nextIncompletePart.id);
    } else {
      onNavigate('home');
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-md"
        >
          Misi Air Jernih
        </button>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav
          aria-label="Navigasi bagian pembelajaran"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              activeSection === 'home'
                ? 'border-sky-600 text-slate-900 font-semibold'
                : 'border-transparent hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            Beranda
          </button>
          {MISSION_PARTS.map((part) => {
            const isActive = activeSection === part.id;
            const isDone = completedParts.includes(part.number);
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => onNavigate(part.id)}
                className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-slate-900 font-semibold'
                    : isDone
                    ? 'border-transparent text-emerald-700 hover:border-emerald-300 hover:text-emerald-800'
                    : 'border-transparent hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {part.shortTitle}
                {isDone ? ' ✓' : ''}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="rounded-lg bg-sky-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            {primaryActionLabel}
          </button>
        </div>
      </div>

      {/* Mobile compact section bar (only visible below md) */}
      <nav
        aria-label="Navigasi cepat seluler"
        className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium text-slate-600"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`whitespace-nowrap shrink-0 py-1 ${
            activeSection === 'home' ? 'text-sky-700 font-semibold' : ''
          }`}
        >
          Beranda
        </button>
        {MISSION_PARTS.map((part) => {
          const isActive = activeSection === part.id;
          const isDone = completedParts.includes(part.number);
          return (
            <button
              key={part.id}
              type="button"
              onClick={() => onNavigate(part.id)}
              className={`whitespace-nowrap shrink-0 py-1 ${
                isActive
                  ? 'text-sky-700 font-semibold'
                  : isDone
                  ? 'text-emerald-700'
                  : ''
              }`}
            >
              {part.shortTitle}
              {isDone ? ' ✓' : ''}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
