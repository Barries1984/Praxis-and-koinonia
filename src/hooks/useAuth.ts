import { useCallback, useEffect, useState } from 'react';
import {
  signInWithGoogle,
  signOutUser,
  subscribeToAuthState,
  type AuthUser,
} from '../lib/firebase';
import { ensureUserProfile, type UserRole } from '../lib/repo';

export interface UseAuthResult {
  user: AuthUser | null;
  role: UserRole | null;
  loading: boolean;
  error: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

function formatAuthError(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = String((err as { code?: unknown }).code ?? '');
    if (code === 'auth/popup-closed-by-user') {
      return 'Sign-in popup was closed before completing authentication.';
    }
    if (code === 'auth/popup-blocked') {
      return 'Sign-in popup was blocked by the browser. Please allow popups and try again.';
    }
    if (code === 'auth/network-request-failed') {
      return 'Network error while connecting to authentication service. Please check your connection.';
    }
  }
  return err instanceof Error ? err.message : 'Unable to complete sign-in.';
}

export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let requestCounter = 0;

    const unsubscribe = subscribeToAuthState((nextUser) => {
      const currentRequest = ++requestCounter;

      if (!nextUser) {
        if (active) {
          setUser(null);
          setRole(null);
          setLoading(false);
        }
        return;
      }

      if (active) {
        setLoading(true);
        setError(null);
      }

      void ensureUserProfile(nextUser)
        .then((profile) => {
          if (!active || currentRequest !== requestCounter) return;
          setUser(nextUser);
          setRole(profile.role);
          setLoading(false);
        })
        .catch((err: unknown) => {
          if (!active || currentRequest !== requestCounter) return;
          setError(formatAuthError(err));
          setUser(null);
          setRole(null);
          setLoading(false);
        });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signIn = useCallback(async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(formatAuthError(err));
    }
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    try {
      await signOutUser();
    } catch (err) {
      setError(formatAuthError(err));
    }
  }, []);

  return {
    user,
    role,
    loading,
    error,
    signIn,
    signOut,
  };
}
