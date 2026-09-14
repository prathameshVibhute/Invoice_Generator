import { getTranslations } from 'next-intl/server';

export default async function ClientsPage() {
  const t = await getTranslations('screens');
  return <section><h1 className="text-xl font-semibold">{t('clientsTitle')}</h1><p className="mt-2 text-textSecondary">{t('modulePlaceholder')}</p></section>;
}
