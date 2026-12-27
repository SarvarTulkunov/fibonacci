import type { ComponentType, Ref } from 'react'
export type CheckFrame = { t: number }
export type Check = {
  question: string
  options: string[]
  correct: number
  explain: string
  math: string
  alt: string
  Visual: ComponentType<CheckFrame>
  duration?: number
  mistakes?: Record<string, string>
}
export type Explanation = { why: string; math: string }
export type Diagram = NonNullable<import('../../shared/content').ExerciseData['diagram']>
export type LessonVisualProps = { chapter: number; alignDiagram: Ref<() => void>; answered: boolean }
export type Mode = 'mavzu' | 'dars' | 'mashq'
export type Topic = { slug: string; title: string }
