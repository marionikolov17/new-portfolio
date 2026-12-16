import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/next';
import StructuredData from '@/components/structured-data';
import SiteShell from '@/components/site/site-shell';
import { site } from '@/constants/site';
import Providers from './providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const description =
  'Mario Nikolov is a passionate Software Developer specializing in modern web technologies including React, Next.js, TypeScript, and Node.js. Building scalable applications and innovative solutions.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Mario Nikolov - Software Developer',
    template: '%s | Mario Nikolov',
  },
  description,
  creator: site.name,
  publisher: site.name,
  authors: [{ name: site.name }],
  keywords: [
    'Mario Nikolov',
    'Software Engineer',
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
    'Nibnab.ai',
    'Silencerer',
    'Strangram',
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
    apple: '/icons/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Mario Nikolov - Software Developer',
    description,
    url: site.url,
    siteName: 'Mario Nikolov Portfolio',
    images: [
      {
        url: '/images/opengraph.png',
        width: 1200,
        height: 630,
        alt: 'Mario Nikolov - Software Developer Portfolio',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mario Nikolov - Software Developer',
    description:
      'Passionate Software Developer building scalable applications with modern web technologies.',
    images: ['/images/opengraph.png'],
    creator: '@marionikolov',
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
      <GoogleAnalytics gaId="G-7FT4SKCCVV" />
      <Analytics />
    </html>
  );
}
