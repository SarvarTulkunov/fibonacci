import type { Config, Params, Progress } from '../lesson/types'
const key = (slug: string) => 'visual-math:v1:' + slug
export function read<P extends Params>(slug: string, config: Config<P>): Progress<P> {
  const empty: Progress<P> = {
    version: 1,
    stepId: config.steps[0].id,
    params: config.initial,
    answers: {},
    completed: false,
    updated: 0,
  }
  try {
    const data = JSON.parse(localStorage.getItem(key(slug)) || 'null')
    if (
      data?.version === 1 &&
      config.steps.some((s) => s.id === data.stepId) &&
      typeof data.completed === 'boolean' &&
      Number.isFinite(data.updated) &&
      data.params &&
      config.valid(data.params) &&
      data.answers &&
      typeof data.answers === 'object' &&
      !Array.isArray(data.answers) &&
      Object.values(data.answers).every((x) => typeof x === 'string')
    )
      return data
  } catch {
    /* Corrupt data and private browsing both start with fresh parameters. */
  }
  return empty
}
export function write(slug: string, value: Progress) {
  try {
    localStorage.setItem(key(slug), JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
