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
export type Chapter = {
  name: string
  title: string
  intro: string
  check: Check
} & (
  | { body: string; tex: string; insight: string; solution?: never }
  | { solution: { why: string; tex: string }[] }
)
export type Problem = {
  skill: string
  prompt: string
  given?: string
  unit?: string
  options?: string[]
  answer: string | number
  hint: string
  steps: [Explanation, Explanation, Explanation]
  mistakes?: Record<string, string>
  diagram: Diagram
}
export type Explanation = { why: string; math: string }
export type Diagram =
  | {
      kind: 'triangle'
      a: number
      b: number
      hide?: 'b' | 'c'
      unit?: string
      scene?: 'ladder' | 'screen' | 'square'
    }
  | {
      kind: 'triangle'
      scene: 'roof'
      a: number
      b: number
      wallHeight: number
      hide: 'b'
      unit: string
    }
  | {
      kind: 'circle'
      scene: 'table' | 'area' | 'garden' | 'rug' | 'paint'
      radius: number
      unit: string
    }
  | { kind: 'pizzas'; small: number; large: number }
  | { kind: 'angle'; angle: number; scene: 'coordinates' | 'sine' | 'signs' | 'cosine' }
  | { kind: 'wave'; angle: number }
  | { kind: 'wheel'; height: number; radius: number; angle: number }
export type LessonVisualProps = { chapter: number; alignDiagram: Ref<() => void>; answered: boolean }
export type Course = {
  chapters: Chapter[]
  Visual: ComponentType<LessonVisualProps>
  problems: Problem[]
}
export type Mode = 'mavzu' | 'dars' | 'mashq'
export type Topic = { slug: string; title: string }
