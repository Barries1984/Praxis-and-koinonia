import type { RubricAssessment } from './rubric';

export type SessionMode = 'research';

export interface PraxisTurn {
  index: number;
  timestamp: string; // ISO string
  speaker: 'system' | 'persona' | 'student' | 'supervisor';
  text: string;
  stance: string | null;
  trustDelta: number | null; // -1 | 0 | 1
  safeguardFlags: string[];
  osmer: {
    descriptive: number;
    interpretive: number;
    normative: number;
    pragmatic: number;
  } | null;
  assessment?: RubricAssessment | null;
}

export interface PraxisSession {
  id: string;
  ownerUid: string;
  participantCode: string; // e.g. PRAXIS-NQF10-042
  mode: SessionMode;
  tierId: 'entry' | 'honours' | 'doctoral';
  expectedTurnCount?: 3 | 4 | 5;
  personaId: string;
  scenarioId: string;
  language: 'af' | 'en';
  startedAt: string;
  endedAt: string | null;
  turnCount: number;
  turns: PraxisTurn[];
}
