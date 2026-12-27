import type { Summary, TopicData, ExerciseData } from './content'
import type { Session, Reading } from './session'
import type { Progress } from '../src/lesson/types'
export type Modes = { mavzu: Reading; dars: Progress; mashq: Session }
export type Mode = keyof Modes
export type Entry = { topic: string; mode: Mode; revision: number; data: Modes[Mode]; updated: number }
export type Badge = { id: string; title: string; description: string; icon: string }
export type Dashboard = {
  release: string
  catalog: Summary[]
  entries: Entry[]
  badges: Badge[]
  undo: boolean
  imported: string[]
}
export type Feedback = { mistake?: string; hint?: string; steps?: ExerciseData['steps'] }
export type Details = TopicData & { feedback: Feedback; revision: number }
export type Command =
  | { action: 'check'; value: string }
  | { action: 'hint' | 'reveal' | 'next' | 'back' | 'restart' }
  | { action: 'review'; ids: number[] }
export type Result = { session: Session; feedback: Feedback; revision: number; badges?: Badge[] }
