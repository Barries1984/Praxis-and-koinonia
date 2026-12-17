import { useState } from 'react';
import { AlertCircle, ArrowRight, Globe, Loader2, ShieldCheck } from 'lucide-react';
import type { SessionLanguage } from '../types/praxis';

interface AuthScreenProps {
  onSignIn: () => Promise<void>;
  error: string | null;
}

export function AuthScreen({ onSignIn, error }: AuthScreenProps) {
  const [language, setLanguage] = useState<SessionLanguage>('af');
  const [submitting, setSubmitting] = useState(false);
  const isAf = language === 'af';

  const handleGoogleSignIn = async () => {
    setSubmitting(true);
    try {
      await onSignIn();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <span className="font-editorial text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Koinonia Praxis
          </span>

          <div
            role="group"
            aria-label={isAf ? 'Taalvoorkeur' : 'Language preference'}
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 shrink-0"
          >
            <button
              type="button"
              aria-pressed={language === 'af'}
              onClick={() => setLanguage('af')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'af'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              AF
            </button>
            <button
              type="button"
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <section className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs font-medium text-sky-900">
              {isAf
                ? 'Suid-Afrikaanse Praktiese Teologie'
                : 'South African Practical Theology'}
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Globe className="h-3.5 w-3.5 text-sky-800" aria-hidden="true" />
              <span>{isAf ? 'Afrikaans · English' : 'English · Afrikaans'}</span>
            </span>
          </div>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-900">
            {isAf
              ? 'Meld aan by die Pastorale Sorg Observatorium'
              : 'Sign in to the Pastoral Care Observatory'}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {isAf
              ? 'Koinonia Praxis rus kerklike sorggroepe, teologiese studente en navorsers toe met gestruktureerde rolspel, gemeente-profilering en etiese waarborge.'
              : 'Koinonia Praxis equips church care groups, theological students, and researchers with structured roleplay, congregational profiling, and ethical safeguards.'}
          </p>

          <div className="mt-7 border-t border-slate-100 pt-6">
            <button
              type="button"
              disabled={submitting}
              onClick={handleGoogleSignIn}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                  />
                </svg>
              )}
              <span>
                {submitting
                  ? isAf
                    ? 'Aanmelding aan die gang...'
                    : 'Signing in...'
                  : isAf
                  ? 'Meld aan met Google'
                  : 'Sign in with Google'}
              </span>
              {!submitting && (
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            {error && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                <p className="leading-relaxed">{error}</p>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5 flex items-start gap-2.5 text-xs text-slate-600">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              {isAf
                ? 'Toegang word beskerm deur Google-aanmelding. Nuwe gebruikersprofiele word outomaties as studenterol geregistreer.'
                : 'Access is protected with Google Sign-In. First-time profiles are automatically provisioned with student access.'}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
