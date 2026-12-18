import './global.css';
import type { Metadata, Viewport } from 'next';
import { Manrope, IBM_Plex_Mono } from 'next/font/google';
import { Navbar } from './components/nav';
import { BackButton } from './components/back-button';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Footer from './components/footer';
import { absoluteUrl, defaultOgImage, siteConfig } from './seo';

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-ibm-plex-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: '%s | Kye Gomez',
  },
  description: siteConfig.description,
  applicationName: 'Kye Gomez',
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': [{ url: '/rss', title: 'Kye Gomez RSS Feed' }],
    },
  },
  authors: [{ name: 'Kye Gomez', url: siteConfig.url }],
  creator: 'Kye Gomez',
  publisher: 'Kye Gomez',
  keywords: [
    'Kye Gomez',
    'swarms.ai',
    'agora labs',
    'open source',
    'AI researcher',
    'AI keynote speaker',
    'AI founder',
    'artificial intelligence',
    'multi-agent systems',
    'LLM architecture',
    'AI engineering',
  ],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: 'Kye Gomez',
    locale: 'en_US',
    type: 'website',
    images: [defaultOgImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.xHandle,
    site: siteConfig.xHandle,
    images: [defaultOgImage.url],
  },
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
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f4ef' },
    { media: '(prefers-color-scheme: dark)', color: '#050505' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${ibmPlexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              '@id': `${siteConfig.url}/#person`,
              name: 'Kye Gomez',
              url: siteConfig.url,
              image: absoluteUrl(siteConfig.photo),
              jobTitle: 'Founder & CEO',
              worksFor: { '@type': 'Organization', name: 'Swarms', url: 'https://swarms.ai' },
              description:
                'Founder & CEO of Swarms, multi-agent AI infrastructure. AI keynote speaker. Featured in Forbes.',
              knowsAbout: ['AI agents', 'Multi-agent systems', 'Open-source AI', 'Machine learning'],
              email: `mailto:${siteConfig.pressEmail}`,
              sameAs: [
                siteConfig.linkedin,
                'https://x.com/KyeGomezB',
                'https://github.com/kyegomez',
                'https://huggingface.co/kye',
                'https://www.forbes.com/sites/craigsmith/2026/05/02/a-22-year-old-dropout-just-reverse-engineered-the-worlds-scariest-ai/',
                'https://www.youtube.com/@kyegomez3242',
                'https://medium.com/@kyeg',
                'https://scholar.google.com/citations?user=THxlKAUAAAAJ',
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${siteConfig.url}/#website`,
              name: siteConfig.name,
              url: siteConfig.url,
              description: siteConfig.description,
              inLanguage: 'en-US',
              publisher: { '@id': `${siteConfig.url}/#person` },
            }),
          }}
        />
        <main className="site-shell">
          <Navbar />
          <BackButton />
          {children}
          <Footer />
          <Analytics />
          <SpeedInsights />
        </main>
      </body>
    </html>
  );
}
