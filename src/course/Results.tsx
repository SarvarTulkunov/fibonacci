import type { Ref } from 'react'
import { BookOpen, CheckCircle2, ChevronRight, FileText, Lightbulb, RotateCcw } from 'lucide-react'
import { Award } from '../visual/Award'
import { resultType, type Attempt } from './state'
import type { PublicProblem as Problem } from '../../shared/content'
import s from './Results.module.css'

const labels = {
  independent: { icon: CheckCircle2, text: 'Mustaqil' },
  corrected: { icon: RotateCcw, text: 'Qayta urinishda' },
  hint: { icon: Lightbulb, text: 'Ishora bilan' },
  shown: { icon: FileText, text: 'Yechim ko‘rildi' },
}
type Props = {
  celebrate: boolean
  slug: string
  heading: Ref<HTMLHeadingElement>
  returnedId?: number
  returnedRow: Ref<HTMLButtonElement>
  problems: Problem[]
  order: number[]
  attempts: Record<number, Attempt>
  retry: (ids: number[]) => void
  restart: () => void
}

export function Results({
  celebrate,
  slug,
  heading,
  returnedId,
  returnedRow,
  problems,
  order,
  attempts,
  retry,
  restart,
}: Props) {
  const missed = order.filter((id) => resultType(attempts[id]) !== 'independent')
  const solved = order.length - missed.length
  return (
    <section
      className={s.report}
      data-celebrate={celebrate || undefined}
      aria-labelledby="report-title"
    >
      <div className={s.summary}>
        <Award slug={slug} celebrate={celebrate} />
        <div>
          <h2 id="report-title" ref={heading} tabIndex={-1}>
            Mashqlar yakunlandi!
          </h2>
          <p>
            {solved === order.length ? (
              'Barcha mashqlarni mustaqil yechdingiz.'
            ) : solved === 0 ? (
              'Endi bir mashqni tanlab, yordamsiz yechib ko‘ring.'
            ) : (
              <>
                <strong>
                  {order.length} ta mashqdan {solved} tasini
                </strong>{' '}
                mustaqil yechdingiz.
              </>
            )}
          </p>
        </div>
      </div>
      <div className={s.sheet}>
        <h3>Qayta yechish uchun mashqni tanlang</h3>
        <p>Har bir mashqning eng yaxshi natijasi saqlanadi.</p>
        <ol aria-label="Mashq natijalari">
          {order.map((id, i) => {
            const status = resultType(attempts[id])
            const { icon: Icon, text } = labels[status]
            return (
              <li key={id} value={id + 1} style={{ animationDelay: 230 + i * 55 + 'ms' }}>
                <button
                  type="button"
                  className={s.row}
                  ref={id === returnedId ? returnedRow : undefined}
                  data-returned={id === returnedId || undefined}
                  onClick={() => retry([id])}
                  aria-label={
                    id + 1 + '-mashq. ' + problems[id].skill + '. ' + text + '. Qayta yechish'
                  }
                >
                  <span className={s.index}>{String(id + 1).padStart(2, '0')}</span>
                  <span className={s.name}>{problems[id].skill}</span>
                  <span className={s.status} data-status={status}>
                    <Icon size={17} aria-hidden="true" />
                    {text}
                  </span>
                  <ChevronRight className={s.arrow} aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ol>
        <div className={s.actions}>
          {missed.length > 0 && (
            <button type="button" className="primary" onClick={() => retry(missed)}>
              <RotateCcw aria-hidden="true" /> Takrorlash ({missed.length})
            </button>
          )}
          <button type="button" className={missed.length ? 'secondary' : 'primary'} onClick={restart}>
            Barchasini qayta yechish
          </button>
        </div>
      </div>
      <a className={s.returnLink} href={'#/mavzu/' + slug}>
        <BookOpen size={18} aria-hidden="true" />
        Mavzuga qaytish
      </a>
    </section>
  )
}
