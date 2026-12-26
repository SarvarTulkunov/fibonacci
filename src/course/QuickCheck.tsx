import { memo, useRef } from 'react'
import { CheckCircle2, Lightbulb, Pause, Play, RotateCcw, Search } from 'lucide-react'
import { Choices } from '../lesson/LessonShell'
import { Formula, useMotion } from '../visual/Controls'
import type { Check } from './types'
import s from './QuickCheck.module.css'

type Props = { check: Check; pick: number | undefined; onPick: (index: number) => void }

// Keep the equation and live announcement stable while the picture moves.
const Explanation = memo(function Explanation({ check, pick }: { check: Check; pick: number }) {
  const correct = check.correct === pick
  const hint = check.mistakes?.[check.options[pick]]
  return (
    <div className={s.note} data-correct={correct}>
      <strong>
        {correct ? <CheckCircle2 size={21} /> : <Search size={20} />}
        <span>{correct ? 'To‘g‘ri!' : 'Yana o‘ylab ko‘ring.'}</span>
      </strong>
      <p>
        {!correct && hint && <>{hint} </>}
        {check.explain}
      </p>
      <div className={s.math}>
        <Formula tex={check.math} inline />
      </div>
    </div>
  )
})

export function QuickCheck({ check, pick, onPick }: Props) {
  const motion = useMotion(1, check.duration ?? 2.3)
  const section = useRef<HTMLElement>(null)
  const selected = pick !== undefined && check.options[pick] !== undefined
  const { Visual } = check
  function select(value: string) {
    onPick(check.options.indexOf(value))
    motion.play(false, 0)
    // Only bring an explicit answer into view. Restoring a saved chapter must not scroll it.
    requestAnimationFrame(() => {
      const box = section.current?.getBoundingClientRect()
      if (!box) return
      const dy = Math.min(box.top - 14, box.bottom + 90 - window.innerHeight)
      if (dy > 0)
        window.scrollBy({
          top: dy,
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        })
    })
  }
  return (
    <section ref={section} className={s.quick} aria-label="O‘zingizni sinab ko‘ring">
      <div className={s.prompt}>
        <div>
          <span className={s.kicker}>
            <Lightbulb size={18} />
            O‘zingizni sinab ko‘ring
          </span>
          <h3>{check.question}</h3>
        </div>
        <Choices
          items={check.options}
          value={check.options[pick ?? -1]}
          correct={check.options[check.correct]}
          onPick={select}
        />
      </div>
      <div className={s.solution} data-open={selected || undefined}>
        {selected && (
          <div className={s.drawing}>
            <svg
              role="img"
              aria-label={check.alt}
              viewBox="0 0 420 252"
              fill="none"
              textAnchor="middle"
            >
              <title>{check.alt}</title>
              <Visual t={motion.t} />
            </svg>
          </div>
        )}
        <div className={s.right}>
          <div role="status" aria-atomic="true">
            {selected && <Explanation check={check} pick={pick} />}
          </div>
          {selected && (
            <button
              className={s.replay}
              type="button"
              onClick={() => (motion.playing ? motion.pause() : motion.play())}
            >
              {motion.playing ? (
                <Pause size={17} />
              ) : motion.t === 1 ? (
                <RotateCcw size={17} />
              ) : (
                <Play size={17} />
              )}
              {motion.playing ? 'To‘xtatish' : motion.t === 1 ? 'Qayta ko‘rish' : 'Davom ettirish'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
