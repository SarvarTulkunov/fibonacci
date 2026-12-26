import type { Mode } from './types'
import { parseNumber } from '../lesson/types'
import type { Problem } from './types'
export type Attempt = { value: string; mistake: boolean; hint: boolean; shown: boolean; done: boolean }
export type Session = {
  mastered: number[]
  order: number[]
  current: number
  attempts: Record<number, Attempt>
  previous?: Record<number, Attempt>
}
export const fresh = (order: number[], mastered: number[] = []): Session => ({
  mastered,
  order,
  current: 0,
  attempts: {},
})
export function resultType(a: Attempt) {
  if (a.shown) return 'shown'
  if (a.hint) return 'hint'
  if (a.mistake) return 'corrected'
  return 'independent'
}

const rank = { shown: 0, hint: 1, corrected: 2, independent: 3 }

// Keep the completed sheet separate from a new attempt, including across reloads.
export function startReview(report: Session, ids: number[]): Session {
  return { ...fresh(ids, report.mastered), previous: report.attempts }
}

export function finishReview(session: Session): Session {
  if (!session.previous) return session
  const attempts = { ...session.previous }
  for (const id of session.order) {
    const attempt = session.attempts[id]
    if (attempt?.done && rank[resultType(attempt)] > rank[resultType(attempts[id])])
      attempts[id] = attempt
  }
  const order = Object.keys(attempts).map(Number)
  return { order, current: order.length, attempts, mastered: session.mastered }
}

export const matches = (problem: Problem, raw: string) =>
  typeof problem.answer === 'string' ? problem.answer === raw : parseNumber(raw) === problem.answer
export type Reading = { chapter: number; answers: Record<number, number>; finished: boolean }
export const empty: Reading = { chapter: 0, answers: {}, finished: false }
const key = (slug: string, mode: Mode) => 'visual-math:v1:' + slug + ':' + mode
function load(slug: string, mode: Mode) {
  try {
    return JSON.parse(localStorage.getItem(key(slug, mode)) || 'null')
  } catch {
    return null
  }
}
export function save(slug: string, mode: Mode, data: Reading | Session) {
  try {
    localStorage.setItem(key(slug, mode), JSON.stringify({ ...data, updated: Date.now() }))
    return true
  } catch {
    return false
  }
}
export function readBook(slug: string): Reading {
  const d = load(slug, 'mavzu')
  return Number.isInteger(d?.chapter) &&
    d.chapter >= 0 &&
    d.chapter < 4 &&
    typeof d.finished === 'boolean' &&
    d.answers &&
    typeof d.answers === 'object' &&
    Object.values(d.answers).every(Number.isInteger)
    ? { chapter: d.chapter, answers: d.answers, finished: d.finished }
    : empty
}
function validAttempts(value: unknown, size: number): value is Record<number, Attempt> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  return Object.entries(value).every(
    ([key, a]) =>
      Number.isInteger(+key) &&
      +key >= 0 &&
      +key < size &&
      String(+key) === key &&
      a &&
      typeof a.value === 'string' &&
      [a.done, a.shown, a.hint, a.mistake].every((v) => typeof v === 'boolean'),
  )
}

export function readSession(slug: string, size: number): Session {
  const d = load(slug, 'mashq')
  if (
    Array.isArray(d?.mastered) &&
    new Set(d.mastered).size === d.mastered.length &&
    d.mastered.every((i: number) => Number.isInteger(i) && i >= 0 && i < size) &&
    Array.isArray(d?.order) &&
    d.order.length &&
    new Set(d.order).size === d.order.length &&
    d.order.every((i: number) => Number.isInteger(i) && i >= 0 && i < size) &&
    Number.isInteger(d.current) &&
    d.current >= 0 &&
    d.current <= d.order.length &&
    validAttempts(d.attempts, size) &&
    d.order.slice(0, d.current).every((i: number) => d.attempts[i]?.done)
  ) {
    const session: Session = {
      mastered: d.mastered,
      order: d.order,
      current: d.current,
      attempts: d.attempts,
    }
    const previous: unknown = d.previous
    if (
      validAttempts(previous, size) &&
      Object.values(previous).every((a) => a.done) &&
      session.order.every((id) => previous[id]?.done)
    )
      session.previous = previous
    return session
  }
  return fresh(Array.from({ length: size }, (_, i) => i))
}
export function resume(slug: string, updated: number, completed: boolean) {
  const b = load(slug, 'mavzu'),
    p = load(slug, 'mashq')
  const choices: { mode: Mode; time: number; label: string }[] = []
  if (!completed && updated) choices.push({ mode: 'dars', time: updated, label: 'Tajriba' })
  if (
    Number.isFinite(b?.updated) &&
    !b.finished &&
    Number.isInteger(b.chapter) &&
    b.chapter >= 0 &&
    b.chapter < 4
  )
    choices.push({ mode: 'mavzu', time: b.updated, label: b.chapter + 1 + '-bo‘lim' })
  if (
    Number.isFinite(p?.updated) &&
    Array.isArray(p.order) &&
    Number.isInteger(p.current) &&
    p.current >= 0 &&
    p.current < p.order.length
  )
    choices.push({ mode: 'mashq', time: p.updated, label: Number(p.order[p.current]) + 1 + '-mashq' })
  return choices.sort((a, b) => b.time - a.time).at(0)
}
