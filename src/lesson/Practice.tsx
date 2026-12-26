import { useState, type ReactNode } from 'react'
import { SolutionSteps, useGuide } from '../course/SolutionSteps'
import type { Explanation } from '../course/types'
import { Feedback, Task } from './LessonShell'
import { isNumberDraft, parseNumber, type Model, type Result } from './types'
import s from './Lesson.module.css'
export function Practice({
  m,
  assess,
  unit,
  lead,
  render,
  solution,
}: {
  m: Pick<Model, 'answers' | 'answer' | 'index' | 'step' | 'go'>
  assess: (n: number, alt: boolean) => Result
  unit: string
  lead: (alt: boolean) => string
  render: (alt: boolean, result: Result | undefined, solved: boolean) => ReactNode
  solution: (alt: boolean) => Explanation[]
}) {
  const guide = useGuide()
  const alt = !!m.answers.alt
  const field = alt ? 'altNumber' : 'number'
  const saved = m.answers[field] || ''
  const [value, set] = useState(isNumberDraft(saved) ? saved : ''),
    [errors, count] = useState(0)
  const n = parseNumber(saved)
  const result =
    m.answers[field] === undefined
      ? undefined
      : Number.isFinite(n)
        ? assess(n, alt)
        : { correct: false, message: 'Son kiriting. Masalan, 2 yoki 2,5.' }
  const reviewing = !!m.answers.revealed && !alt
  const ok = result?.correct,
    done = (!m.answers.revealed || alt) && ok
  return (
    <Task
      m={m}
      highlight={guide.active}
      stage={render(alt, reviewing ? undefined : result, reviewing || !!ok)}
      blocked={
        m.answers.revealed && !alt
          ? 'Yangi misolni mustaqil yeching.'
          : done
            ? ''
            : 'Javobingizni kiriting va tekshiring.'
      }
      lead={lead(alt)}
    >
      {alt && <strong>Yangi misol</strong>}
      {!reviewing && (
        <>
          <form
            className={s.entry}
            onSubmit={(e) => {
              e.preventDefault()
              m.answer(field, value)
              count(errors + 1)
            }}
          >
            <label>
              <input
                aria-label="Javob"
                disabled={ok}
                inputMode="decimal"
                autoComplete="off"
                placeholder="?"
                value={value}
                onChange={(e) => {
                  if (isNumberDraft(e.target.value)) set(e.target.value)
                }}
              />
              {unit}
            </label>
            {!ok && <button className="secondary">Tekshirish</button>}
          </form>
          <Feedback result={result} />
        </>
      )}

      {errors >= 2 && !ok && !alt && !m.answers.revealed && (
        <button className="secondary" onClick={() => m.answer('revealed', 'yes')}>
          Yechimni ko‘rish
        </button>
      )}
      {(reviewing || ok) && (
        <div>
          <SolutionSteps guide={guide} steps={solution(alt)} />
        </div>
      )}
      {reviewing && (
        <>
          <button
            className="primary"
            onClick={() => {
              guide.clear()
              m.answer('alt', '1')
              set('')
              count(0)
            }}
          >
            Yangi misolni yechish
          </button>
        </>
      )}
    </Task>
  )
}
