import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PRAXIS_STATE } from '../data/praxisContent';
import type {
  AcademicTierId,
  AvatarStyle,
  CongregationalProfileDraft,
  CreditMode,
  PersonaId,
  PraxisSetupState,
  SessionLanguage,
} from '../types/praxis';

const STORAGE_KEY = 'koinonia_praxis_setup_v1';

function isValidTier(value: unknown): value is AcademicTierId {
  return value === 'entry' || value === 'honours' || value === 'doctoral';
}

function isValidLanguage(value: unknown): value is SessionLanguage {
  return value === 'af' || value === 'en';
}

function isValidCreditMode(value: unknown): value is CreditMode {
  return value === 'active' || value === 'low' || value === 'offline';
}

function isValidPersona(value: unknown): value is PersonaId {
  return (
    value === 'predikant' ||
    value === 'ouderling' ||
    value === 'lidmaat' ||
    value === 'rouende' ||
    value === 'familielid' ||
    value === 'kerkverlater' ||
    value === 'custom'
  );
}

function isValidAvatarStyle(value: unknown): value is AvatarStyle {
  return value === 'illustrated' || value === 'emblem';
}

function loadStoredState(): PraxisSetupState {
  if (typeof window === 'undefined') {
    return DEFAULT_PRAXIS_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PRAXIS_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<PraxisSetupState>;
    return {
      language: isValidLanguage(parsed.language)
        ? parsed.language
        : DEFAULT_PRAXIS_STATE.language,
      academicTier: isValidTier(parsed.academicTier)
        ? parsed.academicTier
        : DEFAULT_PRAXIS_STATE.academicTier,
      creditMode: isValidCreditMode(parsed.creditMode)
        ? parsed.creditMode
        : DEFAULT_PRAXIS_STATE.creditMode,
      selectedTopicId:
        typeof parsed.selectedTopicId === 'string'
          ? parsed.selectedTopicId
          : DEFAULT_PRAXIS_STATE.selectedTopicId,
      hasStartedSession:
        typeof parsed.hasStartedSession === 'boolean'
          ? parsed.hasStartedSession
          : DEFAULT_PRAXIS_STATE.hasStartedSession,
      profile: {
        congregationName:
          typeof parsed.profile?.congregationName === 'string'
            ? parsed.profile.congregationName
            : '',
        activePractices:
          typeof parsed.profile?.activePractices === 'string'
            ? parsed.profile.activePractices
            : '',
        missingGaps:
          typeof parsed.profile?.missingGaps === 'string'
            ? parsed.profile.missingGaps
            : '',
        workshopNotes:
          typeof parsed.profile?.workshopNotes === 'string'
            ? parsed.profile.workshopNotes
            : '',
      },
      avatarPrefs: {
        visible:
          typeof parsed.avatarPrefs?.visible === 'boolean'
            ? parsed.avatarPrefs.visible
            : DEFAULT_PRAXIS_STATE.avatarPrefs.visible,
        style: isValidAvatarStyle(parsed.avatarPrefs?.style)
          ? parsed.avatarPrefs.style
          : DEFAULT_PRAXIS_STATE.avatarPrefs.style,
      },
      selectedPersona: isValidPersona(parsed.selectedPersona)
        ? parsed.selectedPersona
        : DEFAULT_PRAXIS_STATE.selectedPersona,
      recentPoolIds: Array.isArray(parsed.recentPoolIds)
        ? parsed.recentPoolIds.filter((id): id is string => typeof id === 'string').slice(-12)
        : [],
      lastSavedAt: typeof parsed.lastSavedAt === 'string' ? parsed.lastSavedAt : null,
    };
  } catch {
    return DEFAULT_PRAXIS_STATE;
  }
}

export function usePraxisState() {
  const [state, setState] = useState<PraxisSetupState>(() => loadStoredState());
  const [justReset, setJustReset] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Safe fallback when storage is restricted
    }
  }, [state]);

  const setLanguage = useCallback((language: SessionLanguage) => {
    setJustReset(false);
    setState((prev) => ({
      ...prev,
      language,
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const setAcademicTier = useCallback((academicTier: AcademicTierId) => {
    setJustReset(false);
    setState((prev) => ({
      ...prev,
      academicTier,
      selectedTopicId:
        prev.academicTier === academicTier ? prev.selectedTopicId : null,
      hasStartedSession: true,
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const setSelectedTopicId = useCallback((selectedTopicId: string | null) => {
    setJustReset(false);
    setState((prev) => ({
      ...prev,
      selectedTopicId,
      hasStartedSession: true,
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const setCreditMode = useCallback((creditMode: CreditMode) => {
    setJustReset(false);
    setState((prev) => ({
      ...prev,
      creditMode,
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const setSelectedPersona = useCallback((selectedPersona: PersonaId) => {
    setJustReset(false);
    setState((prev) => ({
      ...prev,
      selectedPersona,
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const setAvatarVisible = useCallback((visible: boolean) => {
    setJustReset(false);
    setState((prev) => ({
      ...prev,
      avatarPrefs: { ...prev.avatarPrefs, visible },
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const setAvatarStyle = useCallback((style: AvatarStyle) => {
    setJustReset(false);
    setState((prev) => ({
      ...prev,
      avatarPrefs: { ...prev.avatarPrefs, style },
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const recordUsedPoolId = useCallback((poolId: string) => {
    setState((prev) => {
      const filtered = prev.recentPoolIds.filter((id) => id !== poolId);
      const next = [...filtered, poolId].slice(-8);
      return {
        ...prev,
        recentPoolIds: next,
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const updateProfileField = useCallback(
    <K extends keyof CongregationalProfileDraft>(
      field: K,
      value: CongregationalProfileDraft[K]
    ) => {
      setJustReset(false);
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          [field]: value,
        },
        lastSavedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const resetSetup = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Safe fallback
    }
    setState(DEFAULT_PRAXIS_STATE);
    setJustReset(true);
  }, []);

  return {
    state,
    justReset,
    setLanguage,
    setAcademicTier,
    setSelectedTopicId,
    setCreditMode,
    setSelectedPersona,
    setAvatarVisible,
    setAvatarStyle,
    recordUsedPoolId,
    updateProfileField,
    resetSetup,
  };
}
