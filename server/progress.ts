import { z } from 'zod'
import type { Summary } from '../shared/content'
import { parseSession, fresh, empty, type Attempt, type Session } from '../shared/session'
import type { Mode, Modes } from '../shared/api'
import { config as pifagor } from '../src/lessons/pifagor/steps'
import { config as doira } from '../src/lessons/doira/steps'
import { config as trigonometriya } from '../src/lessons/trigonometriya/steps'
const experiments = { pifagor, doira, trigonometriya }
const experiment = z.object({
  version: z.literal(1),
  stepId: z.string(),
  params: z.record(z.string(), z.number()),
  answers: z.record(z.string(), z.string().max(500)),
  completed: z.boolean(),
  updated: z.number(),
})
const reading = z.object({
  chapter: z.int().nonnegative(),
  answers: z.record(z.string().regex(/^\d+$/), z.int().nonnegative()),
  finished: z.boolean(),
})
export function validate(t: Summary, mode: 'dars' | 'mavzu', data: unknown, size = t.lessonIds.length) {
  if (mode === 'dars') {
    const config = experiments[t.experiment as keyof typeof experiments]
    const d = experiment.safeParse(data).data
    return d && config?.valid(d.params) && config.steps.some((s) => s.id === d.stepId) ? d : null
  }
  const d = reading.safeParse(data).data
  return d && d.chapter < size && Object.keys(d.answers).every((i) => +i < size) ? d : null
}
export function pack(t: Summary, mode: Mode, data: Modes[Mode]) {
  return { ids: mode === 'mashq' ? t.exerciseIds : mode === 'mavzu' ? t.lessonIds : [], data }
}
// Positions belong to a single published ordering. Only matching IDs and versions carry credit.
export function unpack(t: Summary, mode: Mode, payload: unknown) {
  const { ids, data } = payload as ReturnType<typeof pack>
  if (mode === 'dars') return validate(t, mode, data)
  const next = mode === 'mavzu' ? t.lessonIds : t.exerciseIds
  const index = new Map(next.map((v, i) => [v, i]))
  const at = (i: number) => index.get(ids[i]) ?? -1
  const remap = <T>(values: Record<number, T>) =>
    Object.fromEntries(
      Object.entries(values).flatMap(([i, v]) => (at(+i) < 0 ? [] : [[at(+i), v]])),
    ) as Record<number, T>
  const added = next.flatMap((v, i) => (ids.includes(v) ? [] : [i]))
  if (mode === 'mavzu') {
    const r = validate(t, 'mavzu', data, ids.length) as Modes['mavzu'] | null
    if (!r) return empty
    return {
      chapter: r.finished && added.length ? added[0] : Math.max(0, at(r.chapter)),
      answers: remap(r.answers),
      finished: r.finished && !added.length,
    }
  }
  const s = parseSession(data, ids.length)
  const mastered = s.mastered.map(at).filter((i) => i >= 0)
  const order = s.order.map(at).filter((i) => i >= 0)
  const attempts = remap<Attempt>(s.attempts)
  if (!order.length)
    return fresh(
      next.map((_, i) => i),
      mastered,
    )
  if (added.length) {
    const combined = { ...s.previous, ...attempts }
    const all = next.map((_, i) => i)
    const done = all.filter((i) => combined[i]?.done)
    return {
      mastered,
      attempts: combined,
      current: done.length,
      order: [...done, ...all.filter((i) => !combined[i]?.done)],
    } satisfies Session
  }
  return {
    mastered,
    attempts,
    order,
    current: s.order.slice(0, s.current).filter((i) => at(i) >= 0).length,
    ...(s.previous ? { previous: remap<Attempt>(s.previous) } : {}),
  }
}
