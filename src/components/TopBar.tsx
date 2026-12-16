import { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import { UI_COPY, t } from '../data/praxisContent';
import type { SessionLanguage, WorkspaceStage } from '../types/praxis';

interface TopBarProps {
  language: SessionLanguage;
  activeStage: WorkspaceStage;
  onNavigateStage: (stage: WorkspaceStage) => void;
  onOpenAbout: () => void;
}

export function TopBar({
  language,
  activeStage,
  onNavigateStage,
  onOpenAbout,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: WorkspaceStage; label: string }> = [
    { id: 'track', label: t(UI_COPY.nav.track, language) },
    { id: 'topic', label: t(UI_COPY.nav.topic, language) },
    { id: 'simulator', label: t(UI_COPY.nav.simulator, language) },
  ];

  const handleSelectStage = (stage: WorkspaceStage) => {
    setMobileMenuOpen(false);
    onNavigateStage(stage);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-element Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelectStage('track')}
          className="font-editorial text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
        >
          {UI_COPY.brandTitle}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={language === 'af' ? 'Primêre navigasie' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isCurrent = activeStage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => handleSelectStage(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 ${
                  isCurrent
                    ? 'text-sky-900 underline underline-offset-8 decoration-2 decoration-sky-800'
                    : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-4'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={language === 'af' ? 'Kies skerm' : 'Navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAbout}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_COPY.nav.about, language)}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={language === 'af' ? 'Mobiele navigasie' : 'Mobile navigation'}
          className="border-t border-slate-200 bg-white px-6 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isCurrent = activeStage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => handleSelectStage(item.id)}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-sky-50 text-sky-900 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
