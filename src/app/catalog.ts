import { lazy } from 'react'
import { config as pifagor } from '../lessons/pifagor/steps'
import { config as doira } from '../lessons/doira/steps'
import type { Config, Params } from '../lesson/types'
import type { Summary } from '../../shared/content'
import { config as trigonometriya } from '../lessons/trigonometriya/steps'
export const appName = 'Interaktiv matematika'

const Course = lazy(() => import('../course/CoursePage'))
const registry = {
  pifagor: { config: pifagor, Page: lazy(() => import('../lessons/pifagor')) },
  doira: { config: doira, Page: lazy(() => import('../lessons/doira')) },
  trigonometriya: { config: trigonometriya, Page: lazy(() => import('../lessons/trigonometriya')) },
}
function connect(topic: Summary) {
  const registered = registry[topic.experiment as keyof typeof registry]
  const config: Config<Params> | undefined = registered?.config
  return { ...topic, config, Page: registered?.Page, Course }
}
export const catalog: ReturnType<typeof connect>[] = []
export function register(items: Summary[]) {
  catalog.splice(0, catalog.length, ...items.map(connect))
}
