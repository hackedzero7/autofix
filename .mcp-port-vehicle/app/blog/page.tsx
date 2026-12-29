import React from 'react';
import type { Metadata } from 'next';
import { getAllBlogPosts } from '@/lib/blogs';
import { siteConfig } from '@/lib/site-config';
import { BlogHeader } from './components/blog-header';
import { BlogFooter } from './components/blog-footer';
import { BlogPostGrid } from './components/blog-post-grid';
import { Sparkles, Phone, MessageSquare, Shield } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Automotive Guides & Car Battery Advice Abu Dhabi | Blog',
  description:
    'Expert advice on car battery replacement, auto AC repairs, roadside diagnostics, and UAE summer vehicle maintenance from certified Abu Dhabi technicians.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Automotive Guides & Car Battery Advice Abu Dhabi | Blog',
    description:
      'Expert advice on car battery replacement, auto AC repairs, and roadside diagnostics in Abu Dhabi.',
    url: `${siteConfig.url}/blog`,
    type: 'website',
    images: [{ url: siteConfig.ogImage, alt: 'Car battery and auto AC services in Abu Dhabi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automotive Guides & Car Battery Advice Abu Dhabi | Blog',
    description:
      'Expert advice on car battery replacement, auto AC repairs, and roadside diagnostics in Abu Dhabi.',
    images: [siteConfig.ogImage],
  },
};

export default async function BlogListingPage() {
  const posts = await getAllBlogPosts();

  return (
    <div className="min-h-screen bg-[#F0FDF4] text-primary antialiased flex flex-col justify-between">
      <div>
        <BlogHeader />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Blog Hero Section */}
          <div className="max-w-3xl mb-16 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-accent mb-4">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-xs font-bold tracking-wider uppercase">Abu Dhabi Automotive Insights</span>
            </div>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-tight mb-4">
              Car Battery Maintenance & Auto AC Care Guides
            </h1>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Actionable advice, step-by-step diagnostics, and preventative care tips tailored specifically for Abu Dhabi drivers and extreme Gulf climate conditions.
            </p>
          </div>

          <BlogPostGrid posts={posts} />

          {/* Bottom Roadside Dispatch Callout */}
          <div className="mt-20 bg-primary text-white rounded-[24px] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-wider">
                  <Shield className="w-3.5 h-3.5" />
                  <span>24/7 Mobile Roadside Response</span>
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  Stranded in Abu Dhabi with a Dead Battery or Warm AC?
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Our mobile technicians arrive on-site anywhere in Abu Dhabi within 15–20 minutes with genuine replacement batteries and advanced AC diagnostics.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
                <a
                  href="tel:0558436326"
                  className="bg-secondary hover:bg-accent text-primary font-black px-7 py-3.5 rounded-xl text-sm transition-all shadow-lg flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 fill-primary" />
                  <span>Call 0558436326</span>
                </a>
                <a
                  href="https://wa.me/971558436326"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-xl text-sm border border-white/20 transition-all flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>

      <BlogFooter />
    </div>
  );
}
