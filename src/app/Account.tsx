import { useState } from 'react'
import { Award, Star } from 'lucide-react'
import { auth, email, dashboard } from '../storage/client'
export function Account() {
  const [message, set] = useState('')
  return (
    <>
      {dashboard.badges.length > 0 && (
        <section aria-label="Nishonlar">
          <h3>Nishonlaringiz</h3>
          {dashboard.badges.map((b) => (
            <p key={b.id}>
              {b.icon === 'star' ? <Star size={16} /> : <Award size={16} />} <strong>{b.title}</strong>{' '}
              · {b.description}
            </p>
          ))}
        </section>
      )}
      {auth &&
        (email ? (
          <p>
            {email}{' '}
            <button
              className="secondary"
              onClick={async () => {
                await auth!.auth.signOut({ scope: 'local' })
                location.reload()
              }}
            >
              Chiqish
            </button>
          </p>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              const address = String(new FormData(e.currentTarget).get('email'))
              const { error } = await auth!.auth.signInWithOtp({
                email: address,
                options: { emailRedirectTo: location.origin + location.pathname },
              })
              set(
                error
                  ? 'Havola yuborilmadi. Qayta urinib ko‘ring.'
                  : 'Kirish uchun pochtangizdagi havolani oching.',
              )
            }}
          >
            <p>
              Natijalarni boshqa qurilmada ham ko‘rish uchun tizimga kiring. Yangi hisobga shu
              brauzerdagi natijalar o‘tadi.
            </p>
            <input
              required
              name="email"
              type="email"
              placeholder="Elektron pochta"
              aria-label="Elektron pochta"
            />{' '}
            <button className="secondary">Kirish</button>
            <p role="status">{message}</p>
          </form>
        ))}
    </>
  )
}
