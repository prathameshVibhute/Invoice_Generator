import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  const activeLocale = locale ?? 'en';

  return {
    locale: activeLocale,
    messages: (await import(`../public/locales/${activeLocale}/common.json`)).default
  };
});
