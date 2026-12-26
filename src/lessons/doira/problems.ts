import type { Problem } from '../../course/types'
export const problems: Problem[] = [
  {
    skill: 'Radius va diametr',
    prompt: 'Dumaloq stolning radiusi necha metr?',
    given: 'Stolning bir chetidan markazi orqali qarama-qarshi chetigacha 1,8 m.',
    diagram: {
      kind: 'circle',
      scene: 'table',
      radius: 0.9,
      unit: 'm',
    },
    answer: 0.9,
    unit: 'm',
    hint: 'Markaz diametrni teng ikkiga bo‘ladi.',
    mistakes: {
      '3.6': 'Diametr radiusdan ikki baravar uzun. Kichikroq kattalikni izlayapsiz.',
    },
    steps: [
      {
        why: 'Stolning ikki chetini markaz orqali tutashtirgan kesma diametrdir.',
        math: 'd = 1,8 m',
      },
      {
        why: 'Markaz diametrni ikkita teng radiusga ajratadi.',
        math: 'd = r + r = 2r',
      },
      {
        why: 'Markazdan o‘ng chetgacha bo‘lgan masofa diametrning yarmi.',
        math: 'r = 1,8 ÷ 2 = 0,9 m',
      },
    ],
  },
  {
    skill: 'Yuza formulasi',
    prompt: 'Doira yuzida π oldiga qaysi son yoziladi?',
    given:
      'Radius 6 sm. Doira yuzini S = ? · π sm² ko‘rinishida yozamiz. So‘roq belgisi o‘rnidagi sonni toping.',
    diagram: {
      kind: 'circle',
      scene: 'area',
      radius: 6,
      unit: 'sm',
    },
    answer: 36,
    unit: 'π sm²',
    hint: 'Yuzada radius ikki marta ko‘paytuvchi sifatida qatnashadi.',
    mistakes: {
      '12': '12π sm aylana uzunligi. Ichki yuza uchun 6 ni kvadratga oshiring.',
    },
    steps: [
      {
        why: 'Markazdan chegaragacha bo‘lgan kesma radius.',
        math: 'r = 6 sm',
      },
      {
        why: 'Tomoni radiusga teng kvadratning yuzini hisoblaymiz.',
        math: 'r² = 6 × 6 = 36 sm²',
      },
      {
        why: 'Doira yuzi shu kvadrat yuzidan π marta katta. Javob maydoniga 36 yoziladi.',
        math: 'S = πr² = 36π sm²',
      },
    ],
  },
  {
    skill: 'Aylana uzunligi',
    prompt: 'Gulzorni o‘rash uchun qancha to‘siq kerak?',
    given:
      'Dumaloq gulzorning diametri 14 m. To‘siq gulzorning chetini bir marta to‘liq aylanib chiqadi.',
    diagram: {
      kind: 'circle',
      scene: 'garden',
      radius: 7,
      unit: 'm',
    },
    options: ['7π m', '49π m', '14π m', '28π m'],
    answer: '14π m',
    hint: 'To‘siq faqat chegara bo‘ylab ketadi. C = πd.',
    mistakes: {
      '49π m': '7²π gulzor yuzini beradi. To‘siqning uzunligi so‘ralgan.',
    },
    steps: [
      {
        why: 'Gulzor markazidan o‘tgan kesma diametrni ko‘rsatadi.',
        math: 'd = 14 m',
      },
      {
        why: 'Markazdan bir chetgacha bo‘lgan radius uning yarmi.',
        math: 'r = 14 ÷ 2 = 7 m',
      },
      {
        why: 'To‘siq faqat aylana bo‘ylab ketadi. Shuning uchun aylana uzunligini hisoblaymiz.',
        math: 'C = 2πr = 2π × 7 = 14π m',
      },
    ],
  },
  {
    skill: 'Teskari masala',
    prompt: 'Dumaloq gilamning diametri qancha?',
    given:
      'Gilamning yuzi 81π dm². Markaz orqali bir chetdan ikkinchi chetgacha bo‘lgan masofani detsimetrda toping.',
    diagram: {
      kind: 'circle',
      scene: 'rug',
      radius: 9,
      unit: 'dm',
    },
    answer: 18,
    unit: 'dm',
    hint: 'Avval π ni qisqartiring, keyin r² dan r ni toping. Savol diametr haqida.',
    mistakes: {
      '9': '9 dm radius. Gilam bo‘ylab to‘liq masofa necha radius?',
    },
    steps: [
      {
        why: 'Gilam yuzi πr² ga teng. Yuzani π ga bo‘lsak, radiusning kvadrati qoladi.',
        math: 'r² = 81π ÷ π = 81 dm²',
      },
      {
        why: 'Markazdan bir chetgacha masofani topish uchun ildiz olamiz.',
        math: 'r = √81 = 9 dm',
      },
      {
        why: 'Gilamning eni ikkita radiusga teng.',
        math: 'd = 9 + 9 = 18 dm',
      },
    ],
  },
  {
    skill: 'Masshtab',
    prompt: 'Katta pitsaning yuzi kichik pitsaning yuzidan necha marta katta?',
    given: 'Kichik pitsaning diametri 20 sm, kattasiniki 30 sm. Ularning yuzalarini solishtiring.',
    diagram: {
      kind: 'pizzas',
      small: 20,
      large: 30,
    },
    answer: 2.25,
    unit: 'marta',
    hint: 'Diametrlar nisbati radiuslar nisbatiga teng. Yuza uchun bu nisbatni kvadratga oshiring.',
    mistakes: {
      '1.5': 'Bu diametrlarning nisbati. Yuza ikki o‘lchamga bog‘liq.',
    },
    steps: [
      {
        why: 'Kichik pitsaning radiusi 20 ÷ 2 = 10 sm. Yuzani topamiz.',
        math: 'S₁ = π × 10² = 100π sm²',
      },
      {
        why: 'Katta pitsaning radiusi 30 ÷ 2 = 15 sm.',
        math: 'S₂ = π × 15² = 225π sm²',
      },
      {
        why: 'Katta yuzani kichigiga bo‘lamiz. Ikkala yuzada ham π bor, u qisqaradi.',
        math: '225π ÷ (100π) = 2,25 marta',
      },
    ],
  },
  {
    skill: 'Maydonni qoplash',
    prompt: 'Maydonni bo‘yash uchun kamida nechta quti kerak?',
    given:
      'Dumaloq maydonning cheti bo‘ylab masofa 16π m. Har bir quti 20 m² ga yetadi. Faqat butun quti sotiladi. π ≈ 3,14 deb oling.',
    diagram: {
      kind: 'circle',
      scene: 'paint',
      radius: 8,
      unit: 'm',
    },
    answer: 11,
    unit: 'quti',
    hint: 'Avval radius, keyin yuza, so‘ng qutilar sonini hisoblang. Quti butun bo‘lishi kerak.',
    mistakes: {
      '10': '10 quti 200 m² ni qoplaydi. Maydon bundan biroz kattaroq.',
    },
    steps: [
      {
        why: 'Aylana uzunligi 2πr. Uni 2π ga bo‘lib radiusni topamiz.',
        math: 'r = 16π ÷ (2π) = 8 m',
      },
      {
        why: 'Bo‘yoq butun doirani qoplashi kerak. Radiusni kvadratga oshirib, π ga ko‘paytiramiz.',
        math: 'S ≈ 3,14 × 8² = 200,96 m²',
      },
      {
        why: 'Har bir quti 20 m² ga yetadi. 10 quti bilan 200 m² ni bo‘yaymiz. Qolgan 0,96 m² uchun yana bir quti kerak.',
        math: '10 + 1 = 11 quti',
      },
    ],
  },
]
