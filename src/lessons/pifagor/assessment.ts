import type { Result } from '../../lesson/types'
export function assess(n: number, alt: boolean): Result {
  const answer = alt ? 10 : 13
  if (n === answer) return { correct: true, message: 'To‘g‘ri! Narvon uzunligi ' + answer + ' m.' }
  if (n === answer ** 2)
    return {
      correct: false,
      highlight: 'area',
      message: n + ' — kvadratning yuzi. Uning tomoni qancha?',
    }
  if (n === (alt ? 14 : 17))
    return {
      correct: false,
      highlight: 'path',
      message: 'Bu ikki katet bo‘ylab yo‘l. Pushti narvon qiya va qisqaroq.',
    }
  return {
    correct: false,
    highlight: 'legs',
    message: 'Katetlarning kvadratlarini qo‘shing, so‘ng kvadrat ildiz chiqaring.',
  }
}
