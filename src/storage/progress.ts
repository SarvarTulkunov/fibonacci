import type { Config, Params, Progress } from '../lesson/types'
import { load, storeProgress } from './client'
export function read<P extends Params>(slug: string, config: Config<P>): Progress<P> {
  const empty: Progress<P> = {
    version: 1,
    stepId: config.steps[0].id,
    params: config.initial,
    answers: {},
    completed: false,
    updated: 0,
  }

  const data = load(slug, 'dars') as Progress<P> | undefined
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
  return empty
}
export function write(slug: string, value: Progress) {
  return storeProgress(slug, 'dars', value)
}
