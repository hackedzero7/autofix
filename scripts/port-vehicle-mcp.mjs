import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const source = process.cwd()
const stage = path.join(source, '.mcp-port-vehicle')
const target = 'C:/Users/LINKS/Desktop/vehiclebatteries/vehiclebatteriesreplacementautoacrepairs'
const brand = 'vehiclebatteriesreplacementautoacrepairs'
const changed = new Set()
const read = file => fs.readFileSync(path.join(stage, file), 'utf8').replace(/\r\n/g, '\n')
function write(file, content) { fs.mkdirSync(path.dirname(path.join(stage, file)), { recursive: true }); fs.writeFileSync(path.join(stage, file), content.replace(/\r\n/g, '\n')); changed.add(file) }
function edit(file, before, after) { const content = read(file); if (!content.includes(before)) throw new Error(`Missing replacement in ${file}: ${before.slice(0, 70)}`); write(file, content.replace(before, after)) }
function copy(file) { write(file, fs.readFileSync(path.join(source, file), 'utf8').replaceAll('Pro Auto Care', brand).replaceAll('pro-auto-care', 'vehicle-batteries')) }
function copyTree(directory) { for (const entry of fs.readdirSync(path.join(source, directory), { withFileTypes: true })) { const file = `${directory}/${entry.name}`; if (entry.isDirectory()) copyTree(file); else copy(file) } }
for (const file of fs.readdirSync(path.join(source, 'lib'))) if (/^mcp.*\.ts$/.test(file)) copy(`lib/${file}`)
for (const dir of ['app/mcp', 'app/oauth', 'app/.well-known', 'app/api/crm/connections', 'app/crm/connections']) copyTree(dir)
for (const file of ['app/api/crm/[...path]/route.ts', 'app/crm/login/page.tsx', 'components/crm/login-form.tsx', 'components/crm/mcp-connections.tsx', 'components/ui/alert-dialog.tsx', 'tests/register-ts-loader.mjs', 'MCP-SETUP.md']) copy(file)
for (const file of fs.readdirSync(path.join(source, 'tests'))) if (/^mcp-.*\.test\.mjs$/.test(file)) copy(`tests/${file}`)
write('examples/cursor-mcp.json', JSON.stringify({ mcpServers: { 'vehicle-batteries': { url: 'https://YOUR_DOMAIN/mcp' } } }, null, 2) + '\n')
write('lib/crm-csrf.ts', `import { createHmac, timingSafeEqual } from "node:crypto"
export function createCrmCsrfToken(secret: string | undefined): string | null {
  if (!secret || !/^[a-f0-9]{64}$/.test(secret)) return null
  return createHmac("sha256", Buffer.from(secret, "hex")).update("crm:csrf:v1").digest("hex")
}
export function verifyCrmCsrfToken(secret: string | undefined, supplied: string | null): boolean {
  const expected = createCrmCsrfToken(secret)
  return Boolean(expected && supplied && /^[a-f0-9]{64}$/.test(supplied) && timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(supplied, "hex")))
}
`)
edit('app/api/crm/[...path]/route.ts', 'import { cookies }', 'import { randomBytes } from "node:crypto"\nimport { createCrmCsrfToken, verifyCrmCsrfToken } from "@/lib/crm-csrf"\nimport { cookies }')
edit('app/api/crm/[...path]/route.ts', 'const json =', 'const csrfNonceCookieName = process.env.NODE_ENV === "production" ? "__Host-crm_csrf_nonce" : "crm_csrf_nonce"\nconst validCsrfSecret = (value: string | undefined) => value && /^[a-f0-9]{64}$/.test(value) ? value : undefined\nconst json =')
edit('app/api/crm/[...path]/route.ts', '"Cache-Control": "no-store"', '"Cache-Control": "no-store", Vary: "Cookie"')
edit('app/api/crm/[...path]/route.ts', `    if (method !== "GET") {
      const origin = req.headers.get("origin")
      if (!origin || origin !== req.nextUrl.origin) throw new HttpError(403, "Request origin is not allowed.")
    }`, `    const jar = await cookies()
    const csrfSecret = validCsrfSecret(jar.get(cookieName)?.value) || validCsrfSecret(jar.get(csrfNonceCookieName)?.value)
    if (route === "csrf" && method === "GET") {
      const secret = csrfSecret || randomBytes(32).toString("hex")
      if (!csrfSecret) jar.set(csrfNonceCookieName, secret, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 900 })
      return json({ csrfToken: createCrmCsrfToken(secret) })
    }
    if (method !== "GET" && !verifyCrmCsrfToken(csrfSecret, req.headers.get("x-csrf-token"))) throw new HttpError(403, "Security token is missing or invalid. Refresh the page and try again.")`)
edit('app/api/crm/[...path]/route.ts', '      await createSession(String(user._id))', '      await createSession(String(user._id))\n      jar.set(csrfNonceCookieName, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 })')
edit('app/api/crm/connections/route.ts', 'import { currentUser }', 'import { cookies } from "next/headers"\nimport { createCrmCsrfToken, verifyCrmCsrfToken } from "@/lib/crm-csrf"\nimport { cookieName, currentUser }')
edit('app/api/crm/connections/route.ts', '    return json({ connections:', '    const csrfToken = createCrmCsrfToken((await cookies()).get(cookieName)?.value)\n    if (!csrfToken) return json({ error: "Please log in again." }, 401)\n    return json({ csrfToken, connections:')
edit('app/api/crm/connections/route.ts', '    if (req.headers.get("origin") !== req.nextUrl.origin) return json({ error: "Request origin is not allowed." }, 403)\n', '')
edit('app/api/crm/connections/route.ts', '    if (req.headers.get("content-type")', '    if (!verifyCrmCsrfToken((await cookies()).get(cookieName)?.value, req.headers.get("x-csrf-token"))) return json({ error: "Refresh your connections before revoking access." }, 403)\n    if (req.headers.get("content-type")')
edit('components/crm/mcp-connections.tsx', 'grantId?: string)', 'grantId?: string, csrfToken?: string)')
edit('components/crm/mcp-connections.tsx', 'headers: { "Content-Type": "application/json" }', 'headers: { "Content-Type": "application/json", ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {}) }')
edit('components/crm/mcp-connections.tsx', '  const [connections,', '  const [csrfToken, setCsrfToken] = useState("")\n  const [connections,')
edit('components/crm/mcp-connections.tsx', '      setConnections(data.connections)', '      setConnections(data.connections)\n      setCsrfToken(data.csrfToken)')
edit('components/crm/mcp-connections.tsx', 'request("DELETE", connection.id)', 'request("DELETE", connection.id, csrfToken)')
edit('components/crm/mcp-connections.tsx', 'text-sm text-red-300">Administrator', 'text-sm text-emerald-300">Administrator')
edit('components/crm/login-form.tsx', '      const response = await fetch("/api/crm/login",', '      const csrfResponse = await fetch("/api/crm/csrf", { cache: "no-store" })\n      const csrf = await csrfResponse.json()\n      if (!csrfResponse.ok || !csrf.csrfToken) throw new Error(csrf.error || "Unable to prepare sign in.")\n      const response = await fetch("/api/crm/login",')
edit('components/crm/login-form.tsx', 'headers: { "Content-Type": "application/json" }', 'headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf.csrfToken }')
edit('components/crm/dashboard.tsx', '  const response = await fetch(`/api/crm/${path}`,', '  const headers: Record<string, string> = { "Content-Type": "application/json" }\n  if (method !== "GET") {\n    const csrfResponse = await fetch("/api/crm/csrf", { cache: "no-store" })\n    const csrf = await csrfResponse.json()\n    if (!csrfResponse.ok || !csrf.csrfToken) throw new Error(csrf.error || "Unable to prepare the request.")\n    headers["X-CSRF-Token"] = csrf.csrfToken\n  }\n  const response = await fetch(`/api/crm/${path}`,')
edit('components/crm/dashboard.tsx', 'headers: { "Content-Type": "application/json" }, ...(body', 'headers, ...(body')
edit('components/crm/dashboard.tsx', '</div><Button variant="outline" disabled={busy} onClick={() => run(async () => { await api("logout"', '</div><Button variant="outline" asChild><Link href="/crm/connections">AI connections</Link></Button><Button variant="outline" disabled={busy} onClick={() => run(async () => { await api("logout"')
const pkg = JSON.parse(read('package.json'))
pkg.dependencies['@modelcontextprotocol/sdk'] = '^1.32.1'; pkg.dependencies['@radix-ui/react-alert-dialog'] = '1.1.4'
pkg.scripts['test:mcp'] = 'node --import ./tests/register-ts-loader.mjs --test tests/mcp-*.test.mjs'; pkg.scripts.typecheck = 'tsc --noEmit --incremental false'
write('package.json', JSON.stringify(pkg, null, 2) + '\n')
const tsconfig = JSON.parse(read('tsconfig.json')); tsconfig.compilerOptions.allowImportingTsExtensions = true
write('tsconfig.json', JSON.stringify(tsconfig, null, 2) + '\n')
edit('lib/crm-models.ts', 'metaTitle: String, metaDescription: String,', 'metaTitle: String, metaDescription: String, noIndex: Boolean,\n  authorType: { type: String, enum: ["Person", "Organization"] },')
edit('lib/crm-validation.ts', '  readingTime: text, publishedAt:', '  noIndex: z.boolean().optional(), authorType: z.enum(["Person", "Organization"]).optional(),\n  readingTime: text, publishedAt:')
edit('lib/blog-types.ts', '  seoDescription?: string;', '  seoDescription?: string;\n  noIndex?: boolean;\n  authorType?: "Person" | "Organization";')
edit('lib/blogs.ts', 'metaTitle: input.metaTitle, metaDescription: input.metaDescription,', 'metaTitle: input.metaTitle, metaDescription: input.metaDescription,\n    noIndex: input.noIndex, authorType: input.authorType,')
edit('lib/blogs.ts', 'posts.filter(post => post.slug !== slug)', 'posts.filter(post => post.slug !== slug && !post.noIndex)')
edit('app/sitemap.ts', 'posts.map((post)', 'posts.filter(post => !post.noIndex).map((post)')
edit('app/blog/[slug]/page.tsx', '    title: seoTitle,', '    robots: { index: !post.noIndex, follow: true },\n    title: seoTitle,')
edit('app/blog/[slug]/page.tsx', "      '@type': 'Person',", "      '@type': post.authorType || 'Person',")
edit('lib/mcp-blog-tools.ts', 'export type StoredBlog = BlogInput & { id: string;', 'export type StoredBlog = Omit<BlogInput, "id"> & { id: string; sourceId?: BlogInput["id"];')
edit('lib/mcp-blog-tools.ts', '...blogInput.parse(current), ...changes', '...blogInput.parse({ ...current, id: current.sourceId }), ...changes')
edit('lib/mcp-blog-tools.ts', 'return { id: String(document._id),', 'return { id: String(document._id), sourceId: blogInput.shape.id.parse(document.id),')
edit('lib/mcp-blog-tools.ts', '(post.metaTitle || post.title)', '(post.seoTitle || post.metaTitle || post.title)')
edit('lib/mcp-blog-tools.ts', '(post.metaDescription || post.excerpt)', '(post.seoDescription || post.metaDescription || post.excerpt)')
edit('lib/mcp-blog-tools.ts', '    title: textSchema, slug:', '    id: { anyOf: [{ type: "number" }, { type: "string", minLength: 1, maxLength: 200 }] },\n    seoTitle: { type: "string", maxLength: 300 }, seoDescription: { type: "string", maxLength: 2000 },\n    title: textSchema, slug:')
edit('lib/mcp-blog-tools.ts', '  fields: {', '  fields: {\n    id: "Optional imported source ID. MCP responses use id for the Mongo record and sourceId for the imported value. Omitted edits preserve it.",\n    seoTitle: "Preferred optional search/social title; takes priority over metaTitle, then title.",\n    seoDescription: "Preferred optional search/social description; takes priority over metaDescription, then excerpt.",')
edit('lib/mcp-oauth-config.ts', 'env.NEXT_PUBLIC_SITE_URL?.trim()', 'env.NEXT_PUBLIC_SITE_URL?.trim() || env.APP_URL?.trim()')
const siteOrigin = read('.env.example').match(/^NEXT_PUBLIC_SITE_URL\s*=\s*"?([^"\r\n]+)/m)?.[1]?.replace(/\/+$/, '') || 'https://vehiclebatteriesreplacementautoacrepairs.com'
write('.env.example', read('.env.example').trimEnd() + `\n\n# MCP canonical endpoint, same hostname as CRM login. No origin allowlist.\n# Local development: http://localhost:3000/mcp\nMCP_SERVER_URL="${siteOrigin}/mcp"\n`)
write('MCP-SETUP.md', read('MCP-SETUP.md').replaceAll('https://www.proautocare.co', siteOrigin).replace('Optional fields are `keywords`', 'Optional fields are `id`, `seoTitle`, `seoDescription`, `keywords`').replace('The existing site generates canonical URLs', '`seoTitle` overrides `metaTitle` and `title`; `seoDescription` overrides `metaDescription` and `excerpt`. Imported IDs remain stored independently of the MongoDB record ID returned by MCP. The existing site generates canonical URLs') + '\n## Cursor configuration\n\nCopy [examples/cursor-mcp.json](./examples/cursor-mcp.json) to your project .cursor/mcp.json, merging existing servers. Replace YOUR_DOMAIN with this deployment, enable vehicle-batteries in Cursor MCP settings and complete browser CRM login/consent. Use automatic OAuth registration. Never put admin credentials or access tokens in this file. The same /mcp endpoint works with the ChatGPT/Grok setup above; there is no origin allowlist. See [Cursor MCP documentation](https://cursor.com/docs/mcp).\n')
write('CRM-SETUP.md', read('CRM-SETUP.md').replace('Mutations require same-origin requests and an active admin session.', 'Mutations require X-CSRF-Token from GET /api/crm/csrf with the same browser cookies, plus an active administrator session for protected operations. The interface handles this automatically; no Origin allowlist is used.') + '\n## Remote MCP\n\nSee [MCP-SETUP.md](./MCP-SETUP.md) for OAuth consent, blog tools, weekly two-article prompt, Cursor/ChatGPT/Claude/Grok and Vercel setup. Manage authorizations at /crm/connections. Optional noIndex excludes a post from the sitemap and adds noindex metadata; authorType controls structured-data author identity. Existing SEO fields, JSON5 imports and source IDs are retained.\n')
const hash = file => fs.existsSync(file) ? crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') : null
fs.writeFileSync(path.join(stage, 'transfer-manifest.json'), JSON.stringify({ target, files: [...changed].sort().map(file => ({ file, originalHash: hash(path.join(target, file)), stagedHash: hash(path.join(stage, file)) })) }, null, 2) + '\n')
console.log(`Prepared ${changed.size} adapted files in ${stage}`)
