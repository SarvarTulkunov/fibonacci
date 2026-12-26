import { useId, useLayoutEffect, useRef, useState } from 'react'
import { isNumberDraft, parseNumber } from '../../lesson/types'
import styles from '../../lesson/Lesson.module.css'
import { measure } from './geometry'
import { maxRadius, minRadius, validRadius } from './steps'
import s from './RadiusControl.module.css'

type Props = { value: number; set: (r: number) => void; unit?: string }

// Allow an unfinished decimal separator while the student is typing.
const readRadius = (text: string) => parseNumber(text.trim().replace(/^(\d+)[.,]$/, '$1'))

export function RadiusControl({ value, set, unit }: Props) {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  const [draft, setDraft] = useState<string | null>(null)
  const exact = String(value).replace('.', ',')
  const editing = draft !== null
  const invalid = editing && draft !== '' && !validRadius(readRadius(draft))
  useLayoutEffect(() => {
    // Select after React has replaced the compact readout with the full precision.
    if (editing) field.current?.select()
  }, [editing])
  return (
    <div>
      <div className={styles.slider}>
        <label htmlFor={id}>Radius</label>
        <input
          id={id}
          type="range"
          min={minRadius}
          max={maxRadius}
          step="any"
          value={value}
          aria-valuetext={exact + (unit ? ' ' + unit : '')}
          onChange={(e) => {
            setDraft(null)
            set(e.currentTarget.valueAsNumber)
          }}
        />
        <label className={s.field}>
          <input
            ref={field}
            aria-label="Radius qiymati"
            inputMode="decimal"
            autoComplete="off"
            aria-invalid={invalid}
            aria-describedby={invalid ? id + '-error' : undefined}
            value={draft ?? measure(value, 4, '')}
            onPointerDown={(event) => {
              if (!editing) {
                event.preventDefault()
                event.currentTarget.focus()
              }
            }}
            onFocus={() => setDraft(exact)}
            onChange={(event) => {
              const text = event.currentTarget.value
              if (!isNumberDraft(text, false)) return
              setDraft(text)
              const next = readRadius(text)
              if (validRadius(next)) set(next)
            }}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !invalid) event.currentTarget.blur()
            }}
          />
          {unit}
        </label>
      </div>
      {invalid && (
        <p id={id + '-error'} className={s.error} role="status">
          1 dan 6 gacha son kiriting. Masalan, 2,75.
        </p>
      )}
    </div>
  )
}
