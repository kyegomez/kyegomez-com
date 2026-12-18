'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export type BlogListPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  dateLabel: string;
};

type SortOrder = 'newest' | 'oldest' | 'title';

const POSTS_PER_PAGE = 6;

export function BlogList({ posts }: { posts: BlogListPost[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');
  const [sortBy, setSortBy] = useState<SortOrder>('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => Array.from(new Set(posts.map((post) => post.category))).sort(), [posts]);
  const years = useMemo(
    () => Array.from(new Set(posts.map((post) => post.publishedAt.slice(0, 4)))).sort().reverse(),
    [posts]
  );

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const matches = posts.filter((post) => {
      if (category && post.category !== category) return false;
      if (year && !post.publishedAt.startsWith(year)) return false;
      if (!query) return true;
      return `${post.title} ${post.summary} ${post.category}`.toLowerCase().includes(query);
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      const order = a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0;
      return sortBy === 'newest' ? order : -order;
    });
  }, [posts, searchTerm, category, year, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const page = Math.min(currentPage, totalPages);
  const visible = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const hasFilters = Boolean(searchTerm || category || year);

  const update = <T,>(setter: (value: T) => void) => (value: T) => {
    setCurrentPage(1);
    setter(value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setCategory('');
    setYear('');
    setCurrentPage(1);
  };

  return (
    <div>
      <div className="repo-toolbar">
        <div className="repo-toolbar-row">
          <input
            type="search"
            aria-label="Search posts"
            placeholder="Search posts"
            value={searchTerm}
            onChange={(event) => update(setSearchTerm)(event.target.value)}
            className="input"
          />
        </div>

        <div className="repo-toolbar-row">
          <select
            aria-label="Filter by topic"
            value={category}
            onChange={(event) => update(setCategory)(event.target.value)}
            className="select"
          >
            <option value="">All topics</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by year"
            value={year}
            onChange={(event) => update(setYear)(event.target.value)}
            className="select"
          >
            <option value="">All years</option>
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort posts"
            value={sortBy}
            onChange={(event) => update(setSortBy)(event.target.value as SortOrder)}
            className="select"
          >
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="title">Sort: Title</option>
          </select>
        </div>
      </div>

      <div className="meta-row blog-results" aria-live="polite">
        <span className="pill">
          {filtered.length} {filtered.length === 1 ? 'post' : 'posts'}
        </span>
        {hasFilters && (
          <button type="button" className="button subtle" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="blog-empty">No posts match your search. Try a different term or clear the filters.</p>
      ) : (
        <div className="blog-list">
          {visible.map((post) => (
            <Link key={post.slug} className="blog-link" href={`/blog/${post.slug}`}>
              <article className="card blog-item">
                <div>
                  <h3 className="blog-item-title">{post.title}</h3>
                  {post.summary && <p className="blog-item-summary">{post.summary}</p>}
                </div>
                <div className="blog-item-meta">
                  <span>{post.dateLabel}</span>
                  <span className="blog-item-category">{post.category}</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="repo-pagination" aria-label="Blog pages">
          <button
            type="button"
            className="button subtle"
            onClick={() => setCurrentPage(Math.max(1, page - 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <span className="page-indicator">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            className="button subtle"
            onClick={() => setCurrentPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
