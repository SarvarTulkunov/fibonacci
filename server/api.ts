import { Hono, type Context } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { HTTPException } from 'hono/http-exception'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { attempts, progress, backups } from '../db/schema'
import { identify, type Env } from './auth'
import { published } from './cache'
import { catalog, publicTopic, topic, practiceState, question } from './content'
import { questions, lock, learnerState, unpackEntries, persist, award, type DB } from './repository'
import { validate, unpack } from './progress'
import { advance, command, feedback } from './practice'
import { key } from '../shared/content'
import { matches, parseSession, validSession, type Session } from '../shared/session'
import type { Dashboard, Result } from '../shared/api'
import legacy from '../shared/legacy.json'
export const api = new Hono<Env>()
api.onError((err, c) => {
  if (err instanceof HTTPException) return err.getResponse()
  if (err instanceof z.ZodError || err instanceof SyntaxError)
    return c.json({ error: 'Invalid request' }, 400)
  console.error('API error', err.name, Reflect.get(err, 'code'))
  return c.json({ error: 'Database unavailable' }, 503)
})
api.use('*', bodyLimit({ maxSize: 256 * 1024 }))
api.use('*', async (c, next) => {
  c.header('Cache-Control', 'private, no-store')
  if (c.req.header('x-fibonacci') !== '1' || c.req.header('sec-fetch-site') === 'cross-site')
    throw new HTTPException(403)

  await next()
})
api.get('/api/config', (c) => c.json({ url: c.env.SUPABASE_URL, key: c.env.SUPABASE_PUBLISHABLE_KEY }))
// Public route has no learner lookup. Its cache key cannot include an identity.
api.get('/api/public/topics/:slug', async (c) => {
  const slug = key.parse(c.req.param('slug'))
  const release = z.uuid().parse(c.req.query('release'))
  const content = await published(c.env.cache, c.req.url, release, `topics/${slug}`, () =>
    publicTopic(c.env.db, slug, release),
  )
  c.header('X-Content-Cache', content.status)
  c.header('Cache-Control', 'public, max-age=300')
  return c.json(content.value)
})
api.use('*', async (c, next) => {
  c.set('owner', await identify(c))
  await next()
})
async function dashboard(
  c: Context<Env>,
  db: DB,
  owner: string,
  raw: Record<string, unknown> = {},
): Promise<Dashboard> {
  const { release, undo, bookmarks, badges } = await learnerState(db, owner)
  const { value: list, status } = await published(c.env.cache, c.req.url, release, 'catalog', () =>
    catalog(db, release),
  )
  c.header('X-Catalog-Cache', status)
  const existing = unpackEntries(bookmarks, list)
  const imported: string[] = []
  if (!undo && Object.keys(raw).length) {
    for (const [slug, old] of Object.entries(legacy)) {
      const t = list.find((t) => t.slug === slug)
      if (!t) continue
      for (const mode of ['dars', 'mavzu', 'mashq'] as const) {
        const name = slug + (mode === 'dars' ? '' : ':' + mode)
        const data = raw[name]
        if (!data || existing.some((e) => e.topic === slug && e.mode === mode)) continue
        if (mode === 'mashq' && !validSession(data, old.mashq.length)) continue
        if (mode !== 'mashq' && !validate(t, mode, data, old.mavzu.length)) continue
        const decoded = unpack(t, mode, { ids: mode === 'dars' ? [] : old[mode], data })
        if (!decoded) continue
        if (mode === 'mashq') {
          const s = decoded as Session
          const qs = await questions(db, slug)
          // Older saved answers can refer to an earlier revision of the roof problem.
          for (const group of [s.attempts, s.previous ?? {}])
            for (const [i, a] of Object.entries(group)) {
              if (a.done && !a.shown && !matches(qs[+i], a.value)) {
                s.mastered = s.mastered.filter((id) => id !== +i)
                if (group === s.attempts && s.order[s.current] === +i) delete group[+i]
                else group[+i] = { ...a, shown: true, value: '' }
              }
            }
        }
        const time = z.object({ updated: z.int().positive().max(Date.now()) }).safeParse(data)
          .data?.updated
        await persist(db, owner, t, mode, decoded, 0, time ? new Date(time) : new Date())
        imported.push(name)
      }
    }
  }
  return {
    catalog: list,
    release,
    entries: imported.length
      ? unpackEntries((await learnerState(db, owner)).bookmarks, list)
      : existing,
    badges,
    undo,
    imported,
  }
}
api.post('/api/bootstrap', async (c) => {
  const owner = c.get('owner'),
    raw = z.record(z.string(), z.unknown()).parse(await c.req.json())
  if (!Object.keys(raw).length || c.req.header('authorization'))
    return c.json(await dashboard(c, c.env.db, owner))
  return c.json(
    await c.env.db.transaction(async (tx) => {
      await lock(tx, owner)
      return dashboard(c, tx, owner, raw)
    }),
  )
})
api.post('/api/reset', async (c) => {
  const owner = c.get('owner'),
    action = z.enum(['reset', 'undo']).parse(await c.req.json())
  return c.json(
    await c.env.db.transaction(async (tx) => {
      await lock(tx, owner)
      if (action === 'reset') {
        const rows = await tx.delete(progress).where(eq(progress.owner, owner)).returning()
        if (!rows.length) throw new HTTPException(409)
        await tx.insert(backups).values({
          owner,
          entries: rows.map(({ topic, mode, payload, updated }) => ({
            topic,
            mode,
            payload,
            updated: updated.toISOString(),
          })),
        })
      } else {
        const [backup] = await tx.delete(backups).where(eq(backups.owner, owner)).returning()
        if (!backup) throw new HTTPException(409)
        await tx
          .insert(progress)
          .values(backup.entries.map((row) => ({ ...row, owner, updated: new Date(row.updated) })))
      }
      return dashboard(c, tx, owner)
    }),
  )
})

async function practice(db: DB, owner: string, slug: string) {
  const { t, payload, revision } = await practiceState(db, owner, slug)
  const session = parseSession(payload ? unpack(t, 'mashq', payload) : undefined, t.exerciseIds.length)
  return { t, session, revision }
}
// Restoring a saved hint or solution is the only private read needed on topic open.
api.get('/api/topics/:slug/feedback', async (c) => {
  const { t, session, revision } = await practice(
    c.env.db,
    c.get('owner'),
    key.parse(c.req.param('slug')),
  )
  const i = session.order[session.current]
  const q = session.attempts[i] ? await question(c.env.db, t, i) : undefined
  return c.json({ revision, feedback: feedback(session, q) })
})
const common = { revision: z.int().nonnegative(), ids: z.array(z.string()) }
api.post('/api/topics/:slug/progress', async (c) => {
  const owner = c.get('owner'),
    slug = key.parse(c.req.param('slug'))
  const { mode, revision, data, ids } = z
    .object({ ...common, mode: z.enum(['dars', 'mavzu']), data: z.unknown() })
    .parse(await c.req.json())
  return c.json(
    await c.env.db.transaction(async (tx) => {
      await lock(tx, owner)
      const t = await topic(tx, slug)
      if (mode === 'mavzu' && JSON.stringify(ids) !== JSON.stringify(t.lessonIds))
        throw new HTTPException(409)
      const valid = validate(t, mode, data)
      if (!valid) throw new HTTPException(400)
      return { revision: await persist(tx, owner, t, mode, valid, revision) }
    }),
  )
})
api.post('/api/topics/:slug/practice', async (c) => {
  const owner = c.get('owner'),
    slug = key.parse(c.req.param('slug'))
  const input = z.object({ ...common, command }).parse(await c.req.json())
  const result: Result = await c.env.db.transaction(async (tx) => {
    await lock(tx, owner)
    const { t, session, revision } = await practice(tx, owner, slug)
    if (input.revision !== revision || JSON.stringify(input.ids) !== JSON.stringify(t.exerciseIds))
      throw new HTTPException(409)
    const i = session.order[session.current],
      cmd = input.command
    const q = ['check', 'hint', 'reveal'].includes(cmd.action) ? await question(tx, t, i) : undefined
    const next = advance(session, t.exerciseIds.length, q, cmd)
    let badges

    if (q && (cmd.action === 'check' || cmd.action === 'reveal')) {
      const a = next.attempts[i],
        correct = a.done && !a.shown
      await tx.insert(attempts).values({
        owner,
        topic: slug,
        exercise: q.id,
        version: q.version,
        response: a.shown ? null : a.value,
        correct,
        hint: a.hint,
        revealed: a.shown,
      })
      if (correct) badges = await award(tx, owner)
    }
    const current = next.order[next.current]
    const active = next.attempts[current] ? (q ?? (await question(tx, t, current))) : undefined
    return {
      session: next,
      revision: await persist(tx, owner, t, 'mashq', next, revision),
      feedback: feedback(next, active),
      badges,
    }
  })
  return c.json(result)
})
