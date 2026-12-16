import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  LockOpen,
  Server,
  ShieldCheck,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import { CREDIT_STATUS_OPTIONS, t } from '../data/praxisContent';
import type { CreditMode, SessionLanguage } from '../types/praxis';

interface AdminDrawerProps {
  isOpen: boolean;
  language: SessionLanguage;
  creditMode: CreditMode;
  onCreditModeChange: (mode: CreditMode) => void;
  onClose: () => void;
}

export function AdminDrawer({
  isOpen,
  language,
  creditMode,
  onCreditModeChange,
  onClose,
}: AdminDrawerProps) {
  const isAf = language === 'af';
  const [serverLiveAi, setServerLiveAi] = useState<boolean | null>(null);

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

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; liveAiConfigured?: boolean } | null) => {
        if (!cancelled) {
          setServerLiveAi(Boolean(data?.liveAiConfigured));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setServerLiveAi(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const currentCredit = CREDIT_STATUS_OPTIONS[creditMode];

  const renderCreditIcon = (mode: CreditMode) => {
    if (mode === 'active') {
      return <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />;
    }
    if (mode === 'low') {
      return <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />;
    }
    return <WifiOff className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />;
  };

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
        aria-labelledby="admin-drawer-title"
        className="flex h-full w-full max-w-2xl flex-col bg-white shadow-xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="h-5 w-5 shrink-0 text-sky-800" aria-hidden="true" />
            <h2
              id="admin-drawer-title"
              className="truncate text-lg font-semibold text-slate-900"
            >
              {isAf
                ? 'Admin & Ontwikkelaar-Bestuurspaneel'
                : 'Admin & Developer Management Panel'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAf ? 'Sluit' : 'Close'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isAf ? 'Sluit' : 'Close'}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
          {/* Creation Phase Security Notice */}
          <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="flex items-start gap-3">
              <LockOpen className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {isAf
                    ? 'Skeppingsfase · Oop Toegang (Voorlopig Onbeveilig)'
                    : 'Creation Phase · Open Access (Unsecured for Now)'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {isAf
                    ? 'Hierdie bestuurspaneel is doelbewus oop gelaat tydens ontwikkeling sodat krediet-, vanlyn- en bedienermodusse getoets kan word. Voor openbare vrystelling, registrasie en intekeninge sal dit agter rol-gebaseerde Admin-aanmelding beveilig word.'
                    : 'This management window is intentionally left open during the creation phase so you can test readiness and billing states. Before public release, user registration, and subscriptions, it will be locked behind role-based Admin authentication.'}
                </p>
              </div>
            </div>
          </section>

          {/* Moved Credit & Offline Readiness Controls */}
          <section className="border-t border-slate-100 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                {t(
                  {
                    af: 'Krediet- & Vanlyn Gereedheidstatus',
                    en: 'Credit & Offline Readiness Status',
                  },
                  language
                )}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                {renderCreditIcon(creditMode)}
                <span>{t(currentCredit.label, language)}</span>
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {isAf
                ? 'Skuif uit die gewone gebruikersvloei na Admin-bestuur. Kies ’n toetsmodus om te sien hoe die rolspel tussen aanlyn KI-stem en plaaslike oefening oorskakel.'
                : 'Moved out of the regular user flow into Admin management. Select a state below to test how the simulator transitions between Live AI and local practice.'}
            </p>

            <div
              role="group"
              aria-label={isAf ? 'Kredietstatus' : 'Credit status'}
              className="mt-4 flex flex-wrap gap-2"
            >
              {(['active', 'low', 'offline'] as CreditMode[]).map((mode) => {
                const def = CREDIT_STATUS_OPTIONS[mode];
                const isSelected = creditMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onCreditModeChange(mode)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'border-sky-700 bg-sky-50 text-sky-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {renderCreditIcon(mode)}
                    <span>{t(def.label, language)}</span>
                  </button>
                );
              })}
            </div>

            <div
              className={`mt-4 rounded-xl border p-4 ${
                creditMode === 'low'
                  ? 'border-amber-200 bg-amber-50/50'
                  : creditMode === 'offline'
                  ? 'border-slate-300 bg-slate-50'
                  : 'border-teal-200 bg-teal-50/40'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {renderCreditIcon(creditMode)}
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t(currentCredit.noticeTitle, language)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {t(currentCredit.noticeBody, language)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Server AI & Voice Endpoint Status */}
          <section className="border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-sky-800" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-900">
                {isAf
                  ? 'Bediener KI & Stem-Gereedheid'
                  : 'Server AI & Voice Readiness'}
              </h3>
            </div>
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700">
              <p className="font-semibold text-slate-900">
                {serverLiveAi === null
                  ? isAf
                    ? 'Kontroleer bedienerstatus...'
                    : 'Checking server status...'
                  : serverLiveAi
                  ? isAf
                    ? 'Aanlyn KI-diens gekonfigureer en beskikbaar'
                    : 'Online AI service configured and available'
                  : isAf
                  ? 'Geen bediener KI-sleutel aktief — plaaslike/vanlyn modus aktief'
                  : 'No server AI key configured — running in standalone/local mode'}
              </p>
              <p className="mt-1 text-slate-600">
                {isAf
                  ? 'Opgeneemde stemme (voic.01, voic.03 en komende byvoegings) speel altyd plaaslik uit bates sonder API-koste.'
                  : 'Recorded persona voices (voic.01, voic.03, and upcoming additions) always play locally from bundled assets at zero API cost.'}
              </p>
            </div>
          </section>

          {/* Planned Subscriptions & Registration Hooks */}
          <section className="border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-sky-800" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-900">
                {isAf
                  ? 'Toekomstige Registrasie, Intekeninge & Betalings'
                  : 'Future User Registration, Subscriptions & Payments'}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {isAf
                ? 'Beplande uitbreiding wanneer kommersiële/institusionele bestuur geaktiveer word:'
                : 'Planned architecture when user accounts, university cohorts, and paid plans are enabled:'}
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 list-disc pl-5">
              <li>
                {isAf
                  ? 'Rol-gebaseerde Admin-aanmelding om hierdie paneel teen ongemagtigde toegang te beskerm.'
                  : 'Role-based Admin login protecting this panel and usage controls.'}
              </li>
              <li>
                {isAf
                  ? 'Intekeningsvlakke (Gemeenskap / Student / Gemeente-werkswinkel / Universiteit) wat aanlyn KI-kwotas bestuur terwyl plaaslike vanlyn-oefening altyd beskikbaar bly.'
                  : 'Subscription entitlements (Community / Student / Congregation Workshop / University Seat) governing online AI quotas while keeping local practice reliable.'}
              </li>
              <li>
                {isAf
                  ? 'Veilige bediener-gevalideerde betalings en gebruiksverslae per vlak sonder om sleutels in die Windows .exe-kliënt te stoor.'
                  : 'Server-verified payment webhooks and per-track usage tracking without embedding API or billing secrets in the Windows .exe client.'}
              </li>
            </ul>
          </section>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <span className="text-xs text-slate-500">
            {isAf
              ? 'Admin-bestuursvenster · Skeppingsfase'
              : 'Admin Management Window · Creation Phase'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isAf ? 'Sluit Venster' : 'Close Window'}
          </button>
        </div>
      </div>
    </div>
  );
}
