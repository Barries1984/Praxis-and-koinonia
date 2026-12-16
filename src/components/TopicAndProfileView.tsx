import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import {
  ACADEMIC_TIERS,
  DOCTORAL_REFERENCE_LINKS,
  DOCTORAL_RULES,
  LITERATURE_LENSES,
  TRACK_TOPICS,
  UI_COPY,
  t,
} from '../data/praxisContent';
import { PERSONA_CATALOG } from '../data/roleplayPool';
import type {
  AcademicTierId,
  CongregationalProfileDraft,
  PraxisSetupState,
  SessionLanguage,
  TrackTopicOption,
} from '../types/praxis';

interface TopicAndProfileViewProps {
  state: PraxisSetupState;
  justReset: boolean;
  onLanguageChange: (language: SessionLanguage) => void;
  onTierChange: (tier: AcademicTierId) => void;
  onSelectTopicAndLaunch: (topic: TrackTopicOption) => void;
  onProfileChange: <K extends keyof CongregationalProfileDraft>(
    field: K,
    value: CongregationalProfileDraft[K]
  ) => void;
  onResetSetup: () => void;
  onBackToTracks: () => void;
  onContinueToSimulator: () => void;
}

export function TopicAndProfileView({
  state,
  justReset,
  onLanguageChange,
  onTierChange,
  onSelectTopicAndLaunch,
  onProfileChange,
  onResetSetup,
  onBackToTracks,
  onContinueToSimulator,
}: TopicAndProfileViewProps) {
  const {
    language,
    academicTier,
    selectedTopicId,
    profile,
    lastSavedAt,
  } = state;
  const isAf = language === 'af';

  const selectedTier =
    ACADEMIC_TIERS.find((tier) => tier.id === academicTier) ?? ACADEMIC_TIERS[0];
  const filteredTopics = TRACK_TOPICS.filter((topic) => topic.tierId === academicTier);

  const formattedSavedTime = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString(isAf ? 'af-ZA' : 'en-ZA', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : null;

  return (
    <div className="bg-slate-50 py-8 lg:py-10">
      <div className="mx-auto max-w-6xl px-6 space-y-8">
        {/* Step Breadcrumb & Quick Context Toolbar */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <button
                type="button"
                onClick={onBackToTracks}
                className="inline-flex items-center gap-1 font-medium text-sky-900 hover:underline cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isAf ? 'Verander Vlak' : 'Switch Track'}</span>
              </button>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-sky-900">{selectedTier.code}</span>
              <span aria-hidden="true">·</span>
              <span>{t(selectedTier.nqfLabel, language)}</span>
            </div>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
              {t(selectedTier.title, language)}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Compact Track Switcher Pills (Interactive Segmented Buttons) */}
            <div
              role="group"
              aria-label={isAf ? 'Wissel Vlak' : 'Switch Track'}
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              {ACADEMIC_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={tier.id === academicTier}
                  onClick={() => onTierChange(tier.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tier.id === academicTier
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tier.id === 'entry'
                    ? isAf
                      ? 'Intree'
                      : 'Entry'
                    : tier.id === 'honours'
                    ? isAf
                      ? 'Meesters'
                      : 'Master’s'
                    : isAf
                    ? 'Doktoraal'
                    : 'Doctoral'}
                </button>
              ))}
            </div>

            {/* Compact Language Switch */}
            <div
              role="group"
              aria-label={t(UI_COPY.setupSection.languageHeading, language)}
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                aria-pressed={language === 'af'}
                onClick={() => onLanguageChange('af')}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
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
                onClick={() => onLanguageChange('en')}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onContinueToSimulator}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isAf ? 'Gaan na Rolspel' : 'Go to Roleplay'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Section 1: Track-Relevant Topics */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-sky-900">
              {isAf ? 'Stap 02 · Kies Onderwerp vir Hierdie Vlak' : 'Step 02 · Choose a Topic for This Track'}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-slate-900 sm:text-2xl">
              {academicTier === 'entry'
                ? isAf
                  ? 'Gemeenskap-, Kerkgroep- & Onderlinge Sorg-Temas'
                  : 'Community, Church-Group & Mutual-Care Topics'
                : academicTier === 'honours'
                ? isAf
                  ? 'Universiteitsillabus: Pastorale Analise & Etiek'
                  : 'University Syllabus: Pastoral Analysis & Ethics'
                : isAf
                ? 'Doktorale Navorsing, Werklike Reëls & Praktyk-Temas'
                : 'Doctoral Research, Real-World Rules & Praxis Topics'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {isAf
                ? 'Kies enige onderwerp hieronder om direk na die bypassende scenario, rolspeler-stem en spreekbeurte te beweeg.'
                : 'Select any topic below to jump straight into its matched scenario, persona voice, and 4-turn encounter.'}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredTopics.map((topic) => {
              const isSelected = selectedTopicId === topic.id;
              const personaMeta = PERSONA_CATALOG.find(
                (p) => p.id === topic.suggestedPersona
              );
              return (
                <div
                  key={topic.id}
                  className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                    isSelected
                      ? 'border-sky-700 bg-sky-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-medium text-sky-900">
                        {personaMeta ? t(personaMeta.title, language) : topic.suggestedPersona}
                      </span>
                      {topic.preferredScenarioId && (
                        <span>
                          {(() => {
                            const code = topic.preferredScenarioId.slice(-2);
                            return isAf ? `Opgeneemde Stem ${code}` : `Recorded Voice ${code}`;
                          })()}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-slate-900">
                      {t(topic.title, language)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {t(topic.summary, language)}
                    </p>
                    <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                      {t(topic.focusPrompt, language)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectTopicAndLaunch(topic)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-sky-800 text-white hover:bg-sky-900'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>
                        {isAf ? 'Begin Hierdie Scenario' : 'Start This Scenario'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Track-Calibrated Governance, Referral Guide or Doctoral References */}
        {academicTier === 'entry' && (
          <section className="rounded-xl border border-amber-200 bg-amber-50/50 p-6">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  {isAf
                    ? 'Praktiese Gemeenskap- & Maatskaplike Sorg-Grenslyn'
                    : 'Practical Community & Social-Services Boundary Guide'}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {isAf
                    ? 'Kerkgroepe en gemeenskaps helpers bied warm teenwoordigheid, praktiese bystand en luisterende ondersteuning—maar diagnoseer nooit mediese of sielkundige toestande nie. Sodra geweld, selfskade-risiko of akute krisis opduik, verwys onmiddellik na maatskaplike dienste, ’n kliniek of krisishulp.'
                    : 'Church care groups and community helpers offer warm presence, attentive listening, and practical support—never clinical diagnosis. Whenever domestic safety risks, self-harm, or acute crisis appear, refer promptly to social services, healthcare professionals, or crisis helplines.'}
                </p>
              </div>
            </div>
          </section>
        )}

        {academicTier === 'honours' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-800" aria-hidden="true" />
              <h2 className="text-base font-semibold text-slate-900">
                {isAf
                  ? 'Voorgeskrewe Universiteitsillabus-Raamwerke (NQF 8–9)'
                  : 'Prescribed University Syllabus Frameworks (NQF 8–9)'}
              </h2>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {LITERATURE_LENSES.map((lens) => (
                <div
                  key={lens.scholarOrFramework}
                  className="border-t border-slate-100 pt-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      {lens.scholarOrFramework}
                    </p>
                    <span className="text-xs text-sky-900">
                      {t(lens.domain, language)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {t(lens.coreContribution, language)}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                    {lens.verifiedStudyKeywords}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {academicTier === 'doctoral' && (
          <div className="space-y-6">
            {/* Real-World Pastoral Rules & Ethical Governance */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
              <div className="flex items-center gap-2.5">
                <Scale className="h-5 w-5 text-sky-800" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-slate-900">
                  {isAf
                    ? 'Doktorale Vlak · Werklike Pastorale Reëls & Etiese Bestuur'
                    : 'Doctoral Track · Real-World Pastoral Rules & Ethical Governance'}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {isAf
                  ? 'Hierdie vier werklike praktykreëls reguleer navorsing, gemeenteprofilering en gevorderde rolspel.'
                  : 'These four real-world practice rules govern research, congregational profiling, and advanced roleplay.'}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {DOCTORAL_RULES.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      {t(rule.title, language)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {t(rule.ruleSummary, language)}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-sky-900">
                      {t(rule.boundaryNote, language)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Always-Included Doctoral Reference Links */}
            <section className="rounded-xl border border-sky-200 bg-white p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-5 w-5 text-sky-800" aria-hidden="true" />
                  <h2 className="text-lg font-semibold text-slate-900">
                    {isAf
                      ? 'Doktorale Verwysings & Geverifieerde Studie-Skakels'
                      : 'Doctoral References & Verified Study Links'}
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  {isAf
                    ? 'Geen versinde aanhalings of bladsynommers'
                    : 'No fabricated quotes or page numbers'}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {isAf
                  ? 'Direkte studieregisters na kernbronne in Suid-Afrikaanse Praktiese Teologie en die kerkverlaters-literatuurlens. Skakels bly ook sigbaar binne jou Beurt 4-refleksie en afgelaaide notas.'
                  : 'Direct study links to primary frameworks in South African Practical Theology and the church-leavers literature lens. These links remain included in your Turn 4 evaluation and exported notes.'}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {DOCTORAL_REFERENCE_LINKS.map((ref) => (
                  <div
                    key={ref.id}
                    className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {ref.scholarOrFramework}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-sky-900">
                        {t(ref.workOrFocus, language)}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {t(ref.studyNote, language)}
                      </p>
                    </div>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900 underline underline-offset-4 hover:text-sky-700"
                    >
                      <span>{t(ref.urlLabel, language)}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Section 3: Profile Notes & Readiness Mode */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {academicTier === 'entry'
                  ? isAf
                    ? 'Gemeenskapsgroep- & Sorgprofiel (Opsioneel)'
                    : 'Community & Care Group Snapshot (Optional)'
                  : t(UI_COPY.setupSection.profileHeading, language)}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {t(UI_COPY.setupSection.profileSub, language)}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {formattedSavedTime && (
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {t(UI_COPY.setupSection.savedNotice, language)} · {formattedSavedTime}
                </span>
              )}
              <button
                type="button"
                onClick={onResetSetup}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.setupSection.resetButton, language)}</span>
              </button>
            </div>
          </div>

          {justReset && (
            <div
              role="status"
              className="mt-5 flex items-center gap-2.5 rounded-lg border border-teal-200 bg-teal-50/70 px-4 py-3 text-sm text-teal-900"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
              <span>{t(UI_COPY.setupSection.resetDone, language)}</span>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label
                htmlFor="congregation-name"
                className="block text-xs font-semibold text-slate-800"
              >
                {t(UI_COPY.setupSection.congregationLabel, language)}
              </label>
              <input
                id="congregation-name"
                type="text"
                value={profile.congregationName}
                onChange={(e) => onProfileChange('congregationName', e.target.value)}
                placeholder={t(UI_COPY.setupSection.congregationPlaceholder, language)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              />
            </div>

            <div>
              <label
                htmlFor="active-practices"
                className="block text-xs font-semibold text-slate-800"
              >
                {t(UI_COPY.setupSection.activePracticesLabel, language)}
              </label>
              <textarea
                id="active-practices"
                rows={3}
                value={profile.activePractices}
                onChange={(e) => onProfileChange('activePractices', e.target.value)}
                placeholder={t(UI_COPY.setupSection.activePracticesPlaceholder, language)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              />
            </div>

            <div>
              <label
                htmlFor="missing-gaps"
                className="block text-xs font-semibold text-slate-800"
              >
                {t(UI_COPY.setupSection.missingGapsLabel, language)}
              </label>
              <textarea
                id="missing-gaps"
                rows={3}
                value={profile.missingGaps}
                onChange={(e) => onProfileChange('missingGaps', e.target.value)}
                placeholder={t(UI_COPY.setupSection.missingGapsPlaceholder, language)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="workshop-notes"
                className="block text-xs font-semibold text-slate-800"
              >
                {t(UI_COPY.setupSection.notesLabel, language)}
              </label>
              <textarea
                id="workshop-notes"
                rows={2}
                value={profile.workshopNotes}
                onChange={(e) => onProfileChange('workshopNotes', e.target.value)}
                placeholder={t(UI_COPY.setupSection.notesPlaceholder, language)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
