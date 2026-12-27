import { z } from 'zod'
const text = z.string().trim().min(1)
export const key = text.regex(/^[a-z][a-z0-9-]{0,87}$/)
const node = { id: key, title: text }
const version = z.int().positive()
const n = z.number().positive()
const choices = z
  .array(text)
  .min(2)
  .refine((a) => new Set(a).size === a.length)
const mistakes = z.record(z.string(), text).optional()
const experiment = z.enum(['pifagor', 'doira', 'trigonometriya'])
export const catalogSchema = z
  .array(
    z.object({
      ...node,
      courses: z.array(
        z.object({ ...node, modules: z.array(z.object({ ...node, topics: z.array(key) })) }),
      ),
    }),
  )
  .min(1)
const check = z
  .object({
    question: text,
    options: choices,
    correct: z.int().nonnegative(),
    math: text,
    alt: text,
    explain: text,
    visual: z.enum([
      'AngleTest',
      'SquareSide',
      'ScaleSquare',
      'MissingLeg',
      'Fence',
      'TripleRadius',
      'Chord',
      'HalveDiameter',
      'HalfTurn',
      'Projection',
      'ExtraQuarter',
      'HeightAtThirty',
    ]),
    duration: n.optional(),
    mistakes,
  })
  .refine((c) => c.correct < c.options.length)
const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('paragraph'), text }),
  z.object({ type: z.literal('formula'), latex: text }),
  z.object({ type: z.literal('example'), steps: z.array(z.object({ why: text, tex: text })).min(1) }),
  z.object({ type: z.literal('image'), alt: text, src: text.regex(/^https:\/\/|^\/(?!\/)/) }),
])
const lesson = z.object({
  ...node,
  version,
  name: text,
  intro: text,
  blocks: z.array(block).min(1),
  visual: text.regex(/^(pifagor|doira|trigonometriya):[0-3]$/).optional(),
  check: check.optional(),
})
const diagram = z.union([
  z.object({
    kind: z.literal('triangle'),
    a: n,
    b: n,
    scene: z.enum(['screen', 'ladder', 'square']).optional(),
    unit: z.string().optional(),
    hide: z.enum(['b', 'c']).optional(),
  }),
  z.object({
    kind: z.literal('triangle'),
    scene: z.literal('roof'),
    a: n,
    b: n,
    wallHeight: n,
    hide: z.literal('b'),
    unit: z.string(),
  }),
  z.object({
    kind: z.literal('circle'),
    radius: n,
    scene: z.enum(['table', 'area', 'garden', 'rug', 'paint']),
    unit: text,
  }),
  z.object({ kind: z.literal('pizzas'), small: n, large: n }),
  z.object({
    kind: z.literal('angle'),
    angle: z.number(),
    scene: z.enum(['coordinates', 'sine', 'signs', 'cosine']),
  }),
  z.object({ kind: z.literal('wave'), angle: z.number() }),
  z.object({ kind: z.literal('wheel'), height: n, radius: n, angle: z.number() }),
])
const exercise = z
  .object({
    id: key,
    version,
    skill: text,
    prompt: text,
    given: text.optional(),
    unit: z.string().optional(),
    options: choices.optional(),
    diagram: diagram.optional(),
    answer: z.union([text, z.number()]),
    hint: text,
    steps: z.array(z.object({ why: text, math: text })).min(1),
    mistakes,
  })
  .refine((q) =>
    q.options
      ? typeof q.answer === 'string' && q.options.includes(q.answer)
      : typeof q.answer === 'number',
  )
export const topicSchema = z.object({
  ...node,
  question: text,
  needs: text,
  experiment: experiment.optional(),
  lessons: z.array(lesson).min(1),
  practiceSets: z.array(z.object({ ...node, exercises: z.array(exercise).min(1) })),
})
export type LessonData = z.infer<typeof lesson>
export type ExerciseData = z.infer<typeof exercise>
export type PublicProblem = Pick<
  ExerciseData,
  'id' | 'version' | 'skill' | 'prompt' | 'given' | 'unit' | 'options' | 'diagram'
> & { signed: boolean }
export type Summary = {
  slug: string
  title: string
  needs: string
  question: string
  subject: string
  course: string
  module: string
  experiment: string | null
  lessonIds: string[]
  exerciseIds: string[]
}
export type TopicData = { lessons: LessonData[]; problems: PublicProblem[] }
export const identity = (v: { id: string; version: number }) => v.id + '@' + v.version

export const badgeSchema = z.object({
  ...node,
  description: text,
  icon: text,
  active: z.boolean().default(true),
  rule: z.object({
    kind: z.enum(['distinct-correct', 'without-hints']),
    threshold: z.int().positive(),
  }),
})
