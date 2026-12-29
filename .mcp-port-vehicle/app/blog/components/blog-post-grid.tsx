'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Calendar, ChevronDown, Clock, User } from 'lucide-react';
import type { BlogPost } from '@/lib/blog-types';

const POSTS_PER_PAGE = 9;

interface BlogPostGridProps {
  posts: BlogPost[];
}

export function BlogPostGrid({ posts }: BlogPostGridProps) {
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);
  const visiblePosts = posts.slice(0, visibleCount);
  const hasMorePosts = visibleCount < posts.length;

  return (
    <section aria-labelledby="blog-posts-heading">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
        <div>
          <h2 id="blog-posts-heading" className="font-display font-black text-2xl text-primary tracking-tight">
            Latest automotive guides
          </h2>
          <p className="text-sm text-gray-500 mt-1" aria-live="polite">
            Showing {visiblePosts.length} of {posts.length} articles
          </p>
        </div>
      </div>

      {!posts.length && <p className="rounded-2xl border border-emerald-900/10 bg-white p-8 text-gray-600">No articles published yet. Check back soon.</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            className="bg-white p-8 rounded-[20px] border border-emerald-900/10 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-secondary transition-all duration-300 group hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider bg-secondary/15 text-accent px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500 font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {post.readingTime}
                </span>
              </div>

              <h3 className="font-display font-black text-xl text-primary mb-3 leading-snug group-hover:text-secondary transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="bg-primary/5 w-8 h-8 rounded-full flex items-center justify-center text-primary">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-primary leading-tight">
                    {post.author.name}
                  </span>
                  <span className="text-[10px] text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.publishedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              <Link
                href={`/blog/${post.slug}`}
                aria-label={`Read full article: ${post.title}`}
                className="font-display text-xs font-black uppercase tracking-wider text-primary group-hover:text-secondary inline-flex items-center gap-1 transition-colors"
              >
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {hasMorePosts && (
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => Math.min(count + POSTS_PER_PAGE, posts.length))}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-black text-white shadow-lg transition-colors hover:bg-accent"
          >
            <span>Load more articles</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
