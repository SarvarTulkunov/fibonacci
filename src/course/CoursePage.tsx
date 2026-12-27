import { SolutionSteps, useGuide } from './SolutionSteps'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, PencilLine, Shapes } from 'lucide-react'
import type { Topic } from './types'
import type { Details } from '../../shared/api'
import { details, summary } from '../storage/client'
import Pifagor from '../lessons/pifagor/Course'
import Doira from '../lessons/doira/Course'
import Trig from '../lessons/trigonometriya/Course'
import * as p from '../lessons/pifagor/Checks'
import * as d from '../lessons/doira/Checks'
import * as t from '../lessons/trigonometriya/Checks'
const visuals = { pifagor: Pifagor, doira: Doira, trigonometriya: Trig }
const checks = { ...p, ...d, ...t }
import { readBook, save } from './state'
import { ModeNav } from './ModeNav'
import { Formula, RootText } from '../visual/Controls'
import { QuickCheck } from './QuickCheck'
import { Exercises } from './Exercises'
import s from './Course.module.css'
type Props = Topic & { mode: 'mavzu' | 'mashq' }
export default function Page({ slug, title, mode }: Props) {
  const [course, setCourse] = useState<Details | null>()
  useEffect(() => {
    const controller = new AbortController()
    details(slug, mode, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setCourse(data)
      })
      .catch(() => {
        if (!controller.signal.aborted) setCourse(null)
      })
    return () => controller.abort()
  }, [slug, mode])
  if (!course)
    return (
      <p className="wrap">
        {course === null ? (
          <button className="secondary" onClick={() => location.reload()}>
            Dars yuklanmadi. Sahifani yangilang
          </button>
        ) : (
          'Yuklanmoqda…'
        )}
      </p>
    )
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
        <Exercises initial={course.feedback} slug={slug} problems={course.problems} />
      ) : (
        <Reader course={course} slug={slug} />
      )}
    </main>
  )
}
function Reader({ course: { lessons: chapters }, slug }: { course: Details; slug: string }) {
  const topic = summary(slug)
  const [state, set] = useState(() => {
    const data = readBook(slug)
    return data.finished && data.chapter === chapters.length - 1 ? { ...data, chapter: 0 } : data
  })
  const i = state.chapter,
    c = chapters[i],
    check = c.check && { ...c.check, Visual: checks[c.check.visual] },
    [visual, frame] = (c.visual ?? '').split(':'),
    Visual = visuals[visual as keyof typeof visuals],
    pick = state.answers[i]
  const guide = useGuide()
  const alignDiagram = useRef<(() => void) | null>(null)
  const last = i === chapters.length - 1
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    save(slug, 'mavzu', state)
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
          <button key={chapter.id} aria-current={i === j ? 'step' : undefined} onClick={() => go(j)}>
            <b>
              {chapter.check && state.answers[j] === chapter.check.correct ? (
                <Check size={16} />
              ) : (
                j + 1
              )}
            </b>
            {chapter.name}
          </button>
        ))}
      </nav>

      <article
        className={s.reader}
        style={!Visual ? { display: 'block', maxWidth: 760, margin: '32px auto' } : undefined}
        data-highlight={guide.active}
      >
        <div className={s.intro}>
          <h2 tabIndex={-1} ref={ref}>
            {c.title}
          </h2>
          <p>{c.intro}</p>
        </div>
        {Visual && (
          <div
            className={s.visual}
            data-solved={c.blocks.some((b) => b.type === 'example') || undefined}
          >
            <Visual
              chapter={Number(frame)}
              key={c.id}
              alignDiagram={alignDiagram}
              answered={pick !== undefined}
            />
          </div>
        )}
        <div className={s.story}>
          {c.blocks.map((b, j) => {
            switch (b.type) {
              case 'paragraph':
                return (
                  <p key={j}>
                    <RootText>{b.text}</RootText>
                  </p>
                )
              case 'formula':
                return <Formula key={j} tex={b.latex} />
              case 'example':
                return <SolutionSteps key={j} guide={guide} steps={b.steps} visual={!!Visual} />
              case 'image':
                return (
                  <img key={j} src={b.src} alt={b.alt} loading="lazy" style={{ maxWidth: '100%' }} />
                )
            }
          })}
        </div>
      </article>
      {check && (
        <QuickCheck
          key={i}
          check={check}
          pick={pick}
          onPick={(index) => {
            alignDiagram.current?.()
            set({ ...state, answers: { ...state.answers, [i]: index } })
          }}
        />
      )}
      <div className={s.actions}>
        {i > 0 && (
          <button aria-label="Oldingi bo‘lim" className={s.prev} onClick={() => go(i - 1)}>
            <ChevronLeft />
          </button>
        )}
        {last ? (
          <>
            {topic.experiment && (
              <a className="secondary" href={'#/dars/' + slug} onClick={finish}>
                <Shapes size={18} />
                Tajriba
              </a>
            )}
            {topic.exerciseIds.length ? (
              <a className="primary" href={'#/mashq/' + slug} onClick={finish}>
                <PencilLine size={17} />
                Mashq qilish
              </a>
            ) : (
              <a className="primary" href="#/" onClick={finish}>
                Yakunlash
              </a>
            )}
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
