import { parseNumber } from '../src/lesson/types'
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

export const matches = (problem: { answer: string | number }, raw: string) =>
  typeof problem.answer === 'string' ? problem.answer === raw : parseNumber(raw) === problem.answer
export type Reading = { chapter: number; answers: Record<number, number>; finished: boolean }
export const empty: Reading = { chapter: 0, answers: {}, finished: false }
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
      a.value.length <= 500 &&
      [a.done, a.shown, a.hint, a.mistake].every((v) => typeof v === 'boolean'),
  )
}

export function validSession(data: unknown, size: number): data is Session {
  const d = data as Session | undefined
  return (
    Array.isArray(d?.mastered) &&
    new Set(d.mastered).size === d.mastered.length &&
    d.mastered.every((i: number) => Number.isInteger(i) && i >= 0 && i < size) &&
    Array.isArray(d?.order) &&
    d.order.length > 0 &&
    new Set(d.order).size === d.order.length &&
    d.order.every((i: number) => Number.isInteger(i) && i >= 0 && i < size) &&
    Number.isInteger(d.current) &&
    d.current >= 0 &&
    d.current <= d.order.length &&
    validAttempts(d.attempts, size) &&
    d.order.slice(0, d.current).every((i: number) => d.attempts[i]?.done)
  )
}
export function parseSession(d: unknown, size: number): Session {
  if (validSession(d, size)) {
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
