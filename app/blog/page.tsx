import type { Metadata } from 'next';
import { BlogPosts } from 'app/components/posts';
import { getBlogPosts } from 'app/blog/utils';
import { absoluteUrl, ogImage, siteConfig } from 'app/seo';

const blogDescription =
  'Essays and research notes by Kye Gomez on AI, multi-agent systems, model architectures, economics, and engineering.';

const blogImage = ogImage({
  title: 'Blog',
  kicker: 'Writing',
  subtitle: 'Essays and research notes on AI, multi-agent systems, economics, and engineering.',
  alt: 'Kye Gomez blog',
});

export const metadata: Metadata = {
  title: 'Blog: Essays on AI, Multi-Agent Systems and Economics',
  description: blogDescription,
  alternates: {
    canonical: '/blog',
    types: {
      'application/rss+xml': [{ url: '/rss', title: 'Kye Gomez RSS Feed' }],
    },
  },
  openGraph: {
    title: 'Kye Gomez Blog',
    description: blogDescription,
    url: absoluteUrl('/blog'),
    type: 'website',
    siteName: siteConfig.name,
    images: [blogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kye Gomez Blog',
    description: blogDescription,
    creator: siteConfig.xHandle,
    images: [blogImage.url],
  },
};

export default function Page() {
  const posts = getBlogPosts().sort((a, b) =>
    new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1
  );

  return (
    <div className="page-wrap">
      <section className="page-block">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Blog',
              name: 'Kye Gomez Blog',
              description: blogDescription,
              url: absoluteUrl('/blog'),
              inLanguage: 'en-US',
              author: { '@id': `${siteConfig.url}/#person` },
              isPartOf: { '@id': `${siteConfig.url}/#website` },
              blogPost: posts.map((post) => ({
                '@type': 'BlogPosting',
                headline: post.metadata.title,
                url: absoluteUrl(`/blog/${post.slug}`),
                datePublished: post.metadata.publishedAt,
              })),
            }),
          }}
        />
        <span className="section-kicker">Writing</span>
        <h1 className="page-title">Blog archive</h1>
        <p className="page-subtitle">Essays, research notes, and practical engineering perspectives.</p>
      </section>

      <section className="page-block" style={{ marginTop: '0.9rem' }}>
        <BlogPosts />
      </section>
    </div>
  );
}
