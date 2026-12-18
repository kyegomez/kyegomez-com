import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CustomMDX } from 'app/components/mdx';
import { formatDate, getBlogPosts } from 'app/blog/utils';
import Link from 'next/link';
import { absoluteUrl, ogImage, siteConfig } from 'app/seo';

function postImage(post: ReturnType<typeof getBlogPosts>[number]) {
  const { title, image, category, summary } = post.metadata;
  if (image) {
    return { url: absoluteUrl(image), alt: title };
  }
  return ogImage({
    title,
    kicker: category ?? 'Essay',
    subtitle: summary && summary.length <= 150 ? summary : undefined,
  });
}

export async function generateStaticParams() {
  const posts = getBlogPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }): Metadata | undefined {
  const post = getBlogPosts().find((item) => item.slug === params.slug);
  if (!post) {
    return;
  }

  const { title, publishedAt: publishedTime, summary: description, category } = post.metadata;
  const image = postImage(post);
  const canonicalUrl = absoluteUrl(`/blog/${post.slug}`);

  return {
    title,
    description,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    keywords: category ? [category, 'Kye Gomez'] : ['Kye Gomez'],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      modifiedTime: publishedTime,
      authors: [siteConfig.url],
      section: category,
      siteName: siteConfig.name,
      url: canonicalUrl,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: siteConfig.xHandle,
      images: [image.url],
    },
  };
}

export default function BlogPost({ params }) {
  const post = getBlogPosts().find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  const postUrl = absoluteUrl(`/blog/${post.slug}`);
  const wordCount = post.content.split(/\s+/).filter(Boolean).length;
  const related = getBlogPosts()
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => {
      const sameA = a.metadata.category === post.metadata.category ? 0 : 1;
      const sameB = b.metadata.category === post.metadata.category ? 0 : 1;
      if (sameA !== sameB) return sameA - sameB;
      return new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1;
    })
    .slice(0, 3);

  return (
    <div className="page-wrap">
      <section className="page-block">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: post.metadata.title,
              datePublished: post.metadata.publishedAt,
              dateModified: post.metadata.publishedAt,
              description: post.metadata.summary,
              image: postImage(post).url,
              url: postUrl,
              mainEntityOfPage: postUrl,
              wordCount,
              inLanguage: 'en-US',
              ...(post.metadata.category ? { articleSection: post.metadata.category } : {}),
              author: { '@type': 'Person', '@id': `${siteConfig.url}/#person`, name: 'Kye Gomez', url: siteConfig.url },
              publisher: { '@type': 'Person', '@id': `${siteConfig.url}/#person`, name: 'Kye Gomez', url: siteConfig.url },
              isPartOf: { '@id': `${siteConfig.url}/#website` },
            }),
          }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/blog') },
                { '@type': 'ListItem', position: 3, name: post.metadata.title, item: postUrl },
              ],
            }),
          }}
        />
        <span className="section-kicker">{post.metadata.category ?? 'Essay'}</span>
        <h1 className="page-title">{post.metadata.title}</h1>
        <div className="article-meta">
          <span className="pill">
            Published <time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time>
          </span>
          <span className="pill">Reading mode</span>
        </div>
      </section>

      <section className="page-block" style={{ marginTop: '0.9rem' }}>
        <article className="mdx">
          <CustomMDX source={post.content} />
        </article>

        <div className="share-wrap">
          <p className="share-title">Share</p>
          <div className="share-links">
            <a
              className="button subtle"
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.metadata.title)}&url=${encodeURIComponent(postUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
            <a
              className="button subtle"
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(post.metadata.title)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="button subtle"
              href={`https://www.reddit.com/submit?url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(post.metadata.title)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Reddit
            </a>
            <a className="button subtle" href={`mailto:?subject=${encodeURIComponent(post.metadata.title)}&body=${encodeURIComponent(postUrl)}`}>
              Email
            </a>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="page-block" style={{ marginTop: '0.9rem' }} aria-labelledby="keep-reading">
          <h2 className="section-title" id="keep-reading">
            Keep reading
          </h2>
          <div className="blog-list" style={{ marginTop: '0.9rem' }}>
            {related.map((item) => (
              <Link key={item.slug} className="blog-link" href={`/blog/${item.slug}`}>
                <article className="card blog-item">
                  <div>
                    <h3 className="blog-item-title">{item.metadata.title}</h3>
                    {item.metadata.summary && <p className="blog-item-summary">{item.metadata.summary}</p>}
                  </div>
                  <div className="blog-item-meta">
                    <span>{formatDate(item.metadata.publishedAt, false)}</span>
                    {item.metadata.category && <span className="blog-item-category">{item.metadata.category}</span>}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
