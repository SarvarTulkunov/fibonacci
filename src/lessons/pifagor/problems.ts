import type { Problem } from '../../course/types'
export const problems: Problem[] = [
  {
    skill: 'Gipotenuza',
    prompt: 'Qaysi tomonning kvadrati qolgan ikkitasining kvadratlari yig‘indisiga teng?',
    given: 'Chizmadagi kichik oq kvadrat 90° li burchakni bildiradi.',
    diagram: {
      kind: 'triangle',
      a: 4,
      b: 3,
    },
    options: ['a tomoni', 'b tomoni', 'c tomoni'],
    answer: 'c tomoni',
    hint: 'Avval kichik kvadrat bilan belgilangan 90° li burchakni toping.',
    steps: [
      {
        why: 'Gorizontal katetning uzunligi 4 birlik. Uning kvadratini topamiz.',
        math: 'a² = 4² = 16',
      },
      {
        why: 'Tik katet 3 birlik. Uning kvadratini ham hisoblaymiz.',
        math: 'b² = 3² = 9',
      },
      {
        why: 'To‘g‘ri burchak qarshisida c yotadi. Ikkala kvadratning yig‘indisi aynan c² ga teng.',
        math: '16 + 9 = 25 = 5² = c²',
      },
    ],
  },
  {
    skill: 'Uzunlik va yuza',
    prompt: 'Gipotenuzaning uzunligi qancha?',
    given: 'To‘g‘ri burchakli uchburchakning katetlari 15 va 8 birlik. Qiya tomon uzunligini toping.',
    diagram: {
      kind: 'triangle',
      a: 15,
      b: 8,
      hide: 'c',
    },
    answer: 17,
    unit: 'birlik',
    hint: 'Ikki kvadrat yuzini qo‘shing. Uzunlik uchun kvadrat ildiz oling.',
    mistakes: {
      '23': '8 + 15 ikki katet bo‘ylab yo‘l. Gipotenuza qisqaroq.',
      '289': 'Bu c². Qaysi musbat sonning kvadrati 289 ga teng?',
    },
    steps: [
      {
        why: 'Gorizontal katetni o‘ziga ko‘paytiramiz.',
        math: 'a² = 15 × 15 = 225',
      },
      {
        why: 'Tik katet kvadratini ham qo‘shsak, qiya tomonning kvadrati chiqadi.',
        math: 'c² = 225 + 8² = 225 + 64 = 289',
      },
      {
        why: '289 uzunlikning kvadrati. Uzunlikni topish uchun ildiz olamiz.',
        math: 'c = √289 = 17 birlik',
      },
    ],
  },
  {
    skill: 'Noma’lum katet',
    prompt: 'Narvon devorda qanday balandlikka yetadi?',
    given:
      'Uzunligi 10 m bo‘lgan narvon tik devorga suyangan. Narvonning pastki uchi devordan 6 m uzoqda.',
    diagram: {
      kind: 'triangle',
      scene: 'ladder',
      a: 6,
      b: 8,
      hide: 'b',
      unit: ' m',
    },
    answer: 8,
    unit: 'm',
    hint: 'Narvon gipotenuza. Uning kvadratidan 6² ni ayiring.',
    mistakes: {
      '4': 'Uzunliklarni ayirish o‘rniga avval har birini kvadratga oshiring.',
      '64': '64 kvadrat metr. Balandlik uchun uning kvadrat ildizini oling.',
    },
    steps: [
      {
        why: 'Narvon devor bilan yer orasidagi to‘g‘ri burchak qarshisida. Demak, 10 m gipotenuza.',
        math: 'c² = 10² = 100',
      },
      {
        why: 'Yer bo‘ylab 6 m masofa bir katet. Ikkinchi katet uchun uning kvadratini ayiramiz.',
        math: 'b² = 100 − 6² = 64',
      },
      {
        why: 'Devordagi tik kesma uzunligi musbat kvadrat ildizga teng.',
        math: 'b = √64 = 8 m',
      },
    ],
  },
  {
    skill: 'Ekran diagonali',
    prompt: 'Ekran diagonali necha santimetr?',
    given: 'Ekranning eni 24 sm, bo‘yi 18 sm. Diagonal qarama-qarshi burchaklarni tutashtiradi.',
    diagram: {
      kind: 'triangle',
      a: 24,
      b: 18,
      scene: 'screen',
      hide: 'c',
      unit: ' sm',
    },
    answer: 30,
    unit: 'sm',
    hint: 'Diagonal ekranni ikkita bir xil to‘g‘ri burchakli uchburchakka ajratadi.',
    mistakes: {
      '432': '24 × 18 ekran yuzini beradi. Diagonal bir kesmaning uzunligi.',
    },
    steps: [
      {
        why: 'Ekranning pastki cheti birinchi katet.',
        math: '24² = 576',
      },
      {
        why: 'Chap cheti ikkinchi katet. Ikki katet kvadratini qo‘shamiz.',
        math: 'c² = 576 + 18² = 576 + 324 = 900',
      },
      {
        why: 'Qiya chiziqning uzunligini topish uchun ildiz olamiz.',
        math: 'c = √900 = 30 sm',
      },
    ],
  },
  {
    skill: 'Irratsional uzunlik',
    prompt: 'Kvadrat diagonalining aniq uzunligi qancha?',
    given: 'Kvadrat tomoni 5 sm. Yaxlitlanmagan javobni tanlang.',
    diagram: {
      kind: 'triangle',
      a: 5,
      b: 5,
      scene: 'square',
      hide: 'c',
      unit: ' sm',
    },
    options: ['10 sm', '5√2 sm', '25 sm', '7,07 sm'],
    answer: '5√2 sm',
    hint: 'c² = 2 · 5². Ildiz ostidan to‘liq kvadratni chiqaring.',
    mistakes: {
      '7,07 sm': 'Bu yaxshi yaqinlashuv. Savolda aniq qiymat so‘ralgan.',
    },
    steps: [
      {
        why: 'Pastki tomon 5 sm. Uning kvadrati 25.',
        math: '5² = 25',
      },
      {
        why: 'Yon tomon ham 5 sm. Diagonal uchun ikkita bir xil sonni qo‘shamiz.',
        math: 'c² = 25 + 25 = 50',
      },
      {
        why: '50 ni 25 × 2 deb yozamiz. 25 ning ildizi 5, qolgan 2 ildiz ostida qoladi.',
        math: 'c = √(25 · 2) = 5√2 sm',
      },
    ],
  },
  {
    skill: 'Uyning balandligi',
    prompt: 'Tomning cho‘qqisi yerdan necha metr baland?',
    given:
      'Yerdan tomning pastki chetigacha 6 m. Tomning asosi 24 m, ikkala qiya tomoni ham 13 m. Cho‘qqi asosning o‘rtasi ustida joylashgan.',
    diagram: {
      kind: 'triangle',
      scene: 'roof',
      wallHeight: 6,
      a: 12,
      b: 5,
      hide: 'b',
      unit: ' m',
    },
    answer: 11,
    unit: 'm',
    hint: 'Asosni teng ikkiga bo‘ling. Avval tomning o‘z balandligini toping, so‘ng unga devor balandligini qo‘shing.',
    mistakes: {
      '5': '5 m — tomning asosidan cho‘qqigacha bo‘lgan masofa. Yerdan tomning asosigacha yana 6 m bor.',
      '25': '25 — tom balandligining kvadrati. Ildiz oling va devor balandligini qo‘shing.',
    },
    steps: [
      {
        why: 'Tom simmetrik. Tik chiziq 24 m asosni teng ikkiga bo‘ladi.',
        math: '24 ÷ 2 = 12 m',
      },
      {
        why: 'Tomning o‘ng yarmida gipotenuza 13 m, gorizontal katet 12 m. Tik katet tomning o‘z balandligini beradi.',
        math: 'h = √(13² − 12²) = √25 = 5 m',
      },
      {
        why: 'Yerdan tomning asosigacha 6 m, undan cho‘qqigacha yana 5 m. Ikkala balandlikni qo‘shamiz.',
        math: 'H = 6 + 5 = 11 m',
      },
    ],
  },
]
