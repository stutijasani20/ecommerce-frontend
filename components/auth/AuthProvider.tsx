'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore, INACTIVITY_TIMEOUT_MS } from '@/store/authStore';

const ACTIVITY_EVENTS = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'] as const;

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { checkAuth, logout, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Inactivity logout ────────────────────────────────────────────────
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      await logout();
      router.push('/login?reason=inactivity');
    }, INACTIVITY_TIMEOUT_MS);
  }, [logout, router]);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Attach activity listeners and start the timer
    ACTIVITY_EVENTS.forEach((e) =>
      window.addEventListener(e, resetTimer, { passive: true }),
    );
    resetTimer();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      ACTIVITY_EVENTS.forEach((e) => window.removeEventListener(e, resetTimer));
    };
  }, [isAuthenticated, resetTimer]);

  // ── Boot: validate cookie + hydrate token ────────────────────────────
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return <>{children}</>;
}
