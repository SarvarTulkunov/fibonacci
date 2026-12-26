import { useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap } from 'gsap'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { Play, Pause, Undo2 } from 'lucide-react'
import s from '../lesson/Lesson.module.css'
// Keep the plain notation for saved answers. Only numeric radicands and grouped
// arithmetic from the lesson text are passed to KaTeX.
export function RootText({ children }: { children: string }) {
  if (!children.includes('√')) return children
  const parts = children.split(/√(\d+(?:,\d+)?|\([\d² ,+−·-]+\))/g)
  return (
    <span className={s.rootText}>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part
        const value = part
          .replace(/[()]/g, '')
          .replaceAll('²', '^2')
          .replaceAll(',', '{,}')
          .replaceAll('·', '\\cdot ')
          .replaceAll('−', '-')
        return (
          <span
            key={i}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString('\\sqrt{' + value + '}', {
                throwOnError: true,
                trust: false,
              }),
            }}
          />
        )
      })}
    </span>
  )
}
export function Formula({ tex, inline }: { tex: string; inline?: boolean }) {
  const Element = inline ? 'span' : 'div'
  return (
    <Element
      className={inline ? undefined : s.math}
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(tex, { throwOnError: true, trust: false }),
      }}
    />
  )
}
export function SvgStage({
  title,
  desc,
  children,
  box = '0 0 480 380',
}: {
  title: string
  desc: string
  children: ReactNode
  box?: string
}) {
  return (
    <svg role="img" aria-label={title + '. ' + desc} viewBox={box} className={s.stage}>
      <title>{title}</title>
      <desc>{desc}</desc>
      {children}
    </svg>
  )
}
export function Slider({
  label,
  value,
  min = 0,
  max,
  step = 1,
  set,
  display,
  pause,
}: {
  label: string
  value: number
  min?: number
  max: number
  step?: number
  set: (v: number) => void
  display?: string
  pause?: () => void
}) {
  return (
    <label className={s.slider}>
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        onPointerDown={pause}
        aria-label={label}
        aria-valuetext={display}
        value={value}
        onChange={(e) => set(e.currentTarget.valueAsNumber)}
      />
      <b>{display ?? value}</b>
    </label>
  )
}
export function useMotion(initial = 0, duration = 3) {
  const [t, set] = useState(initial),
    [playing, run] = useState(false)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  function pause() {
    timeline.current?.kill()
    run(false)
  }
  function seek(n: number) {
    pause()
    set(Math.max(0, Math.min(1, n)))
  }
  function play(reverse = false, from?: number) {
    const end = reverse ? 0 : 1,
      start = from ?? (t === end ? 1 - end : t)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      seek(end)
      return
    }
    pause()
    set(start)
    run(true)
    const point = { v: start }
    timeline.current = gsap.timeline({ onComplete: () => run(false) }).to(point, {
      v: end,
      duration: duration * Math.abs(end - start),
      ease: 'none',
      onUpdate: () => set(point.v),
    })
  }
  useEffect(
    () => () => {
      timeline.current?.kill()
    },
    [],
  )
  return { t, playing, play, pause, seek }
}
export function TimelineControls({
  motion: m,
  label,
  angle = false,
}: {
  motion: ReturnType<typeof useMotion>
  label: string
  angle?: boolean
}) {
  return (
    <div className={s.timeline}>
      <div>
        <button className="secondary" onClick={() => (m.playing ? m.pause() : m.play())}>
          {m.playing ? <Pause /> : <Play />}
          {m.playing ? 'Pauza' : m.t === 1 ? 'Qayta ijro' : label}
        </button>
        {!angle && (
          <button disabled={m.t === 0} onClick={() => m.play(true)}>
            <Undo2 />
            Teskari
          </button>
        )}
      </div>
      <Slider
        pause={m.pause}
        label={angle ? 'Burchak' : 'Vaqt'}
        value={Math.round(m.t * (angle ? 360 : 100))}
        max={angle ? 360 : 100}
        set={(v) => m.seek(v / (angle ? 360 : 100))}
        display={Math.round(m.t * (angle ? 360 : 100)) + (angle ? '°' : '%')}
      />
    </div>
  )
}
