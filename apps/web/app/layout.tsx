import './globals.css';

import type { ReactNode } from 'react';

import { AuthProvider } from '../components/auth-provider';
import { ServiceWorkerRegistration } from '../components/service-worker-registration';

export const metadata = {
  title: 'Invoice Generator',
  description: 'Invoice Generator PWA'
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body><AuthProvider>{children}</AuthProvider><ServiceWorkerRegistration /></body>
    </html>
  );
}
