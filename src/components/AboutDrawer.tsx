import { useEffect } from 'react';
import { BookOpen, ExternalLink, ShieldCheck, X } from 'lucide-react';
import {
  DOCTORAL_REFERENCE_LINKS,
  LITERATURE_LENSES,
  UI_COPY,
  t,
} from '../data/praxisContent';
import type { SessionLanguage } from '../types/praxis';

interface AboutDrawerProps {
  isOpen: boolean;
  language: SessionLanguage;
  onClose: () => void;
}

export function AboutDrawer({ isOpen, language, onClose }: AboutDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-[1px]"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-drawer-title"
        className="flex h-full w-full max-w-2xl flex-col bg-white shadow-xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpen className="h-5 w-5 shrink-0 text-sky-800" aria-hidden="true" />
            <h2
              id="about-drawer-title"
              className="truncate text-lg font-semibold text-slate-900"
            >
              {t(UI_COPY.about.title, language)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.about.close, language)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_COPY.about.close, language)}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-7">
            {UI_COPY.about.sections.map((section, idx) => {
              const eras = 'eras' in section ? section.eras : undefined;
              const closingLine =
                'closingLine' in section ? section.closingLine : undefined;
              return (
                <section
                  key={section.heading.en}
                  className={idx > 0 ? 'border-t border-slate-100 pt-6' : ''}
                >
                  <h3 className="text-base font-semibold text-slate-900">
                    {t(section.heading, language)}
                  </h3>
                  {eras ? (
                    <div className="mt-3 space-y-4">
                      {eras.map((era) => (
                        <div
                          key={era.label.en}
                          className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <p className="text-xs font-bold text-slate-900">
                            {t(era.label, language)}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {t(era.text, language)}
                          </p>
                        </div>
                      ))}
                      {closingLine && (
                        <p className="border-l-2 border-sky-700 pl-3.5 text-sm font-medium leading-relaxed text-slate-800">
                          {t(closingLine, language)}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {t(section.body, language)}
                    </p>
                  )}
                </section>
              );
            })}

            <section className="border-t border-slate-100 pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <h3 className="text-base font-semibold text-slate-900">
                  {language === 'af'
                    ? 'Voorgeskrewe Raamwerke & Doktorale Studie-Skakels'
                    : 'Prescribed Frameworks & Doctoral Reference Links'}
                </h3>
              </div>
              <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/50">
                {LITERATURE_LENSES.map((item) => (
                  <div key={item.scholarOrFramework} className="p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {item.scholarOrFramework}
                      </span>
                      <span className="text-xs font-medium text-sky-900">
                        {t(item.domain, language)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {t(item.coreContribution, language)}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                      {item.verifiedStudyKeywords}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 rounded-xl border border-sky-200 bg-sky-50/40 p-4">
                <p className="text-xs font-semibold text-slate-900">
                  {language === 'af'
                    ? 'Geverifieerde Akademiese Verwysingsskakels'
                    : 'Verified Academic Study & Search Links'}
                </p>
                <ul className="space-y-1.5">
                  {DOCTORAL_REFERENCE_LINKS.map((ref) => (
                    <li key={ref.id} className="text-xs">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-sky-900 underline underline-offset-4 hover:text-sky-700"
                      >
                        <span>
                          {ref.scholarOrFramework} · {t(ref.workOrFocus, language)}
                        </span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <p className="border-t border-slate-100 pt-6">
              <span className="block border-l-2 border-sky-700 pl-3.5 text-sm italic leading-relaxed text-slate-800">
                {t(UI_COPY.about.closingLine, language)}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <span className="text-xs text-slate-500">
            {language === 'af'
              ? 'Onderlinge sorg · Priesterskap van alle gelowiges'
              : 'Mutual care · Priesthood of all believers'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            {t(UI_COPY.about.close, language)}
          </button>
        </div>
      </div>
    </div>
  );
}
