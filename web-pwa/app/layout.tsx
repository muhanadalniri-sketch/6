import type { Metadata } from 'next';
import '../app/globals.css';
import '@workmgr/design-tokens/index.css';
import React from 'react';

export const metadata: Metadata = {
  title: 'Work Manager',
  description: 'Offline-first PWA for Oman Oil WOs and NAMA WNSC',
  manifest: '/manifest.json',
  icons: ['/icons/icon-192.svg', '/icons/icon-512.svg']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="oman-oil">
      <body>
        <div className="container">
          {children}
        </div>
      </body>
    </html>
  );
}
