import { z } from 'zod'
import { HTTPException } from 'hono/http-exception'
import type { ExerciseData } from '../shared/content'
import { startReview, finishReview, fresh, matches, type Session } from '../shared/session'
import { parseNumber } from '../src/lesson/types'
export const command = z.discriminatedUnion('action', [
  z.object({ action: z.literal('check'), value: z.string().min(1).max(500) }),
  z.object({
    action: z.literal('review'),
    ids: z
      .array(z.int().nonnegative())
      .min(1)
      .refine((a) => a.length === new Set(a).size),
  }),
  z.object({ action: z.enum(['reveal', 'hint', 'next', 'back', 'restart']) }),
])
export function feedback(s: Session, q?: ExerciseData) {
  const i = s.order[s.current],
    a = s.attempts[i]
  if (!a || !q) return {}
  if (a.done) return { steps: q.steps }
  if (a.mistake || a.hint)
    return { hint: q.hint, mistake: q.mistakes?.[q.options ? a.value : String(parseNumber(a.value))] }
  return {}
}
export function advance(
  s: Session,
  size: number,
  q: ExerciseData | undefined,
  cmd: z.infer<typeof command>,
): Session {
  const i = s.order[s.current]
  const a = s.attempts[i] ?? { value: '', mistake: false, shown: false, hint: false, done: false }
  if (cmd.action === 'back' && s.previous) return finishReview(s)
  if (i === undefined) {
    if (cmd.action === 'review' && cmd.ids.every((n) => s.order.includes(n)))
      return startReview(s, cmd.ids)
    if (cmd.action === 'restart') {
      const all = Array.from({ length: size }, (_, i) => i)
      return all.length === s.order.length ? startReview(s, all) : fresh(all, s.mastered)
    }
  } else if (cmd.action === 'next' && a.done) {
    return s.previous && s.current + 1 === s.order.length
      ? finishReview(s)
      : { ...s, current: s.current + 1 }
  } else if (!a.done && q) {
    if (cmd.action === 'check') {
      if (q.options ? !q.options.includes(cmd.value) : !Number.isFinite(parseNumber(cmd.value)))
        throw new HTTPException(400)
      const done = matches(q, cmd.value)
      if (done && !s.mastered.includes(i)) s.mastered.push(i)
      s.attempts[i] = { ...a, value: cmd.value, done, mistake: a.mistake || !done }
      return s
    }
    if (cmd.action === 'hint' || cmd.action === 'reveal') {
      s.attempts[i] = cmd.action === 'hint' ? { ...a, hint: true } : { ...a, shown: true, done: true }
      return s
    }
  }
  throw new HTTPException(409)
}
