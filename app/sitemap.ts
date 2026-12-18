import type { MetadataRoute } from 'next'
import { getBlogPosts } from 'app/blog/utils'
import { siteConfig } from 'app/seo'

export const baseUrl = siteConfig.url

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = getBlogPosts().sort((a, b) =>
    new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1
  )
  // The home page and blog index change whenever a post is published.
  const latest = posts[0]?.metadata.publishedAt ?? new Date().toISOString().split('T')[0]

  const blogs = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const routes = [
    { url: baseUrl, lastModified: latest, changeFrequency: 'weekly' as const, priority: 1 },
    { url: `${baseUrl}/blog`, lastModified: latest, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/repositories`, lastModified: latest, changeFrequency: 'weekly' as const, priority: 0.6 },
  ]

  return [...routes, ...blogs]
}
