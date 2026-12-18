import { useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  ChevronDown,
  ChevronUp,
  Compass,
  Globe,
  GraduationCap,
  HeartHandshake,
  MessageSquare,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ACADEMIC_TIERS,
  TURN_STAGES,
  UI_COPY,
  t,
} from '../data/praxisContent';
import type {
  AcademicTierId,
  PraxisSetupState,
  SessionLanguage,
  TurnStageId,
  WorkspaceStage,
} from '../types/praxis';

interface TrackLandingViewProps {
  state: PraxisSetupState;
  onLanguageChange: (language: SessionLanguage) => void;
  onSelectTrackAndProceed: (tier: AcademicTierId) => void;
  onContinueLastSession: (targetStage: WorkspaceStage) => void;
  onOpenAbout: () => void;
}

const TIER_ICONS: Record<AcademicTierId, typeof HeartHandshake> = {
  entry: HeartHandshake,
  honours: GraduationCap,
  doctoral: Scale,
};

const STAGE_ICONS: Record<TurnStageId, typeof Users> = {
  context: BookMarked,
  persona: Users,
  student: MessageSquare,
  supervisor: ShieldCheck,
};

export function TrackLandingView({
  state,
  onLanguageChange,
  onSelectTrackAndProceed,
  onContinueLastSession,
  onOpenAbout,
}: TrackLandingViewProps) {
  const { language, academicTier, hasStartedSession, selectedTopicId } = state;
  const isAf = language === 'af';
  const [workflowExpanded, setWorkflowExpanded] = useState(false);
  const [activeTurnId, setActiveTurnId] = useState<TurnStageId>('context');

  const activeStage =
    TURN_STAGES.find((stage) => stage.id === activeTurnId) ?? TURN_STAGES[0];
  const ActiveIcon = STAGE_ICONS[activeStage.id];

  const currentTierMeta =
    ACADEMIC_TIERS.find((item) => item.id === academicTier) ?? ACADEMIC_TIERS[0];

  return (
    <div className="bg-slate-50">
      {/* Focused Hero & Language Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-sky-800">
                {t(UI_COPY.hero.kicker, language)}
              </p>
              <h1 className="mt-2.5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                {UI_COPY.hero.title}
              </h1>
              <p className="mt-3.5 text-base leading-relaxed text-slate-600">
                {t(UI_COPY.hero.subtitle, language)}
              </p>
              <button
                type="button"
                onClick={onOpenAbout}
                className="mt-2.5 text-left text-sm font-medium text-sky-900 underline decoration-sky-700/40 underline-offset-4 transition-colors hover:text-sky-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                {t(UI_COPY.hero.historyLine, language)}
              </button>
            </div>

            {/* Front-Screen Session Language Selector & Continue Shortcut */}
            <div className="flex flex-col items-start gap-3 lg:items-end shrink-0">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <Globe className="h-4 w-4 text-sky-800" aria-hidden="true" />
                <span>{isAf ? 'Sessietaal' : 'Session Language'}</span>
              </div>

              <div
                role="group"
                aria-label={t(UI_COPY.setupSection.languageHeading, language)}
                className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                <button
                  type="button"
                  aria-pressed={language === 'af'}
                  onClick={() => onLanguageChange('af')}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'af'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Afrikaans
                </button>
                <button
                  type="button"
                  aria-pressed={language === 'en'}
                  onClick={() => onLanguageChange('en')}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'en'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  English
                </button>
              </div>

              {hasStartedSession && (
                <button
                  type="button"
                  onClick={() =>
                    onContinueLastSession(selectedTopicId ? 'simulator' : 'topic')
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900 underline underline-offset-4 hover:text-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {isAf
                      ? `Hervat laaste sessie (${t(currentTierMeta.title, language)})`
                      : `Continue last session (${t(currentTierMeta.title, language)})`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-600">
            {UI_COPY.hero.quickFacts.map((fact, idx) => (
              <span key={fact.en} className="inline-flex items-center gap-4">
                <span>{t(fact, language)}</span>
                {idx < UI_COPY.hero.quickFacts.length - 1 && (
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenAbout}
              className="font-medium text-sky-900 underline underline-offset-4 hover:text-sky-700 cursor-pointer"
            >
              {isAf ? 'Oor Grondslag & Etiese Waarborge' : 'About Grounding & Safeguards'}
            </button>
          </div>
        </div>
      </section>

      {/* Primary Focal Anchor: 3 Purpose-Built Entry Tracks */}
      <section className="mx-auto max-w-6xl px-6 py-10 lg:py-12">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-sky-900">
            {isAf ? 'Stap 01 van 03 · Kies Jou Doel & Vlak' : 'Step 01 of 03 · Choose Your Purpose & Track'}
          </p>
          <h2 className="mt-1.5 text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {isAf
              ? 'Waarvoor Gebruik Jy Koinonia Praxis Vandag?'
              : 'Who Are You Serving or Studying With Today?'}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {isAf
              ? 'Elke keuse hieronder maak net die temas, reëls, stem-rolspel en verwysings oop wat vir daardie vlak bedoel is.'
              : 'Each track below opens the specific topics, pastoral rules, voice roleplay, and reference depth designed for your setting.'}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          {ACADEMIC_TIERS.map((tier) => {
            const Icon = TIER_ICONS[tier.id];
            const isLastSelected = hasStartedSession && tier.id === academicTier;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-6 transition-colors ${
                  isLastSelected
                    ? 'border-sky-700 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sky-800">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <p className="font-mono font-medium tabular-nums text-sky-900">
                        {tier.code}
                      </p>
                      <p className="mt-0.5">{t(tier.nqfLabel, language)}</p>
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-slate-900">
                    {t(tier.title, language)}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-sky-900">
                    {t(tier.subtitle, language)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {t(tier.description, language)}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-xs font-medium text-slate-800">
                    {t(tier.theologicalFocus, language)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {t(tier.workshopScope, language)}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectTrackAndProceed(tier.id)}
                    className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                      isLastSelected
                        ? 'bg-sky-800 text-white hover:bg-sky-900'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <span>
                      {isAf ? 'Kies Vlak & Gaan Voort' : 'Select Track & Continue'}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Collapsible 4-Turn Pastoral Method Preview (Uncluttered by Default) */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white">
          <button
            type="button"
            aria-expanded={workflowExpanded}
            onClick={() => setWorkflowExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors rounded-xl"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Compass className="h-5 w-5 shrink-0 text-sky-800" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  {t(UI_COPY.workflowSection.heading, language)}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-600">
                  {isAf
                    ? '01. Konteks · 02. Rolspeler Praat · 03. Jou Spreekbeurt · 04. Studieleier & Werkswinkel'
                    : '01. Context · 02. Persona Speaks · 03. Your Turn · 04. Supervisor & DIY Workshop'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-900 whitespace-nowrap shrink-0">
              <span>
                {workflowExpanded
                  ? isAf
                    ? 'Versteek Voorskou'
                    : 'Hide Preview'
                  : isAf
                  ? 'Bekyk Hoe Beurte Werk'
                  : 'Preview How Turns Work'}
              </span>
              {workflowExpanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </button>

          {workflowExpanded && (
            <div className="border-t border-slate-200 p-6">
              <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                {t(UI_COPY.workflowSection.subheading, language)}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                <div
                  role="tablist"
                  aria-label={t(UI_COPY.workflowSection.heading, language)}
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
                >
                  {TURN_STAGES.map((stage) => {
                    const Icon = STAGE_ICONS[stage.id];
                    const isSelected = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTurnId(stage.id)}
                        className={`group flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-sky-700 bg-sky-50/40'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-mono font-medium tabular-nums ${
                            isSelected
                              ? 'border-sky-700 bg-sky-800 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-600'
                          }`}
                        >
                          {stage.order}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-sm font-semibold ${
                                isSelected ? 'text-sky-900' : 'text-slate-900'
                              }`}
                            >
                              {t(stage.speakerRole, language)}
                            </span>
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isSelected ? 'text-sky-700' : 'text-slate-400'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {t(stage.summary, language)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  role="tabpanel"
                  aria-label={t(activeStage.speakerRole, language)}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-6 lg:col-span-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3.5">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                        <ActiveIcon className="h-4 w-4 text-sky-800" aria-hidden="true" />
                        <span>{t(UI_COPY.workflowSection.activeTurnLabel, language)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-slate-800">
                          {activeStage.order} / 04
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-sky-900">
                        {t(activeStage.speakerRole, language)}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-slate-900">
                      {activeStage.order}. {t(activeStage.title, language)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {t(activeStage.detail, language)}
                    </p>

                    <div className="mt-5 border-t border-slate-200/80 pt-4">
                      <p className="font-mono text-xs font-medium text-sky-900">
                        {t(activeStage.sampleBanner, language)}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                        {t(activeStage.sampleTranscript, language)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-200/80 pt-4">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-slate-900">
                          {t(UI_COPY.workflowSection.safeguardHeading, language)}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {t(activeStage.safeguardNote, language)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
