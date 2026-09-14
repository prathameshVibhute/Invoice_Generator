'use client';

import { IconFileInvoice, IconUsers } from '@tabler/icons-react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';

export function BottomNavigation() {
  const locale = useLocale();
  const t = useTranslations('navigation');

  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl justify-around p-3">
        <Link className="flex items-center gap-2 text-sm text-textSecondary" href={`/${locale}/invoices`}><IconFileInvoice size={20} />{t('invoices')}</Link>
        <Link className="flex items-center gap-2 text-sm text-textSecondary" href={`/${locale}/clients`}><IconUsers size={20} />{t('clients')}</Link>
      </div>
    </nav>
  );
}
