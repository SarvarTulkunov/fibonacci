import { BookOpen, PencilLine, Shapes } from 'lucide-react'
import type { Mode } from './types'
import s from './ModeNav.module.css'
export function ModeNav({ slug, active }: { slug: string; active: Mode }) {
  return (
    <nav className={s.modes} aria-label="Mavzu bo‘limlari">
      {(
        [
          ['mavzu', 'O‘rganish', BookOpen],
          ['dars', 'Tajriba', Shapes],
          ['mashq', 'Mashqlar', PencilLine],
        ] as const
      ).map(([id, label, Icon]) => (
        <a key={id} href={'#/' + id + '/' + slug} aria-current={active === id ? 'page' : undefined}>
          <Icon size={17} />
          {label}
        </a>
      ))}
    </nav>
  )
}
