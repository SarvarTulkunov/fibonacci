import { and, eq, sql } from 'drizzle-orm'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import {
  sets,
  items,
  versions,
  learners,
  progress,
  backups,
  badges,
  awards,
  attempts,
  publication,
} from '../db/schema'
import type { Summary } from '../shared/content'
import type { Badge, Mode, Modes, Entry } from '../shared/api'
import { pack, unpack } from './progress'
import { HTTPException } from 'hono/http-exception'
export type DB = PostgresJsDatabase
// Legacy import can span every exercise in a topic.
export async function questions(db: DB, slug: string) {
  const rows = await db
    .select({ content: versions.content })
    .from(sets)
    .innerJoin(items, eq(sets.id, items.set))
    .innerJoin(
      versions,
      and(eq(items.exercise, versions.exercise), eq(items.version, versions.version)),
    )
    .where(eq(sets.topic, slug))
    .orderBy(sets.position, sets.id, items.position)
  return rows.map((row) => row.content)
}
export async function lock(db: DB, owner: string) {
  await db.select({ id: learners.id }).from(learners).where(eq(learners.id, owner)).for('update')
}
export async function persist(
  db: DB,
  owner: string,
  t: Summary,
  mode: Mode,
  data: Modes[Mode],
  revision: number,
  updated = new Date(),
) {
  const row = {
    owner,
    topic: t.slug,
    mode,
    payload: pack(t, mode, data),
    revision: revision + 1,
    updated,
  }
  const discard = db
    .$with('discard_backup')
    .as(db.delete(backups).where(eq(backups.owner, owner)).returning({ owner: backups.owner }))
  const changed =
    revision === 0
      ? await db
          .with(discard)
          .insert(progress)
          .values(row)
          .onConflictDoNothing()
          .returning({ revision: progress.revision })
      : await db
          .with(discard)
          .update(progress)
          .set(row)
          .where(
            and(
              eq(progress.owner, owner),
              eq(progress.topic, t.slug),
              eq(progress.mode, mode),
              eq(progress.revision, revision),
            ),
          )
          .returning({ revision: progress.revision })
  if (!changed.length) throw new HTTPException(409)

  return row.revision
}

type Bookmark = Omit<Entry, 'data'> & { payload: unknown }
export function unpackEntries(rows: Bookmark[], list: Summary[]): Entry[] {
  const bySlug = new Map(list.map((t) => [t.slug, t]))
  return rows.flatMap(({ payload, ...row }) => {
    const t = bySlug.get(row.topic)
    const data = t && unpack(t, row.mode, payload)
    return data ? [{ ...row, data }] : []
  })
}
// Read the release pointer, bookmarks and earned badges from one consistent snapshot.
// Only the public catalog keyed by this pointer may be shared.
export async function learnerState(db: DB, owner: string) {
  const [state] = await db.execute<{
    release: string
    undo: boolean
    bookmarks: Bookmark[]
    badges: Badge[]
  }>(sql`
 select ${publication.release} as release,
 exists(select 1 from ${backups} where ${backups.owner}=${owner}) as undo,
 coalesce((select jsonb_agg(jsonb_build_object(
   'topic',${progress.topic},'mode',${progress.mode},'revision',${progress.revision},
   'payload',${progress.payload},'updated',floor(extract(epoch from ${progress.updated})*1000)))
   from ${progress} where ${progress.owner}=${owner}), '[]') as bookmarks,
 coalesce((select jsonb_agg(jsonb_build_object(
   'id',${badges.id},'title',${badges.title},'description',${badges.description},'icon',${badges.icon})
   order by ${awards.created},${badges.id})
   from ${awards} join ${badges} on ${awards.badge}=${badges.id} where ${awards.owner}=${owner}), '[]') as badges
 from ${publication}`)
  return state
}

// A data-changing CTE exposes newly granted rows via RETURNING. The other branch
// sees only badges earned before this statement, so each badge appears once.
export async function award(db: DB, owner: string): Promise<Badge[]> {
  return db.execute<Badge>(sql`
 with counts as (
  select count(distinct ${attempts.exercise}) as solved,
         count(distinct ${attempts.exercise}) filter(where not ${attempts.hint}) as unaided
  from ${attempts} where ${attempts.owner}=${owner} and ${attempts.correct}
 ), granted as (
  insert into ${awards} (learner_id,badge_id)
  select ${owner}::uuid,${badges.id} from ${badges} cross join counts
  where ${badges.active} and
   case ${badges.rule}->>'kind'
   when 'distinct-correct' then solved
   when 'without-hints' then unaided
   end >= (${badges.rule}->>'threshold')::int
  on conflict do nothing returning badge_id,created_at
 ), all_awards as (
  select badge_id,created_at from granted
  union all select badge_id,created_at from ${awards} where ${awards.owner}=${owner}
 )
 select ${badges.id},${badges.title},${badges.description},${badges.icon}
 from all_awards join ${badges} on all_awards.badge_id=${badges.id}
 order by all_awards.created_at,${badges.id}`)
}
