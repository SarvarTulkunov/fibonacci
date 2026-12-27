import { and, eq, sql } from 'drizzle-orm'
import { HTTPException } from 'hono/http-exception'
import {
  subjects,
  courses,
  modules,
  topics,
  lessons,
  lessonVersions,
  sets,
  items,
  versions,
  publication,
  progress,
} from '../db/schema'
import type { LessonData, PublicProblem, Summary, TopicData } from '../shared/content'
import type { DB } from './repository'

// Keep the catalog and current practice ordering in one PostgreSQL snapshot.
const lessonIds = sql<string[]>`(
 select coalesce(jsonb_agg(${lessons.id} || '@' || ${lessons.version} order by ${lessons.position},${lessons.id}), '[]')
 from ${lessons} where ${lessons.topic}=${topics.id} and ${lessons.published})`
const exerciseIds = sql<string[]>`(
 select coalesce(jsonb_agg(${items.exercise} || '@' || ${items.version} order by ${sets.position},${sets.id},${items.position}), '[]')
 from ${sets} join ${items} on ${sets.id}=${items.set} where ${sets.topic}=${topics.id})`
const fields = {
  slug: topics.id,
  title: topics.title,
  needs: topics.needs,
  question: topics.question,
  experiment: topics.experiment,
  subject: subjects.title,
  course: courses.title,
  module: modules.title,
  lessonIds,
  exerciseIds,
}
function summaries(db: DB) {
  return db
    .select(fields)
    .from(topics)
    .innerJoin(modules, eq(modules.id, topics.module))
    .innerJoin(courses, eq(courses.id, modules.course))
    .innerJoin(subjects, eq(subjects.id, courses.subject))
}
export async function catalog(db: DB, release: string): Promise<Summary[]> {
  const rows = await summaries(db)
    .innerJoin(publication, eq(publication.release, release))
    .where(eq(topics.published, true))
    .orderBy(subjects.position, courses.position, modules.position, topics.position, topics.id)
  if (!rows.length) {
    const [active] = await db.select().from(publication).where(eq(publication.release, release))
    if (!active) throw new HTTPException(409)
  }
  return rows.filter((t) => t.lessonIds.length)
}
// Writes always use the live ordering, never a cached or client-provided answer key.
export async function topic(db: DB, slug: string) {
  const [row] = await summaries(db).where(and(eq(topics.id, slug), eq(topics.published, true)))
  if (!row?.lessonIds.length) throw new HTTPException(404)
  return row
}
export async function publicTopic(db: DB, slug: string, release: string): Promise<TopicData> {
  const [row] = await db
    .select({
      lessons: sql<LessonData[]>`(
 select jsonb_agg(${lessonVersions.content} order by ${lessons.position},${lessons.id})
 from ${lessons} join ${lessonVersions} on ${lessons.id}=${lessonVersions.lesson} and ${lessons.version}=${lessonVersions.version}
 where ${lessons.topic}=${topics.id} and ${lessons.published})`,
      // Explicitly project practice prompts. No answer, hint, mistakes or solution steps.
      problems: sql<PublicProblem[]>`(
 select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
 'id',${items.exercise},'version',${items.version},'skill',${versions.content}->'skill',
 'prompt',${versions.content}->'prompt','given',${versions.content}->'given',
 'unit',${versions.content}->'unit','options',${versions.content}->'options',
 'diagram',${versions.content}->'diagram','signed',coalesce(${versions.content}->'diagram'->>'kind'='angle',false)
 )) order by ${sets.position},${sets.id},${items.position}), '[]')
 from ${sets} join ${items} on ${sets.id}=${items.set}
 join ${versions} on ${items.exercise}=${versions.exercise} and ${items.version}=${versions.version}
 where ${sets.topic}=${topics.id})`,
    })
    .from(topics)
    .innerJoin(publication, eq(publication.release, release))
    .where(and(eq(topics.id, slug), eq(topics.published, true)))
  if (!row?.lessons?.length) throw new HTTPException(404)
  return row
}
export async function question(db: DB, t: Summary, index: number) {
  const identity = t.exerciseIds[index]
  if (!identity) return undefined
  const [id, v] = identity.split('@')
  const [row] = await db
    .select({ content: versions.content })
    .from(versions)
    .where(and(eq(versions.exercise, id), eq(versions.version, Number(v))))
  if (!row) throw new HTTPException(409)
  return row.content
}

// Fetch only this learner's practice bookmark, together with the live ordering.
export async function practiceState(db: DB, owner: string, slug: string) {
  const [row] = await db
    .select({ ...fields, payload: progress.payload, revision: progress.revision })
    .from(topics)
    .innerJoin(modules, eq(modules.id, topics.module))
    .innerJoin(courses, eq(courses.id, modules.course))
    .innerJoin(subjects, eq(subjects.id, courses.subject))
    .leftJoin(
      progress,
      and(eq(progress.topic, topics.id), eq(progress.mode, 'mashq'), eq(progress.owner, owner)),
    )
    .where(and(eq(topics.id, slug), eq(topics.published, true)))
  if (!row?.lessonIds.length || !row.exerciseIds.length) throw new HTTPException(404)
  const { payload, revision, ...t } = row
  return { t, payload, revision: revision ?? 0 }
}
