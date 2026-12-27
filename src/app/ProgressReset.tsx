import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { dashboard, reset } from '../storage/client'
export function ProgressReset() {
  const [confirm, ask] = useState(false)
  const [error, fail] = useState(false)
  const [busy, setBusy] = useState(false)
  const action = dashboard.undo ? 'undo' : dashboard.entries.length ? 'reset' : null
  async function apply() {
    if (!action || busy) return
    setBusy(true)
    try {
      await reset(action)
      ask(false)
      fail(false)
    } catch {
      fail(true)
    } finally {
      setBusy(false)
    }
  }
  if (!action) return null
  return (
    <div>
      {action === 'undo' ? (
        <>
          <p role="status">
            Barcha darslar boshidan boshlanadi. Yangi darsni ochguningizcha avvalgi natijalarni
            tiklashingiz mumkin.
          </p>
          <button className="secondary" onClick={apply}>
            Avvalgi natijalarni tiklash
          </button>
        </>
      ) : confirm ? (
        <>
          <p role="alert">
            Barcha darsdagi o‘qish tarixi, tajribalar va mashq natijalarini tozalaysizmi? Nishonlar va
            urinishlar tarixi saqlanadi.
          </p>
          <button className="secondary" onClick={() => ask(false)}>
            Bekor qilish
          </button>{' '}
          <button className="primary" onClick={apply}>
            Ha, tozalash
          </button>
        </>
      ) : (
        <button className="secondary" onClick={() => ask(true)}>
          <RotateCcw /> Barcha darslarni qayta boshlash
        </button>
      )}
      {error && <p role="alert">Natijalarni o‘zgartirib bo‘lmadi. Sahifani yangilang.</p>}
    </div>
  )
}
