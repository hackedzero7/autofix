import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedPosts,
} from '@/lib/blogs';
import { siteConfig } from '@/lib/site-config';
import { BlogHeader } from '../components/blog-header';
import { BlogFooter } from '../components/blog-footer';
import { BlogArticleRenderer } from '../components/blog-article-renderer';
import {
  Clock,
  Calendar,
  User,
  ArrowLeft,
  ArrowRight,
  Phone,
  MessageSquare,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found | Blog',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const postUrl = `${siteConfig.url}/blog/${post.slug}`;
  const seoTitle = post.seoTitle || post.metaTitle || post.title;
  const seoDescription = post.seoDescription || post.metaDescription || post.excerpt;

  return {
    robots: { index: !post.noIndex, follow: true },
    title: seoTitle,
    description: seoDescription,
    keywords: post.keywords,
    authors: [{ name: post.author.name }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: seoTitle,
      description: seoDescription,
      url: postUrl,
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt || post.updatedAt || post.publishedAt,
      authors: [post.author.name],
      tags: post.keywords,
      siteName: siteConfig.name,
      images: [{ url: siteConfig.ogImage, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.slug, 2);
  const postUrl = `${siteConfig.url}/blog/${post.slug}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt || post.updatedAt || post.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    author: {
      '@type': post.authorType || 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/icon`,
      },
    },
    keywords: post.keywords.join(', '),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${siteConfig.url}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4] text-primary antialiased flex flex-col justify-between">
      {/* Schema.org Structured Data Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\u003c') }}
      />

      <div>
        <BlogHeader />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumbs" className="mb-8 flex items-center gap-2 text-xs font-semibold text-gray-500">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link href="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-800 truncate max-w-[200px] sm:max-w-xs">{post.title}</span>
          </nav>

          {/* Article Header Card */}
          <header className="bg-white p-8 sm:p-12 rounded-[24px] border border-emerald-900/10 shadow-sm mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-xs font-extrabold uppercase tracking-wider bg-secondary/15 text-accent px-3.5 py-1.5 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-gray-500 flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                {post.readingTime}
              </span>
              <span className="text-xs text-gray-500 flex items-center gap-1 font-medium">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 font-medium">
              {post.excerpt}
            </p>

            <div className="pt-6 border-t border-gray-100 flex items-center gap-4">
              <div className="bg-primary/5 w-12 h-12 rounded-full flex items-center justify-center text-primary font-bold">
                <User className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-bold text-sm text-primary">{post.author.name}</span>
                <span className="block text-xs text-gray-500">{post.author.role}</span>
              </div>
            </div>
          </header>

          {/* Main Article Content */}
          <article className="bg-white p-8 sm:p-12 rounded-[24px] border border-emerald-900/10 shadow-sm mb-12">
            <BlogArticleRenderer post={post} sections={post.sections} />

            {/* Contextual On-Page Assistance CTA */}
            <div className="mt-12 pt-8 border-t border-emerald-900/10 bg-emerald-50/50 p-6 sm:p-8 rounded-2xl border border-emerald-200">
              <div className="flex items-center gap-2 mb-3 text-primary font-display font-black text-xl">
                <Sparkles className="w-5 h-5 text-secondary" />
                <span>Need Professional Support in Abu Dhabi?</span>
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                Do not get stranded with battery or AC failure. Our mobile technicians are equipped with advanced battery testers, computer OBD-II coding tools, and refrigerant recharge kits. We reach your location anywhere in Abu Dhabi within 15–20 minutes.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="tel:0558436326"
                  className="bg-secondary hover:bg-accent text-primary font-extrabold px-6 py-3.5 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 fill-primary" />
                  <span>Call 0558436326</span>
                </a>
                <a
                  href="https://wa.me/971558436326"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </article>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mb-16">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-primary hover:text-secondary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all articles</span>
            </Link>
          </div>

          {/* Related Articles Section */}
          {relatedPosts.length > 0 && (
            <section aria-label="Related Articles" className="mb-16">
              <h2 className="font-display font-black text-2xl text-primary tracking-tight mb-6">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((rel) => (
                  <div
                    key={rel.id}
                    className="bg-white p-6 rounded-2xl border border-emerald-900/10 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-secondary/15 text-accent px-2.5 py-1 rounded-full mb-3 inline-block">
                        {rel.category}
                      </span>
                      <h3 className="font-display font-bold text-lg text-primary mb-2 leading-snug">
                        <Link href={`/blog/${rel.slug}`} className="hover:text-secondary transition-colors">
                          {rel.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed mb-4 line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="font-display text-xs font-extrabold uppercase tracking-wider text-primary hover:text-secondary inline-flex items-center gap-1 transition-colors self-start"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>

      <BlogFooter />
    </div>
  );
}
