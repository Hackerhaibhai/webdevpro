import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '@/components/shared/app-providers';

export const metadata: Metadata = {
  title: 'ZappoCart',
  description: 'Multi-vendor hyperlocal marketplace',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
