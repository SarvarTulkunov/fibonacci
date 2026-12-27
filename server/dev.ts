import { localCache } from './cache'
import { getRequestListener } from '@hono/node-server'
import type { ViteDevServer, PreviewServer } from 'vite'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { databaseUrl } from '../db/url'
import { api } from './api'
export function attach(server: ViteDevServer | PreviewServer) {
  if (process.env.VITEST) return
  const client = postgres(databaseUrl(), { max: 6, connect_timeout: 5, onnotice: () => {} })
  const cache = localCache()
  const db = drizzle(client)
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = process.env
  const handler = getRequestListener((req) =>
    api.fetch(req, { cache, db, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY }),
  )
  server.middlewares.use((req, res, next) => {
    if (req.url?.startsWith('/api/')) void handler(req, res)
    else next()
  })
  server.httpServer?.once('close', () => void client.end())
}
