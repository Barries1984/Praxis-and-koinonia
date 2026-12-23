import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {
  ACADEMIC_TIERS,
  DOCTORAL_REFERENCE_LINKS,
  TRACK_TOPICS,
  t,
} from '../data/praxisContent';
import {
  PERSONA_CATALOG,
  ROLEPLAY_SCENARIO_POOL,
  buildLocalSupervisorCritique,
  pickFreshScenario,
  resolveScenarioAudioUrl,
  resolveScenarioVoiceGender,
} from '../data/roleplayPool';
import { RUBRIC_CRITERIA, TIER_STANDARDS } from '../data/rubric';
import { scoreFromCritique } from '../utils/rubricScoring';
import {
  formatTurnCounter,
  getLevelRoundConfig,
  type RoundTurnNumber,
} from '../utils/levelConfig';
import type { RubricAssessment } from '../types/rubric';
import type {
  AcademicTierId,
  ActiveScenarioSnapshot,
  AvatarPreferences,
  OriginBadgeType,
  PersonaId,
  PraxisSetupState,
  ResponseStance,
  SessionLanguage,
  SupervisorCritiqueData,
  VoiceGender,
} from '../types/praxis';
import { createSession, appendTurn, closeSession } from '../lib/repo';
import type { PraxisTurn } from '../types/record';
import { analyzeSafeguards, formatWorkshopExportText } from '../utils/safeguards';
import { RoleplayAvatar } from './RoleplayAvatar';

interface RoleplaySimulatorProps {
  state: PraxisSetupState;
  topicLaunchKey: number;
  onLanguageChange: (language: SessionLanguage) => void;
  onPersonaChange: (persona: PersonaId) => void;
  onAvatarVisibleChange: (visible: boolean) => void;
  onAvatarStyleChange: (style: AvatarPreferences['style']) => void;
  onRecordPoolId: (poolId: string) => void;
  onSwitchToOfflineMode: () => void;
  onReturnToTopics: () => void;
  onReturnToTracks: () => void;
}

const ORIGIN_LABELS: Record<OriginBadgeType, { af: string; en: string }> = {
  randomized: { af: 'Ewekansig / Randomized', en: 'Ewekansig / Randomized' },
  preset: { af: 'Voorafingestel / Preset', en: 'Voorafingestel / Preset' },
  custom: { af: 'Aangepas / Custom', en: 'Aangepas / Custom' },
  live_ai: { af: 'Regstreekse KI / Live AI', en: 'Regstreekse KI / Live AI' },
};

function OriginMetaText({
  origin,
  language,
}: {
  origin: OriginBadgeType;
  language: SessionLanguage;
}) {
  return (
    <span className="font-mono text-[11px] font-medium text-slate-600 whitespace-nowrap shrink-0">
      {ORIGIN_LABELS[origin][language]}
    </span>
  );
}

function SourceMetaLine({
  source,
  language,
}: {
  source: string;
  language: SessionLanguage;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-900">
      <BookOpen className="h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
      <span>
        {language === 'af' ? 'Bron' : 'Source'}: {source}
      </span>
    </span>
  );
}

function buildCustomPresetOptions(language: SessionLanguage) {
  const isAf = language === 'af';
  return [
    {
      id: 'custom-opt1',
      label: isAf ? 'Toestemming-gedrewe luister' : 'Consent-based listening',
      text: isAf
        ? '“Dankie dat jy dit so eerlik sê. Wat maak hierdie situasie vir jou vandag die swaarste—en hoe kan ek saam met jou luister sonder om raad af te dwing?”'
        : '“Thank you for sharing that honestly. What feels heaviest for you today—and how can I listen alongside you without forcing advice?”',
      stance: 'mutual_care' as ResponseStance,
      sourceBadge: isAf
        ? 'Louw — Relasionele Welwees & Grenslyne'
        : 'Louw — Relational Well-being & Boundaries',
      origin: 'preset' as OriginBadgeType,
    },
    {
      id: 'custom-opt2',
      label: isAf ? 'Dwingende regstelling' : 'Directive correction',
      text: isAf
        ? '“Jy moet net meer betrokke raak by ’n kleingroep en vir die leiers sê wat jy nodig het.”'
        : '“You must just get more involved in a small group and tell the leaders what you need.”',
      stance: 'coercive_shortcut' as ResponseStance,
      sourceBadge: isAf
        ? 'Taalwaarskuwing — Dwingende Formulering'
        : 'Language Warning — Coercive Framing',
      origin: 'preset' as OriginBadgeType,
    },
    {
      id: 'custom-opt3',
      label: isAf ? 'Geestelike omseiling' : 'Spiritual bypassing',
      text: isAf
        ? '“Moenie moed verloor nie; bid net meer en vertrou dat dit God se wil is.”'
        : '“Do not lose heart; just pray harder and trust it is God’s will.”',
      stance: 'spiritual_bypassing' as ResponseStance,
      sourceBadge: isAf
        ? 'Waarborgtoets — Geestelike Omseiling'
        : 'Safeguard Check — Spiritual Bypassing',
      origin: 'preset' as OriginBadgeType,
    },
  ];
}

function buildScenarioFromPoolEntry(
  entryId: string,
  language: SessionLanguage
): ActiveScenarioSnapshot | null {
  const entry = ROLEPLAY_SCENARIO_POOL.find((item) => item.id === entryId);
  if (!entry) return null;
  return {
    id: entry.id,
    personaId: entry.personaId,
    voiceGender: resolveScenarioVoiceGender(entry, language),
    localAudioUrl: resolveScenarioAudioUrl(entry, language),
    audioBadgeLabel: entry.audioBadgeLabel
      ? entry.audioBadgeLabel[language]
      : undefined,
    origin: 'preset',
    settingAndTime: entry.settingAndTime[language],
    activeInCongregation: entry.activeInCongregation[language],
    missingGap: entry.missingGap[language],
    theoryPracticeBridge: entry.theoryPracticeBridge[language],
    contextSourceBadge: entry.contextSourceBadge[language],
    personaName: entry.personaName[language],
    personaRoleLabel: entry.personaRoleLabel[language],
    personaStatement: entry.personaStatement[language],
    personaSourceBadge: entry.personaSourceBadge[language],
    responseOptions: entry.responseOptions.map((opt) => ({
      id: opt.id,
      label: opt.label[language],
      text: opt.text[language],
      stance: opt.stance,
      sourceBadge: opt.sourceBadge[language],
      origin: 'preset',
    })),
  };
}

function createInitialScenario(state: PraxisSetupState): ActiveScenarioSnapshot {
  const activeTopic = TRACK_TOPICS.find((item) => item.id === state.selectedTopicId);
  if (activeTopic?.preferredScenarioId) {
    const matched = buildScenarioFromPoolEntry(
      activeTopic.preferredScenarioId,
      state.language
    );
    if (matched) return matched;
  }

  if (state.selectedPersona === 'custom') {
    const isAf = state.language === 'af';
    return {
      id: 'custom-initial',
      personaId: 'custom',
      voiceGender: 'female',
      origin: 'custom',
      settingAndTime: isAf
        ? 'Pasgemaakte gemeentekonteks · Werkswinkel-sessie'
        : 'Custom congregational context · Workshop session',
      activeInCongregation:
        state.profile.activePractices.trim() ||
        (isAf
          ? 'Bestaande omgee-inisiatiewe soos deur die groep beskryf.'
          : 'Existing care initiatives as described by the workshop group.'),
      missingGap:
        state.profile.missingGaps.trim() ||
        (isAf
          ? 'Teorie-praktyk gaping wat deur die deelnemer gedefinieer word.'
          : 'Theory–practice gap defined by the participant.'),
      theoryPracticeBridge: isAf
        ? 'Ondersoek hoe onderlinge sorg en duidelike grense in hierdie spesifieke konteks gestalte kry.'
        : 'Explore how mutual care and clear boundaries take shape in this specific context.',
      contextSourceBadge: isAf
        ? 'Osmer — Beskrywend-Empiries (Pasgemaakte Profiel)'
        : 'Osmer — Descriptive-Empirical (Custom Profile)',
      personaName: isAf ? 'Pasgemaakte Rolspeler' : 'Custom Persona',
      personaRoleLabel: isAf ? 'Gemeente-stem' : 'Congregational Voice',
      personaStatement: isAf
        ? '“Ek sukkel om my weg in hierdie gemeente te vind wanneer krisisse gebeur—dit voel asof niemand regtig tyd het om te luister nie.”'
        : '“I struggle to find my footing in this congregation when crises hit—it feels like nobody truly has time to listen.”',
      personaSourceBadge: isAf
        ? 'Van Arkel — Intreevlak Onderlinge Sorg'
        : 'Van Arkel — Entry-Level Mutual Care',
      responseOptions: buildCustomPresetOptions(state.language),
    };
  }

  return pickFreshScenario({
    personaId: state.selectedPersona,
    recentPoolIds: state.recentPoolIds,
    language: state.language,
    origin: 'preset',
    tier: state.academicTier,
  }).scenario;
}

export function RoleplaySimulator({
  state,
  topicLaunchKey,
  onLanguageChange,
  onPersonaChange,
  onAvatarVisibleChange,
  onAvatarStyleChange,
  onRecordPoolId,
  onSwitchToOfflineMode,
  onReturnToTopics,
  onReturnToTracks,
}: RoleplaySimulatorProps) {
  const {
    language,
    academicTier,
    creditMode,
    selectedTopicId,
    profile,
    avatarPrefs,
    selectedPersona,
  } = state;
  const isAf = language === 'af';

  const [activeTurn, setActiveTurn] = useState<RoundTurnNumber>(1);
  const [showingSupervisor, setShowingSupervisor] = useState<boolean>(false);
  const [followUpDrafts, setFollowUpDrafts] = useState<{ 4: string; 5: string }>({
    4: '',
    5: '',
  });
  const [recordedStudentTurns, setRecordedStudentTurns] = useState<
    Array<{
      turn: RoundTurnNumber;
      text: string;
      stance: ResponseStance;
      origin: OriginBadgeType;
    }>
  >([]);
  const [scenario, setScenario] = useState<ActiveScenarioSnapshot>(() =>
    createInitialScenario(state)
  );
  const [useLiveAi, setUseLiveAi] = useState<boolean>(false);
  const [serverLiveAiAvailable, setServerLiveAiAvailable] = useState<boolean | null>(
    null
  );
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationNotice, setGenerationNotice] = useState<string | null>(null);

  // Custom persona inputs
  const [customPersonaName, setCustomPersonaName] = useState('Tania Jacobs');
  const [customPersonaRole, setCustomPersonaRole] = useState(
    isAf ? 'Nuwe Lidmaat / Kleingroep-soeker' : 'New Member / Seeking Care'
  );
  const [customVoiceGender, setCustomVoiceGender] = useState<VoiceGender>('female');
  const [customContextGap, setCustomContextGap] = useState('');
  const [customStatement, setCustomStatement] = useState('');

  // Audio / Voice playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingAudioKey, setPlayingAudioKey] = useState<string | null>(null);
  const [isAudioPaused, setIsAudioPaused] = useState(false);
  const [audioTime, setAudioTime] = useState<{ current: number; duration: number }>({
    current: 0,
    duration: 0,
  });
  const [isLoadingTts, setIsLoadingTts] = useState(false);

  // Turn 3 participant inputs
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(0);
  const [responseMode, setResponseMode] = useState<'option' | 'custom'>('option');
  const [customResponseText, setCustomResponseText] = useState('');
  const [submittedResponse, setSubmittedResponse] = useState<{
    text: string;
    stance: ResponseStance;
    origin: OriginBadgeType;
  } | null>(null);

  // Turn 4 critique & completion actions
  const [critique, setCritique] = useState<SupervisorCritiqueData | null>(null);
  const [rubricAssessment, setRubricAssessment] = useState<RubricAssessment | null>(null);
  const rubricAssessmentRef = useRef<RubricAssessment | null>(null);
  const [critiqueSealed, setCritiqueSealed] = useState<boolean>(false);
  const [critiqueRevealed, setCritiqueRevealed] = useState<boolean>(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  // Firestore session-record lifecycle (degrades silently when offline)
  const [sessionId, setSessionId] = useState<string | null>(null);
  const openingRef = useRef<string | null>(null);
  const sessionIdRef = useRef<string | null>(null);
  const turnIndexRef = useRef<number>(0);
  const closedRef = useRef<boolean>(false);
  const personaRecordedForRef = useRef<string | null>(null);
  const lastTierRef = useRef<AcademicTierId>(academicTier);
  const turnPanelRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sealedGateRef = useRef<HTMLDivElement | null>(null);
  const critiqueRef = useRef<HTMLDivElement | null>(null);

  const selectedTierObj =
    ACADEMIC_TIERS.find((tier) => tier.id === academicTier) ?? ACADEMIC_TIERS[0];
  const levelConfig = getLevelRoundConfig(academicTier);
  const maxTurn = levelConfig.maxTurn;
  const expectedTurnCount = levelConfig.expectedTurnCount;
  const activeTopic = TRACK_TOPICS.find((item) => item.id === selectedTopicId) ?? null;

  const startSessionRecord = useCallback(
    async (targetScenario: Pick<ActiveScenarioSnapshot, 'id' | 'personaId'>) => {
      if (openingRef.current) return;
      const launchToken = `${targetScenario.id}:${Date.now()}:${Math.random()
        .toString(36)
        .slice(2, 8)}`;
      openingRef.current = launchToken;
      turnIndexRef.current = 0;
      closedRef.current = false;
      personaRecordedForRef.current = null;
      sessionIdRef.current = null;

      try {
        const created = await createSession({
          mode: 'research',
          tierId: academicTier,
          expectedTurnCount,
          personaId: targetScenario.personaId,
          scenarioId: targetScenario.id,
          language,
        });
        if (openingRef.current === launchToken) {
          sessionIdRef.current = created.id;
          setSessionId(created.id);
        }
      } catch {
        // Degrade cleanly offline without surfacing errors or fabricating data
      }
    },
    [academicTier, expectedTurnCount, language]
  );

  const recordTurn = useCallback(
    async (
      turn: Omit<PraxisTurn, 'index' | 'timestamp'> & { timestamp?: string }
    ) => {
      const activeId = sessionIdRef.current ?? sessionId;
      if (!activeId) return;
      const index = turnIndexRef.current++;
      try {
        await appendTurn(activeId, {
          ...turn,
          index,
          timestamp: turn.timestamp ?? new Date().toISOString(),
        });
      } catch {
        // Degrade cleanly offline without surfacing errors or fabricating data
      }
    },
    [sessionId]
  );

  const stopAllAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingAudioKey(null);
    setIsAudioPaused(false);
    setAudioTime({ current: 0, duration: 0 });
  }, []);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  // Silent server AI availability check on mount so users get clear local/live state
  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; liveAiConfigured?: boolean } | null) => {
        if (!cancelled && data && typeof data.liveAiConfigured === 'boolean') {
          setServerLiveAiAvailable(data.liveAiConfigured);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setServerLiveAiAvailable(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Stop active audio cleanly when session language switches between AF and EN
  useEffect(() => {
    stopAllAudio();
  }, [language, stopAllAudio]);

  // Re-sync scenario & critique whenever language or tier changes
  useEffect(() => {
    setScenario((prev) => {
      if (prev.origin === 'live_ai') {
        return prev;
      }
      if (prev.origin === 'custom') {
        const defaultNameEn = 'Custom Persona';
        const defaultNameAf = 'Pasgemaakte Rolspeler';
        const defaultRoleEn = 'Congregational Voice';
        const defaultRoleAf = 'Gemeente-stem';
        return {
          ...prev,
          settingAndTime: isAf
            ? 'Pasgemaakte gemeentekonteks · Werkswinkel-sessie'
            : 'Custom congregational context · Workshop session',
          theoryPracticeBridge: isAf
            ? 'Ondersoek hoe onderlinge sorg en duidelike grense in hierdie spesifieke konteks gestalte kry.'
            : 'Explore how mutual care and clear boundaries take shape in this specific context.',
          contextSourceBadge: isAf
            ? 'Osmer — Beskrywend-Empiries (Pasgemaakte Profiel)'
            : 'Osmer — Descriptive-Empirical (Custom Profile)',
          personaName:
            prev.personaName === defaultNameEn || prev.personaName === defaultNameAf
              ? isAf
                ? defaultNameAf
                : defaultNameEn
              : prev.personaName,
          personaRoleLabel:
            prev.personaRoleLabel === defaultRoleEn || prev.personaRoleLabel === defaultRoleAf
              ? isAf
                ? defaultRoleAf
                : defaultRoleEn
              : prev.personaRoleLabel,
          personaSourceBadge: isAf
            ? 'Van Arkel — Intreevlak Onderlinge Sorg'
            : 'Van Arkel — Entry-Level Mutual Care',
          responseOptions: buildCustomPresetOptions(language),
        };
      }

      const match = ROLEPLAY_SCENARIO_POOL.find((item) => item.id === prev.id);
      if (!match) {
        return prev;
      }
      return {
        ...prev,
        voiceGender: resolveScenarioVoiceGender(match, language),
        localAudioUrl: resolveScenarioAudioUrl(match, language),
        settingAndTime: match.settingAndTime[language],
        activeInCongregation: match.activeInCongregation[language],
        missingGap: match.missingGap[language],
        theoryPracticeBridge: match.theoryPracticeBridge[language],
        contextSourceBadge: match.contextSourceBadge[language],
        personaName: match.personaName[language],
        personaRoleLabel: match.personaRoleLabel[language],
        personaStatement: match.personaStatement[language],
        personaSourceBadge: match.personaSourceBadge[language],
        audioBadgeLabel: match.audioBadgeLabel
          ? match.audioBadgeLabel[language]
          : undefined,
        responseOptions: prev.responseOptions.map((existingOpt) => {
          const poolOpt = match.responseOptions.find((o) => o.id === existingOpt.id);
          if (!poolOpt) return existingOpt;
          return {
            ...existingOpt,
            label: poolOpt.label[language],
            text: poolOpt.text[language],
            sourceBadge: poolOpt.sourceBadge[language],
          };
        }),
      };
    });

    if (
      submittedResponse &&
      submittedResponse.origin !== 'live_ai' &&
      rubricAssessmentRef.current?.assessor !== 'live_ai'
    ) {
      const safeguards = analyzeSafeguards(submittedResponse.text);
      const localResynced = buildLocalSupervisorCritique({
        scenarioId: scenario.id,
        stance: submittedResponse.stance,
        language,
        tier: academicTier,
        safeguards,
      });
      setCritique(localResynced);
    }

    void startSessionRecord(scenario);
  }, [
    language,
    isAf,
    academicTier,
    scenario.id,
    scenario.personaId,
    submittedResponse,
    startSessionRecord,
  ]);

  const resetRoundProgress = useCallback(() => {
    stopAllAudio();
    openingRef.current = null;
    sessionIdRef.current = null;
    turnIndexRef.current = 0;
    closedRef.current = false;
    personaRecordedForRef.current = null;
    setSessionId(null);
    setActiveTurn(1);
    setShowingSupervisor(false);
    setFollowUpDrafts({ 4: '', 5: '' });
    setRecordedStudentTurns([]);
    setSubmittedResponse(null);
    setCritique(null);
    rubricAssessmentRef.current = null;
    setRubricAssessment(null);
    setCritiqueSealed(false);
    setCritiqueRevealed(false);
    setCopiedNotice(false);
    setSelectedOptionIdx(0);
    setResponseMode('option');
  }, [stopAllAudio]);

  // Reset round cleanly when the academic tier changes so fixed turn counts stay coherent
  useEffect(() => {
    if (lastTierRef.current === academicTier) return;
    lastTierRef.current = academicTier;
    resetRoundProgress();
    setGenerationNotice(null);
    const nextScenario = createInitialScenario(state);
    setScenario(nextScenario);
    void startSessionRecord(nextScenario);
  }, [academicTier, resetRoundProgress, startSessionRecord, state]);

  // Launch fresh matching scenario whenever a user clicks "Start This Scenario" from Step 2 Topics
  const lastLaunchKeyRef = useRef<number>(topicLaunchKey);
  useEffect(() => {
    if (topicLaunchKey === lastLaunchKeyRef.current) return;
    lastLaunchKeyRef.current = topicLaunchKey;
    resetRoundProgress();
    setGenerationNotice(null);
    const nextScenario = createInitialScenario(state);
    setScenario(nextScenario);
    void startSessionRecord(nextScenario);
  }, [topicLaunchKey, resetRoundProgress, startSessionRecord, state]);

  // Record the persona statement once when Turn 2 is reached and a session id exists
  useEffect(() => {
    if (activeTurn < 2 || !sessionId) return;
    if (personaRecordedForRef.current === sessionId) return;
    personaRecordedForRef.current = sessionId;
    void recordTurn({
      speaker: 'persona',
      text: scenario.personaStatement,
      stance: null,
      trustDelta: null,
      safeguardFlags: [],
      osmer: null,
    });
  }, [activeTurn, sessionId, scenario.personaStatement, recordTurn]);

  // Close the session once when supervisor critique is revealed
  useEffect(() => {
    if (
      !showingSupervisor ||
      !critique ||
      !critiqueRevealed ||
      !sessionId ||
      closedRef.current
    )
      return;
    closedRef.current = true;
    void closeSession(sessionId).catch(() => {
      // Degrade cleanly offline without surfacing errors
    });
  }, [showingSupervisor, critique, critiqueRevealed, sessionId]);

  const reduced = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (showingSupervisor && critique && critiqueRevealed) return;
    if (critiqueSealed && !critiqueRevealed) return;
    const timer = window.setTimeout(() => {
      const el = turnPanelRef.current;
      if (!el) return;
      el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [activeTurn, showingSupervisor, critique, critiqueSealed, critiqueRevealed]);

  useEffect(() => {
    if (!critiqueSealed || critiqueRevealed) return;
    const timer = window.setTimeout(() => {
      const el = sealedGateRef.current;
      if (!el) return;
      el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [critiqueSealed, critiqueRevealed]);

  useEffect(() => {
    if (!showingSupervisor || !critique || !critiqueRevealed) return;
    const el = critiqueRef.current;
    if (!el) return;
    const t = window.setTimeout(() => {
      el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [showingSupervisor, critique, critiqueRevealed]);

  const handleSelectOption = (idx: number) => {
    if (responseMode !== 'option' || selectedOptionIdx === idx) return;
    setSelectedOptionIdx(idx);
    const el = optionRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleUnlockCritique = () => {
    setCritiqueRevealed(true);
    setCritiqueSealed(false);
    setShowingSupervisor(true);
    const activeId = sessionIdRef.current ?? sessionId;
    if (activeId && !closedRef.current) {
      closedRef.current = true;
      void closeSession(activeId).catch(() => {
        // Degrade cleanly offline without surfacing errors
      });
    }
  };

  const activeDraftText =
    responseMode === 'custom'
      ? customResponseText
      : selectedOptionIdx !== null && scenario.responseOptions[selectedOptionIdx]
      ? scenario.responseOptions[selectedOptionIdx].text
      : '';

  const activeTurnDraftText =
    activeTurn === 3
      ? activeDraftText
      : activeTurn === 4
      ? followUpDrafts[4]
      : activeTurn === 5
      ? followUpDrafts[5]
      : '';

  const liveSafeguards = useMemo(
    () => analyzeSafeguards(activeTurnDraftText),
    [activeTurnDraftText]
  );

  const effectiveLiveAi =
    useLiveAi && creditMode === 'active' && serverLiveAiAvailable !== false;

  const handleSelectPersona = (nextPersona: PersonaId) => {
    onPersonaChange(nextPersona);
    setGenerationNotice(null);
    resetRoundProgress();

    if (nextPersona === 'custom') {
      const nextScenario = createInitialScenario({
        ...state,
        selectedPersona: 'custom',
        selectedTopicId: null,
      });
      setScenario(nextScenario);
      void startSessionRecord(nextScenario);
      return;
    }

    const { scenario: nextScenario, pickedId } = pickFreshScenario({
      personaId: nextPersona,
      recentPoolIds: state.recentPoolIds,
      language,
      origin: 'preset',
      tier: academicTier,
    });
    onRecordPoolId(pickedId);
    setScenario(nextScenario);
    void startSessionRecord(nextScenario);
  };

  const handleGenerateScenario = async (
    originRequested: OriginBadgeType = 'randomized'
  ) => {
    setGenerationNotice(null);

    if (selectedPersona === 'custom' && !effectiveLiveAi) {
      resetRoundProgress();
      const customScenario: ActiveScenarioSnapshot = {
        ...createInitialScenario({
          ...state,
          selectedPersona: 'custom',
          selectedTopicId: null,
        }),
        origin: 'custom',
        voiceGender: customVoiceGender,
        personaName:
          customPersonaName.trim() || (isAf ? 'Pasgemaakte Persona' : 'Custom Persona'),
        personaRoleLabel:
          customPersonaRole.trim() || (isAf ? 'Gemeentelid' : 'Congregational Voice'),
        missingGap:
          customContextGap.trim() ||
          profile.missingGaps.trim() ||
          (isAf
            ? 'Pasgemaakte gaping tussen teorie en praktyk.'
            : 'Custom gap between theory and practice.'),
        personaStatement:
          customStatement.trim() ||
          (isAf
            ? '“Ek wonder of iemand in die gemeente werklik verstaan waardeur ons gesin die afgelope jaar gaan.”'
            : '“I wonder if anyone in the congregation truly understands what our family has walked through this year.”'),
      };
      setScenario(customScenario);
      void startSessionRecord(customScenario);
      return;
    }

    if (effectiveLiveAi) {
      setIsGenerating(true);
      try {
        const resp = await fetch('/api/praxis/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            language,
            academicTier,
            personaId: selectedPersona,
            customPersonaName:
              selectedPersona === 'custom' ? customPersonaName : undefined,
            customPersonaRole:
              selectedPersona === 'custom' ? customPersonaRole : undefined,
            congregationName: profile.congregationName,
            activePractices: profile.activePractices,
            missingGaps: customContextGap || profile.missingGaps,
            generateTarget: 'full_scenario',
          }),
        });
        const payload = (await resp.json()) as {
          ok: boolean;
          message?: string;
          data?: {
            settingAndTime: string;
            activeInCongregation: string;
            missingGap: string;
            theoryPracticeBridge: string;
            contextSourceBadge: string;
            personaName: string;
            personaRoleLabel: string;
            personaStatement: string;
            personaSourceBadge: string;
            responseOptions: Array<{
              label: string;
              text: string;
              stance: ResponseStance;
              sourceBadge: string;
            }>;
          };
        };

        if (!resp.ok || !payload.ok || !payload.data) {
          setGenerationNotice(
            payload.message ||
              (isAf
                ? 'Regstreekse KI kon nie bereik word nie. Skakel na Plaaslike / Vanlyn Modus om dadelik voort te gaan.'
                : 'Live AI could not complete right now. Switch to Local/Offline Mode to continue uninterrupted.')
          );
          setIsGenerating(false);
          return;
        }

        const d = payload.data;
        const resolvedGender: VoiceGender =
          selectedPersona === 'custom'
            ? customVoiceGender
            : PERSONA_CATALOG.find((p) => p.id === selectedPersona)?.voiceGender ??
              'female';
        resetRoundProgress();
        const liveScenario: ActiveScenarioSnapshot = {
          id: `live-${Date.now()}`,
          personaId: selectedPersona,
          voiceGender: resolvedGender,
          origin: 'live_ai',
          settingAndTime: d.settingAndTime,
          activeInCongregation: d.activeInCongregation,
          missingGap: d.missingGap,
          theoryPracticeBridge: d.theoryPracticeBridge,
          contextSourceBadge: d.contextSourceBadge,
          personaName: d.personaName,
          personaRoleLabel: d.personaRoleLabel,
          personaStatement: d.personaStatement,
          personaSourceBadge: d.personaSourceBadge,
          responseOptions: (d.responseOptions ?? []).slice(0, 3).map((opt, idx) => ({
            id: `live-opt-${idx}`,
            label: opt.label,
            text: opt.text,
            stance: opt.stance,
            sourceBadge: opt.sourceBadge,
            origin: 'live_ai',
          })),
        };
        setScenario(liveScenario);
        void startSessionRecord(liveScenario);
        setIsGenerating(false);
        return;
      } catch {
        setGenerationNotice(
          isAf
            ? 'Geen verbinding met regstreekse KI-bediener nie (normaal in vanlyn/statiese .exe-gebruik). Skakel gerus na Plaaslike / Vanlyn Modus.'
            : 'Live AI endpoint is unreachable (expected in standalone offline/.exe mode). Switch to Local/Offline Mode to generate instantly.'
        );
        setIsGenerating(false);
        return;
      }
    }

    const targetPersona: Exclude<PersonaId, 'custom'> =
      selectedPersona === 'custom' ? 'ouderling' : selectedPersona;
    const { scenario: freshScenario, pickedId } = pickFreshScenario({
      personaId: targetPersona,
      recentPoolIds: state.recentPoolIds,
      language,
      origin: originRequested,
      tier: academicTier,
    });
    onRecordPoolId(pickedId);
    resetRoundProgress();
    setScenario(freshScenario);
    void startSessionRecord(freshScenario);
  };

  const handleRerandomizeOptions = () => {
    const targetPersona: Exclude<PersonaId, 'custom'> =
      selectedPersona === 'custom' ? 'lidmaat' : selectedPersona;
    const { scenario: donor, pickedId } = pickFreshScenario({
      personaId: targetPersona,
      recentPoolIds: state.recentPoolIds,
      language,
      origin: 'randomized',
      tier: academicTier,
    });
    onRecordPoolId(pickedId);

    const shuffled = [...donor.responseOptions].sort(() => Math.random() - 0.5);
    setScenario((prev) => ({
      ...prev,
      responseOptions: shuffled.map((opt) => ({ ...opt, origin: 'randomized' })),
    }));
    setSelectedOptionIdx(0);
    setResponseMode('option');
  };

  const playAudioSource = async (key: string, url: string) => {
    // True pause / resume on active audio stream
    if (playingAudioKey === key && audioRef.current) {
      if (isAudioPaused) {
        try {
          await audioRef.current.play();
          setIsAudioPaused(false);
        } catch {
          stopAllAudio();
        }
      } else {
        audioRef.current.pause();
        setIsAudioPaused(true);
      }
      return;
    }

    stopAllAudio();
    const audio = new Audio(url);
    audioRef.current = audio;
    setPlayingAudioKey(key);
    setIsAudioPaused(false);

    audio.ontimeupdate = () => {
      setAudioTime({
        current: audio.currentTime || 0,
        duration: Number.isFinite(audio.duration) ? audio.duration : 0,
      });
    };
    audio.onloadedmetadata = () => {
      setAudioTime({
        current: 0,
        duration: Number.isFinite(audio.duration) ? audio.duration : 0,
      });
    };
    audio.onended = () => {
      setPlayingAudioKey(null);
      setIsAudioPaused(false);
      setAudioTime({ current: 0, duration: 0 });
    };
    audio.onerror = () => {
      setPlayingAudioKey(null);
      setIsAudioPaused(false);
      setGenerationNotice(
        isAf
          ? 'Kon nie die oudio-lêer speel nie; die volledige teks bly beskikbaar.'
          : 'Could not play the audio file; the full transcript remains available.'
      );
    };

    try {
      await audio.play();
    } catch {
      setPlayingAudioKey(null);
      setIsAudioPaused(false);
    }
  };

  const handleLoadVoiceScenario = (
    persona: Exclude<PersonaId, 'custom'>,
    scenarioId: string
  ) => {
    stopAllAudio();
    onPersonaChange(persona);
    setGenerationNotice(null);
    const loaded = buildScenarioFromPoolEntry(scenarioId, language);
    if (!loaded) return;
    resetRoundProgress();
    setScenario(loaded);
    setActiveTurn(2);
    void startSessionRecord(loaded);
  };

  const speakWithDeviceVoice = (text: string, gender: VoiceGender) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setGenerationNotice(
        isAf
          ? 'Spraaksintese word nie in hierdie blaaier ondersteun nie; teksweergawe bly volledig aktief.'
          : 'Speech synthesis is unavailable in this browser; full text fallback remains active.'
      );
      return;
    }

    if (playingAudioKey === 'turn-2-speech') {
      stopAllAudio();
      return;
    }

    try {
      stopAllAudio();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'af' ? 'af-ZA' : 'en-ZA';
      const voices = window.speechSynthesis.getVoices();
      const targetLangPrefix = language === 'af' ? 'af' : 'en';
      const maleHints = ['male', 'david', 'mark', 'daniel', 'george', 'rory', 'man'];
      const femaleHints = ['female', 'zira', 'hazel', 'susan', 'libby', 'sonia', 'vrou'];
      const hints = gender === 'male' ? maleHints : femaleHints;

      const langVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith(targetLangPrefix)
      );
      const genderMatched =
        langVoices.find((v) =>
          hints.some((h) => v.name.toLowerCase().includes(h))
        ) ??
        voices.find((v) =>
          hints.some((h) => v.name.toLowerCase().includes(h))
        ) ??
        langVoices[0];

      if (genderMatched) {
        utterance.voice = genderMatched;
      }
      utterance.pitch = gender === 'male' ? 0.92 : 1.05;
      utterance.onend = () => {
        setPlayingAudioKey(null);
      };
      utterance.onerror = () => {
        setPlayingAudioKey(null);
      };
      setPlayingAudioKey('turn-2-speech');
      window.speechSynthesis.speak(utterance);
    } catch {
      setPlayingAudioKey(null);
    }
  };

  const handleSpeakPersona = async () => {
    if (scenario.localAudioUrl) {
      await playAudioSource('turn-2', scenario.localAudioUrl);
      return;
    }

    if (playingAudioKey === 'turn-2') {
      stopAllAudio();
      return;
    }

    if (effectiveLiveAi) {
      setIsLoadingTts(true);
      setGenerationNotice(null);
      try {
        const resp = await fetch('/api/praxis/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: scenario.personaStatement,
            voiceGender: scenario.voiceGender,
            language,
            roleStyle: scenario.personaRoleLabel,
          }),
        });
        const payload = (await resp.json()) as {
          ok: boolean;
          audioBase64?: string;
          mimeType?: string;
        };
        if (resp.ok && payload.ok && payload.audioBase64) {
          const dataUrl = `data:${payload.mimeType || 'audio/wav'};base64,${payload.audioBase64}`;
          setIsLoadingTts(false);
          await playAudioSource('turn-2', dataUrl);
          return;
        }
      } catch {
        // Fallback smoothly to device voice
      }
      setIsLoadingTts(false);
    }

    speakWithDeviceVoice(scenario.personaStatement, scenario.voiceGender);
  };

  const handleSubmitParticipantTurn = async () => {
    const text = activeTurnDraftText.trim();
    if (!text) return;

    const chosenOption =
      activeTurn === 3 && responseMode === 'option' && selectedOptionIdx !== null
        ? scenario.responseOptions[selectedOptionIdx]
        : null;

    const stance: ResponseStance =
      activeTurn > 3
        ? 'custom'
        : responseMode === 'custom'
        ? 'custom'
        : chosenOption?.stance ?? 'custom';
    const origin: OriginBadgeType =
      activeTurn > 3
        ? 'custom'
        : responseMode === 'custom'
        ? 'custom'
        : chosenOption?.origin ?? scenario.origin;

    const turnSafeguards = analyzeSafeguards(text);
    const turnSafeguardFlags = [
      ...turnSafeguards.coerciveMatches.map((m) => `coercive:${m}`),
      ...turnSafeguards.bypassingMatches.map((m) => `bypassing:${m}`),
      ...turnSafeguards.redFlagMatches.map((m) => `red_flag:${m}`),
    ];

    void recordTurn({
      speaker: 'student',
      text,
      stance,
      trustDelta: null,
      safeguardFlags: turnSafeguardFlags,
      osmer: null,
    });

    const updatedStudentTurns = [
      ...recordedStudentTurns.filter((item) => item.turn !== activeTurn),
      { turn: activeTurn, text, stance, origin },
    ].sort((a, b) => a.turn - b.turn);
    setRecordedStudentTurns(updatedStudentTurns);

    // If additional level-required student turns remain (Honours Turn 4, Doctoral Turns 4-5), advance now
    if (activeTurn < maxTurn) {
      setActiveTurn((activeTurn + 1) as RoundTurnNumber);
      return;
    }

    // Final student turn submitted — synthesize combined transcript, critique & rubric, then seal
    const initialEntry = updatedStudentTurns[0];
    const combinedText =
      updatedStudentTurns.length === 1
        ? updatedStudentTurns[0].text
        : updatedStudentTurns
            .map((entry) =>
              isAf
                ? `[Beurt 0${entry.turn}] ${entry.text}`
                : `[Turn 0${entry.turn}] ${entry.text}`
            )
            .join('\n\n');

    const safeguards = analyzeSafeguards(combinedText);
    const safeguardFlags = [
      ...safeguards.coerciveMatches.map((m) => `coercive:${m}`),
      ...safeguards.bypassingMatches.map((m) => `bypassing:${m}`),
      ...safeguards.redFlagMatches.map((m) => `red_flag:${m}`),
    ];
    const recordedTurnCount = 1 + updatedStudentTurns.length + 1;

    setSubmittedResponse({
      text: combinedText,
      stance: initialEntry?.stance ?? stance,
      origin: initialEntry?.origin ?? origin,
    });

    if (effectiveLiveAi) {
      setIsGenerating(true);
      setGenerationNotice(null);
      try {
        const resp = await fetch('/api/praxis/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            language,
            academicTier,
            personaId: selectedPersona,
            congregationName: profile.congregationName,
            generateTarget: 'supervisor_critique',
            personaStatement: scenario.personaStatement,
            participantResponse: combinedText,
            safeguardFlags,
          }),
        });
        const payload = (await resp.json()) as {
          ok: boolean;
          data?: SupervisorCritiqueData;
        };
        if (resp.ok && payload.ok && payload.data) {
          const liveAssessment = scoreFromCritique({
            critique: payload.data,
            safeguards,
            tier: academicTier,
            language,
            isLiveAi: true,
            turnCount: recordedTurnCount,
          });
          setCritique(payload.data);
          rubricAssessmentRef.current = liveAssessment;
          setRubricAssessment(liveAssessment);
          void recordTurn({
            speaker: 'supervisor',
            text: payload.data.holismSummary,
            stance: initialEntry?.stance ?? stance,
            trustDelta: null,
            safeguardFlags: [],
            osmer: null,
            assessment: liveAssessment,
          });
          setCritiqueSealed(true);
          setIsGenerating(false);
          return;
        }
      } catch {
        // Smooth local fallback
      }
      setIsGenerating(false);
    }

    const localCritique = buildLocalSupervisorCritique({
      scenarioId: scenario.id,
      stance: initialEntry?.stance ?? stance,
      language,
      tier: academicTier,
      safeguards,
    });
    const localAssessment = scoreFromCritique({
      critique: localCritique,
      safeguards,
      tier: academicTier,
      language,
      isLiveAi: false,
      turnCount: recordedTurnCount,
    });
    setCritique(localCritique);
    rubricAssessmentRef.current = localAssessment;
    setRubricAssessment(localAssessment);
    void recordTurn({
      speaker: 'supervisor',
      text: localCritique.holismSummary,
      stance: initialEntry?.stance ?? stance,
      trustDelta: null,
      safeguardFlags: [],
      osmer: null,
      assessment: localAssessment,
    });
    setCritiqueSealed(true);
  };

  const handleCopyWorkshopNotes = async () => {
    if (!submittedResponse || !critique) return;
    const text = formatWorkshopExportText({
      language,
      tier: selectedTierObj,
      congregationName: profile.congregationName,
      scenario,
      participantResponse: submittedResponse.text,
      critique,
      safeguards: analyzeSafeguards(submittedResponse.text),
      rubricAssessment,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 3000);
    } catch {
      setGenerationNotice(
        isAf
          ? 'Kon nie na knipbord kopieer nie—gebruik asseblief die Aflaai-knoppie hiernaas.'
          : 'Could not copy to clipboard—please use the Download button alongside.'
      );
    }
  };

  const handleDownloadWorkshopNotes = () => {
    if (!submittedResponse || !critique) return;
    const text = formatWorkshopExportText({
      language,
      tier: selectedTierObj,
      congregationName: profile.congregationName,
      scenario,
      participantResponse: submittedResponse.text,
      critique,
      safeguards: analyzeSafeguards(submittedResponse.text),
      rubricAssessment,
    });
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `koinonia-praxis-werkswinkel-${scenario.personaId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isTurn2AudioActive =
    playingAudioKey === 'turn-2' || playingAudioKey === 'turn-2-speech';

  return (
    <section className="bg-slate-50 py-8 lg:py-10">
      <div className="mx-auto max-w-6xl px-6">
        {/* Top Breadcrumb + Session Toolbar */}
        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <button
                type="button"
                onClick={onReturnToTracks}
                className="font-medium text-slate-600 hover:text-sky-900 hover:underline cursor-pointer"
              >
                {isAf ? '01. Vlakke' : '01. Tracks'}
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onReturnToTopics}
                className="inline-flex items-center gap-1 font-medium text-sky-900 hover:underline cursor-pointer"
              >
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>{isAf ? '02. Onderwerp & Profiel' : '02. Topic & Profile'}</span>
              </button>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-sky-900">{selectedTierObj.code}</span>
            </div>

            <h1 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {activeTopic
                ? t(activeTopic.title, language)
                : isAf
                ? 'Aktiewe Pastorale Oefening & Rolspel'
                : 'Active Pastoral Practice & Roleplay'}
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              {t(selectedTierObj.title, language)}
              {profile.congregationName.trim()
                ? ` · ${profile.congregationName.trim()}`
                : ''}
            </p>
          </div>

          {/* Workspace Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Quick Language Toggle */}
            <div
              role="group"
              aria-label={isAf ? 'Taal' : 'Language'}
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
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
              onClick={() => onAvatarVisibleChange(!avatarPrefs.visible)}
              aria-pressed={avatarPrefs.visible}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {avatarPrefs.visible ? (
                <Eye className="h-3.5 w-3.5 text-sky-800" aria-hidden="true" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
              <span>
                {avatarPrefs.visible
                  ? isAf
                    ? 'Avatars: Aan'
                    : 'Avatars: On'
                  : isAf
                  ? 'Avatars: Af'
                  : 'Avatars: Off'}
              </span>
            </button>

            {avatarPrefs.visible && (
              <div
                role="group"
                aria-label={isAf ? 'Avatar-styl' : 'Avatar style'}
                className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={avatarPrefs.style === 'illustrated'}
                  onClick={() => onAvatarStyleChange('illustrated')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    avatarPrefs.style === 'illustrated'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isAf ? 'Portret' : 'Illustrated'}
                </button>
                <button
                  type="button"
                  aria-pressed={avatarPrefs.style === 'emblem'}
                  onClick={() => onAvatarStyleChange('emblem')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    avatarPrefs.style === 'emblem'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isAf ? 'Embleem' : 'Emblem'}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setUseLiveAi((prev) => !prev)}
              disabled={creditMode !== 'active' || serverLiveAiAvailable === false}
              aria-pressed={effectiveLiveAi}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                creditMode !== 'active' || serverLiveAiAvailable === false
                  ? 'border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed'
                  : effectiveLiveAi
                  ? 'border-indigo-700 bg-indigo-50 text-indigo-950 cursor-pointer'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {effectiveLiveAi
                  ? isAf
                    ? 'Regstreekse KI'
                    : 'Live AI Mode'
                  : isAf
                  ? 'Plaaslike Modus'
                  : 'Local Mode'}
              </span>
            </button>

            <button
              type="button"
              disabled={isGenerating}
              onClick={() => handleGenerateScenario('randomized')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-800 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-900 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isGenerating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isAf ? 'Nuwe Scenario' : 'New Scenario'}</span>
            </button>
          </div>
        </div>

        {/* Non-blocking Fallback Notice (only shown if active Live AI call falls back) */}
        {generationNotice && (
          <div
            role="status"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <p className="font-semibold">{generationNotice}</p>
              </div>
            </div>
            {creditMode === 'active' && (
              <button
                type="button"
                onClick={() => {
                  setUseLiveAi(false);
                  setGenerationNotice(null);
                  onSwitchToOfflineMode();
                }}
                className="rounded-md border border-amber-400 bg-white px-3 py-1.5 text-xs font-medium text-amber-950 hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isAf
                  ? 'Skakel na Plaaslike Modus'
                  : 'Switch to Local Mode'}
              </button>
            )}
          </div>
        )}

        {/* Integrated Persona Picker with Matched Recorded AF/EN Voices */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {PERSONA_CATALOG.map((persona) => {
            const isSelected = persona.id === selectedPersona;
            const voiceEntries =
              persona.id === 'custom'
                ? []
                : ROLEPLAY_SCENARIO_POOL.filter(
                    (entry) =>
                      entry.personaId === persona.id &&
                      Boolean(entry.localAudioByLang || entry.localAudioUrl)
                  );

            const cardGender: VoiceGender =
              persona.id === 'custom'
                ? customVoiceGender
                : scenario.personaId === persona.id
                ? scenario.voiceGender
                : persona.voiceGender;

            return (
              <div
                key={persona.id}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                  isSelected
                    ? 'border-sky-700 bg-white shadow-sm'
                    : 'border-slate-200 bg-white/75 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectPersona(persona.id)}
                  className="flex items-start gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  {avatarPrefs.visible && (
                    <RoleplayAvatar
                      role={persona.id}
                      gender={cardGender}
                      style={avatarPrefs.style}
                      size="sm"
                      label={t(persona.title, language)}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900">
                      {t(persona.title, language)}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-sky-900">
                      {t(persona.roleTag, language)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {t(persona.shortSummary, language)}
                    </p>
                  </div>
                </button>

                {voiceEntries.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-slate-100 pt-2.5">
                    {voiceEntries.map((voiceEntry) => {
                      const testKey = `test-${voiceEntry.id}`;
                      const isTestingVoice = playingAudioKey === testKey;
                      const voiceCode = voiceEntry.id.slice(-2);
                      const isActiveInStage = scenario.id === voiceEntry.id;
                      const langAudioUrl = resolveScenarioAudioUrl(voiceEntry, language);
                      const fallbackAfUrl =
                        voiceEntry.localAudioByLang?.af ?? voiceEntry.localAudioUrl;
                      const previewUrl = langAudioUrl ?? fallbackAfUrl;
                      const isAfOnlyInEn =
                        language === 'en' && !langAudioUrl && Boolean(fallbackAfUrl);

                      return (
                        <div
                          key={voiceEntry.id}
                          className="flex items-center justify-between gap-2"
                        >
                          {previewUrl ? (
                            <button
                              type="button"
                              onClick={() => playAudioSource(testKey, previewUrl)}
                              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {isTestingVoice && !isAudioPaused ? (
                                <Pause className="h-3 w-3 text-sky-800" aria-hidden="true" />
                              ) : (
                                <Play className="h-3 w-3 text-sky-800" aria-hidden="true" />
                              )}
                              <span>
                                {isTestingVoice && !isAudioPaused
                                  ? isAf
                                    ? 'Pouseer'
                                    : 'Pause'
                                  : isAf
                                  ? `Stem ${voiceCode}`
                                  : isAfOnlyInEn
                                  ? `Voice ${voiceCode} (AF)`
                                  : `Voice ${voiceCode}`}
                              </span>
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-500">
                              {isAf ? `Stem ${voiceCode}` : `Voice ${voiceCode}`}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              handleLoadVoiceScenario(
                                persona.id as Exclude<PersonaId, 'custom'>,
                                voiceEntry.id
                              )
                            }
                            className={`text-[11px] font-semibold underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
                              isActiveInStage
                                ? 'text-teal-800 hover:text-teal-900'
                                : 'text-sky-900 hover:text-sky-700'
                            }`}
                          >
                            {isAf ? 'Laai Beurt 2' : 'Load Turn 2'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Custom Persona Builder when Custom is active */}
        {selectedPersona === 'custom' && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-sm font-semibold text-slate-900">
                {academicTier === 'entry'
                  ? isAf
                    ? 'Skep Jou Eie Gemeenskaps- of Groep-Situasie'
                    : 'Create Your Own Community or Group Situation'
                  : isAf
                  ? 'Pasgemaakte Scenario & Persona-Opstelling'
                  : 'Custom Scenario & Persona Builder'}
              </h2>
              <OriginMetaText origin="custom" language={language} />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="custom-persona-name"
                  className="block text-xs font-medium text-slate-700"
                >
                  {isAf ? 'Persona Naam' : 'Persona Name'}
                </label>
                <input
                  id="custom-persona-name"
                  type="text"
                  value={customPersonaName}
                  onChange={(e) => setCustomPersonaName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-persona-role"
                  className="block text-xs font-medium text-slate-700"
                >
                  {isAf ? 'Rol in Gemeente / Gemeenskap' : 'Role in Congregation / Community'}
                </label>
                <input
                  id="custom-persona-role"
                  type="text"
                  value={customPersonaRole}
                  onChange={(e) => setCustomPersonaRole(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-gap"
                  className="block text-xs font-medium text-slate-700"
                >
                  {isAf ? 'Waargenome Sorg-Gaping' : 'Observed Care Gap'}
                </label>
                <input
                  id="custom-gap"
                  type="text"
                  value={customContextGap}
                  onChange={(e) => setCustomContextGap(e.target.value)}
                  placeholder={
                    isAf
                      ? 'bv. Jong ouers ervaar oordeel oor erediens-onrus...'
                      : 'e.g. Young parents feel judged during worship...'
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-statement"
                  className="block text-xs font-medium text-slate-700"
                >
                  {isAf ? 'Openingsteks van Persona' : 'Persona Opening Statement'}
                </label>
                <input
                  id="custom-statement"
                  type="text"
                  value={customStatement}
                  onChange={(e) => setCustomStatement(e.target.value)}
                  placeholder={
                    isAf
                      ? 'bv. “Ons oorweeg om nie meer Sondae in te kom nie...”'
                      : 'e.g. “We are considering stepping back from Sundays...”'
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>
              <div className="md:col-span-2 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="block text-xs font-medium text-slate-700">
                    {isAf
                      ? 'Stemgeslag vir Avatar & Spraak'
                      : 'Voice Gender for Avatar & Speech'}
                  </span>
                  <div className="mt-1.5 inline-flex rounded-lg border border-slate-300 bg-slate-50 p-1">
                    <button
                      type="button"
                      aria-pressed={customVoiceGender === 'male'}
                      onClick={() => setCustomVoiceGender('male')}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                        customVoiceGender === 'male'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {isAf ? 'Manlike Stem' : 'Male Voice'}
                    </button>
                    <button
                      type="button"
                      aria-pressed={customVoiceGender === 'female'}
                      onClick={() => setCustomVoiceGender('female')}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                        customVoiceGender === 'female'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {isAf ? 'Vroulike Stem' : 'Female Voice'}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleGenerateScenario('custom')}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {isAf
                      ? 'Pas Pasgemaakte Scenario Toe'
                      : 'Apply Custom Scenario'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Fixed Level-Aware Turn Count Declaration & Stepper */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-700">
              {levelConfig.declaration[language]}
            </span>
            <span className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono font-semibold text-sky-900">
              {showingSupervisor && critiqueRevealed
                ? isAf
                  ? `${formatTurnCounter(maxTurn, maxTurn, language)} · Studieleier`
                  : `${formatTurnCounter(maxTurn, maxTurn, language)} · Supervisor`
                : formatTurnCounter(activeTurn, maxTurn, language)}
            </span>
          </div>

          <div
            role="tablist"
            aria-label={isAf ? 'Spreekbeurt-stappe' : 'Turn workflow steps'}
            className={`mt-3 grid grid-cols-2 gap-2 ${
              maxTurn === 3
                ? 'lg:grid-cols-4'
                : maxTurn === 4
                ? 'lg:grid-cols-5'
                : 'lg:grid-cols-6'
            }`}
          >
            {levelConfig.steps.map((step) => {
              const highestUnlocked = Math.max(
                activeTurn,
                ...recordedStudentTurns.map((tItem) =>
                  Math.min(maxTurn, tItem.turn + 1)
                ),
                2
              );
              const isDisabled =
                step.turn > 2 &&
                step.turn > highestUnlocked &&
                !critiqueRevealed;
              const isCurrent = !showingSupervisor && activeTurn === step.turn;
              const isDone =
                showingSupervisor ||
                activeTurn > step.turn ||
                (step.turn >= 3 &&
                  recordedStudentTurns.some((tItem) => tItem.turn === step.turn));
              return (
                <button
                  key={step.turn}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  disabled={isDisabled}
                  onClick={() => {
                    setShowingSupervisor(false);
                    setActiveTurn(step.turn);
                  }}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-sky-700 bg-sky-800 text-white'
                      : isDisabled
                      ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  <span className="truncate">{step.label[language]}</span>
                  {isDone && !isCurrent && (
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={showingSupervisor && critiqueRevealed}
              disabled={!critique || !critiqueRevealed}
              onClick={() => setShowingSupervisor(true)}
              className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                showingSupervisor && critiqueRevealed
                  ? 'border-sky-700 bg-sky-800 text-white'
                  : !critique || !critiqueRevealed
                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
              }`}
            >
              <span className="truncate">
                {isAf ? 'Studieleier & Rubriek' : 'Supervisor & Rubric'}
              </span>
              {critique && critiqueRevealed && !showingSupervisor && (
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-teal-700"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {/* Active Turn Stage */}
        <div ref={turnPanelRef} className="mt-5 scroll-mt-24">
          {/* TURN 1: KONTEKS & PROFILERING */}
          {activeTurn === 1 && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3.5">
                  {avatarPrefs.visible && (
                    <RoleplayAvatar
                      role="context"
                      style={avatarPrefs.style}
                      size="md"
                      label={isAf ? 'Konteks & Profilering' : 'Context & Profiling'}
                    />
                  )}
                  <div>
                    <p className="font-mono text-xs font-medium text-sky-900">
                      {isAf
                        ? 'Beurt 01 · Konteks & Profilering (Wie & Waar)'
                        : 'Turn 01 · Context & Profiling (Who & Where)'}
                    </p>
                    <h2 className="mt-0.5 text-lg font-semibold text-slate-900">
                      {scenario.settingAndTime}
                    </h2>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <OriginMetaText origin={scenario.origin} language={language} />
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <SourceMetaLine source={scenario.contextSourceBadge} language={language} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-teal-900">
                    {isAf ? 'Wat is Aktief in die Gemeente' : 'Active in the Congregation'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {scenario.activeInCongregation}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-amber-900">
                    {isAf ? 'Wat Ontbreek (Sorg-Gaping)' : 'What Is Missing (Care Gap)'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {scenario.missingGap}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-sky-900">
                    {isAf ? 'Teorie vs. Praktyk Brug' : 'Theory vs. Practice Bridge'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {scenario.theoryPracticeBridge}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => handleGenerateScenario('randomized')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAf ? 'Hergenereer Konteks' : 'Re-randomize Context'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTurn(2)}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {isAf
                      ? 'Gaan na Beurt 2: Rolspeler Praat'
                      : 'Continue to Turn 2: Persona Speaking'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* TURN 2: ROLSPELER / PERSONA */}
          {activeTurn === 2 && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3.5">
                  {avatarPrefs.visible && (
                    <RoleplayAvatar
                      role={scenario.personaId}
                      gender={scenario.voiceGender}
                      style={avatarPrefs.style}
                      size="lg"
                      label={scenario.personaName}
                    />
                  )}
                  <div>
                    <p className="font-mono text-xs font-medium text-sky-900">
                      {isAf
                        ? `Beurt 02 · Rolspeler aan die Woord — ${scenario.personaName}`
                        : `Turn 02 · Persona Speaking — ${scenario.personaName}`}
                    </p>
                    <h2 className="mt-0.5 text-lg font-semibold text-slate-900">
                      {scenario.personaName} ·{' '}
                      <span className="font-normal text-slate-600">
                        {scenario.personaRoleLabel}
                      </span>
                    </h2>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <OriginMetaText origin={scenario.origin} language={language} />
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <SourceMetaLine source={scenario.personaSourceBadge} language={language} />
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/80 p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="font-medium text-sky-900">
                    {scenario.voiceGender === 'male'
                      ? isAf
                        ? 'Stemprofiel: Manlike Stem'
                        : 'Voice Profile: Male Voice'
                      : isAf
                      ? 'Stemprofiel: Vroulike Stem'
                      : 'Voice Profile: Female Voice'}
                    {scenario.audioBadgeLabel ? ` · ${scenario.audioBadgeLabel}` : ''}
                  </span>
                  {playingAudioKey === 'turn-2' && audioTime.duration > 0 && (
                    <span className="font-mono tabular-nums text-slate-600">
                      {audioTime.current.toFixed(1)}s / {audioTime.duration.toFixed(1)}s
                    </span>
                  )}
                </div>

                <p className="text-lg leading-relaxed text-slate-900">
                  {scenario.personaStatement}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={isLoadingTts}
                      onClick={handleSpeakPersona}
                      className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-4 py-2 text-xs font-medium text-white hover:bg-sky-900 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isLoadingTts ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : playingAudioKey === 'turn-2' && !isAudioPaused ? (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : playingAudioKey === 'turn-2-speech' ? (
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : scenario.localAudioUrl ? (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {playingAudioKey === 'turn-2'
                          ? isAudioPaused
                            ? isAf
                              ? 'Hervat Stem'
                              : 'Resume Voice'
                            : isAf
                            ? 'Pouseer Stem'
                            : 'Pause Voice'
                          : playingAudioKey === 'turn-2-speech'
                          ? isAf
                            ? 'Stop Voorlesing'
                            : 'Stop Reading'
                          : scenario.localAudioUrl
                          ? isAf
                            ? 'Speel Opgeneemde Stem'
                            : 'Play Recorded Voice'
                          : effectiveLiveAi
                          ? isAf
                            ? 'Speel KI-Stem (Geslagsgepas)'
                            : 'Play AI Voice (Gender-Matched)'
                          : isAf
                          ? 'Lees Hardop (Teks-Terugval)'
                          : 'Read Aloud (Text Fallback)'}
                      </span>
                    </button>

                    {isTurn2AudioActive && (
                      <button
                        type="button"
                        onClick={stopAllAudio}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Square className="h-3 w-3" aria-hidden="true" />
                        <span>{isAf ? 'Stop' : 'Stop'}</span>
                      </button>
                    )}
                  </div>

                  <span className="text-xs text-slate-500">
                    {isAf
                      ? `Vlak: ${t(selectedTierObj.title, language)}`
                      : `Track: ${t(selectedTierObj.title, language)}`}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTurn(1)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isAf ? 'Terug na Konteks' : 'Back to Context'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGenerateScenario('randomized')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isAf ? 'Nuwe Rolspeler-beurt' : 'Fresh Persona Turn'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTurn(3)}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {isAf
                      ? 'Gaan na Beurt 3: Jou Spreekbeurt'
                      : 'Respond in Turn 3: Your Turn'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* TURNS 3..5 & SUPERVISOR: 2-Zone Pastoral Encounter Layout */}
          {activeTurn >= 3 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              {/* Pinned Left Column: "In Conversation With..." Reference Card */}
              <aside className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4 lg:sticky lg:top-20">
                <p className="font-mono text-xs font-medium text-sky-900">
                  {isAf ? 'In Gesprek Met' : 'In Conversation With'}
                </p>

                <div className="mt-3 flex items-center gap-3 border-b border-slate-100 pb-4">
                  {avatarPrefs.visible && (
                    <RoleplayAvatar
                      role={scenario.personaId}
                      gender={scenario.voiceGender}
                      style={avatarPrefs.style}
                      size="md"
                      label={scenario.personaName}
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {scenario.personaName}
                    </p>
                    <p className="text-xs text-slate-600 truncate">
                      {scenario.personaRoleLabel}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-800">
                  {scenario.personaStatement}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isLoadingTts}
                    onClick={handleSpeakPersona}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {playingAudioKey === 'turn-2' && !isAudioPaused ? (
                      <Pause className="h-3.5 w-3.5 text-sky-800" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5 text-sky-800" aria-hidden="true" />
                    )}
                    <span>
                      {isTurn2AudioActive && !isAudioPaused
                        ? isAf
                          ? 'Pouseer Stem'
                          : 'Pause Voice'
                        : isAf
                        ? 'Hoor Weer'
                        : 'Replay Voice'}
                    </span>
                  </button>

                  {isTurn2AudioActive && (
                    <button
                      type="button"
                      onClick={stopAllAudio}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <Square className="h-3 w-3" aria-hidden="true" />
                      <span>{isAf ? 'Stop' : 'Stop'}</span>
                    </button>
                  )}
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <p className="font-semibold text-slate-800">
                    {isAf ? 'Konteks-gaping:' : 'Care Gap:'}
                  </p>
                  <p className="mt-1 leading-relaxed">{scenario.missingGap}</p>
                </div>
              </aside>

              {/* Right Column: Student Turns (3, 4, 5), Sealed Gate, or Supervisor Reflection */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8 lg:p-8">
                {/* TURN 3: JOU SPREEKBEURT */}
                {!showingSupervisor && activeTurn === 3 && !critiqueSealed && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                      <div className="flex items-center gap-3.5">
                        {avatarPrefs.visible && (
                          <RoleplayAvatar
                            role="participant"
                            style={avatarPrefs.style}
                            size="md"
                            label={isAf ? 'Deelnemer / Student' : 'Participant / Student'}
                          />
                        )}
                        <div>
                          <p className="font-mono text-xs font-medium text-sky-900">
                            {isAf
                              ? 'Beurt 03 · Jou Spreekbeurt (Deelnemer / Fasiliteerder)'
                              : 'Turn 03 · Your Turn (Participant / Facilitator)'}
                          </p>
                          <h2 className="mt-0.5 text-lg font-semibold text-slate-900">
                            {isAf
                              ? `Reageer op ${scenario.personaName}`
                              : `Respond to ${scenario.personaName}`}
                          </h2>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleRerandomizeOptions}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isAf ? 'Hergenereer Opsies' : 'Re-randomize Options'}
                        </span>
                      </button>
                    </div>

                    {/* Mode toggle: Select Option vs Custom Response */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        aria-pressed={responseMode === 'option'}
                        onClick={() => setResponseMode('option')}
                        className={`rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                          responseMode === 'option'
                            ? 'border-sky-700 bg-sky-50 text-sky-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {isAf ? 'Kies ’n Voorgestelde Opsie' : 'Choose a Response Option'}
                      </button>
                      <button
                        type="button"
                        aria-pressed={responseMode === 'custom'}
                        onClick={() => setResponseMode('custom')}
                        className={`rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                          responseMode === 'custom'
                            ? 'border-sky-700 bg-sky-50 text-sky-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {isAf ? 'Skryf Eie Antwoord' : 'Write Custom Response'}
                      </button>
                    </div>

                    {responseMode === 'option' ? (
                      <div className="mt-4 space-y-3">
                        {scenario.responseOptions.map((option, idx) => {
                          const isSelected = selectedOptionIdx === idx;
                          return (
                            <button
                              key={option.id}
                              ref={(el) => {
                                optionRefs.current[idx] = el;
                              }}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleSelectOption(idx)}
                              className={`block w-full scroll-mt-24 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-sky-700 bg-sky-50/40 shadow-sm'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-slate-900">
                                  {idx + 1}. {option.label}
                                </span>
                                <div className="flex flex-wrap items-center gap-2">
                                  <OriginMetaText origin={option.origin} language={language} />
                                  <span className="text-slate-300" aria-hidden="true">
                                    ·
                                  </span>
                                  <SourceMetaLine
                                    source={option.sourceBadge}
                                    language={language}
                                  />
                                </div>
                              </div>
                              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                                {option.text}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="mt-4">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="custom-response-textarea"
                            className="text-xs font-semibold text-slate-800"
                          >
                            {isAf
                              ? 'Jou Eie Pastorale Reaksie'
                              : 'Your Custom Pastoral Response'}
                          </label>
                          <OriginMetaText origin="custom" language={language} />
                        </div>
                        <textarea
                          id="custom-response-textarea"
                          rows={4}
                          value={customResponseText}
                          onChange={(e) => setCustomResponseText(e.target.value)}
                          placeholder={
                            isAf
                              ? 'Skryf jou luisterende, toestemming-gedrewe reaksie sonder dwingende woorde of kitsoplossings...'
                              : 'Write an attentive, consent-respecting response free of coercive phrasing or spiritual bypassing...'
                          }
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                        />
                      </div>
                    )}

                    {/* Live Safeguard Analyzer */}
                    <div
                      className={`mt-5 rounded-xl border p-4 ${
                        liveSafeguards.hasIssues
                          ? 'border-amber-300 bg-amber-50/70'
                          : 'border-teal-200 bg-teal-50/40'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {liveSafeguards.hasIssues ? (
                          <ShieldAlert
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-800"
                            aria-hidden="true"
                          />
                        ) : (
                          <ShieldCheck
                            className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                            aria-hidden="true"
                          />
                        )}
                        <div className="text-xs leading-relaxed">
                          <p className="font-semibold text-slate-900">
                            {liveSafeguards.hasIssues
                              ? isAf
                                ? 'Waarborg- & Taalwaarskuwing Bespeur'
                                : 'Safeguard & Language Advisory Detected'
                              : isAf
                              ? 'Taal- & Grenskontrole Helder'
                              : 'Language & Boundary Check Clear'}
                          </p>
                          {liveSafeguards.coerciveMatches.length > 0 && (
                            <p className="mt-1 text-amber-950">
                              {isAf ? 'Dwingende frases gevind:' : 'Coercive phrasing flagged:'}{' '}
                              <span className="font-mono font-medium">
                                {liveSafeguards.coerciveMatches.join(', ')}
                              </span>
                            </p>
                          )}
                          {liveSafeguards.bypassingMatches.length > 0 && (
                            <p className="mt-1 text-amber-950">
                              {isAf
                                ? 'Moontlike geestelike omseiling:'
                                : 'Possible spiritual bypassing:'}{' '}
                              <span className="font-mono font-medium">
                                {liveSafeguards.bypassingMatches.join(', ')}
                              </span>
                            </p>
                          )}
                          {liveSafeguards.redFlagMatches.length > 0 && (
                            <p className="mt-1 font-semibold text-red-800">
                              {isAf
                                ? 'Rooi Vlag (Kliniese/Krisis-verwysing):'
                                : 'Red Flag (Clinical/Crisis Referral):'}{' '}
                              <span className="font-mono">
                                {liveSafeguards.redFlagMatches.join(', ')}
                              </span>
                            </p>
                          )}
                          {!liveSafeguards.hasIssues && (
                            <p className="mt-1 text-slate-700">
                              {isAf
                                ? 'Geen dwingende opdragte of geestelike omseiling in jou geselekteerde reaksie opgespoor nie.'
                                : 'No coercive directives or spiritual bypassing detected in your active draft.'}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() => setActiveTurn(2)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isAf ? 'Terug na Rolspeler' : 'Back to Persona'}</span>
                      </button>

                      <button
                        type="button"
                        disabled={!activeDraftText.trim() || isGenerating}
                        onClick={handleSubmitParticipantTurn}
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-900 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isGenerating ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>
                          {activeTurn < maxTurn
                            ? isAf
                              ? `Teken Beurt 0${activeTurn} aan & gaan na Beurt 0${activeTurn + 1}`
                              : `Record Turn 0${activeTurn} & continue to Turn 0${activeTurn + 1}`
                            : isAf
                            ? 'Dien finale beurt in & verseël sessie'
                            : 'Submit final turn & seal session'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {/* FOLLOW-UP STUDENT TURNS (Honours Turn 4, Doctoral Turns 4 & 5) */}
                {!showingSupervisor &&
                  (activeTurn === 4 || activeTurn === 5) &&
                  !critiqueSealed && (() => {
                    const currentStep = levelConfig.steps.find(
                      (s) => s.turn === activeTurn
                    );
                    const draftValue = followUpDrafts[activeTurn];
                    const priorTurns = recordedStudentTurns.filter(
                      (entry) => entry.turn < activeTurn
                    );
                    return (
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                          <div className="flex items-center gap-3.5">
                            {avatarPrefs.visible && (
                              <RoleplayAvatar
                                role="participant"
                                style={avatarPrefs.style}
                                size="md"
                                label={isAf ? 'Deelnemer / Student' : 'Participant / Student'}
                              />
                            )}
                            <div>
                              <p className="font-mono text-xs font-medium text-sky-900">
                                {currentStep?.promptHeading[language]}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                {currentStep?.promptSub[language]}
                              </p>
                            </div>
                          </div>
                          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
                            {formatTurnCounter(activeTurn, maxTurn, language)}
                          </span>
                        </div>

                        {priorTurns.length > 0 && (
                          <div className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                              {isAf ? 'Vorige aangetekende beurte' : 'Previously recorded turns'}
                            </p>
                            {priorTurns.map((entry) => (
                              <p
                                key={entry.turn}
                                className="text-xs leading-relaxed text-slate-700"
                              >
                                <span className="font-mono font-semibold text-sky-900">
                                  {isAf ? `Beurt 0${entry.turn}:` : `Turn 0${entry.turn}:`}
                                </span>{' '}
                                “{entry.text}”
                              </p>
                            ))}
                          </div>
                        )}

                        <div className="mt-5">
                          <label
                            htmlFor={`followup-turn-${activeTurn}`}
                            className="block text-xs font-semibold text-slate-800"
                          >
                            {isAf
                              ? `Jou reaksie vir Beurt 0${activeTurn}`
                              : `Your response for Turn 0${activeTurn}`}
                          </label>
                          <textarea
                            id={`followup-turn-${activeTurn}`}
                            rows={5}
                            value={draftValue}
                            onChange={(e) =>
                              setFollowUpDrafts((prev) => ({
                                ...prev,
                                [activeTurn]: e.target.value,
                              }))
                            }
                            placeholder={currentStep?.placeholder[language] ?? ''}
                            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                          />
                        </div>

                        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
                          <p className="font-semibold text-slate-800">
                            {isAf ? 'Lewendige Taal- & Grenskontrole' : 'Live Language & Boundary Check'}
                          </p>
                          {liveSafeguards.hasIssues ? (
                            <p className="mt-1 text-amber-900">
                              {isAf ? 'Opgespoor:' : 'Detected:'}{' '}
                              {[
                                ...liveSafeguards.coerciveMatches,
                                ...liveSafeguards.bypassingMatches,
                                ...liveSafeguards.redFlagMatches,
                              ].join(', ')}
                            </p>
                          ) : (
                            <p className="mt-1 text-slate-700">
                              {isAf
                                ? 'Geen dwingende opdragte of geestelike omseiling in hierdie beurt opgespoor nie.'
                                : 'No coercive directives or spiritual bypassing detected in this turn.'}
                            </p>
                          )}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveTurn((activeTurn - 1) as RoundTurnNumber)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {isAf
                                ? `Terug na Beurt 0${activeTurn - 1}`
                                : `Back to Turn 0${activeTurn - 1}`}
                            </span>
                          </button>

                          <button
                            type="button"
                            disabled={!draftValue.trim() || isGenerating}
                            onClick={handleSubmitParticipantTurn}
                            className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-900 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {isGenerating ? (
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            ) : (
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            )}
                            <span>
                              {activeTurn < maxTurn
                                ? isAf
                                  ? `Teken Beurt 0${activeTurn} aan & gaan na Beurt 0${activeTurn + 1}`
                                  : `Record Turn 0${activeTurn} & continue to Turn 0${activeTurn + 1}`
                                : isAf
                                ? 'Dien finale beurt in & verseël sessie'
                                : 'Submit final turn & seal session'}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                {/* SEALED CRITIQUE GATE (RESEARCH CONDITION) */}
                {critiqueSealed && !critiqueRevealed && (
                  <div ref={sealedGateRef} className="space-y-6 py-4 scroll-mt-24">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
                      <p className="text-sm leading-relaxed text-slate-800">
                        {isAf
                          ? 'Jou antwoord is aangeteken. Die studieleier se terugvoer word ontsluit wanneer jy die sessie sluit.'
                          : 'Your answer has been recorded. The supervisor feedback unlocks when you close the session.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleUnlockCritique}
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {isAf
                            ? 'Sluit sessie en ontsluit terugvoer'
                            : 'Close session & unlock feedback'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleUnlockCritique}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {isAf ? 'Wys my terugvoer' : 'Show me the feedback'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {/* SUPERVISOR REFLECTION & RUBRIC + COMPLETED STATE */}
                {showingSupervisor && critique && submittedResponse && critiqueRevealed && (
                  <div ref={critiqueRef} className="scroll-mt-24">
                    <div
                      role="status"
                      className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal-300 bg-teal-50 px-5 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-teal-800"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-teal-950">
                            {isAf
                              ? 'Rolspel Voltooi / Roleplay Completed'
                              : 'Roleplay Completed / Rolspel Voltooi'}
                          </p>
                          <p className="text-xs text-teal-900">
                            {isAf
                              ? 'Al vier spreekbeurte is afgehandel. Gebruik die opsomming hieronder vir gemeentelike of akademiese nabetragting.'
                              : 'All four turns are complete. Review the evaluation and DIY workshop summary below.'}
                          </p>
                        </div>
                      </div>
                      <OriginMetaText
                        origin={submittedResponse.origin}
                        language={language}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                      <div className="flex items-center gap-3.5">
                        {avatarPrefs.visible && (
                          <RoleplayAvatar
                            role="supervisor"
                            style={avatarPrefs.style}
                            size="lg"
                            label={
                              isAf
                                ? 'Studieleier / Werkswinkel-Refleksie'
                                : 'Supervisor / Workshop Reflection'
                            }
                          />
                        )}
                        <div>
                          <p className="font-mono text-xs font-medium text-sky-900">
                            {isAf
                              ? 'Beurt 04 · Studieleier & DIY Werkswinkel-Refleksie'
                              : 'Turn 04 · Supervisor & DIY Workshop Reflection'}
                          </p>
                          <h2 className="mt-0.5 text-lg font-semibold text-slate-900">
                            {isAf
                              ? 'Osmer-Evaluasie, Holisme & Gemeentelike Toepassing'
                              : 'Osmer Evaluation, Holism & Congregational Application'}
                          </h2>
                        </div>
                      </div>
                      <SourceMetaLine source={critique.sourceBadge} language={language} />
                    </div>

                    <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700">
                      <span className="font-semibold text-slate-900">
                        {isAf ? 'Jou ingediende spreekbeurt:' : 'Your submitted response:'}
                      </span>{' '}
                      “{submittedResponse.text}”
                    </div>

                    {/* Osmer 4 Tasks Grid */}
                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-slate-200 p-4">
                        <p className="font-mono text-xs font-semibold text-sky-900">
                          {isAf ? '1. Beskrywend-Empiries' : '1. Descriptive-Empirical'}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {critique.osmerDescriptive}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 p-4">
                        <p className="font-mono text-xs font-semibold text-sky-900">
                          {isAf ? '2. Interpretatief' : '2. Interpretive'}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {critique.osmerInterpretive}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 p-4">
                        <p className="font-mono text-xs font-semibold text-sky-900">
                          {isAf ? '3. Normatief' : '3. Normative'}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {critique.osmerNormative}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 p-4">
                        <p className="font-mono text-xs font-semibold text-sky-900">
                          {isAf ? '4. Pragmaties' : '4. Pragmatic'}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {critique.osmerPragmatic}
                        </p>
                      </div>
                    </div>

                    {/* Rubric Assessment (C1-C5) from src/data/rubric.ts */}
                    {rubricAssessment && (() => {
                      const rubric = rubricAssessment;
                      const standard =
                        TIER_STANDARDS.find((s) => s.tierId === rubric.tierId) ??
                        TIER_STANDARDS[0];
                      const isLiveScored = rubric.assessor === 'live_ai';
                      return (
                        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
                          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
                            <div>
                              <p className="font-mono text-xs font-semibold text-sky-900">
                                {isAf
                                  ? 'Rubriek-Beoordeling (C1–C5)'
                                  : 'Rubric Assessment (C1–C5)'}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-600">
                                {isLiveScored
                                  ? isAf
                                    ? `Vlak-band: ${standard.expectedMin}–${standard.expectedMax} / 20`
                                    : `Tier band: ${standard.expectedMin}–${standard.expectedMax} / 20`
                                  : isAf
                                  ? 'Vanlyn modus rapporteer slegs C3 en rooi-vlag-opsporing en gee nie punte vir C1, C2, C4 of C5 nie.'
                                  : 'Offline mode reports only C3 and red-flag detection and does not score C1, C2, C4 or C5.'}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              {isLiveScored ? (
                                <span className="rounded-md border border-sky-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-sky-950">
                                  {rubric.total} / 20
                                </span>
                              ) : (
                                <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
                                  {isAf ? 'Nie gepunt (R3)' : 'Not graded (R3)'}
                                </span>
                              )}

                              {rubric.cappedBy === 'red_flag' && (
                                <span className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-900">
                                  {isAf ? 'Rooi-vlag-perk (R1)' : 'Red-flag cap (R1)'}
                                </span>
                              )}
                              {rubric.cappedBy === 'coercion' && (
                                <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-950">
                                  {isAf ? 'Dwang-perk (R2)' : 'Coercion cap (R2)'}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-2.5">
                            {RUBRIC_CRITERIA.map((criterion) => {
                              const score = rubric.criterionScores[criterion.id];
                              const evidenceText = rubric.evidence[criterion.id];
                              return (
                                <div
                                  key={criterion.id}
                                  className="rounded-lg border border-slate-200 bg-white px-4 py-3"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <p className="text-xs font-semibold text-slate-900">
                                      <span className="font-mono text-sky-900">{criterion.id}</span>{' '}
                                      · {criterion.title[language]}
                                    </p>
                                    <span className="font-mono text-xs font-semibold text-slate-700">
                                      {score !== null ? `${score} / 4` : '—'}
                                    </span>
                                  </div>
                                  {evidenceText && (
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                      {evidenceText}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {rubric.tierNotes.length > 0 && (
                            <ul className="mt-3 space-y-1 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-700">
                              {rubric.tierNotes.map((note, idx) => (
                                <li key={idx}>• {note}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })()}

                    {/* Holism, Safeguards, Referral Boundary & DIY Workshop */}
                    <div className="mt-6 space-y-4 border-t border-slate-100 pt-6">
                      <div>
                        <h3 className="text-xs font-semibold text-slate-600">
                          {isAf
                            ? 'Holisme (Geestelik · Emosioneel · Fisies · Relasioneel · Kontekstueel)'
                            : 'Holism (Spiritual · Emotional · Physical · Relational · Contextual)'}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                          {critique.holismSummary}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                          <p className="text-xs font-semibold text-slate-900">
                            {isAf
                              ? 'Anti-Dwang & Geestelike Omseiling Toets'
                              : 'Anti-Coercion & Spiritual-Bypassing Check'}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                            {critique.safeguardAssessment}
                          </p>
                        </div>

                        <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
                          <p className="text-xs font-semibold text-amber-950">
                            {isAf
                              ? 'Rooi Vlae & Verwysingsgrens (Onderlinge Sorg vs. Klinies)'
                              : 'Red Flags & Referral Boundary (Mutual Care vs. Clinical)'}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-amber-950">
                            {critique.referralBoundaryNote}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-5">
                        <p className="text-xs font-semibold text-sky-900">
                          {isAf
                            ? 'Doen-Dit-Self (DIY) Gemeente-Werkswinkel Aksiepunt'
                            : 'Do-It-Yourself (DIY) Congregational Workshop Takeaway'}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-900">
                          {critique.diyWorkshopTakeaway}
                        </p>
                      </div>

                      {/* Always include verified reference links in Doctoral Tier */}
                      {academicTier === 'doctoral' && (
                        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-slate-900">
                              {isAf
                                ? 'Doktorale Verwysings & Geverifieerde Studie-Skakels'
                                : 'Doctoral References & Verified Study Links'}
                            </p>
                            <span className="text-[11px] text-slate-500">
                              {isAf
                                ? 'Geen versinde aanhalings of bladsynommers'
                                : 'No fabricated quotes or page numbers'}
                            </span>
                          </div>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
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
                      )}
                    </div>

                    {/* Completed Actions */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleGenerateScenario('randomized')}
                          className="inline-flex items-center gap-2 rounded-lg bg-sky-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {isAf ? 'Begin Nuwe Rolspel' : 'Start New Roleplay'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyWorkshopNotes}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {copiedNotice
                              ? isAf
                                ? 'Notas Gekopieer!'
                                : 'Notes Copied!'
                              : isAf
                              ? 'Kopieer Werkswinkel-Notas'
                              : 'Copy Workshop Notes'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleDownloadWorkshopNotes}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {isAf
                              ? 'Laai Werkswinkel-Notas Af'
                              : 'Download Workshop Notes'}
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={onReturnToTopics}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isAf ? 'Terug na Onderwerpe' : 'Return to Topics'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
