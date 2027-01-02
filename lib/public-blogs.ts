import { cache } from "react"
import { connectDB } from "./mongodb"
import { CrmBlog } from "./crm-models"
import { blogInput } from "./crm-validation"
import { relatedArticles } from "./blog-seo"
import type { BlogPost, BlogSummary } from "./blog-types"

function toPublicPost(document: Record<string, unknown>): BlogPost {
  const { status, ...post } = blogInput.parse(document)
  return { ...post, id: String(document._id) }
}

const summaryInput = blogInput.omit({ content: true, status: true })
const toSummary = (document: Record<string, unknown>): BlogSummary => ({ ...summaryInput.parse(document), id: String(document._id) })

export const BLOGS_PER_PAGE = 12

// Never load article bodies for the whole library: with hundreds of posts that
// transfer takes long enough for the page to time out.
// Share reads with metadata within one request; never cache stale publications.
export const getPublishedBlogPage = cache(async (page: number): Promise<{ posts: BlogSummary[]; total: number; pageCount: number }> => {
  await connectDB()
  const [documents, total] = await Promise.all([
    CrmBlog.find({ status: "published" }).select("-content").sort({ publishedAt: -1, _id: -1 })
      .skip((page - 1) * BLOGS_PER_PAGE).limit(BLOGS_PER_PAGE).lean<Record<string, unknown>[]>(),
    CrmBlog.countDocuments({ status: "published" }),
  ])
  return { posts: documents.map(toSummary), total, pageCount: Math.max(1, Math.ceil(total / BLOGS_PER_PAGE)) }
})

export async function getSitemapBlogs() {
  await connectDB()
  return CrmBlog.find({ status: "published", noIndex: { $ne: true } })
    .select("-_id slug noIndex publishedAt modifiedAt").sort({ publishedAt: -1, _id: -1 })
    .lean<Pick<BlogPost, "slug" | "noIndex" | "publishedAt" | "modifiedAt">[]>()
}

// Scores like relatedArticles() in blog-seo.ts, but inside MongoDB so only the winners are transferred.
export async function getRelatedBlogs(post: BlogPost, limit = 2): Promise<BlogSummary[]> {
  await connectDB()
  const keywords = post.keywords.map(word => word.toLowerCase().trim())
  const documents = await CrmBlog.aggregate<Record<string, unknown>>([
    { $match: { status: "published", slug: { $ne: post.slug }, noIndex: { $ne: true } } },
    { $project: { content: 0 } },
    { $addFields: { score: { $add: [
      { $cond: [{ $eq: [{ $toLower: { $trim: { input: { $ifNull: ["$category", ""] } } } }, { $literal: post.category.toLowerCase() }] }, 2, 0] },
      { $size: { $filter: { input: { $ifNull: ["$keywords", []] }, as: "word", cond: { $in: [{ $toLower: { $trim: { input: "$$word" } } }, { $literal: keywords }] } } } },
    ] } } },
    { $match: { score: { $gt: 0 } } },
    { $sort: { score: -1, slug: 1 } },
    { $limit: limit },
  ])
  return relatedArticles(post, documents.map(toSummary), limit)
}

export const getPublishedBlogBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) return null
  await connectDB()
  const post = await CrmBlog.findOne({ slug, status: "published" }).lean<Record<string, unknown> | null>()
  return post ? toPublicPost(post) : null
})
