import { useEffect, useReducer, useRef, useState, type ReactNode } from 'react'
import { Award } from '../visual/Award'
import { ArrowLeft, ArrowRight, Check, Lightbulb, RotateCcw } from 'lucide-react'
import { RootText } from '../visual/Controls'
import { ModeNav } from '../course/ModeNav'
import { summary } from '../storage/client'
import { read, write } from '../storage/progress'
import type { Lesson, Params, Progress, Model, Result } from './types'
import s from './Lesson.module.css'
export function lesson<P extends Params>(def: Lesson<P>) {
  return function LessonShell({ slug, title }: { slug: string; title: string }) {
    const [state, dispatch] = useReducer(
      (prev: Progress<P>, patch: Partial<Progress<P>>): Progress<P> => ({
        ...prev,
        ...patch,
        updated: Date.now(),
      }),
      slug,
      (k) => {
        const data = read(k, def)
        return data.completed ? { ...data, stepId: def.steps[0].id } : data
      },
    )
    const [done, finish] = useState(false),
      [revision, reset] = useState(0)
    const dialog = useRef<HTMLDialogElement>(null)
    const { params: p, answers, stepId } = state
    const index = def.steps.findIndex((step) => step.id === stepId)
    // Persist a drag on release. Keyboard actions and answers are committed immediately.
    const dragging = useRef(false)
    const pending = useRef<Progress<P> | null>(null)
    useEffect(() => {
      const start = (e: PointerEvent) => {
        dragging.current =
          e.target instanceof Element && e.target.matches('input[type=range], [data-drag]')
      }
      const flush = () => {
        dragging.current = false
        if (pending.current) {
          write(slug, pending.current)
          pending.current = null
        }
      }
      window.addEventListener('pointerdown', start, true)
      window.addEventListener('pointerup', flush)
      window.addEventListener('pointercancel', flush)
      window.addEventListener('pagehide', flush)
      return () => {
        window.removeEventListener('pointerdown', start, true)
        window.removeEventListener('pointerup', flush)
        window.removeEventListener('pointercancel', flush)
        window.removeEventListener('pagehide', flush)
        flush()
      }
    }, [slug])
    useEffect(() => {
      const data = state.updated ? state : { ...state, updated: Date.now() }
      if (dragging.current) pending.current = data
      else write(slug, data)
    }, [state, slug])
    useEffect(() => {
      window.dispatchEvent(new Event('progresschange'))
    }, [state.completed])
    const heading = useRef<HTMLHeadingElement>(null)
    useEffect(() => {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }, [index, revision, done])
    function go(direction: number) {
      if (index + direction === def.steps.length) {
        dispatch({ completed: true })
        finish(true)
      } else dispatch({ stepId: def.steps[index + direction].id })
    }
    function restart() {
      dispatch({ params: def.initial, answers: {}, stepId: def.steps[0].id, completed: false })
      reset((v) => v + 1)
      finish(false)
      dialog.current?.close()
    }
    return (
      <main className={'wrap ' + s.shell}>
        <div className={s.top}>
          <a href="#/">
            <ArrowLeft size={18} />
            Barcha darslar
          </a>
          <button onClick={() => dialog.current?.showModal()}>
            <RotateCcw />
            Qayta boshlash
          </button>
        </div>
        <div className={s.title}>
          <h1 tabIndex={-1} ref={heading}>
            {title}
          </h1>
          <span>
            {index + 1} / {def.steps.length}
          </span>
          <ModeNav active="dars" slug={slug} />
        </div>
        <div className={s.track}>
          {def.steps.map((v, i) => (
            <i key={v.id} className={i <= index ? s.filled : ''} />
          ))}
        </div>

        {done ? (
          <div className={s.end}>
            <Award slug={slug} />
            <h2>Dars yakunlandi!</h2>
            <p>{def.summary}</p>
            {summary(slug).exerciseIds.length > 0 && (
              <a className="primary" href={'#/mashq/' + slug}>
                Mashq qilish <ArrowRight />
              </a>
            )}{' '}
            <a className="secondary" href="#/">
              Barcha darslar <ArrowRight />
            </a>
          </div>
        ) : (
          <def.Scene
            key={stepId + revision}
            step={def.steps[index]}
            index={index}
            p={p}
            answers={answers}
            answer={(key, value) => dispatch({ answers: { ...answers, [key]: value } })}
            change={(patch) => dispatch({ params: { ...p, ...patch } })}
            go={go}
          />
        )}
        <dialog ref={dialog} aria-label="Qayta boshlash">
          <h2>Darsni qayta boshlaysizmi?</h2>
          <p>Faqat “{title}” darsidagi javoblaringiz va natijangiz o‘chadi.</p>
          <button className="secondary" onClick={() => dialog.current?.close()}>
            Bekor qilish
          </button>{' '}
          <button className="primary" onClick={restart}>
            Ha, boshlash
          </button>
        </dialog>
      </main>
    )
  }
}
export function Task({
  m,
  stage,
  highlight,
  children,
  blocked = '',
  prompt,
  lead,
  hint,
}: {
  m: Pick<Model, 'step' | 'index' | 'go'>
  highlight?: number
  stage: ReactNode
  children: ReactNode
  blocked?: string
  prompt?: string
  lead?: ReactNode
  hint?: string
}) {
  const [open, toggle] = useState(false)
  return (
    <div className={s.task} data-highlight={highlight}>
      <div className={s.question}>
        <span>
          {m.index + 1}-qadam ·{' '}
          {m.step.label ??
            { predict: 'Taxmin', explore: 'Tajriba', explain: 'Xulosa', practice: 'Mustaqil misol' }[
              m.step.kind
            ]}
        </span>
        <h2>{prompt || m.step.prompt}</h2>
        {lead && <p>{lead}</p>}
      </div>
      <div className={s.board}>{stage}</div>
      <div className={s.panel}>
        {children}
        <button className={s.hint} aria-expanded={open} onClick={() => toggle(!open)}>
          <Lightbulb />
          Ishora
        </button>
        {open && <p className={s.tip}>{hint || m.step.hint}</p>}
        <nav className={s.navigation}>
          <button disabled={!m.index} onClick={() => m.go(-1)}>
            <ArrowLeft />
            Oldingi
          </button>
          <button className="primary" disabled={!!blocked} onClick={() => m.go(1)}>
            {m.index === 4 ? 'Yakunlash' : 'Keyingi'}
            <ArrowRight />
          </button>
        </nav>
        {blocked && <small>{blocked}</small>}
      </div>
    </div>
  )
}
export function Choices({
  items,
  value,
  onPick,
  vertical = false,
  correct,
}: {
  items: string[]
  value?: string
  onPick: (v: string) => void
  vertical?: boolean
  correct?: string
}) {
  return (
    <div className={vertical ? s.column : s.options}>
      {items.map((v) => (
        <button
          type="button"
          key={v}
          aria-label={v.includes('√') ? v : undefined}
          aria-pressed={value === v}
          className={value === v ? (correct ? (correct === v ? s.good : s.bad) : s.active) : ''}
          onClick={() => onPick(v)}
        >
          <RootText>{v}</RootText>
          {correct === v && value === v && <Check size={17} />}
        </button>
      ))}
    </div>
  )
}
export function Feedback({ result }: { result?: Result }) {
  return (
    <div aria-live="polite">
      {result && (
        <p className={result.correct ? s.good : s.bad}>
          <RootText>{result.message}</RootText>
        </p>
      )}
    </div>
  )
}
export function Checkpoint({
  m,
  id,
  items,
  correct,
  why,
  wrong,
}: {
  m: Pick<Model, 'answers' | 'answer'>
  id: string
  items: string[]
  correct: string
  why: string
  wrong: string
}) {
  const value = m.answers[id],
    ok = value === correct
  return (
    <>
      <Choices vertical items={items} correct={correct} value={value} onPick={(v) => m.answer(id, v)} />
      <Feedback result={value ? { correct: ok, message: ok ? why : wrong } : undefined} />
    </>
  )
}
