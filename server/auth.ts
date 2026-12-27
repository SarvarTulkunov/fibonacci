import { z } from 'zod'
import type { ContentCache } from './cache'
import { getCookie, setCookie, deleteCookie } from 'hono/cookie'
import { HTTPException } from 'hono/http-exception'
import type { Context } from 'hono'
import { createClient } from '@supabase/supabase-js'
import { eq } from 'drizzle-orm'
import { learners } from '../db/schema'
import type { DB } from './repository'
export type Auth = { SUPABASE_URL?: string; SUPABASE_PUBLISHABLE_KEY?: string }
export type Env = { Bindings: Auth & { db: DB; cache?: ContentCache }; Variables: { owner: string } }
const authenticated = z.object({
  sub: z.uuid(),
  aud: z.literal('authenticated'),
  role: z.literal('authenticated'),
  iss: z.string(),
  exp: z.number(),
})
const cookie = 'fibonacci_guest'
async function hash(token: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, '0')).join('')
}
export async function verifyAccess(url: string, key: string, token: string) {
  if (!token) throw new HTTPException(401)
  const auth = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
  // The SDK verifies asymmetric access tokens against its shared JWKS cache.
  // For symmetric signing keys it verifies with Supabase Auth over the network.
  const { data, error } = await auth.auth.getClaims(token).catch(() => {
    throw new HTTPException(401)
  })
  const claims = authenticated.safeParse(data?.claims).data
  if (
    error ||
    !claims ||
    claims.iss !== new URL('/auth/v1', url).href ||
    claims.exp * 1000 <= Date.now()
  )
    throw new HTTPException(401)

  return claims.sub
}
export async function identify(c: Context<Env>) {
  const { db, SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key } = c.env
  const token = getCookie(c, cookie)
  const guestHash = token ? await hash(token) : null
  const header = c.req.header('authorization')
  if (header) {
    if (!url || !key || !header.startsWith('Bearer ')) throw new HTTPException(401)
    const authId = await verifyAccess(url, key, header.slice(7))
    const [profile] = await db
      .select({ id: learners.id })
      .from(learners)
      .where(eq(learners.authId, authId))
    const id =
      profile?.id ??
      (await db.transaction(async (tx) => {
        if (guestHash) {
          const [linked] = await tx
            .update(learners)
            .set({ authId, guestHash: null })
            .where(eq(learners.guestHash, guestHash))
            .returning()
          if (linked) return linked.id
        }
        const [created] = await tx
          .insert(learners)
          .values({ authId })
          .onConflictDoUpdate({ target: learners.authId, set: { authId } })
          .returning()
        return created.id
      }))
    if (token) deleteCookie(c, cookie, { path: '/' })
    return id
  }
  if (guestHash) {
    const [guest] = await db.select().from(learners).where(eq(learners.guestHash, guestHash))
    if (guest) return guest.id
  }
  if (c.req.path !== '/api/bootstrap') throw new HTTPException(401)
  const secret = crypto.randomUUID() + crypto.randomUUID()
  const [guest] = await db
    .insert(learners)
    .values({ guestHash: await hash(secret) })
    .returning()
  setCookie(c, cookie, secret, {
    httpOnly: true,
    sameSite: 'Lax',
    secure: c.req.url.startsWith('https:'),
    path: '/',
    maxAge: 31536000,
  })
  return guest.id
}
