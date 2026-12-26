import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { catalog } from './catalog'

const keys = catalog.flatMap(({ slug }) => {
  const base = 'visual-math:v1:' + slug
  return [base, base + ':mavzu', base + ':mashq']
})
const backup = 'visual-math:v1:undo'

function available() {
  try {
    if (keys.some((key) => localStorage.getItem(key) !== null)) return 'reset'
    if (sessionStorage.getItem(backup)) return 'undo'
  } catch {
    return null
  }
}

// Only mounted on the catalog, after lesson writers have unmounted.
export function ProgressReset() {
  const [confirm, ask] = useState(false)
  const [error, fail] = useState(false)
  const action = available()
  function apply() {
    try {
      if (action !== available()) throw Error()
      if (action === 'reset') {
        const values = JSON.stringify(keys.map((key) => localStorage.getItem(key)))
        sessionStorage.setItem(backup, values)
        if (sessionStorage.getItem(backup) !== values) throw Error()
        keys.forEach((key) => localStorage.removeItem(key))
      } else {
        const values = JSON.parse(sessionStorage.getItem(backup) || 'null')
        if (!Array.isArray(values) || values.length !== keys.length) throw Error()
        keys.forEach((key, index) => {
          if (typeof values[index] === 'string') localStorage.setItem(key, values[index])
        })
        sessionStorage.removeItem(backup)
      }
      ask(false)
      fail(false)
      window.dispatchEvent(new Event('progresschange'))
    } catch {
      fail(true)
    }
  }
  if (!action) return null
  return (
    <div>
      {action === 'undo' ? (
        <>
          <p role="status">
            Barcha darslar boshidan boshlanadi. Yangi darsni ochguningizcha avvalgi natijalarni shu
            varaqda tiklashingiz mumkin.
          </p>
          <button className="secondary" onClick={apply}>
            Avvalgi natijalarni tiklash
          </button>
        </>
      ) : confirm ? (
        <>
          <p role="alert">
            Uchala darsdagi o‘qish tarixi, tajribalar va mashq natijalarini tozalaysizmi?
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
