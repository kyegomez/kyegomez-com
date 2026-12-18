import { formatDate, getBlogPosts } from 'app/blog/utils';
import { BlogList, type BlogListPost } from './blog-list';

export function BlogPosts() {
  const posts: BlogListPost[] = getBlogPosts()
    .sort((a, b) => (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1))
    .map((post) => ({
      slug: post.slug,
      title: post.metadata.title,
      summary: post.metadata.summary ?? '',
      category: post.metadata.category ?? 'Uncategorized',
      publishedAt: post.metadata.publishedAt,
      // Formatted on the server so the client render matches exactly.
      dateLabel: formatDate(post.metadata.publishedAt, false),
    }));

  return <BlogList posts={posts} />;
}
