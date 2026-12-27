import type { ComponentType } from 'react'
export type StepKind = 'predict' | 'explore' | 'explain' | 'practice'
export type Result = { correct: boolean; message: string; highlight?: string }
export type Step = { id: string; kind: StepKind; label?: string; prompt: string; hint: string }
export type Params = Record<string, number>
export type Progress<P = Params> = {
  version: 1
  stepId: string
  params: P
  answers: Record<string, string>
  completed: boolean
  updated: number
}
export type Config<P extends Params> = { steps: Step[]; initial: P; valid: (p: Params) => boolean }
export type Lesson<P extends Params> = Config<P> & { Scene: ComponentType<Model<P>>; summary: string }
export type Model<P extends Params = Params> = {
  step: Step
  index: number
  p: P
  answers: Record<string, string>
  answer: (key: string, value: string) => void
  change: (patch: Partial<P>) => void
  go: (direction: number) => void
}
export const integer = (n: number, min: number, max: number) =>
  Number.isInteger(n) && n >= min && n <= max
// A sign or decimal separator may be incomplete while typing. Validate the final value separately.
export function isNumberDraft(text: string, signed = true) {
  return /^[+−-]?\d*(?:[.,]\d*)?$/.test(text) && (signed || !/^[+−-]/.test(text))
}
export function parseNumber(raw: string) {
  const s = raw.trim().replace(/^−/, '-')
  return /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(s) ? Number(s.replace(',', '.')) : NaN
}
export function fmt(x: number, digits = 2) {
  return String(Number(x.toFixed(digits))).replace('.', ',')
}
