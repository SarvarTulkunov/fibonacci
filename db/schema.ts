import {
  pgSchema,
  text,
  integer,
  uuid,
  timestamp,
  jsonb,
  primaryKey,
  unique,
  index,
  boolean,
  check,
  foreignKey,
} from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'
import type { LessonData, ExerciseData } from '../shared/content'
export const app = pgSchema('fibonacci')
// Rotated in the same transaction that publishes content. Never keyed by a learner.
export const publication = app.table(
  'publication',
  {
    singleton: boolean().primaryKey().default(true),
    release: uuid().defaultRandom().notNull(),
  },
  (t) => [check('one_publication', sql`${t.singleton}`)],
)
const created = () => timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
const id = () => text('id').primaryKey()
const name = () => text('title').notNull()
const position = () => integer('position').notNull()
export const subjects = app.table('subjects', { id: id(), title: name(), position: position() })
export const courses = app.table('courses', {
  id: id(),
  subject: text('subject_id')
    .notNull()
    .references(() => subjects.id),
  title: name(),
  position: position(),
})
export const modules = app.table('modules', {
  id: id(),
  course: text('course_id')
    .notNull()
    .references(() => courses.id),
  title: name(),
  position: position(),
})
export const topics = app.table('topics', {
  id: id(),
  module: text('module_id')
    .notNull()
    .references(() => modules.id),
  title: name(),
  position: position(),
  question: text().notNull(),
  needs: text().notNull(),
  experiment: text(),
  published: boolean().default(false).notNull(),
})
const topic = () =>
  text('topic_id')
    .notNull()
    .references(() => topics.id)
export const lessons = app.table(
  'lessons',
  {
    id: id(),
    topic: topic(),
    position: position(),
    version: integer().notNull(),
    published: boolean().default(false).notNull(),
  },
  (t) => [index('lesson_order').on(t.topic, t.position)],
)
export const lessonVersions = app.table(
  'lesson_versions',
  {
    lesson: text('lesson_id')
      .notNull()
      .references(() => lessons.id),
    version: integer().notNull(),
    content: jsonb().$type<LessonData>().notNull(),
    created: created(),
  },
  (t) => [primaryKey({ columns: [t.lesson, t.version] })],
)
export const exercises = app.table('exercises', { id: id(), skill: text().notNull() })
const exercise = () =>
  text('exercise_id')
    .notNull()
    .references(() => exercises.id)
export const versions = app.table(
  'exercise_versions',
  {
    exercise: exercise(),
    version: integer().notNull(),
    content: jsonb().$type<ExerciseData>().notNull(),
    created: created(),
  },
  (t) => [primaryKey({ columns: [t.exercise, t.version] })],
)
export const sets = app.table(
  'practice_sets',
  { id: id(), topic: topic(), title: name(), position: position() },
  (t) => [index('sets_by_topic').on(t.topic, t.position)],
)
export const items = app.table(
  'practice_set_items',
  {
    set: text('set_id')
      .notNull()
      .references(() => sets.id),
    exercise: exercise(),
    version: integer().notNull(),
    position: position(),
  },
  (t) => [
    primaryKey({ columns: [t.set, t.exercise] }),
    unique().on(t.set, t.position),
    foreignKey({
      columns: [t.exercise, t.version],
      foreignColumns: [versions.exercise, versions.version],
    }),
  ],
)
export const learners = app.table(
  'learners',
  {
    id: uuid().defaultRandom().primaryKey(),
    authId: uuid('auth_id').unique(),
    guestHash: text('guest_hash').unique(),
    created: created(),
  },
  (t) => [check('one_identity', sql`num_nonnulls(${t.authId},${t.guestHash})=1`)],
)
const owner = () =>
  uuid('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' })
export const progress = app.table(
  'progress',
  {
    owner: owner(),
    topic: topic(),
    mode: text().notNull(),
    payload: jsonb().notNull(),
    revision: integer().notNull().default(1),
    updated: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.owner, t.topic, t.mode] }),
    check('known_mode', sql`${t.mode} in ('mavzu','dars','mashq')`),
  ],
)
export const attempts = app.table(
  'exercise_attempts',
  {
    id: uuid().defaultRandom().primaryKey(),
    owner: owner(),
    topic: text('topic_id').references(() => topics.id),
    exercise: exercise(),
    version: integer().notNull(),
    response: text(),
    correct: boolean().notNull(),
    hint: boolean().notNull(),
    revealed: boolean().notNull(),
    created: created(),
  },
  (t) => [
    foreignKey({
      columns: [t.exercise, t.version],
      foreignColumns: [versions.exercise, versions.version],
    }),
    index('history').on(t.owner, t.exercise, t.created),
    index('topic_history').on(t.owner, t.topic, t.created),
    index('correct_exercises')
      .on(t.owner, t.exercise, t.hint)
      .where(sql`${t.correct}`),
  ],
)
export const badges = app.table('badges', {
  id: id(),
  title: name(),
  description: text().notNull(),
  icon: text().notNull(),
  rule: jsonb().$type<{ kind: string; threshold: number }>().notNull(),
  active: boolean().notNull().default(true),
})
export const awards = app.table(
  'learner_badges',
  {
    owner: owner(),
    badge: text('badge_id')
      .notNull()
      .references(() => badges.id),
    created: created(),
  },
  (t) => [primaryKey({ columns: [t.owner, t.badge] })],
)
export const backups = app.table('progress_backups', {
  owner: owner().primaryKey(),
  entries: jsonb()
    .$type<{ topic: string; mode: string; payload: unknown; updated: string }[]>()
    .notNull(),
  created: created(),
})
