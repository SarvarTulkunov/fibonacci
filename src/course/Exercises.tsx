import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Lightbulb, FileText } from 'lucide-react'
import { Choices, Feedback } from '../lesson/LessonShell'
import { isNumberDraft, parseNumber } from '../lesson/types'
import {
  matches,
  save,
  readSession,
  fresh,
  startReview,
  finishReview,
  resultType,
  type Session,
  type Attempt,
} from './state'
import type { Problem } from './types'
import { Results } from './Results'
import { Sketch } from './Sketch'
import { SolutionSteps, useGuide } from './SolutionSteps'
import s from './Course.module.css'
const blank: Attempt = { value: '', mistake: false, shown: false, hint: false, done: false }
export function Exercises({ problems, slug }: { problems: Problem[]; slug: string }) {
  const [session, set] = useState(() => readSession(slug, problems.length)),
    [saved, setSaved] = useState(true)
  const { order, current, attempts } = session,
    id = order[current],
    problem = problems[id],
    savedAttempt = attempts[id]
  // A bookmarked solution may belong to a previous version of this question.
  const a =
    savedAttempt?.done && !savedAttempt.shown && !matches(problem, savedAttempt.value)
      ? blank
      : savedAttempt || blank
  const single = !!session.previous && order.length === 1
  const [value, input] = useState(problem?.options || isNumberDraft(a.value) ? a.value : ''),
    [error, invalid] = useState('')
  const guide = useGuide()
  const restore = useRef<(() => void) | null>(null)
  const [returnedId, setReturnedId] = useState<number>()
  const [celebrate, setCelebrate] = useState(false)
  const returnedRow = useRef<HTMLButtonElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const diagram = useRef<HTMLDivElement>(null)
  const solution = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!a.done) return
    solution.current?.focus({ preventScroll: true })
    if (!diagram.current || !solution.current) return
    const stacked = window.matchMedia('(max-width: 850px)').matches
    if (
      diagram.current.getBoundingClientRect().top < 0 ||
      (stacked && solution.current.getBoundingClientRect().bottom > window.innerHeight)
    ) {
      diagram.current.scrollIntoView({ block: 'start' })
    }
  }, [a.done])
  useEffect(() => {
    setSaved(save(slug, 'mashq', session))
    if (session.mastered.length === problems.length) window.dispatchEvent(new Event('progresschange'))
  }, [session, slug, problems.length])
  useEffect(() => {
    const target = returnedRow.current ?? heading.current
    target?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    returnedRow.current?.scrollIntoView({ block: 'nearest' })
  }, [current])
  function update(patch: Partial<Attempt>) {
    set({
      ...session,
      mastered:
        patch.done && !patch.shown && !session.mastered.includes(id)
          ? [...session.mastered, id]
          : session.mastered,
      attempts: { ...attempts, [id]: { ...a, ...patch } },
    })
  }
  function move(next: Session, completed = false) {
    setCelebrate(completed)
    setReturnedId(single && next.current === next.order.length ? id : undefined)
    guide.clear()
    input('')
    invalid('')
    set(next)
  }
  function nextQuestion() {
    const last = current + 1 === order.length
    const next = session.previous && last ? finishReview(session) : { ...session, current: current + 1 }
    move(next, last && !single)
  }
  const warning = !saved && <p role="status">Bu brauzerda natijani saqlab bo‘lmadi.</p>
  if (current === order.length) {
    return (
      <>
        {warning}
        <Results
          celebrate={celebrate}
          heading={heading}
          returnedId={returnedId}
          returnedRow={returnedRow}
          slug={slug}
          problems={problems}
          attempts={attempts}
          order={order}
          retry={(ids) => move(startReview(session, ids))}
          restart={() => {
            const ids = problems.map((_, i) => i)
            // Older versions only saved the last subset of repeated questions.
            move(order.length === ids.length ? startReview(session, ids) : fresh(ids, session.mastered))
          }}
        />
      </>
    )
  }
  function check() {
    if (!problem.options && !Number.isFinite(parseNumber(value))) {
      invalid('Son kiriting. Kasrni vergul yoki nuqta bilan yozish mumkin.')
      return
    }
    if (!value) {
      invalid('Javoblardan birini tanlang.')
      return
    }
    const ok = matches(problem, value)
    invalid('')
    update({ value, done: ok, mistake: a.mistake || !ok })
  }
  const mistake = problem.mistakes?.[problem.options ? value : String(parseNumber(value))]
  function edit(v: string) {
    input(v)
    invalid('')
  }
  return (
    <>
      {warning}
      <div className={s.bar}>
        {session.previous && !(single && a.done) && (
          <button className={s.toResults} type="button" onClick={() => move(finishReview(session))}>
            <ArrowLeft aria-hidden="true" />
            Natijalarga qaytish
          </button>
        )}
        {single && a.done && <span>Takrorlash</span>}
        {single ? (
          <span>{id + 1}-mashq</span>
        ) : (
          <>
            <span>
              {current + 1} / {order.length} mashq
            </span>
            <div className={s.meter}>
              {order.map((n, j) => (
                <i
                  key={n}
                  className={
                    j === current
                      ? s.current
                      : j < current
                        ? resultType(attempts[n]) === 'independent'
                          ? s.passed
                          : s.review
                        : ''
                  }
                />
              ))}
            </div>
          </>
        )}
      </div>
      <article className={s.work} data-highlight={a.done ? guide.active : undefined}>
        <div className={s.question}>
          <div className={s.meta}>
            <b>{['Asoslar', 'Qo‘llash', 'Murakkab'][Math.floor(id / 2)]}</b>
            {session.previous && !single && id + 1 + '-mashq · '}
            {problem.skill}
          </div>
          <h2 tabIndex={-1} ref={heading}>
            {problem.prompt}
          </h2>
          {problem.given && <p>{problem.given}</p>}
        </div>
        <div ref={diagram} className={s.sketch} data-solved={a.done || undefined}>
          <Sketch
            key={id + '-' + a.done}
            data={problem.diagram}
            reveal={a.done}
            restore={restore}
            onReplay={guide.clear}
          />
        </div>
        <div className={s.respond}>
          {!a.done && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                check()
              }}
            >
              {problem.options ? (
                <Choices vertical items={problem.options} value={value} onPick={edit} />
              ) : (
                <label>
                  <input
                    aria-label="Javob"
                    autoComplete="off"
                    inputMode={
                      typeof problem.answer === 'number' && problem.answer < 0 ? 'text' : 'decimal'
                    }
                    placeholder="Javobingiz"
                    value={value}
                    onChange={(e) => {
                      if (isNumberDraft(e.target.value)) edit(e.target.value)
                    }}
                  />
                  {problem.unit && <span style={{ whiteSpace: 'nowrap' }}>{problem.unit}</span>}
                </label>
              )}
              <button type="submit" className="primary">
                Tekshirish <ArrowRight />
              </button>
            </form>
          )}
          <Feedback
            result={
              a.done
                ? a.shown
                  ? undefined
                  : {
                      correct: true,
                      message: 'To‘g‘ri! ' + a.value + (problem.unit ? ' ' + problem.unit : ''),
                    }
                : error
                  ? { correct: false, message: error }
                  : a.mistake && a.value === value
                    ? { correct: false, message: mistake || 'Yana urinib ko‘ring. ' + problem.hint }
                    : undefined
            }
          />
          {!a.done ? (
            <>
              <div className={s.tools}>
                {!a.hint && (
                  <button onClick={() => update({ hint: true })}>
                    <Lightbulb />
                    Ishora
                  </button>
                )}

                <button
                  onClick={() => {
                    update({ shown: true, done: true })
                    invalid('')
                  }}
                >
                  <FileText />
                  Yechimni ko‘rish
                </button>
              </div>
              {a.hint && (!a.mistake || a.value !== value || mistake) && (
                <p className={s.hint}>{problem.hint}</p>
              )}
            </>
          ) : (
            <>
              <div
                ref={solution}
                tabIndex={-1}
                className={s.solution}
                role="region"
                aria-label="Yechim"
              >
                <SolutionSteps
                  guide={guide}
                  steps={problem.steps}
                  restore={() => restore.current?.()}
                />
                {a.shown && !session.previous && (
                  <small>Bu savolni yakunda yana yechib ko‘rishingiz mumkin.</small>
                )}
              </div>
              <button className="primary" onClick={nextQuestion}>
                {single
                  ? 'Natijalarga qaytish'
                  : current === order.length - 1
                    ? 'Natijani ko‘rish'
                    : 'Keyingi mashq'}
                <ArrowRight />
              </button>
            </>
          )}
        </div>
      </article>
    </>
  )
}
