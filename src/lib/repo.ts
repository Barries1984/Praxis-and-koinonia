import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  type AuthUser,
} from './firebase';
import type { PraxisSession, PraxisTurn, SessionMode } from '../types/record';
import type { RubricAssessment, RubricScore, RubricTier } from '../types/rubric';
import { makeParticipantCode } from '../utils/participantCode';
import { getExpectedTurnCount } from '../utils/levelConfig';

export type UserRole = 'student' | 'supervisor' | 'practitioner' | 'admin';

export interface UserProfile {
  uid: string;
  role: UserRole;
  displayName: string;
  email: string;
  cohortId: string | null;
  language: 'af' | 'en';
  createdAt: unknown;
}

export interface CreateSessionInput {
  id?: string;
  ownerUid?: string;
  participantCode?: string;
  mode?: SessionMode;
  tierId: PraxisSession['tierId'];
  expectedTurnCount?: 3 | 4 | 5;
  personaId: string;
  scenarioId: string;
  language: PraxisSession['language'];
  startedAt?: string;
}

const VALID_ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;

function assertValidId(id: string, label = 'document'): void {
  if (!VALID_ID_PATTERN.test(id)) {
    throw new Error(`Invalid ${label} ID: ${id}`);
  }
}

function isValidRole(value: unknown): value is UserRole {
  return (
    value === 'student' ||
    value === 'supervisor' ||
    value === 'practitioner' ||
    value === 'admin'
  );
}

function sanitizeDisplayName(rawName: string | null, email: string): string {
  const fallback = email.includes('@') ? email.split('@')[0] : 'Participant';
  const trimmed = (rawName ?? '').trim() || fallback;
  return trimmed.slice(0, 120);
}

function sanitizeEmail(rawEmail: string | null): string {
  const trimmed = (rawEmail ?? '').trim();
  if (trimmed.length < 3) {
    throw new Error('Authenticated account does not provide a valid email.');
  }
  return trimmed.slice(0, 254);
}

export async function getUser(uid: string): Promise<UserProfile | null> {
  assertValidId(uid, 'user');
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) {
      return null;
    }
    const data = snap.data();
    return {
      uid: snap.id,
      role: isValidRole(data.role) ? data.role : 'student',
      displayName: typeof data.displayName === 'string' ? data.displayName : '',
      email: typeof data.email === 'string' ? data.email : '',
      cohortId: typeof data.cohortId === 'string' ? data.cohortId : null,
      language: data.language === 'en' ? 'en' : 'af',
      createdAt: data.createdAt ?? null,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUserProfile(
  authUser: AuthUser
): Promise<UserProfile> {
  const existing = await getUser(authUser.uid);
  if (existing) {
    return existing;
  }

  const email = sanitizeEmail(authUser.email);
  const displayName = sanitizeDisplayName(authUser.displayName, email);
  const path = `users/${authUser.uid}`;

  try {
    await setDoc(doc(db, 'users', authUser.uid), {
      role: 'student',
      displayName,
      email,
      cohortId: null,
      language: 'af',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    uid: authUser.uid,
    role: 'student',
    displayName,
    email,
    cohortId: null,
    language: 'af',
    createdAt: new Date(),
  };
}

export async function setUserRole(uid: string, role: UserRole): Promise<void> {
  assertValidId(uid, 'user');
  if (!isValidRole(role)) {
    throw new Error(`Invalid user role: ${String(role)}`);
  }

  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), { role });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

function parseRubricScore(value: unknown): RubricScore | null {
  return value === 1 || value === 2 || value === 3 || value === 4 ? value : null;
}

function parseAssessment(raw: unknown): RubricAssessment | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const obj = raw as Record<string, unknown>;
  const tierId: RubricTier =
    obj.tierId === 'honours' || obj.tierId === 'doctoral' ? obj.tierId : 'entry';
  const rawScores =
    typeof obj.criterionScores === 'object' && obj.criterionScores !== null
      ? (obj.criterionScores as Record<string, unknown>)
      : {};
  const rawEvidence =
    typeof obj.evidence === 'object' && obj.evidence !== null
      ? (obj.evidence as Record<string, unknown>)
      : {};
  const cappedBy: RubricAssessment['cappedBy'] =
    obj.cappedBy === 'red_flag' || obj.cappedBy === 'coercion'
      ? obj.cappedBy
      : 'none';
  const assessor: RubricAssessment['assessor'] =
    obj.assessor === 'live_ai' ? 'live_ai' : 'pattern_check_only';

  return {
    tierId,
    criterionScores: {
      C1: parseRubricScore(rawScores.C1),
      C2: parseRubricScore(rawScores.C2),
      C3: parseRubricScore(rawScores.C3),
      C4: parseRubricScore(rawScores.C4),
      C5: parseRubricScore(rawScores.C5),
    },
    total: typeof obj.total === 'number' ? obj.total : 0,
    cappedBy,
    tierNotes: Array.isArray(obj.tierNotes)
      ? obj.tierNotes.filter((n): n is string => typeof n === 'string')
      : [],
    evidence: {
      C1: typeof rawEvidence.C1 === 'string' ? rawEvidence.C1 : '',
      C2: typeof rawEvidence.C2 === 'string' ? rawEvidence.C2 : '',
      C3: typeof rawEvidence.C3 === 'string' ? rawEvidence.C3 : '',
      C4: typeof rawEvidence.C4 === 'string' ? rawEvidence.C4 : '',
      C5: typeof rawEvidence.C5 === 'string' ? rawEvidence.C5 : '',
    },
    assessor,
  };
}

function parseTurn(raw: unknown, fallbackIndex: number): PraxisTurn {
  const obj =
    typeof raw === 'object' && raw !== null
      ? (raw as Record<string, unknown>)
      : {};
  const speaker =
    obj.speaker === 'system' ||
    obj.speaker === 'persona' ||
    obj.speaker === 'student' ||
    obj.speaker === 'supervisor'
      ? obj.speaker
      : 'system';

  const rawOsmer =
    typeof obj.osmer === 'object' && obj.osmer !== null
      ? (obj.osmer as Record<string, unknown>)
      : null;

  return {
    index: typeof obj.index === 'number' ? obj.index : fallbackIndex,
    timestamp: typeof obj.timestamp === 'string' ? obj.timestamp : '',
    speaker,
    text: typeof obj.text === 'string' ? obj.text : '',
    stance: typeof obj.stance === 'string' ? obj.stance : null,
    trustDelta: typeof obj.trustDelta === 'number' ? obj.trustDelta : null,
    safeguardFlags: Array.isArray(obj.safeguardFlags)
      ? obj.safeguardFlags.filter((f): f is string => typeof f === 'string')
      : [],
    osmer: rawOsmer
      ? {
          descriptive: Number(rawOsmer.descriptive ?? 0),
          interpretive: Number(rawOsmer.interpretive ?? 0),
          normative: Number(rawOsmer.normative ?? 0),
          pragmatic: Number(rawOsmer.pragmatic ?? 0),
        }
      : null,
    assessment: parseAssessment(obj.assessment),
  };
}

function parseSession(id: string, data: Record<string, unknown>): PraxisSession {
  const turns = Array.isArray(data.turns)
    ? data.turns.map((turn, idx) => parseTurn(turn, idx))
    : [];

  const tierId =
    data.tierId === 'entry' ||
    data.tierId === 'honours' ||
    data.tierId === 'doctoral'
      ? data.tierId
      : 'entry';

  const mode: SessionMode = 'research';
  const expectedTurnCount: 3 | 4 | 5 =
    data.expectedTurnCount === 3 ||
    data.expectedTurnCount === 4 ||
    data.expectedTurnCount === 5
      ? data.expectedTurnCount
      : getExpectedTurnCount(tierId);

  return {
    id,
    ownerUid: typeof data.ownerUid === 'string' ? data.ownerUid : '',
    participantCode:
      typeof data.participantCode === 'string' ? data.participantCode : '',
    mode,
    tierId,
    expectedTurnCount,
    personaId: typeof data.personaId === 'string' ? data.personaId : '',
    scenarioId: typeof data.scenarioId === 'string' ? data.scenarioId : '',
    language: data.language === 'en' ? 'en' : 'af',
    startedAt: typeof data.startedAt === 'string' ? data.startedAt : '',
    endedAt: typeof data.endedAt === 'string' ? data.endedAt : null,
    turnCount:
      typeof data.turnCount === 'number' ? data.turnCount : turns.length,
    turns,
  };
}

function sanitizeAssessment(
  assessment: RubricAssessment | null | undefined
): RubricAssessment | null {
  if (!assessment) return null;
  return {
    tierId: assessment.tierId,
    criterionScores: {
      C1: assessment.criterionScores.C1 ?? null,
      C2: assessment.criterionScores.C2 ?? null,
      C3: assessment.criterionScores.C3 ?? null,
      C4: assessment.criterionScores.C4 ?? null,
      C5: assessment.criterionScores.C5 ?? null,
    },
    total: Number.isFinite(assessment.total) ? assessment.total : 0,
    cappedBy: assessment.cappedBy,
    tierNotes: Array.isArray(assessment.tierNotes)
      ? assessment.tierNotes.slice(0, 12)
      : [],
    evidence: {
      C1: assessment.evidence.C1 ?? '',
      C2: assessment.evidence.C2 ?? '',
      C3: assessment.evidence.C3 ?? '',
      C4: assessment.evidence.C4 ?? '',
      C5: assessment.evidence.C5 ?? '',
    },
    assessor: assessment.assessor,
  };
}

function sanitizeTurn(turn: PraxisTurn): PraxisTurn {
  return {
    index: turn.index,
    timestamp: turn.timestamp || new Date().toISOString(),
    speaker: turn.speaker,
    text: turn.text,
    stance: turn.stance ?? null,
    trustDelta: turn.trustDelta ?? null,
    safeguardFlags: Array.isArray(turn.safeguardFlags)
      ? turn.safeguardFlags.slice(0, 50)
      : [],
    osmer: turn.osmer
      ? {
          descriptive: turn.osmer.descriptive,
          interpretive: turn.osmer.interpretive,
          normative: turn.osmer.normative,
          pragmatic: turn.osmer.pragmatic,
        }
      : null,
    assessment: sanitizeAssessment(turn.assessment),
  };
}

export async function createSession(
  input: CreateSessionInput
): Promise<PraxisSession> {
  const activeUid = auth.currentUser?.uid;
  const ownerUid = input.ownerUid ?? activeUid;
  if (!ownerUid) {
    throw new Error('Authenticated user required to create a session.');
  }
  assertValidId(ownerUid, 'ownerUid');

  const sessionRef = input.id
    ? (assertValidId(input.id, 'session'), doc(db, 'sessions', input.id))
    : doc(collection(db, 'sessions'));

  const expectedTurnCount = getExpectedTurnCount(input.tierId);
  const session: PraxisSession = {
    id: sessionRef.id,
    ownerUid,
    participantCode:
      input.participantCode?.trim() || makeParticipantCode(input.tierId),
    mode: 'research',
    tierId: input.tierId,
    expectedTurnCount,
    personaId: input.personaId.slice(0, 64),
    scenarioId: input.scenarioId.slice(0, 128),
    language: input.language,
    startedAt: input.startedAt ?? new Date().toISOString(),
    endedAt: null,
    turnCount: 0,
    turns: [],
  };

  const path = `sessions/${session.id}`;
  try {
    await setDoc(sessionRef, session);
    return session;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function appendTurn(
  sessionId: string,
  turn: PraxisTurn
): Promise<void> {
  assertValidId(sessionId, 'session');
  const path = `sessions/${sessionId}`;
  const cleanTurn = sanitizeTurn(turn);

  try {
    await updateDoc(doc(db, 'sessions', sessionId), {
      turns: arrayUnion(cleanTurn),
      turnCount: increment(1),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function closeSession(sessionId: string): Promise<void> {
  assertValidId(sessionId, 'session');
  const path = `sessions/${sessionId}`;

  try {
    await updateDoc(doc(db, 'sessions', sessionId), {
      endedAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function getSession(
  sessionId: string
): Promise<PraxisSession | null> {
  assertValidId(sessionId, 'session');
  const path = `sessions/${sessionId}`;

  try {
    const snap = await getDoc(doc(db, 'sessions', sessionId));
    if (!snap.exists()) {
      return null;
    }
    return parseSession(snap.id, snap.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function listMySessions(): Promise<PraxisSession[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    return [];
  }

  const path = 'sessions';
  try {
    const q = query(
      collection(db, 'sessions'),
      where('ownerUid', '==', uid),
      limit(50)
    );
    const snapshot = await getDocs(q);
    const sessions = snapshot.docs.map((d) =>
      parseSession(d.id, d.data() as Record<string, unknown>)
    );
    return sessions.sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function exportSessionCsv(sessionId: string): Promise<string> {
  const session = await getSession(sessionId);
  if (!session) {
    throw new Error(`Session not found: ${sessionId}`);
  }

  const headers = [
    'sessionId',
    'participantCode',
    'mode',
    'tierId',
    'personaId',
    'scenarioId',
    'language',
    'startedAt',
    'endedAt',
    'turnCount',
    'turnIndex',
    'turnTimestamp',
    'speaker',
    'stance',
    'trustDelta',
    'safeguardFlags',
    'osmerDescriptive',
    'osmerInterpretive',
    'osmerNormative',
    'osmerPragmatic',
    'text',
  ];

  const rows: string[] = [headers.join(',')];

  if (session.turns.length === 0) {
    rows.push(
      [
        session.id,
        session.participantCode,
        session.mode,
        session.tierId,
        session.personaId,
        session.scenarioId,
        session.language,
        session.startedAt,
        session.endedAt ?? '',
        session.turnCount,
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  } else {
    for (const turn of session.turns) {
      rows.push(
        [
          session.id,
          session.participantCode,
          session.mode,
          session.tierId,
          session.personaId,
          session.scenarioId,
          session.language,
          session.startedAt,
          session.endedAt ?? '',
          session.turnCount,
          turn.index,
          turn.timestamp,
          turn.speaker,
          turn.stance ?? '',
          turn.trustDelta ?? '',
          turn.safeguardFlags.join('; '),
          turn.osmer?.descriptive ?? '',
          turn.osmer?.interpretive ?? '',
          turn.osmer?.normative ?? '',
          turn.osmer?.pragmatic ?? '',
          turn.text,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }
  }

  return rows.join('\n');
}
