import { cache } from 'react';
import { connectDB } from './mongodb';
import { CrmBlog } from './crm-models';
import { blogInput } from './crm-validation';
import type { BlogPost, BlogSection } from './blog-types';
export type { BlogPost, BlogSection } from './blog-types';

function toPost(document: Record<string, unknown>): BlogPost {
  const input = blogInput.parse(document);
  const sections: BlogSection[] = [];
  for (const [index, section] of input.content.entries()) {
    if (section.heading) sections.push({ type: 'heading2', id: 'section-' + index, title: section.heading });
    for (const text of section.paragraphs || []) sections.push({ type: 'paragraph', text });
    if (section.list?.length) sections.push({ type: 'list', items: section.list });
    if (section.quote) sections.push({ type: 'quote', text: section.quote });
  }
  return { id: String(document._id), title: input.title, slug: input.slug, excerpt: input.excerpt,
    seoTitle: input.seoTitle, seoDescription: input.seoDescription,
    metaTitle: input.metaTitle, metaDescription: input.metaDescription,
    noIndex: input.noIndex, authorType: input.authorType,
    category: input.category, publishedAt: input.publishedAt, modifiedAt: input.modifiedAt,
    author: { name: input.author, role: '' }, readingTime: input.readingTime, keywords: input.keywords, sections };
}
export const getAllBlogPosts = cache(async (): Promise<BlogPost[]> => {
  await connectDB();
  const posts = await CrmBlog.find({ status: 'published' }).sort({ publishedAt: -1, _id: -1 }).lean<Record<string, unknown>[]>();
  return posts.map(toPost);
});
export const getBlogPostBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) return null;
  await connectDB();
  const post = await CrmBlog.findOne({ slug, status: 'published' }).lean<Record<string, unknown> | null>();
  return post ? toPost(post) : null;
});
export async function getRelatedPosts(slug: string, limit = 2): Promise<BlogPost[]> {
  const posts = await getAllBlogPosts();
  const current = posts.find(post => post.slug === slug);
  return posts.filter(post => post.slug !== slug && !post.noIndex).sort((a, b) => Number(b.category === current?.category) - Number(a.category === current?.category)).slice(0, limit);
}
export async function getAllBlogCategories(): Promise<string[]> {
  return [...new Set((await getAllBlogPosts()).map(post => post.category))];
}
