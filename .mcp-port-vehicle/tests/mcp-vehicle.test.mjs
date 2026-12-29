import test from "node:test"
import assert from "node:assert/strict"
import mongoose from "mongoose"
import { createBlogToolHandlers, blogJsonSchema } from "../lib/mcp-blog-tools.ts"
import { CrmBlog } from "../lib/crm-models.ts"
import { getBlogPostBySlug } from "../lib/blogs.ts"
import { createCrmCsrfToken, verifyCrmCsrfToken } from "../lib/crm-csrf.ts"

const article = { id: 42, title: "Battery maintenance", slug: "battery-maintenance", excerpt: "Practical battery checks.", category: "Battery", author: "Vehicle Batteries", readingTime: "3 min read", publishedAt: "2026-10-20", keywords: ["battery care"], status: "published", seoTitle: "Battery care", seoDescription: "Checks to discuss with your technician.", content: [{ heading: "Checks", paragraphs: ["Follow the manufacturer's maintenance guidance."] }] }
const auth = { userId: "admin", scopes: ["blogs:read", "blogs:write"] }

test("MCP edits preserve imported numeric IDs independently of database record IDs", async () => {
  const stored = { ...article, id: "0123456789abcdef01234567", sourceId: 42, updatedAt: "2026-10-20T00:00:00.000Z" }
  let update
  const handlers = createBlogToolHandlers(auth, {
    get: async () => stored,
    update: async (slug, revision, post) => { update = post; return { ...post, id: stored.id, sourceId: post.id, updatedAt: "2026-10-20T00:00:01.000Z" } },
  })
  const result = await handlers.update({ slug: article.slug, expectedUpdatedAt: stored.updatedAt, changes: { title: "Updated battery maintenance" } })
  assert.equal(result.isError, undefined)
  assert.equal(update.id, 42)
  assert.equal(update.seoTitle, article.seoTitle)
  assert.equal(update.seoDescription, article.seoDescription)
  assert.equal(result.structuredContent.post.id, stored.id)
  assert.equal(result.structuredContent.post.sourceId, 42)
})

test("MCP validates this site's preferred SEO aliases before legacy fallback metadata", async () => {
  const result = await createBlogToolHandlers(auth, {}).validate({ post: { ...article, metaTitle: "x".repeat(100), metaDescription: "x".repeat(200), noIndex: true, authorType: "Organization" } })
  assert.equal(result.structuredContent.valid, true)
  assert.equal(result.structuredContent.post.id, 42)
  assert.equal(result.structuredContent.warnings.length, 1)
  assert.match(result.structuredContent.warnings[0], /noIndex/)
  assert.ok(blogJsonSchema.properties.seoTitle)
  assert.ok(CrmBlog.schema.path("noIndex"))
  assert.ok(CrmBlog.schema.path("authorType"))
})

test("public blog conversion carries SEO, noindex and author identity into the renderer", async () => {
  const oldFind = CrmBlog.findOne, oldConnection = globalThis.mongoConnection, oldUri = process.env.MONGODB_URI
  process.env.MONGODB_URI = "mongodb://unused-test-database"
  globalThis.mongoConnection = Promise.resolve(mongoose)
  CrmBlog.findOne = filter => {
    assert.deepEqual(filter, { slug: article.slug, status: "published" })
    return { lean: async () => ({ ...article, _id: "0123456789abcdef01234567", noIndex: true, authorType: "Organization" }) }
  }
  try {
    const post = await getBlogPostBySlug(article.slug)
    assert.equal(post.noIndex, true)
    assert.equal(post.authorType, "Organization")
    assert.equal(post.seoTitle, article.seoTitle)
    assert.equal(post.seoDescription, article.seoDescription)
    assert.equal(post.sections[0].type, "heading2")
    assert.equal(post.sections[1].type, "paragraph")
  } finally {
    CrmBlog.findOne = oldFind; globalThis.mongoConnection = oldConnection
    if (oldUri === undefined) delete process.env.MONGODB_URI; else process.env.MONGODB_URI = oldUri
  }
})

test("browser CSRF tokens are secret-bound and reject missing or foreign sessions", () => {
  const secret = "ab".repeat(32), token = createCrmCsrfToken(secret)
  assert.notEqual(secret, token)
  assert.equal(verifyCrmCsrfToken(secret, token), true)
  for (const invalid of [undefined, "", "bad", "cd".repeat(32)]) assert.equal(verifyCrmCsrfToken(invalid, token), false)
  for (const invalid of [null, "", secret, "x".repeat(64)]) assert.equal(verifyCrmCsrfToken(secret, invalid), false)
})
