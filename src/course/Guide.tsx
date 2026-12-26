import type { ReactNode } from 'react'

export const colors = { 1: '#ffd16a', 2: '#79d4ff', 3: '#68f1c8' } as const
export type StepNumber = keyof typeof colors

// Keep the numbers aligned with the explanation even when colors are hard to distinguish.
export function Guide({
  n,
  x,
  y,
  reveal = true,
  children,
}: {
  n: StepNumber
  x: number
  y: number
  reveal?: boolean
  children?: ReactNode
}) {
  return (
    <g data-step={reveal ? n : undefined} fill={colors[n]}>
      {children}
      {reveal && (
        <g aria-hidden="true" transform={'translate(' + x + ' ' + y + ')'} data-marker={n}>
          <circle r="14" fill={colors[n]} stroke="#102335" strokeWidth="2" />
          <text y="6" fill="#102335" fontSize="18" fontWeight="750">
            {n}
          </text>
        </g>
      )}
    </g>
  )
}
