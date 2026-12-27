// @vitest-environment jsdom
import { it, expect } from 'vitest'
import pifagor from '../../content/pifagor.json'
import doira from '../../content/doira.json'
import trigonometriya from '../../content/trigonometriya.json'
import { topicSchema } from '../../shared/content'
import { dashboard } from '../storage/client'
const [triangles, circles, angles] = [pifagor, doira, trigonometriya].map((data) =>
  topicSchema.parse(data).practiceSets.flatMap((s) => s.exercises),
)
import {
  fresh,
  readSession,
  parseSession,
  matches,
  readBook,
  empty,
  finishReview,
  startReview,
  resume,
  type Session,
  type Attempt,
} from './state'
it('checks the geometry and exact lengths', () => {
  const keys = [
    'c tomoni',
    Math.hypot(8, 15),
    Math.sqrt(100 - 36),
    Math.hypot(24, 18),
    '5√2 sm',
    6 + Math.sqrt(13 ** 2 - 12 ** 2),
  ]
  expect(triangles.map((q) => q.answer)).toEqual(keys)
  expect(Math.hypot(5, 5)).toBeCloseTo(5 * Math.SQRT2)
})
it('computes radius, area, scale and whole cans', () => {
  expect(circles.map((q) => q.answer)).toEqual([
    1.8 / 2,
    36,
    '14π m',
    2 * Math.sqrt(81),
    (30 / 20) ** 2,
    Math.ceil((3.14 * 8 ** 2) / 20),
  ])
  expect(matches(circles[0], '0,9')).toBe(true)
})
it('uses signed coordinates and periodicity', () => {
  const rad = Math.PI / 180
  expect(angles.slice(1).map((q) => q.answer)).toEqual([0.5, '(−, −)', 1, -0.8, 12])
  expect(Math.sin(810 * rad)).toBeCloseTo(Number(angles[3].answer))
  expect(-Math.sqrt(1 - 0.6 ** 2)).toBeCloseTo(Number(angles[4].answer))
  expect(18 + 12 * Math.sin(330 * rad)).toBeCloseTo(Number(angles[5].answer))
  expect(matches(angles[4], '−0,8')).toBe(true)
})
it('provides one unambiguous answer and a worked solution per question', () => {
  for (const q of [...angles, ...circles, ...triangles]) {
    expect(matches(q, String(q.answer))).toBe(true)
    expect(matches(q, '')).toBe(false)
    if (q.options) expect(q.options.filter((v) => matches(q, v))).toHaveLength(1)
    expect(q.steps.length).toBeGreaterThanOrEqual(2)
  }
})
it('recovers from invalid reader and practice data', () => {
  expect(readBook('test')).toEqual(empty)
  expect(parseSession('invalid', 2)).toEqual(fresh([0, 1]))
  expect(parseSession(fresh([1, 1]), 2)).toEqual(fresh([0, 1]))
  expect(parseSession(fresh([1], [0]), 2)).toEqual(fresh([1], [0]))
})

const correct: Attempt = { done: true, value: '1', mistake: false, shown: false, hint: false }
const shown: Attempt = { ...correct, value: '', shown: true }
const report: Session = {
  order: [0, 1, 2],
  current: 3,
  mastered: [0, 1],
  attempts: { 0: correct, 1: { ...correct, hint: true }, 2: shown },
}
it('reloads a single clean question with its original number and the previous sheet', () => {
  const single = startReview(report, [2])
  expect(single.order).toEqual([2])
  expect(single.attempts).toEqual({})
  dashboard.entries.push({ topic: 'single', mode: 'mashq', revision: 1, updated: 1, data: single })
  expect(resume('single', 0, false)?.label).toBe('3-mashq')
  const resumed = readSession('single', 3)
  expect(resumed).toEqual(single)
  expect(finishReview(resumed)).toEqual(report)
})
it('returns from a partial round without losing earlier results or crediting unfinished attempts', () => {
  const retake = startReview(report, [0, 1, 2])
  retake.attempts = { 0: shown, 1: correct, 2: { ...correct, done: false, mistake: true } }
  retake.current = 2
  const next = finishReview(retake)
  expect(next.attempts).toEqual({ 0: correct, 1: correct, 2: shown })
  expect(next.current).toBe(3)
  expect(next.mastered).toEqual([0, 1])
  expect(next.previous).toBeUndefined()
  expect(report.attempts[1].hint).toBe(true)
})
it('ignores a damaged saved report while keeping the open exercise usable', () => {
  const retake = startReview(report, [2])
  retake.previous = { 0: correct }
  expect(parseSession(retake, 3)).toEqual(fresh([2], [0, 1]))
})
