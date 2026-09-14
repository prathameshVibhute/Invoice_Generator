import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import type { ReactNode } from 'react';

type LocaleLayoutProps = { children: ReactNode; params: { locale: string } };

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const messages = await getMessages();
  return <NextIntlClientProvider locale={params.locale} messages={messages}>{children}</NextIntlClientProvider>;
}
