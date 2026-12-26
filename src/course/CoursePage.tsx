import { SolutionSteps, useGuide } from './SolutionSteps'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, PencilLine, Shapes } from 'lucide-react'
import type { Course, Topic } from './types'
import { readBook, save } from './state'
import { ModeNav } from './ModeNav'
import { Formula, RootText } from '../visual/Controls'
import { QuickCheck } from './QuickCheck'
import { Exercises } from './Exercises'
import s from './Course.module.css'
type Props = Topic & { mode: 'mavzu' | 'mashq' }
export function coursePage(course: Course) {
  return function Page({ slug, title, mode }: Props) {
    return (
      <main className={'wrap ' + s.main}>
        <a href="#/" className={s.back}>
          <ArrowLeft size={18} />
          Barcha darslar
        </a>
        <div className={s.header}>
          <h1>{title}</h1>
          <ModeNav active={mode} slug={slug} />
        </div>
        {mode === 'mashq' ? (
          <Exercises slug={slug} problems={course.problems} />
        ) : (
          <Reader course={course} slug={slug} />
        )}
      </main>
    )
  }
}
function Reader({ course: { chapters, Visual }, slug }: { course: Course; slug: string }) {
  const [state, set] = useState(() => {
      const data = readBook(slug)
      return data.finished && data.chapter === chapters.length - 1 ? { ...data, chapter: 0 } : data
    }),
    [saved, setSaved] = useState(true)
  const i = state.chapter,
    c = chapters[i],
    check = c.check,
    pick = state.answers[i]
  const guide = useGuide()
  const alignDiagram = useRef<(() => void) | null>(null)
  const last = i === chapters.length - 1
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    setSaved(save(slug, 'mavzu', state))
  }, [state, slug])
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [i])
  function go(chapter: number) {
    guide.clear()
    set({ ...state, chapter })
  }
  function finish() {
    save(slug, 'mavzu', { ...state, finished: true })
  }
  return (
    <>
      <nav aria-label="Mavzu rejasi" className={s.plan}>
        {chapters.map((chapter, j) => (
          <button key={chapter.name} aria-current={i === j ? 'step' : undefined} onClick={() => go(j)}>
            <b>{state.answers[j] === chapter.check.correct ? <Check size={16} /> : j + 1}</b>
            {chapter.name}
          </button>
        ))}
      </nav>
      {!saved && <p role="status">Bu brauzerda natijani saqlab bo‘lmadi.</p>}
      <article className={s.reader} data-highlight={guide.active}>
        <div className={s.intro}>
          <h2 tabIndex={-1} ref={ref}>
            {c.title}
          </h2>
          <p>{c.intro}</p>
        </div>
        <div className={s.visual} data-solved={!!c.solution || undefined}>
          <Visual chapter={i} key={i} alignDiagram={alignDiagram} answered={pick !== undefined} />
        </div>
        <div className={s.story}>
          {c.solution ? (
            <SolutionSteps guide={guide} steps={c.solution} />
          ) : (
            <>
              <p>{c.body}</p>
              <Formula tex={c.tex} />
              <p>
                <RootText>{c.insight}</RootText>
              </p>
            </>
          )}
        </div>
      </article>
      <QuickCheck
        key={i}
        check={check}
        pick={pick}
        onPick={(index) => {
          alignDiagram.current?.()
          set({ ...state, answers: { ...state.answers, [i]: index } })
        }}
      />
      <div className={s.actions}>
        {i > 0 && (
          <button aria-label="Oldingi bo‘lim" className={s.prev} onClick={() => go(i - 1)}>
            <ChevronLeft />
          </button>
        )}
        {last ? (
          <>
            <a className="secondary" href={'#/dars/' + slug} onClick={finish}>
              <Shapes size={18} />
              Tajriba
            </a>
            <a className="primary" href={'#/mashq/' + slug} onClick={finish}>
              <PencilLine size={17} />
              Mashq qilish
            </a>
          </>
        ) : (
          <button className="primary" onClick={() => go(i + 1)}>
            Keyingi bo‘lim
            <ArrowRight />
          </button>
        )}
      </div>
    </>
  )
}
