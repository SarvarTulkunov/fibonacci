import type { Result } from '../../lesson/types'
export function assess(n: number, alt: boolean): Result {
  const d = alt ? 8 : 10,
    answer = (d / 2) ** 2
  if (n === answer) return { correct: true, message: 'To‘g‘ri! S = ' + answer + 'π sm².' }
  if (n === d * d)
    return {
      correct: false,
      highlight: 'diameter',
      message: 'Diametrni ikkiga bo‘ling. Radius ' + d / 2 + ' sm.',
    }
  if (n === d)
    return {
      correct: false,
      highlight: 'rim',
      message: d + 'π sm — aylana uzunligi. Yuzani topishda radius kvadratga oshiriladi.',
    }
  return {
    correct: false,
    highlight: 'diameter',
    message: 'Avval radiusni toping. π oldiga radiusning kvadratini yozing.',
  }
}
