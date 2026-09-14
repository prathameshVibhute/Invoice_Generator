import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig = {
  reactStrictMode: true
};

export default createNextIntlPlugin('./i18n/request.ts')(nextConfig);
