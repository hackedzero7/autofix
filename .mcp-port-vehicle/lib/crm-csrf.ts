import { createHmac, timingSafeEqual } from "node:crypto"
export function createCrmCsrfToken(secret: string | undefined): string | null {
  if (!secret || !/^[a-f0-9]{64}$/.test(secret)) return null
  return createHmac("sha256", Buffer.from(secret, "hex")).update("crm:csrf:v1").digest("hex")
}
export function verifyCrmCsrfToken(secret: string | undefined, supplied: string | null): boolean {
  const expected = createCrmCsrfToken(secret)
  return Boolean(expected && supplied && /^[a-f0-9]{64}$/.test(supplied) && timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(supplied, "hex")))
}
