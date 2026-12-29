# Admin Blog CRM

Set MONGODB_URI, CRM_ADMIN_EMAIL, CRM_ADMIN_PASSWORD, and optional CRM_ADMIN_NAME in .env or .env.local. Next.js prioritizes .env.local. Restart the server after changes. Open /crm/login directly; there is no public admin navigation link. First matching login creates the admin in MongoDB with a salted password hash, then redirects to /crm/admin. Existing passwords and disabled accounts are not overwritten.

Admins can create, edit, import, export, delete all blogs, select individual/all matching blogs, delete selected blogs with confirmation, and publish selected drafts. Published blogs appear on /blog, article pages, related articles and the sitemap. Drafts stay private. No static blog fixtures are used. Skeletons cover the public list, detail pages and admin list.

## Import format

Use a single blog, an array, or an object with a blogs array. Fields: optional id (number/string), title, slug, excerpt, category, publishedAt (YYYY-MM-DD), author (string), readingTime, keywords (string array), content (section array). Each section accepts heading, paragraphs (string array), list (string array), and quote. Optional modifiedAt and status (draft/published). Default status is draft. Source id is retained; database _id is used for editing/deletion.

Pasting unquoted property names, trailing commas and spacing entities such as &#x20; is supported using JSON5 without executing code. Strings containing those entities are preserved. Upload .json, .json5 or .txt. Import validates all entries, rejects duplicate slugs, and supports up to 100 blogs and 2 MB. If a database error interrupts insertion, the saved count is reported.

Production requires HTTPS and a Node.js Next.js deployment with MongoDB access. Session cookies are HttpOnly and Secure in production. Passwords use salted scrypt; session tokens are stored as hashes. Mutations require X-CSRF-Token from GET /api/crm/csrf with the same browser cookies, plus an active administrator session for protected operations. The interface handles this automatically; no Origin allowlist is used.

Run npm run test:crm with Node 22.18+ for validation/security tests.

## Remote MCP

See [MCP-SETUP.md](./MCP-SETUP.md) for OAuth consent, blog tools, weekly two-article prompt, Cursor/ChatGPT/Claude/Grok and Vercel setup. Manage authorizations at /crm/connections. Optional noIndex excludes a post from the sitemap and adds noindex metadata; authorType controls structured-data author identity. Existing SEO fields, JSON5 imports and source IDs are retained.
