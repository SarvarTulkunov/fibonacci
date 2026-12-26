import type { ReactNode } from 'react'
import s from './Course.module.css'
export function Figure({
  children,
  controls,
  note,
}: {
  children: ReactNode
  controls?: ReactNode
  note?: ReactNode
}) {
  return (
    <>
      <div className={s.canvas}>{children}</div>
      {controls && <div className={s.console}>{controls}</div>}
      {note && <p className={s.caption}>{note}</p>}
    </>
  )
}
export function Switch({
  labels,
  index,
  set,
}: {
  labels: string[]
  index: number
  set: (i: number) => void
}) {
  return (
    <div className={s.switch}>
      {labels.map((v, i) => (
        <button key={v} onClick={() => set(i)} aria-pressed={i === index}>
          {v}
        </button>
      ))}
    </div>
  )
}
