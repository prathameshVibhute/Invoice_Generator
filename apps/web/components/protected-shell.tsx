'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

import { useAuth } from './auth-provider';
import { BottomNavigation } from './bottom-navigation';

export function ProtectedShell({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const t = useTranslations('auth');

  useEffect(() => {
    if (!loading && !user) router.replace('/en/login');
  }, [loading, router, user]);

  if (loading) return <main className="p-6 text-textSecondary">{t('checkingSession')}</main>;
  if (!user) return null;

  return <><main className="mx-auto min-h-screen max-w-5xl px-4 pb-24 pt-6">{children}</main><BottomNavigation /></>;
}
