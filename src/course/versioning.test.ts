import { it, expect } from 'vitest'
import type { Summary } from '../../shared/content'
import { pack, unpack } from '../../server/progress'
import { fresh } from '../../shared/session'
const topic: Summary = {
  title: 'Test',
  slug: 'test',
  subject: 'Physics',
  course: 'Mechanics',
  module: 'Motion',
  experiment: null,
  needs: 'A',
  question: 'B',
  lessonIds: ['intro@1', 'motion@1'],
  exerciseIds: ['speed@1', 'time@1'],
}
const attempt = { value: '1', done: true, shown: false, mistake: false, hint: false }
it('keeps the active lesson and its self-check attached to the ID', () => {
  const old = pack(topic, 'mavzu', { chapter: 1, answers: { 1: 2 }, finished: false })
  expect(unpack({ ...topic, lessonIds: ['motion@1', 'intro@1'] }, 'mavzu', old)).toEqual({
    chapter: 0,
    answers: { 0: 2 },
    finished: false,
  })
})
it('retains the active practice order while the catalog is reordered', () => {
  const old = pack(topic, 'mashq', { ...fresh([0, 1], [0]), current: 1, attempts: { 0: attempt } })
  expect(unpack({ ...topic, exerciseIds: ['time@1', 'speed@1'] }, 'mashq', old)).toEqual({
    order: [1, 0],
    current: 1,
    mastered: [1],
    attempts: { 1: attempt },
  })
})
it('opens new material and retires only changed versions', () => {
  const old = pack(topic, 'mashq', {
    ...fresh([0, 1], [0, 1]),
    current: 2,
    attempts: { 0: attempt, 1: attempt },
  })
  expect(unpack({ ...topic, exerciseIds: ['distance@1', 'time@1', 'speed@2'] }, 'mashq', old)).toEqual({
    order: [1, 0, 2],
    current: 1,
    mastered: [1],
    attempts: { 1: attempt },
  })
})
