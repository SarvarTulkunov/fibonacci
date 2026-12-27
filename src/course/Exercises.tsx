import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Lightbulb, FileText } from 'lucide-react'
import { Choices, Feedback } from '../lesson/LessonShell'
import { isNumberDraft, parseNumber } from '../lesson/types'
import { readSession, resultType, type Attempt } from './state'
import type { PublicProblem as Problem } from '../../shared/content'
import type { Feedback as Guidance, Command } from '../../shared/api'
import { practice, ApiError } from '../storage/client'
import { Results } from './Results'
import { Sketch } from './Sketch'
import { SolutionSteps, useGuide } from './SolutionSteps'
import s from './Course.module.css'
const blank: Attempt = { value: '', mistake: false, shown: false, hint: false, done: false }
export function Exercises({
  problems,
  slug,
  initial,
}: {
  initial: Guidance
  problems: Problem[]
  slug: string
}) {
  const [session, set] = useState(() => readSession(slug, problems.length)),
    [failure, fail] = useState(0),
    [guidance, show] = useState(initial)
  const pending = useRef(false)
  const [busy, setBusy] = useState(false)
  const { order, current, attempts } = session,
    id = order[current],
    problem = problems[id],
    savedAttempt = attempts[id]
  const a = savedAttempt || blank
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

  useLayoutEffect(() => {
    const target = returnedRow.current ?? heading.current
    target?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    returnedRow.current?.scrollIntoView({ block: 'nearest' })
  }, [current])

  async function act(cmd: Command) {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    try {
      const { session: next, feedback } = await practice(slug, cmd)
      fail(0)
      invalid('')
      show(feedback)
      if (['next', 'back', 'review', 'restart'].includes(cmd.action)) {
        setCelebrate(cmd.action === 'next' && next.current === next.order.length && !single)
        setReturnedId(single && next.current === next.order.length ? id : undefined)
        guide.clear()
        input(next.attempts[next.order[next.current]]?.value ?? '')
      }
      set(next)
    } catch (e) {
      fail(e instanceof ApiError ? e.status : 503)
    } finally {
      pending.current = false
      setBusy(false)
    }
  }
  const warning = busy ? (
    <span className="sr" role="status">
      Saqlanmoqda…
    </span>
  ) : (
    failure !== 0 && (
      <p role="alert">
        Natijani saqlab bo‘lmadi.{' '}
        {failure === 409 || failure === 401 ? (
          <button onClick={() => location.reload()}>Sahifani yangilang</button>
        ) : (
          'Qayta urinib ko‘ring.'
        )}
      </p>
    )
  )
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
          retry={(ids) => act({ action: 'review', ids })}
          restart={() => act({ action: 'restart' })}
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
    void act({ action: 'check', value })
  }
  const mistake = guidance.mistake
  function edit(v: string) {
    input(v)
    invalid('')
  }
  return (
    <>
      {warning}
      <div className={s.bar}>
        {session.previous && !(single && a.done) && (
          <button className={s.toResults} type="button" onClick={() => act({ action: 'back' })}>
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
      <article
        aria-busy={busy}
        inert={busy}
        style={!problem.diagram ? { display: 'block', maxWidth: 740, margin: '32px auto' } : undefined}
        className={s.work}
        data-highlight={a.done ? guide.active : undefined}
      >
        <div className={s.question}>
          <div className={s.meta}>
            <b>{['Asoslar', 'Qo‘llash', 'Murakkab'][Math.floor((id * 3) / problems.length)]}</b>
            {session.previous && !single && id + 1 + '-mashq · '}
            {problem.skill}
          </div>
          <h2 tabIndex={-1} ref={heading}>
            {problem.prompt}
          </h2>
          {problem.given && <p>{problem.given}</p>}
        </div>
        {problem.diagram && (
          <div ref={diagram} className={s.sketch} data-solved={a.done || undefined}>
            <Sketch
              key={id + '-' + a.done}
              data={problem.diagram}
              reveal={a.done}
              restore={restore}
              onReplay={guide.clear}
            />
          </div>
        )}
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
                    inputMode={problem.signed ? 'text' : 'decimal'}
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
                    ? { correct: false, message: mistake || 'Yana urinib ko‘ring. ' + guidance.hint }
                    : undefined
            }
          />
          {!a.done ? (
            <>
              <div className={s.tools}>
                {!a.hint && (
                  <button onClick={() => act({ action: 'hint' })}>
                    <Lightbulb />
                    Ishora
                  </button>
                )}

                <button
                  onClick={() => {
                    void act({ action: 'reveal' })
                    invalid('')
                  }}
                >
                  <FileText />
                  Yechimni ko‘rish
                </button>
              </div>
              {a.hint && (!a.mistake || a.value !== value || mistake) && (
                <p className={s.hint}>{guidance.hint}</p>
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
                  steps={guidance.steps ?? []}
                  visual={!!problem.diagram}
                  restore={() => restore.current?.()}
                />
                {a.shown && !session.previous && (
                  <small>Bu savolni yakunda yana yechib ko‘rishingiz mumkin.</small>
                )}
              </div>
              <button className="primary" onClick={() => act({ action: 'next' })}>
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
