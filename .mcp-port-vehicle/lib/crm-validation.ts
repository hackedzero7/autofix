import { z } from "zod"
import JSON5 from "json5"

const text = z.string().trim().min(1).max(300)
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
  const parsed = new Date(value)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}, "Use a valid YYYY-MM-DD date")
export const blogInput = z.object({
  id: z.union([z.number().finite(), z.string().trim().min(1).max(200)]).optional(),
  title: text, slug: z.string().min(1).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase words separated by hyphens"),
  excerpt: z.string().trim().min(1).max(2000), category: text, author: text,
  seoTitle: z.string().trim().max(300).optional(), seoDescription: z.string().trim().max(2000).optional(),
  metaTitle: z.string().trim().max(300).optional(), metaDescription: z.string().trim().max(2000).optional(),
  noIndex: z.boolean().optional(), authorType: z.enum(["Person", "Organization"]).optional(),
  readingTime: text, publishedAt: date, modifiedAt: date.optional(),
  keywords: z.array(text).max(50).default([]),
  content: z.array(z.object({
    heading: text.optional(), paragraphs: z.array(z.string().trim().min(1).max(20000)).max(100).optional(),
    list: z.array(z.string().trim().min(1).max(5000)).max(100).optional(),
    quote: z.string().trim().min(1).max(5000).optional(),
  }).refine(s => Boolean(s.heading || s.paragraphs?.length || s.list?.length || s.quote), "Section cannot be empty")).min(1).max(100),
  status: z.enum(["draft", "published"]).default("draft"),
})
export const loginInput = z.object({ email: z.string().trim().email().max(254).transform(v => v.toLowerCase()), password: z.string().min(1).max(128) })
export function parseImport(value: unknown) {
  if (typeof value === "string") {
    if (new TextEncoder().encode(value).length > 2 * 1024 * 1024) throw new Error("Import must be smaller than 2 MB.")
    // Decode pasted spacing entities outside strings only. Never evaluate executable code.
    let normalized = "", quote = "", escaped = false
    for (let i = 0; i < value.length; i++) {
      const character = value[i]
      if (quote) {
        normalized += character
        if (escaped) escaped = false
        else if (character === "\\") escaped = true
        else if (character === quote) quote = ""
      } else if (character === '"' || character === "'") {
        quote = character; normalized += character
      } else {
        const entity = value.slice(i).match(/^(?:&#x20;|&#32;|&nbsp;)/i)
        if (entity) { normalized += " "; i += entity[0].length - 1 }
        else normalized += character
      }
    }
    try { value = JSON5.parse(normalized.trim()) }
    catch { throw new Error("Invalid blog data. Paste a JSON array or an object array with quoted text values.") }
  }
  const raw = Array.isArray(value) ? value : value && typeof value === "object" && "blogs" in value ? value.blogs : [value]
  const posts = z.array(blogInput).min(1).max(100).parse(raw)
  if (new Set(posts.map(p => p.slug)).size !== posts.length) throw new Error("The import contains duplicate slugs.")
  return posts
}

export const deleteAllBlogsInput = z.object({ confirmation: z.literal("DELETE_ALL_BLOGS") })

const selectedBlogIds = z.array(z.string().regex(/^[a-fA-F0-9]{24}$/)).min(1).max(10000).transform(ids => [...new Set(ids.map(id => id.toLowerCase()))])
export const bulkBlogsInput = z.discriminatedUnion("action", [
  z.object({ action: z.literal("delete"), ids: selectedBlogIds, confirmation: z.literal("DELETE_SELECTED_BLOGS") }),
  z.object({ action: z.literal("publish"), ids: selectedBlogIds }),
])
