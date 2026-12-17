import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  OperationType,
  db,
  handleFirestoreError,
  type AuthUser,
} from './firebase';

export type UserRole = 'student' | 'supervisor' | 'admin';

export interface UserProfile {
  uid: string;
  role: UserRole;
  displayName: string;
  email: string;
  cohortId: string | null;
  language: 'af' | 'en';
  createdAt: unknown;
}

const VALID_ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;

function assertValidUid(uid: string): void {
  if (!VALID_ID_PATTERN.test(uid)) {
    throw new Error(`Invalid user document ID: ${uid}`);
  }
}

function isValidRole(value: unknown): value is UserRole {
  return value === 'student' || value === 'supervisor' || value === 'admin';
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
  assertValidUid(uid);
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
  assertValidUid(uid);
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
