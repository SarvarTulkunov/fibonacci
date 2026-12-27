import { syncError, retry, email } from '../storage/client'
import { Account } from './Account'
import { Suspense, useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  CircleHelp,
  Clock3,
  Play,
  X,
  RotateCcw,
  PencilLine,
} from 'lucide-react'
import { appName, catalog } from './catalog'
import { read } from '../storage/progress'
import { resume, readBook, readSession } from '../course/state'
import { Hero, Thumbnail } from './Art'
import { ProgressReset } from './ProgressReset'
import s from './Home.module.css'
const snapshot = () =>
  catalog.map((item) => {
    const progress = item.config ? read(item.slug, item.config) : { completed: false, updated: 0 }

    const practice = readSession(item.slug, item.exerciseIds.length)
    const solved = item.exerciseIds.length > 0 && practice.mastered.length === item.exerciseIds.length,
      completed =
        progress.completed ||
        solved ||
        (!item.config && !item.exerciseIds.length && readBook(item.slug).finished)
    const recent = resume(item.slug, progress.updated, completed)
    return { ...item, ...progress, completed, recent, read: readBook(item.slug).finished, solved }
  })
type Entries = ReturnType<typeof snapshot>
function Header({ count, home }: { count: number; home: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [helpOpen, setHelpOpen] = useState(false)
  return (
    <header className={s.header}>
      <div className={'wrap ' + s.bar}>
        <a className={s.brand} href="#/">
          <img src="./logo.svg" width="36" height="38" alt="" />
          {appName}
        </a>
        <div className={s.counter}>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="#d6e5dd" strokeWidth="4" fill="none" />
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="var(--accent)"
              strokeWidth="4"
              fill="none"
              pathLength={catalog.length}
              strokeDasharray={count + ' ' + catalog.length}
              transform="rotate(-90 12 12)"
            />
          </svg>
          {count} / {catalog.length} <span>yakunlandi</span>
        </div>
        <button
          className={s.help}
          onClick={() => {
            setHelpOpen(true)
            ref.current?.showModal()
          }}
          aria-label="Yordam"
        >
          <CircleHelp size={21} />
          <span>Yordam</span>
        </button>
        <dialog ref={ref} aria-label="Yordam" onClose={() => setHelpOpen(false)}>
          <button className="close" aria-label="Yopish" onClick={() => ref.current?.close()}>
            <X />
          </button>
          <h2>Qanday ishlaydi?</h2>
          <p>
            “O‘rganish” bo‘limida mavzuni o‘rganing. Slayder yoki yo‘nalish tugmalari bilan chizmani
            o‘zgartiring. Qiynalsangiz, “Ishora”ni oching.
          </p>
          <p>
            Darsni yakunlash uchun tajribani tugating yoki barcha masalalarni to‘g‘ri yeching. Yechimini
            ko‘rgan masalalarni oxirida qayta yechishingiz mumkin.
          </p>
          <p>
            Natijalar serverda saqlanadi.{' '}
            {!email &&
              'Mehmon sifatida o‘qisangiz, brauzer cookie fayllarini o‘chirganda natijalaringizga kirish imkonini yo‘qotasiz.'}{' '}
            “Qayta boshlash” faqat ochiq tajribani yangilaydi.
          </p>
          {helpOpen && <Account />}
          {home && helpOpen && <ProgressReset />}
        </dialog>
      </div>
    </header>
  )
}
function Home({ items }: { items: Entries }) {
  const subjects = [...new Set(items.map((t) => t.subject))]
  const [subject, select] = useState('')
  if (!items.length) return <main className="wrap">Darslar hali mavjud emas.</main>
  if (subject) items = items.filter((t) => t.subject === subject)
  const recent = items
    .filter((i) => i.recent)
    .sort((a, b) => (b.recent?.time || 0) - (a.recent?.time || 0))[0]
  const target = recent || items.find((i) => !i.completed) || items[0]
  return (
    <main className="wrap">
      <section className={s.hero}>
        <Hero />
        <div>
          <h1>
            {subjects.length > 1 ? 'Fanlarni' : 'Matematikani'} <em>kashf eting</em>
          </h1>
          <p>
            {recent
              ? recent.title + ' · ' + recent.recent?.label
              : 'Chizmalarni o‘zgartiring, formulalar qanday kelib chiqishini kuzating va masalalarni mustaqil yeching.'}
          </p>
          <a className="primary" href={'#/' + (recent?.recent?.mode || 'mavzu') + '/' + target.slug}>
            {target.completed ? <RotateCcw size={18} /> : <Play size={17} fill="currentColor" />}
            {recent
              ? 'Davom etish'
              : target.completed
                ? 'Qayta ko‘rish'
                : target === items[0]
                  ? 'Birinchi darsni boshlash'
                  : 'Keyingi darsni boshlash'}
          </a>
        </div>
      </section>
      <div className={s.heading}>
        <h2>Barcha darslar</h2>
        {subjects.length > 1 && (
          <select aria-label="Fan" value={subject} onChange={(e) => select(e.target.value)}>
            <option value="">Barcha fanlar</option>
            {subjects.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        )}
      </div>
      <div className={s.grid}>
        {items.map(
          (
            {
              slug,
              title,
              question,
              needs,
              recent,
              completed,
              read,
              solved,
              exerciseIds,
              experiment,
              course,
              subject: area,
            },
            i,
          ) => (
            <article key={slug} className={s.card}>
              <div className={s.thumb}>
                {experiment ? (
                  <Thumbnail index={['pifagor', 'doira', 'trigonometriya'].indexOf(experiment)} />
                ) : (
                  <BookOpen size={72} />
                )}
              </div>
              <div className={s.body}>
                <div className={s.meta}>
                  <strong>
                    {completed ? (
                      <>
                        <Check size={16} /> Yakunlandi
                      </>
                    ) : recent ? (
                      recent.label
                    ) : (
                      i + 1 + '-dars'
                    )}
                  </strong>
                  <span>
                    <Clock3 size={15} />
                    10–15 daq
                  </span>
                </div>
                {subjects.length > 1 && (
                  <small>
                    {area} · {course}
                  </small>
                )}
                <h3>{title}</h3>
                <p>{question}</p>
                <div className={s.needs}>
                  <BookOpen size={17} />
                  <span>
                    <span className="sr">Kerakli bilimlar: </span>
                    {needs}
                  </span>
                </div>
                <div className={s.links}>
                  <a
                    className={s.cta}
                    href={'#/' + (recent?.mode === 'dars' ? 'dars' : 'mavzu') + '/' + slug}
                  >
                    {completed || read
                      ? 'Qayta ko‘rish'
                      : recent && recent.mode !== 'mashq'
                        ? 'Davom etish'
                        : 'Boshlash'}{' '}
                    <ArrowRight size={17} />
                  </a>
                  {exerciseIds.length > 0 && (
                    <a className={s.practice} href={'#/mashq/' + slug}>
                      {solved ? <Check size={17} /> : <PencilLine size={17} />}Mashqlar
                    </a>
                  )}
                </div>
              </div>
            </article>
          ),
        )}
      </div>
    </main>
  )
}
export default function App() {
  const [, refresh] = useState(0)
  useEffect(() => {
    const update = () => refresh((n) => n + 1)
    window.addEventListener('progresschange', update)
    return () => window.removeEventListener('progresschange', update)
  }, [])
  const [route, set] = useState(location.hash)
  useEffect(() => {
    const update = () => {
      set(location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    // A deep link can arrive between the first render and this subscription.
    set(location.hash)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  const items = snapshot(),
    mode = route.split('/')[1],
    item = items.find(
      (i) => ['mavzu', 'dars', 'mashq'].includes(mode) && route === '#/' + mode + '/' + i.slug,
    )
  useEffect(() => {
    document.title = (item ? item.title + ' · ' : '') + appName
  }, [item])
  return (
    <>
      <Header home={!route || route === '#/'} count={items.filter((i) => i.completed).length} />
      {syncError !== 0 && (
        <p className="wrap" role="alert">
          Natijalar saqlanmadi.{' '}
          {syncError === 409 || syncError === 401 ? (
            <button onClick={() => location.reload()}>Sahifani yangilang</button>
          ) : (
            <button onClick={retry}>Qayta urinish</button>
          )}
        </p>
      )}
      <Suspense fallback={<p className="wrap">Yuklanmoqda…</p>}>
        {item ? (
          mode !== 'dars' || !item.Page ? (
            <item.Course
              key={item.slug + mode}
              mode={mode === 'mashq' && item.exerciseIds.length ? 'mashq' : 'mavzu'}
              slug={item.slug}
              title={item.title}
            />
          ) : (
            <item.Page key={item.slug} slug={item.slug} title={item.title} />
          )
        ) : !route || route === '#/' ? (
          <Home items={items} />
        ) : (
          <main className="wrap">
            <h1>Sahifa topilmadi</h1>
            <a href="#/" className="primary">
              Darslarga qaytish
            </a>
          </main>
        )}
      </Suspense>
    </>
  )
}
