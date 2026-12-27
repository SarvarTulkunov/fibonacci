import type { Summary, TopicData } from '../shared/content'

// Only public projections can enter this cache. Never forward cookies, user headers,
// or response headers from a Hono request into a shared entry.
export interface ContentCache {
  read(key: string): Promise<string | undefined>
  write(key: string, body: string): void
}
const ttl = 900
export function edgeCache(
  cache: Pick<Cache, 'match' | 'put'>,
  waitUntil: (work: Promise<void>) => void,
): ContentCache {
  return {
    async read(key) {
      return (await cache.match(key))?.text()
    },
    write(key, body) {
      const response = new Response(body, {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=' + ttl },
      })
      waitUntil(
        cache.put(key, response).catch(() => {
          console.warn('Public cache write failed')
        }),
      )
    },
  }
}
// Bounded local equivalent for Vite dev and preview. No per-request objects retained.
export function localCache(limit = 100): ContentCache {
  const entries = new Map<string, { body: string; expires: number }>()
  return {
    async read(key) {
      const entry = entries.get(key)
      if (entry && entry.expires > Date.now()) return entry.body
      entries.delete(key)
    },
    write(key, body) {
      if (entries.size >= limit) entries.delete(entries.keys().next().value!)
      entries.set(key, { body, expires: Date.now() + ttl * 1000 })
    },
  }
}
export async function published<T extends Summary[] | TopicData>(
  cache: ContentCache | undefined,
  origin: string,
  release: string,
  resource: 'catalog' | `topics/${string}`,
  load: () => Promise<T>,
) {
  const key = new URL('/__fibonacci/content/v1/' + release + '/' + resource, origin).href
  if (cache) {
    try {
      const hit = await cache.read(key)
      if (hit !== undefined) return { value: JSON.parse(hit) as T, status: 'HIT' }
    } catch {
      console.warn('Public cache lookup failed')
    }
  }
  const value = await load()
  try {
    cache?.write(key, JSON.stringify(value))
  } catch {
    console.warn('Public cache write failed')
  }
  return { value, status: cache ? 'MISS' : 'BYPASS' }
}
