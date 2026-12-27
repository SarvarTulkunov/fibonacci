import type { TopicData } from '../../shared/content'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Dashboard, Modes, Mode, Entry, Command, Result, Details } from '../../shared/api'
import legacy from '../../shared/legacy.json'
export let auth: SupabaseClient | undefined
export let email: string | undefined
let userId: string | undefined
export let dashboard: Dashboard = {
  release: '',
  catalog: [],
  entries: [],
  badges: [],
  undo: false,
  imported: [],
}
export const summary = (slug: string) => dashboard.catalog.find((t) => t.slug === slug)!
function entry(slug: string, mode: Mode) {
  return dashboard.entries.find((e) => e.topic === slug && e.mode === mode)
}
export function load<M extends Mode>(slug: string, mode: M) {
  const row = entry(slug, mode)
  return row ? { ...(row.data as Modes[M]), updated: row.updated } : undefined
}
export class ApiError extends Error {
  constructor(public status: number) {
    super(String(status))
  }
}
async function request<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const session = (await auth?.auth.getSession())?.data.session
  signal?.throwIfAborted()
  const token = session?.access_token
  if (session?.user.id !== userId) throw new ApiError(401)
  const res = await fetch('/api/' + path, {
    signal,
    headers: {
      'X-Fibonacci': '1',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    method: body === undefined ? 'GET' : 'POST',
    body: JSON.stringify(body),
    keepalive: path.endsWith('/progress'),
  })
  if (!res.ok) throw new ApiError(res.status)
  return res.json()
}
export async function initialize() {
  const { url, key } = await request<{ url?: string; key?: string }>('config')
  if (url && key) {
    const { createClient } = await import('@supabase/supabase-js')
    auth = createClient(url, key)
    const user = (await auth.auth.getSession()).data.session?.user
    email = user?.email
    userId = user?.id
    auth.auth.onAuthStateChange((_, session) => {
      if (session?.user.id !== userId) location.reload()
    })
  }
  const raw: Record<string, unknown> = {}
  const prefix = 'visual-math:v1:'
  if (!userId)
    for (const slug of Object.keys(legacy))
      for (const suffix of ['', ':mashq', ':mavzu']) {
        const name = slug + suffix
        try {
          const saved = localStorage.getItem(prefix + name)
          if (saved) raw[name] = JSON.parse(saved)
        } catch {
          /* Ignore individual malformed or inaccessible legacy keys. */
        }
      }
  dashboard = await request<Dashboard>('bootstrap', raw)
  for (const name of dashboard.imported) {
    try {
      localStorage.removeItem(prefix + name)
    } catch {
      /* Imports never overwrite a database row. */
    }
  }
}
export function notify() {
  window.dispatchEvent(new Event('progresschange'))
}
function remember(row: Entry) {
  const old = entry(row.topic, row.mode)
  if (old) Object.assign(old, row)
  else dashboard.entries.push(row)
  dashboard.undo = false
}
let queue: Promise<void> | undefined
const dirty = new Set<Entry>()
export let syncError = 0
function flush() {
  if (queue) return queue
  queue = Promise.resolve()
    .then(async () => {
      while (dirty.size) {
        const row = dirty.values().next().value!
        const { topic, mode, data, revision } = row
        try {
          const result = await request<{ revision: number }>('topics/' + topic + '/progress', {
            mode,
            data,
            revision,
            ids: mode === 'mavzu' ? summary(topic).lessonIds : [],
          })
          row.revision = result.revision
          if (row.data === data) dirty.delete(row)
          if (syncError) {
            syncError = 0
            notify()
          }
        } catch (e) {
          syncError = e instanceof ApiError ? e.status : 503
          notify()
          break
        }
      }
    })
    .finally(() => {
      queue = undefined
    })
  return queue
}
export function retry() {
  void flush()
}
export function storeProgress<M extends 'mavzu' | 'dars'>(slug: string, mode: M, data: Modes[M]) {
  const prior = entry(slug, mode)
  if (prior && JSON.stringify(prior.data) === JSON.stringify(data)) return
  remember({ topic: slug, mode, data, revision: prior?.revision ?? 0, updated: Date.now() })
  dirty.add(entry(slug, mode)!)
  retry()
}
export async function reset(action: 'reset' | 'undo') {
  await flush()
  if (dirty.size) throw Error()
  dashboard = await request<Dashboard>('reset', action)
  notify()
}
// A release identifies one immutable publication. Share in-flight reads between
// React mounts and reuse a small set of recently opened topics across tabs in the lesson.
const topics = new Map<string, Promise<TopicData>>()
function content(slug: string) {
  const url = '/api/public/topics/' + slug + '?release=' + dashboard.release
  const hit = topics.get(url)
  if (hit) return hit
  const pending = fetch(url, { credentials: 'omit', headers: { 'X-Fibonacci': '1' } })
    .then(async (response) => {
      if (!response.ok) throw new ApiError(response.status)
      return (await response.json()) as TopicData
    })
    .catch((error) => {
      topics.delete(url)
      throw error
    })
  if (topics.size >= 8) topics.delete(topics.keys().next().value!)
  topics.set(url, pending)
  return pending
}
export async function details(
  slug: string,
  mode: 'mavzu' | 'mashq',
  signal: AbortSignal,
): Promise<Details> {
  const t = summary(slug)
  const s = load(slug, 'mashq')
  const restore = mode === 'mashq' && s?.attempts[s.order[s.current]]
  const revision = entry(slug, 'mashq')?.revision ?? 0
  // Background bookmark writes never block the next lesson.
  const [data, privateData] = await Promise.all([
    content(slug),
    restore
      ? request<Pick<Details, 'feedback' | 'revision'>>(
          'topics/' + slug + '/feedback',
          undefined,
          signal,
        )
      : { feedback: {}, revision },
  ])
  const id = (x: { id: string; version: number }) => x.id + '@' + x.version
  if (
    privateData.revision !== revision ||
    data.lessons.map(id).join() !== t.lessonIds.join() ||
    data.problems.map(id).join() !== t.exerciseIds.join()
  )
    throw new ApiError(409)
  return { ...data, ...privateData }
}
export async function practice(slug: string, command: Command) {
  const revision = entry(slug, 'mashq')?.revision ?? 0
  const result = await request<Result>('topics/' + slug + '/practice', {
    revision,
    ids: summary(slug).exerciseIds,
    command,
  })
  remember({
    topic: slug,
    mode: 'mashq',
    revision: result.revision,
    data: result.session,
    updated: Date.now(),
  })
  if (result.badges) dashboard.badges = result.badges
  notify()
  return result
}
