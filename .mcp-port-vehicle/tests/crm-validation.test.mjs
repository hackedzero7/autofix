import test from "node:test"
import { matchingEnvAdmin } from "../lib/crm-bootstrap.ts"
import assert from "node:assert/strict"
import { blogInput, loginInput, parseImport, deleteAllBlogsInput, bulkBlogsInput } from "../lib/crm-validation.ts"
import { hashPassword, verifyPassword } from "../lib/crm-password.ts"
import { CrmBlog, CrmSession } from "../lib/crm-models.ts"

const blog = { title: "Test blog", slug: "test-blog", excerpt: "An excerpt", category: "Advice", author: "Writer", readingTime: "3 min read", publishedAt: "2026-09-12", content: [{ paragraphs: ["Hello"] }] }
test("imports a single blog, array, and wrapped array with safe defaults", () => {
  for (const input of [blog, [blog], { blogs: [blog] }]) {
    const [result] = parseImport(input)
    assert.equal(result.status, "draft")
    assert.deepEqual(result.keywords, [])
  }
})
test("preserves source IDs but does not trust roles", () => {
  const [result] = parseImport({ ...blog, id: "external-id", role: "admin" })
  assert.equal(result.id, "external-id")
  assert.equal(result.role, undefined)
})
test("rejects duplicate slugs and validates every row before import", () => {
  assert.throws(() => parseImport([blog, blog]), /duplicate slugs/)
  assert.throws(() => parseImport([blog, { ...blog, slug: "second", content: [] }]))
})
test("rejects empty, oversized, malformed, and invalid dates", () => {
  for (const input of [[], null, { blogs: "bad" }, Array(101).fill(blog), { ...blog, publishedAt: "2026-02-30" }, { ...blog, slug: "Bad slug" }, { ...blog, content: [{}] }]) assert.throws(() => parseImport(input))
})
test("accepts the existing section shape and strips unknown fields", () => {
  const result = blogInput.parse({
    ...blog,
    seoTitle: "Custom SEO title",
    seoDescription: "Custom SEO description",
    metaTitle: "Legacy SEO title",
    metaDescription: "Legacy SEO description",
    role: "admin",
    content: [{ heading: "A heading", paragraphs: ["Paragraph"], list: ["Item"], quote: "Quote" }],
  })
  assert.equal(result.content[0].quote, "Quote")
  assert.equal(result.seoTitle, "Custom SEO title")
  assert.equal(result.seoDescription, "Custom SEO description")
  assert.equal(result.metaTitle, "Legacy SEO title")
  assert.equal(result.metaDescription, "Legacy SEO description")
  assert.equal(result.role, undefined)
})
test("normalizes admin login emails and rejects empty passwords", () => {
  assert.equal(loginInput.parse({ email: "TEST@example.com", password: "long-password-123" }).email, "test@example.com")
  assert.throws(() => loginInput.parse({ email: "test@example.com", password: "" }))
})
test("password hashes are salted and reject wrong passwords and malformed hashes", async () => {
  const first = await hashPassword("test-password-123")
  const second = await hashPassword("test-password-123")
  assert.notEqual(first, second)
  assert.equal(await verifyPassword("test-password-123", first), true)
  assert.equal(await verifyPassword("incorrect-password", first), false)
  assert.equal(await verifyPassword("test-password-123", "invalid"), false)
})
test("blog slugs are unique across the admin library and sessions have TTL indexes", () => {
  assert.ok(CrmBlog.schema.indexes().some(([keys, options]) => keys.slug === 1 && Object.keys(keys).length === 1 && options.unique))
  assert.ok(CrmSession.schema.indexes().some(([keys, options]) => keys.expiresAt === 1 && options.expireAfterSeconds === 0))
})

test("only matching server-configured credentials can bootstrap an admin", () => {
  const env = { CRM_ADMIN_EMAIL: " ADMIN@example.com ", CRM_ADMIN_PASSWORD: "test-secret-123", CRM_ADMIN_NAME: "Site Admin" }
  assert.deepEqual(matchingEnvAdmin({ email: "admin@example.com", password: "test-secret-123" }, env), { email: "admin@example.com", password: "test-secret-123", name: "Site Admin" })
  assert.equal(matchingEnvAdmin({ email: "admin@example.com", password: "wrong" }, env), null)
  assert.equal(matchingEnvAdmin({ email: "other@example.com", password: "test-secret-123" }, env), null)
  assert.equal(matchingEnvAdmin({ email: "admin@example.com", password: "test-secret-123" }, {}), null)
  assert.equal(matchingEnvAdmin({ email: "admin@example.com", password: "" }, { ...env, CRM_ADMIN_PASSWORD: "" }), null)
})

test("bulk deletion requires an explicit confirmation payload", () => {
  for (const input of [null, {}, { confirmation: true }, { confirmation: "delete" }]) assert.throws(() => deleteAllBlogsInput.parse(input))
  assert.equal(deleteAllBlogsInput.parse({ confirmation: "DELETE_ALL_BLOGS" }).confirmation, "DELETE_ALL_BLOGS")
})

test("selected bulk actions reject empty selections, unsafe IDs, and unconfirmed deletion", () => {
  const id = "0123456789abcdef01234567"
  for (const input of [{ action: "delete", ids: [id] }, { action: "publish", ids: [] }, { action: "publish", ids: [{ $ne: null }] }, { action: "publish", ids: ["invalid"] }, { action: "unknown", ids: [id] }]) assert.throws(() => bulkBlogsInput.parse(input))
  assert.deepEqual(bulkBlogsInput.parse({ action: "publish", ids: [id, id.toUpperCase()] }).ids, [id])
  assert.equal(bulkBlogsInput.parse({ action: "delete", ids: [id], confirmation: "DELETE_SELECTED_BLOGS" }).action, "delete")
})

test("imports the requested object-array format and keeps numeric IDs", () => {
  const source = JSON.stringify([{ ...blog, id: 1, author: "Tariq Al-Mansoor", content: [{ heading: "Test first", paragraphs: ["Check voltage"], list: ["Group size"] }] }], null, 2)
    .replace(/"(\w+)":/g, '$1:').replace(/\n/g, '\n&#x20;').replace(/\n\]$/, ',\n]')
  const [post] = parseImport(source)
  assert.equal(post.id, 1)
  assert.equal(post.author, "Tariq Al-Mansoor")
  assert.equal(post.content[0].list[0], "Group size")
  assert.equal(post.status, "draft")
})
test("preserves escaped quotes and literal entities inside article text", () => {
  const text = 'He said "hello". Keep &#x20; inside text.'
  const [post] = parseImport(JSON.stringify([{ ...blog, content: [{ paragraphs: [text] }] }]))
  assert.equal(post.content[0].paragraphs[0], text)
})
test("does not execute pasted expressions", () => {
  assert.throws(() => parseImport('[{ title: (() => "run")() }]'))
  assert.throws(() => parseImport('export const blogs = []'))
})
