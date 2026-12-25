import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import StructuredData from '@/components/structured-data';
import SiteShell from '@/components/site/site-shell';
import { site } from '@/constants/site';
import Providers from './providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const title = `${site.name} - ${site.role}`;

// Rebuild pages daily so the copyright year in the footer stays current.
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: '%s | Mario Nikolov',
  },
  description: site.description,
  creator: site.name,
  publisher: site.name,
  authors: [{ name: site.name }],
  keywords: [
    'Mario Nikolov',
    'AI Application Engineer',
    'Software Engineer',
    'AI Engineer',
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'React Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'JavaScript Developer',
    'Node.js Developer',
    'Web Developer',
    'Portfolio',
    'Bulgaria Developer',
    'SAP',
    'Modern Web Applications',
    'Scalable Solutions',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icons/favicon.ico',
    shortcut: '/icons/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  // No title or description here or in `twitter`: Next fills them in from each
  // page's own metadata. './' resolves to the current route.
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: './',
    siteName: 'Mario Nikolov Portfolio',
    images: [
      {
        url: '/images/opengraph.png',
        width: 1920,
        height: 1080,
        alt: `${title} Portfolio`,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/opengraph.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body id="top" className={inter.className}>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
      <Analytics />
    </html>
  );
}
