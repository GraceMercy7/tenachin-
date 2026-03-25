import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Tenachin — Telehealth for everyone',
    template: '%s | Tenachin'
  },
  description:
    'Tenachin is a multilingual telehealth platform connecting patients with certified doctors and specialists — via app, phone, or SMS.',
  applicationName: 'Tenachin',
  keywords: [
    'telehealth',
    'telemedicine',
    'healthcare',
    'remote care',
    'doctors',
    'patients',
    'Ethiopia',
    'Africa'
  ],
  metadataBase: new URL('https://tenachin.org'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Tenachin — Telehealth for everyone',
    description:
      'A multilingual telehealth platform connecting patients with certified doctors and specialists — via app, phone, or SMS.',
    url: 'https://tenachin.org',
    siteName: 'Tenachin',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Tenachin — Telehealth for everyone',
    description:
      'A multilingual telehealth platform connecting patients with certified doctors and specialists — via app, phone, or SMS.'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
