export type BlogSection = { heading?: string; paragraphs?: string[]; list?: string[]; quote?: string }
export type BlogPost = {
  id: number | string
  title: string
  slug: string
  excerpt: string
  category: string
  publishedAt: string
  modifiedAt?: string
  author: string
  readingTime: string
  keywords: string[]
  metaTitle?: string
  metaDescription?: string
  noIndex?: boolean
  authorType?: "Person" | "Organization"
  content: BlogSection[]
}

// Everything except the article body, which is too large to load for many posts at once.
export type BlogSummary = Omit<BlogPost, "content">
