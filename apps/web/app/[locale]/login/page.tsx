'use client';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { getFirebaseAuth } from '@invoice-generator/server/firebase/auth';

export default function LoginPage() {
  const t = useTranslations('auth');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    try {
      await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
      router.replace('/en/invoices');
    } catch {
      setError(t('loginFailed'));
    }
  }

  return <main className="mx-auto max-w-md px-4 pt-16"><h1 className="text-xl font-semibold">{t('login')}</h1><div className="mt-6 space-y-4"><input className="w-full rounded border border-border bg-surface p-3" placeholder={t('email')} value={email} onChange={(event) => setEmail(event.target.value)} /><input className="w-full rounded border border-border bg-surface p-3" placeholder={t('password')} type="password" value={password} onChange={(event) => setPassword(event.target.value)} /><button className="w-full rounded bg-primary p-3 text-white" onClick={submit}>{t('login')}</button>{error && <p className="text-sm text-statusUnpaid">{error}</p>}</div></main>;
}
