import { integer, type Config } from '../../lesson/types'
export type Legs = { a: number; b: number }
export const config: Config<Legs> = {
  initial: { a: 3, b: 4 },
  valid: (p) => integer(p.a, 2, 8) && integer(p.b, 2, 8),
  steps: [
    {
      id: 'guess',
      kind: 'predict',
      prompt: 'Eng uzun tomon necha birlik?',
      hint: 'To‘g‘ri burchak qarshisidagi c tomon 4 dan uzun, 3 + 4 dan qisqa.',
    },
    {
      id: 'squares',
      kind: 'explore',
      prompt: 'Qaysi ikki yuzani qo‘shsak, uchinchi yuza chiqadi?',
      hint: 'a va b tomonlardagi kvadratlarning ichidagi sonlarni qo‘shing. Natijani pushti kvadrat bilan solishtiring.',
    },
    {
      id: 'move',
      kind: 'explore',
      label: 'Kuzatish',
      prompt: 'Uchburchaklarni ko‘chirsak, bo‘sh yuza o‘zgaradimi?',
      hint: 'Faqat boshidagi va oxiridagi joylashuvlarni solishtiring. Katta kvadrat ichida nechta teng uchburchak bor?',
    },
    {
      id: 'reason',
      kind: 'explain',
      prompt: 'Nega qolgan yuzalar teng?',
      hint: 'Katta kvadratning yuzidan to‘rtta bir xil uchburchakning yuzini ayiring.',
    },
    {
      id: 'ladder',
      kind: 'practice',
      prompt: 'Narvon uzunligi qancha?',
      hint: 'Ikki katetning kvadratlarini qo‘shing. Uzunlikni topish uchun yig‘indidan kvadrat ildiz chiqaring.',
    },
  ],
}
