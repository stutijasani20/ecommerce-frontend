'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, ShieldX } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

interface Props {
  children: React.ReactNode;
}

/**
 * Wrap admin-only pages or layouts.
 * - Unauthenticated → /login
 * - Authenticated but not admin → / (home, with a brief access-denied state)
 */
export default function AdminRoute({ children }: Props) {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  const router = useRouter();

  const isAdmin = isAuthenticated && user?.is_admin === true;

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace('/login');
    } else if (!isAdmin) {
      router.replace('/');
    }
  }, [isAuthenticated, isAdmin, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#1a365d]" />
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center px-4">
        <ShieldX className="h-14 w-14 text-red-400" />
        <h2 className="text-xl font-bold text-gray-800">Access Denied</h2>
        <p className="text-gray-500 text-sm max-w-xs">
          You don&apos;t have permission to view this page.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
