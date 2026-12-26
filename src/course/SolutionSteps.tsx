import { useState } from 'react'
import { Formula, RootText } from '../visual/Controls'
import { colors, type StepNumber } from './Guide'
import type { Explanation } from './types'
import s from './Course.module.css'

export function useGuide() {
  const [picked, pick] = useState<StepNumber>()
  const [preview, show] = useState<StepNumber>()
  function clear() {
    pick(undefined)
    show(undefined)
  }
  return {
    active: preview ?? picked,
    picked,
    show,
    clear,
    toggle(n: StepNumber) {
      pick(picked === n ? undefined : n)
      show(undefined)
    },
  }
}

export function SolutionSteps({
  steps,
  guide,
  restore,
}: {
  steps: (Explanation | { why: string; tex: string })[]
  guide: ReturnType<typeof useGuide>
  restore?: () => void
}) {
  return (
    <>
      <div className={s.solutionTitle}>
        <strong>Yechim</strong>
        <span>Qadamni tanlang va chizmada ko‘ring</span>
      </div>
      <ol className={s.steps} aria-label="Yechim">
        {steps.map((step, i) => {
          const n = (i + 1) as StepNumber
          function focus() {
            restore?.()
            guide.show(n)
          }
          return (
            <li key={n}>
              <button
                type="button"
                aria-pressed={guide.picked === n}
                data-selected={guide.active === n || undefined}
                onPointerMove={(e) => {
                  if (e.pointerType === 'mouse' && guide.active !== n) focus()
                }}
                onPointerLeave={() => guide.show(undefined)}
                onFocus={(e) => {
                  if (e.target.matches(':focus-visible')) focus()
                }}
                onBlur={() => guide.show(undefined)}
                onClick={() => {
                  restore?.()
                  guide.toggle(n)
                }}
              >
                <span className={s.number} style={{ backgroundColor: colors[n] }}>
                  {n}
                </span>
                <span>
                  {step.why}
                  <span className={s.equation}>
                    {'math' in step ? (
                      <RootText>{step.math}</RootText>
                    ) : (
                      <Formula tex={step.tex} inline />
                    )}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </>
  )
}
