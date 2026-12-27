import { readFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'
import { drizzle } from 'drizzle-orm/postgres-js'
import { and, eq } from 'drizzle-orm'
import postgres from 'postgres'
import { catalogSchema, topicSchema, badgeSchema } from '../shared/content'
import { databaseUrl } from './url'
import {
  subjects,
  courses,
  modules,
  topics,
  lessons,
  lessonVersions,
  sets,
  items,
  exercises,
  versions,
  badges,
  publication,
} from './schema'
const read = (id: string) => JSON.parse(readFileSync('content/' + id + '.json', 'utf8'))
const catalog = catalogSchema.parse(read('catalog'))
const client = postgres(databaseUrl(), { max: 1 })
const seen = new Set<string>()
function unique(type: string, id: string) {
  const key = type + ':' + id
  if (seen.has(key)) throw Error('Duplicate ' + key)
  seen.add(key)
}
try {
  await drizzle(client).transaction(async (tx) => {
    await tx.execute('select pg_advisory_xact_lock(421705401)')
    for (const [position, s] of catalog.entries()) {
      unique('subject', s.id)
      const subject = { id: s.id, title: s.title, position }
      await tx
        .insert(subjects)
        .values(subject)
        .onConflictDoUpdate({ target: subjects.id, set: subject })
      for (const [position, c] of s.courses.entries()) {
        unique('course', c.id)
        const course = { id: c.id, title: c.title, subject: s.id, position }
        await tx.insert(courses).values(course).onConflictDoUpdate({ target: courses.id, set: course })
        for (const [position, m] of c.modules.entries()) {
          unique('module', m.id)
          const mod = { id: m.id, title: m.title, course: c.id, position }
          await tx.insert(modules).values(mod).onConflictDoUpdate({ target: modules.id, set: mod })
          for (const [position, slug] of m.topics.entries()) {
            unique('topic', slug)
            const { lessons: chapters, practiceSets, ...meta } = topicSchema.parse(read(slug))
            if (meta.id !== slug) throw Error('Topic filename mismatch: ' + slug)
            const topic = {
              ...meta,
              experiment: meta.experiment ?? null,
              module: m.id,
              position,
              published: true,
            }
            await tx.insert(topics).values(topic).onConflictDoUpdate({ target: topics.id, set: topic })
            await tx.update(lessons).set({ published: false }).where(eq(lessons.topic, slug))
            for (const [position, l] of chapters.entries()) {
              unique('lesson', l.id)
              const row = { id: l.id, topic: slug, position, version: l.version, published: true }
              await tx.insert(lessons).values(row).onConflictDoUpdate({ target: lessons.id, set: row })
              const [previous] = await tx
                .select()
                .from(lessonVersions)
                .where(and(eq(lessonVersions.lesson, l.id), eq(lessonVersions.version, l.version)))
              if (previous && !isDeepStrictEqual(l, previous.content))
                throw Error('Increment lesson version: ' + l.id)
              if (!previous)
                await tx.insert(lessonVersions).values({ lesson: l.id, version: l.version, content: l })
            }
            const existing = await tx.select().from(sets).where(eq(sets.topic, slug))
            for (const set of existing) {
              await tx.delete(items).where(eq(items.set, set.id))
              if (!practiceSets.some((v) => v.id === set.id))
                await tx.delete(sets).where(eq(sets.id, set.id))
            }
            for (const [position, set] of practiceSets.entries()) {
              unique('set', set.id)
              const row = { id: set.id, topic: slug, title: set.title, position }
              await tx.insert(sets).values(row).onConflictDoUpdate({ target: sets.id, set: row })
              for (const [position, q] of set.exercises.entries()) {
                unique('exercise in ' + slug, q.id)
                await tx
                  .insert(exercises)
                  .values({ id: q.id, skill: q.skill })
                  .onConflictDoUpdate({ target: exercises.id, set: { skill: q.skill } })
                const [previous] = await tx
                  .select()
                  .from(versions)
                  .where(and(eq(versions.exercise, q.id), eq(versions.version, q.version)))
                if (previous && !isDeepStrictEqual(q, previous.content))
                  throw Error('Increment exercise version: ' + q.id)
                if (!previous)
                  await tx.insert(versions).values({ exercise: q.id, version: q.version, content: q })
                await tx
                  .insert(items)
                  .values({ set: set.id, exercise: q.id, version: q.version, position })
              }
            }
          }
        }
      }
    }
    for (const badge of badgeSchema.array().parse(read('badges'))) {
      unique('badge', badge.id)
      await tx.insert(badges).values(badge).onConflictDoUpdate({ target: badges.id, set: badge })
    }
    await tx
      .insert(publication)
      .values({})
      .onConflictDoUpdate({
        target: publication.singleton,
        set: { release: crypto.randomUUID() },
      })
  })
  console.log('Content published:', seen.size, 'catalog entries')
} finally {
  await client.end()
}
