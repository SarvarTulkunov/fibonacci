import type { Mode } from './types'
import { load, storeProgress, summary } from '../storage/client'
import { empty, parseSession, type Reading } from '../../shared/session'
export * from '../../shared/session'
export const save = (slug: string, mode: 'mavzu', data: Reading) => storeProgress(slug, mode, data)
export const readSession = (slug: string, size: number) => parseSession(load(slug, 'mashq'), size)
export function readBook(slug: string): Reading {
  const d = load(slug, 'mavzu')
  return d && d.chapter >= 0 && d.chapter < summary(slug).lessonIds.length
    ? { chapter: d.chapter, answers: d.answers, finished: d.finished }
    : empty
}
export function resume(slug: string, updated: number, completed: boolean) {
  const b = load(slug, 'mavzu'),
    p = load(slug, 'mashq')
  const choices: { mode: Mode; time: number; label: string }[] = []
  if (!completed && updated) choices.push({ mode: 'dars', time: updated, label: 'Tajriba' })
  if (
    b &&
    Number.isFinite(b.updated) &&
    !b.finished &&
    Number.isInteger(b.chapter) &&
    b.chapter >= 0 &&
    b.chapter < summary(slug).lessonIds.length
  )
    choices.push({ mode: 'mavzu', time: b.updated, label: b.chapter + 1 + '-bo‘lim' })
  if (
    p &&
    Number.isFinite(p.updated) &&
    Array.isArray(p.order) &&
    Number.isInteger(p.current) &&
    p.current >= 0 &&
    p.current < p.order.length
  )
    choices.push({ mode: 'mashq', time: p.updated, label: Number(p.order[p.current]) + 1 + '-mashq' })
  return choices.sort((a, b) => b.time - a.time).at(0)
}
