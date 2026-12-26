import { lazy } from 'react'
import { config as pifagor } from '../lessons/pifagor/steps'
import { config as doira } from '../lessons/doira/steps'
import type { Config, Params } from '../lesson/types'
import type { ComponentType } from 'react'
import { config as trigonometriya } from '../lessons/trigonometriya/steps'
export const appName = 'Interaktiv matematika'
export const catalog: {
  slug: string
  title: string
  question: string
  needs: string
  config: Config<Params>
  Course: ComponentType<{ slug: string; title: string; mode: 'mavzu' | 'mashq' }>
  Page: ComponentType<{ slug: string; title: string }>
}[] = [
  {
    slug: 'pifagor',
    Course: lazy(() => import('../lessons/pifagor/Course')),
    title: 'Pifagor teoremasi',
    question: 'Kvadratlar orasida qanday bog‘lanish bor?',
    needs: 'To‘g‘ri burchak va kvadrat yuzi',
    config: pifagor,
    Page: lazy(() => import('../lessons/pifagor')),
  },
  {
    slug: 'doira',
    Course: lazy(() => import('../lessons/doira/Course')),
    title: 'Doira yuzi',
    question: 'πr² formulasi qayerdan keladi?',
    needs: 'Radius va aylana uzunligi',
    config: doira,
    Page: lazy(() => import('../lessons/doira')),
  },
  {
    slug: 'trigonometriya',
    Course: lazy(() => import('../lessons/trigonometriya/Course')),
    title: 'Sinus va kosinus',
    question: 'Aylana qanday qilib to‘lqinga aylanadi?',
    needs: 'Koordinatalar va to‘g‘ri burchakli uchburchak',
    config: trigonometriya,
    Page: lazy(() => import('../lessons/trigonometriya')),
  },
]
