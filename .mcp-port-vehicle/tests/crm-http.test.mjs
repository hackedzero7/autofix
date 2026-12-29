import test from "node:test"
import assert from "node:assert/strict"
const base = process.env.CRM_TEST_URL || "http://localhost:3001"
async function csrfSession(headers = {}) {
  const response = await fetch(`${base}/api/crm/csrf`, { headers })
  assert.equal(response.status, 200)
  assert.equal(response.headers.get("cache-control"), "no-store")
  const { csrfToken } = await response.json()
  assert.match(csrfToken, /^[a-f0-9]{64}$/)
  const setCookie = response.headers.getSetCookie().find(value => /^(?:__Host-)?crm_csrf_nonce=/.test(value))
  const cookie = setCookie?.split(";")[0] || headers.Cookie
  assert.ok(cookie)
  if (setCookie) { assert.match(setCookie, /HttpOnly/i); assert.match(setCookie, /SameSite=strict/i); assert.notEqual(csrfToken, cookie.split("=")[1]) }
  return { Cookie: cookie, "X-CSRF-Token": csrfToken }
}
test("anonymous blog data remains private", async () => {
  const response = await fetch(base + "/api/crm/blogs")
  assert.equal(response.status, 401)
  assert.match((await response.json()).error, /log in/)
})
test("login mutations reject missing, tampered and cookie-mismatched CSRF", async () => {
  const session = await csrfSession()
  for (const headers of [{}, { Cookie: session.Cookie }, { ...session, "X-CSRF-Token": "0".repeat(64) }, { "X-CSRF-Token": session["X-CSRF-Token"] }]) {
    const response = await fetch(base + "/api/crm/login", { method: "POST", headers: { ...headers, Origin: "https://arbitrary.example", "Content-Type": "application/json" }, body: "{}" })
    assert.equal(response.status, 403)
  }
})
test("valid CSRF permits arbitrary or absent origins and invalid input returns 400", async () => {
  const session = await csrfSession()
  for (const origin of [undefined, "https://chatgpt.com", "https://www.cursor.com", "https://grok.com", "null"]) {
    for (const body of ["{", JSON.stringify({ email: "invalid", password: "" })]) {
      const response = await fetch(base + "/api/crm/login", { method: "POST", headers: { ...session, ...(origin ? { Origin: origin } : {}), "Content-Type": "application/json" }, body })
      assert.equal(response.status, 400)
    }
  }
})
test("existing session supplies a distinct CSRF derivative without database access", async () => {
  const cookie = `crm_session=${"a".repeat(64)}`
  const result = await csrfSession({ Cookie: cookie })
  assert.equal(result.Cookie, cookie)
  assert.notEqual(result["X-CSRF-Token"], "a".repeat(64))
})
test("private admin and connections pages redirect to login", async () => {
  for (const path of ["admin", "connections"]) {
    const response = await fetch(`${base}/crm/${path}`, { redirect: "manual" })
    assert.equal(response.status, 307)
    assert.equal(response.headers.get("location"), "/crm/login")
  }
})
test("login page renders with noindex", async () => {
  const response = await fetch(base + "/crm/login")
  assert.equal(response.status, 200)
  const html = await response.text()
  assert.match(html, /Admin sign in/)
  assert.match(html, /noindex/)
})
test("valid browser CSRF cannot bypass administrator authentication", async () => {
  const session = await csrfSession()
  const response = await fetch(base + "/api/crm/blogs", { method: "DELETE", headers: { ...session, "Content-Type": "application/json" }, body: JSON.stringify({ confirmation: "DELETE_ALL_BLOGS" }) })
  assert.equal(response.status, 401)
  assert.equal((await fetch(base + "/api/crm/connections", { method: "DELETE", headers: { ...session, "Content-Type": "application/json" }, body: "{}" })).status, 401)
})
