import type { Metadata } from 'next';
import RepositoriesPageClient from './repositories-page-client';
import { absoluteUrl, ogImage, siteConfig } from 'app/seo';

const repositoriesImage = ogImage({
  title: 'Repositories',
  kicker: 'Open Source',
  subtitle: 'Public repositories for multi-agent AI systems, model architectures and infrastructure.',
  alt: 'Kye Gomez open-source repositories',
});

export const metadata: Metadata = {
  title: 'Open-Source Repositories: Multi-Agent AI and Model Architectures',
  description:
    'Explore Kye Gomez\'s open-source repositories in AI, multi-agent systems, and production infrastructure.',
  alternates: {
    canonical: '/repositories',
  },
  openGraph: {
    title: 'Kye Gomez Repositories',
    description:
      'Filter and explore public repositories focused on multi-agent AI systems and infrastructure.',
    url: absoluteUrl('/repositories'),
    type: 'website',
    siteName: siteConfig.name,
    images: [repositoriesImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kye Gomez Repositories',
    description:
      'Filter and explore public repositories focused on multi-agent AI systems and infrastructure.',
    creator: siteConfig.xHandle,
    images: [repositoriesImage.url],
  },
};

export default function RepositoriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Kye Gomez Repository Index',
            description:
              'Filterable index of public repositories focused on multi-agent systems and AI infrastructure.',
            url: absoluteUrl('/repositories'),
            isPartOf: {
              '@type': 'WebSite',
              name: 'Kye Gomez',
              url: absoluteUrl('/'),
            },
          }),
        }}
      />
      <RepositoriesPageClient />
    </>
  );
}
