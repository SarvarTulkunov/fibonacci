import type { Problem } from '../../course/types'
export const problems: Problem[] = [
  {
    skill: 'Koordinatalar',
    prompt: 'Nuqtaning koordinatalari qanday?',
    given:
      'Radiusi 1 bo‘lgan aylanada o‘ng chetdan boshlang. Soat miliga teskari 90° buriling. Javobni (x, y) tartibida tanlang.',
    diagram: {
      kind: 'angle',
      scene: 'coordinates',
      angle: 90,
    },
    options: ['(1, 0)', '(0, 1)', '(0, −1)', '(−1, 0)'],
    answer: '(0, 1)',
    hint: 'O‘ng chetdan soat miliga teskari chorak aylanish qiling.',
    mistakes: {
      '(1, 0)': 'Bu boshlang‘ich nuqta. Chorak aylanishdan so‘ng nuqta tepaga chiqadi.',
    },
    steps: [
      {
        why: 'O‘ng chetdan chorak aylansangiz, eng yuqori nuqtaga kelasiz.',
        math: '360° ÷ 4 = 90°',
      },
      {
        why: 'Nuqta tik o‘q ustida. Markazdan chapga ham, o‘ngga ham siljimadingiz.',
        math: 'x = 0',
      },
      {
        why: 'Markazdan bir radius yuqoridasiz. Avval x, keyin y ni yozing.',
        math: 'y = 1  →  (0, 1)',
      },
    ],
  },
  {
    skill: 'Sinus qiymati',
    prompt: '30° ning sinusi nechaga teng?',
    given: 'Birlik aylanada sinus nuqtaning y koordinatasiga teng. Javobni o‘nli kasrda yozing.',
    diagram: {
      kind: 'angle',
      scene: 'sine',
      angle: 30,
    },
    answer: 0.5,
    hint: '30° qarshisidagi katet gipotenuzaning yarmiga teng.',
    mistakes: {
      '0.87': 'Bu kosinusga yaqin. Sinus nuqtaning balandligini bildiradi.',
    },
    steps: [
      {
        why: 'Markazdan nuqtagacha chizilgan radius uchburchakning gipotenuzasi.',
        math: 'r = 1',
      },
      {
        why: 'Uchburchakni x o‘qiga nisbatan akslantiramiz. Markazdagi burchak 60° ga teng bo‘ladi. Hosil bo‘lgan teng tomonli uchburchakning tik tomoni 1 ga teng. Uning yarmi yuqorida.',
        math: 'y = 1 ÷ 2 = 0,5',
      },
      {
        why: 'Sinus tik katetning gipotenuzaga nisbatidir.',
        math: 'sin 30° = 0,5 ÷ 1 = 0,5',
      },
    ],
  },
  {
    skill: 'Chorak va ishora',
    prompt: '240° da kosinus va sinusning ishoralari qanday?',
    given: 'Avval gorizontal koordinataning, keyin vertikal koordinataning ishorasini tanlang.',
    diagram: {
      kind: 'angle',
      scene: 'signs',
      angle: 240,
    },
    options: ['(+, +)', '(+, −)', '(−, +)', '(−, −)'],
    answer: '(−, −)',
    hint: '240° uchinchi chorakda. Nuqta markazning qaysi tomonida?',
    steps: [
      {
        why: '180° da chap chetga yetasiz. Yana 60° burilgach, uchinchi chorakdasiz.',
        math: '180° < 240° < 270°',
      },
      {
        why: 'Nuqta markazdan chapda. Kosinus gorizontal koordinataga teng.',
        math: 'cos 240° = x < 0',
      },
      {
        why: 'Nuqta markazdan pastda. Sinus ham manfiy.',
        math: 'sin 240° = y < 0  →  (−, −)',
      },
    ],
  },
  {
    skill: 'Davriylik',
    prompt: '810° burchakning sinusi nechaga teng?',
    given:
      'Grafikda bir to‘liq aylanish 360° ga teng. Avval nechta to‘liq aylanish borligini aniqlab ko‘ring.',
    diagram: {
      kind: 'wave',
      angle: 810,
    },
    answer: 1,
    hint: 'To‘liq aylanish 360°. Bir necha to‘liq aylanishni ayirib ko‘ring.',
    mistakes: {
      '0': 'Ikki aylanishdan keyin yana 90° burilasiz. Shu paytda nuqta tepada.',
    },
    steps: [
      {
        why: 'Birinchi ikki to‘lqin ikkita to‘liq aylanishga mos keladi.',
        math: '2 × 360° = 720°',
      },
      {
        why: 'Ikki aylanishdan keyin nuqta boshlang‘ich joyiga qaytadi. Qolgan burchakni topamiz.',
        math: '810° − 720° = 90°',
      },
      {
        why: 'Yana chorak aylanganda grafik cho‘qqisiga chiqamiz. Uning balandligi 1.',
        math: 'sin 810° = sin 90° = 1',
      },
    ],
  },
  {
    skill: 'Asosiy ayniyat',
    prompt: 'cos θ nechaga teng?',
    given:
      'sin θ = 0,6. Birlik aylanada θ burchakka mos nuqta ikkinchi chorakda, ya’ni yuqorida va chapda.',
    diagram: {
      kind: 'angle',
      scene: 'cosine',
      angle: 180 - (Math.asin(0.6) * 180) / Math.PI,
    },
    answer: -0.8,
    hint: 'cos²θ = 1 − sin²θ. Chap tomonda x ning ishorasini tekshiring.',
    mistakes: {
      '0.8': 'Moduli to‘g‘ri. Ikkinchi chorakda x manfiy.',
      '0.64': 'Bu kosinusning kvadrati. Ildizni va chorakni hisobga oling.',
    },
    steps: [
      {
        why: 'Tik katet 0,6 ga teng. Gipotenuza birlik aylananing radiusi.',
        math: 'y = 0,6  va  r = 1',
      },
      {
        why: 'Pifagor teoremasi orqali gorizontal katetning uzunligini topamiz.',
        math: 'x² = 1² − 0,6² = 0,64.  |x| = √0,64 = 0,8',
      },
      {
        why: 'Nuqta tik o‘qdan chapda. Uzunlik musbat, lekin x koordinata manfiy.',
        math: 'cos θ = x = −0,8',
      },
    ],
  },
  {
    skill: 'Charxpalak',
    prompt: 'Sariq kabinaning markazi yerdan necha metr balandda?',
    given:
      'Charxpalakning radiusi 12 m, markazi yerdan 18 m balandda. Kabina avval o‘ng chetda (0°) edi. U soat miliga teskari 330° aylandi.',
    diagram: {
      kind: 'wheel',
      height: 18,
      radius: 12,
      angle: 330,
    },
    answer: 12,
    unit: 'm',
    hint: 'O‘ng chetda kabina markaz bilan bir balandlikda. 330° dan keyin boshlang‘ich nuqtaga yana necha daraja qoladi?',
    mistakes: {
      '24': 'Kabina markazdan pastda. Siljish manfiy.',
      '-6': 'Bu markazga nisbatan siljish. Yerdan o‘lchash uchun markaz balandligini qo‘shing.',
    },
    steps: [
      {
        why: 'Bir to‘liq aylanish 360°. Kabina o‘ng chetga qaytishi uchun yana 30° aylanishi kerak.',
        math: '360° − 330° = 30°',
      },
      {
        why: 'Qiya kesma charxpalak radiusiga teng, ya’ni 12 m. 30° burchak qarshisidagi tik kesma uning yarmiga teng.',
        math: '12 × sin 30° = 12 × ½ = 6 m',
      },
      {
        why: 'Kabina markazdan 6 m pastda. Shuning uchun markaz balandligidan 6 m ni ayiramiz.',
        math: '18 m − 6 m = 12 m',
      },
    ],
  },
]
