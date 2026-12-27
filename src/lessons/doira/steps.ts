import type { Config } from '../../lesson/types'
export type CircleParams = { r: number; n: number }
export const counts = [4, 8, 16, 32, 64, 128]
export const minRadius = 1
export const maxRadius = 6
export const validRadius = (r: number) => Number.isFinite(r) && r >= minRadius && r <= maxRadius
export const config: Config<CircleParams> = {
  initial: { r: 3, n: 8 },
  valid: (p) => validRadius(p.r) && counts.includes(p.n),
  steps: [
    {
      id: 'double',
      kind: 'predict',
      prompt: 'Radius 2 marta oshsa, yuza necha marta oshadi?',
      hint: 'Katta doira ham eniga, ham bo‘yiga ikki baravar katta.',
    },
    {
      id: 'divide',
      kind: 'explore',
      prompt: 'Har bir sektorga qancha burchak to‘g‘ri keladi?',
      hint: 'To‘liq aylana 360° yoki 2π radian. Uni teng bo‘laklar soniga bo‘ling.',
    },
    {
      id: 'spread',
      kind: 'explore',
      label: 'Kuzatish',
      prompt: 'Bo‘laklar ko‘payganda yuqori chet qanday o‘zgaradi?',
      hint: 'Avval 4 ta, keyin 64 ta sektorni terib ko‘ring. Yoylar tobora yassilanadi.',
    },
    {
      id: 'limit',
      kind: 'explain',
      prompt: 'Nega punktir to‘rtburchakning asosi 2πr emas, πr?',
      hint: 'Yuqori chetda aylananing faqat yarmi bor. Qolgan yarmi pastda.',
    },
    {
      id: 'diameter',
      kind: 'practice',
      prompt: 'Doiraning yuzi necha π sm²?',
      hint: 'Radius diametrning yarmi. π oldidagi son radiusning kvadratiga teng.',
    },
  ],
}
