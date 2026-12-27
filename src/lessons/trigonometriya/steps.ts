import { type Config } from '../../lesson/types'
export type Angle = { theta: number }
export const config: Config<Angle> = {
  initial: { theta: 30 },
  valid: (p) => Number.isFinite(p.theta) && p.theta >= 0 && p.theta <= 360,
  steps: [
    {
      id: 'unit',
      kind: 'predict',
      prompt: 'Nuqta aylananing eng yuqorisiga chiqsa, balandligi qancha bo‘ladi?',
      hint: 'Markazdan yuqoriga bir radius yursangiz, y qancha ortadi?',
    },
    {
      id: 'drag',
      kind: 'explore',
      prompt: 'Nuqtaning balandligi qanday o‘zgaradi?',
      hint: 'Nuqtani suring yoki burchakni tanlang. 30° da balandlik radiusning yarmiga teng.',
    },
    {
      id: 'plot',
      kind: 'explore',
      label: 'Kuzatish',
      prompt: 'Aylana qanday qilib to‘lqinga aylanadi?',
      hint: 'Grafikda gorizontal o‘q burchakni bildiradi. Bir xil burchakda ikkala sariq nuqtaning balandligi teng.',
    },
    {
      id: 'negative',
      kind: 'explore',
      prompt: 'Qaysi oraliqda sinus manfiy?',
      hint: 'Nuqta gorizontal o‘qdan pastda bo‘lganda y manfiy. O‘qning o‘zida y = 0.',
    },
    {
      id: 'signs',
      kind: 'practice',
      prompt: 'Sinus va kosinus ishoralari qanday?',
      hint: 'Avval y ning, keyin x ning ishorasini toping. Chapda x manfiy, pastda y manfiy.',
    },
  ],
}
