import { edgeCache } from './cache'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { api } from './api'
import type { Auth } from './auth'
type Bindings = Auth & { HYPERDRIVE?: { connectionString: string }; DATABASE_URL?: string }
export default {
  async fetch(req: Request, env: Bindings, ctx: { waitUntil: (p: Promise<unknown>) => void }) {
    const url = env.HYPERDRIVE?.connectionString ?? env.DATABASE_URL
    if (!url) return new Response('Database is not configured', { status: 503 })
    const cache = edgeCache((caches as CacheStorage & { default: Cache }).default, (work) =>
      ctx.waitUntil(work),
    )
    const client = postgres(url, { max: 1, fetch_types: false, connect_timeout: 8 })
    try {
      return await api.fetch(req, { ...env, cache, db: drizzle(client) })
    } finally {
      ctx.waitUntil(client.end())
    }
  },
}
