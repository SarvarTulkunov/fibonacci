import { AngleTest, SquareSide, ScaleSquare, MissingLeg } from './Checks'
import { Guide, colors } from '../../course/Guide'
import styles from './Park.module.css'
import { useState } from 'react'
import { coursePage } from '../../course/CoursePage'
import { Figure, Switch } from '../../course/Figure'
import { Slider, SvgStage, TimelineControls, useMotion } from '../../visual/Controls'
import { Squares, Proof, Length } from './Scene'
import { problems } from './problems'
function Park({ direct }: { direct: boolean }) {
  return (
    <SvgStage
      title="Bog‘dagi ikki yo‘l"
      desc="To‘g‘ri to‘rtburchak shaklidagi bog‘ning eni 8 m, bo‘yi 6 m. Diagonal ikki qarama-qarshi burchakni tutashtiradi."
    >
      <defs>
        <linearGradient id="lawn" x2="1" y2="1">
          <stop stopColor="#20585b" />
          <stop offset="1" stopColor="#113939" />
        </linearGradient>
        <pattern id="grass" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 32L32 0" stroke="#88ffb6" opacity=".045" strokeWidth="17" />
        </pattern>
      </defs>
      <rect
        x="80"
        y="62"
        width="320"
        height="240"
        rx="5"
        fill="url(#lawn)"
        stroke="#497b85"
        strokeWidth="10"
      />
      <rect x="80" y="62" width="320" height="240" fill="url(#grass)" />
      {[
        [125, 108, 19],
        [180, 116, 14],
        [143, 168, 12],
        [265, 259, 13],
        [351, 216, 17],
        [330, 260, 11],
        [241, 94, 10],
      ].map(([x, y, r]) => (
        <g key={x} transform={'translate(' + x + ' ' + y + ')'}>
          <circle cy="6" r={r + 3} fill="#071f34" opacity=".48" />
          <circle r={r} fill="#248770" stroke="#54cfa1" strokeWidth="1.6" />
          <circle cx={-r * 0.25} cy={-r * 0.3} r={r * 0.62} fill="#59cb90" />
        </g>
      ))}
      <g fill="none" strokeLinecap="round" strokeWidth="6" opacity={direct ? 0.48 : 1}>
        <path d="M80 302H400" stroke="#54ceff" />
        <path d="M400 302V62" stroke="#ffd361" />
      </g>
      <path d="M80 302L400 62" stroke="#ff80ae" strokeWidth="4" strokeDasharray="9 10" opacity=".55" />
      <path
        key={String(direct)}
        className={styles.route}
        d={direct ? 'M80 302L400 62' : 'M80 302H400V62'}
        fill="none"
        pathLength="1"
        stroke={direct ? '#ff88ac' : '#f3fcff'}
        strokeWidth={direct ? 7 : 2}
      />
      <path d="M380 302V282H400" fill="none" stroke="white" strokeWidth="2" />
      <g fill="#121c33" stroke="white" strokeWidth="4">
        <circle cx="80" cy="302" r="9" />
        <circle cx="400" cy="62" r="9" />
      </g>
      <text x="54" y="315">
        A
      </text>
      <text x="424" y="55">
        B
      </text>
      <text x="240" y="339" fill="#54ceff">
        8 m
      </text>
      <text x="435" y="190" fill="#ffd361">
        6 m
      </text>
      <text transform="translate(240 182) rotate(-36.87)" y="-15" fill="#ffb5ce">
        {direct ? '10 m' : '?'}
      </text>
    </SvgStage>
  )
}
function Visual({ chapter }: { chapter: number }) {
  const [step, set] = useState(0),
    [a, leg] = useState(3)
  const m = useMotion()
  switch (chapter) {
    case 0:
      return (
        <Figure
          controls={<Switch labels={['Chekka yo‘l', 'Qisqa yo‘l']} index={step} set={set} />}
          note={
            step
              ? 'Diagonal 10 m. To‘g‘ri yursangiz, 4 m yo‘l tejaysiz.'
              : '8 + 6 = 14 m. Endi qisqa yo‘lni tanlang.'
          }
        >
          <Park direct={!!step} />
        </Figure>
      )
    case 1:
      return (
        <Figure
          controls={<Slider label="Katet a" min={2} max={8} value={a} set={leg} />}
          note={
            <>
              Pushti kvadrat yuzi {a * a} + 16 = {a * a + 16}. Gipotenuza uzunligi{' '}
              <Length a={a} b={4} />.
            </>
          }
        >
          <Squares a={a} b={4} />
        </Figure>
      )
    case 2:
      return (
        <Figure
          controls={<TimelineControls motion={m} label="Qayta joylang" />}
          note={
            m.t === 1
              ? 'Bo‘sh joy ikkita kvadratga ajraldi. 9 + 16 = 25.'
              : m.t === 0
                ? 'Ichki kvadratning yuzi 25. Moviy uchburchaklarni ko‘chiring.'
                : 'Bo‘sh yuzani faqat boshida va oxirida solishtiring.'
          }
        >
          <Proof a={3} b={4} t={m.t ** 2 * (3 - 2 * m.t)} reason />
        </Figure>
      )
    default:
      return (
        <Figure>
          <SvgStage
            title="Ustun, sim va qoziq"
            desc="Tik ustun 12 m, sim 13 m. Ustun bilan qoziq orasidagi masofa 5 m. Har bir belgi bir metr."
          >
            <defs>
              <linearGradient id="poleShade" x2="0" y2="1">
                <stop stopColor="#92cafe" stopOpacity=".04" />
                <stop offset="1" stopColor="#92cafe" stopOpacity=".22" />
              </linearGradient>
            </defs>
            <g strokeLinejoin="round" fill="none">
              <path d="M22 308 H458" stroke="#7999af" strokeWidth="2" />
              {Array.from({ length: 35 }, (_, i) => (
                <path key={i} d={'M' + (32 + 12 * i) + ' 311l-7 8'} stroke="#7999af" opacity=".55" />
              ))}
              <path d="M190 44V308H300Z" fill="url(#poleShade)" />
              <g data-step="2">
                <path d="M190 44V308" stroke={colors[2]} strokeWidth="9" strokeLinecap="round" />
                <path d="M188 47V302" stroke="#b3e8ff" strokeWidth="2" />
                <path d="M190 288H210V308" stroke="#fff" strokeWidth="2.5" />
                <path d="M160 44h-12m6 0v264m-6 0h12" stroke={colors[2]} strokeWidth="1.8" />
                {Array.from({ length: 11 }, (_, i) => (
                  <path
                    key={i}
                    d={'M154 ' + (66 + 22 * i) + 'h6'}
                    stroke={colors[2]}
                    strokeWidth="1.6"
                  />
                ))}
              </g>
              <path d="M300 298V322M293 298H307" stroke="#bbc9d7" strokeWidth="6" />
              <path
                data-draw=""
                pathLength="1"
                data-step="1"
                d="M190 44L300 308"
                stroke={colors[1]}
                strokeWidth="4.5"
              />
              <g data-step="3">
                <path data-draw="" pathLength="1" d="M190 308H300" stroke={colors[3]} strokeWidth="6" />
                {Array.from({ length: 6 }, (_, i) => (
                  <path key={i} d={'M' + (190 + i * 22) + ' 303v10'} stroke="#96e6ff" strokeWidth="2" />
                ))}
              </g>
            </g>
            <circle cx="190" cy="44" r="6" fill="#ffda83" stroke="#102333" strokeWidth="2" />
            <circle cx="300" cy="308" r="5" fill="#fff" />
            <g fontSize="22">
              <Guide n={2} x={94} y={141}>
                <text x="94" y="182" fill={colors[2]}>
                  b = 12 m
                </text>
              </Guide>
              <Guide n={1} x={319} y={123}>
                <text x="319" y="164" fill={colors[1]}>
                  c = 13 m
                </text>
                <path d="M270 171H244" stroke={colors[1]} strokeWidth="1.5" />
              </Guide>
              <Guide n={3} x={178} y={346}>
                <text x="245" y="354" fontSize="26" fill={colors[3]}>
                  a = 5 m
                </text>
              </Guide>
            </g>
          </SvgStage>
        </Figure>
      )
  }
}
export default coursePage({
  Visual,
  problems,
  chapters: [
    {
      name: 'Muammo',
      title: 'Bog‘ni kesib o‘tsak, qancha yo‘l tejaymiz?',
      intro:
        'Bog‘ning bir burchagidan qarama-qarshi burchagiga bormoqchisiz. Chetdan yursangiz, avval 8 metr, keyin 6 metr yurishingiz kerak.',
      body: 'Burilish burchagi 90°. Ikki yo‘lak va ularning uchlarini tutashtirgan diagonal to‘g‘ri burchakli uchburchak hosil qiladi. Tik burchakni hosil qilgan ikki tomon katet, uning qarshisidagi uzun tomon esa gipotenuza deyiladi.',
      tex: 'c=\\sqrt{8^2+6^2}=\\sqrt{100}=10',
      insight:
        'Chetdan yursak, 8 + 6 = 14 metr yo‘l bosamiz. Pifagor teoremasiga ko‘ra diagonal 10 metr. Demak, bog‘ni kesib o‘tsak, 4 metr tejaymiz. Hisobda nega uzunliklarni kvadratga oshirdik?',
      check: {
        question: 'Ikki yo‘l 60° burchak ostida tutashsa, Pifagor teoremasini qo‘llash mumkinmi?',
        options: ['Ha', 'Yo‘q'],
        correct: 1,
        Visual: AngleTest,
        explain:
          'Pifagor teoremasi uchun a va b orasidagi burchak 90° bo‘lishi kerak. Burchakni 60° gacha kichraytirsak, a va b o‘zgarmaydi, c esa qisqaradi.',
        math: 'a^2+b^2 \\ne c^2',
        alt: 'Bir xil uzunlikdagi yo‘llar avval 90°, keyin 60° burchak hosil qiladi. 60° li holatda qarshi tomon qisqaroq.',
      },
    },
    {
      name: 'Kvadratlar',
      title: 'Uzunlikdan yuzaga o‘tamiz',
      intro:
        'Tomoni 3 birlik bo‘lgan kvadratga har birida 3 tadan birlik katak bo‘lgan 3 qator sig‘adi. Shuning uchun uning yuzi 3 × 3 = 9 kvadrat birlik.',
      body: 'Endi har bir tomonni alohida kvadratning cheti deb tasavvur qiling. Katetlar a va b bo‘lsa, ularning kvadratlari a² va b² yuzalarni beradi. Gipotenuza c ga qurilgan kvadratning yuzi esa c².',
      tex: 'a^2+b^2=c^2',
      insight:
        'Slayderda a ni o‘zgartiring. Ikki kichik yuza yig‘indisi doim katta yuzaga teng. Masalan, 3² + 4² = 25. Bu 25 birlik uzunlik degani emas. Tomon √25 = 5 birlik.',
      check: {
        question: 'Kvadratning yuzi 36 kvadrat birlik. Uning tomoni necha birlik?',
        options: ['6', '18', '36'],
        correct: 0,
        Visual: SquareSide,
        explain:
          'Bir qatorda 6 ta katak bor. Shunday 6 ta qator 36 ta katakni beradi. Demak, kvadratning har bir tomoni 6 birlik.',
        math: '6\\times 6=36,\\qquad \\sqrt{36}=6',
        alt: 'Kvadrat 6 qator va 6 ustunga bo‘lingan. Jami 36 ta birlik kvadrat.',
        mistakes: {
          '18': 'Yuzani ikkiga bo‘lish tomon uzunligini bermaydi.',
          '36': '36 — barcha kataklar soni.',
        },
      },
    },
    {
      name: 'Isbot',
      title: 'Nega bu har doim ishlaydi?',
      intro:
        'To‘rtta bir xil uchburchakni katta kvadrat ichiga joylaymiz. Yuqori chetda ikkita katet yonma-yon turibdi. Moviy kesma 3 birlik, sariq kesma 4 birlik. Demak, katta kvadratning tomoni 3 + 4 = 7 birlik. O‘rtadagi kvadratning har bir tomoni esa gipotenuza, ya’ni 5 birlik.',
      body: 'Ikki o‘tkir burchak yig‘indisi 90°. Ular orasida qolgan burchak 180° − 90° = 90°. Demak, markazda kvadrat bor. Uning yuzini topish uchun katta yuzadan har biri ab/2 bo‘lgan to‘rtta uchburchakni ayiramiz.',
      tex: 'c^2=(a+b)^2-2ab=a^2+b^2',
      insight:
        'Uchburchaklarni siljitganda ularning yuzi saqlanadi. Oxirida bo‘sh joy a² va b² ga ajraladi. Algebra ham xuddi shu narsani ko‘rsatadi. Qavs ochilganda hosil bo‘lgan 2ab ayirilib ketadi.',
      check: {
        question:
          'Ikkala katet ham 2 baravar uzaysa, gipotenuzaga qurilgan kvadratning yuzi necha marta ortadi?',
        options: ['2 marta', '4 marta', '8 marta'],
        correct: 1,
        Visual: ScaleSquare,
        duration: 3,
        explain:
          'Katetlar 3 va 4 dan 6 va 8 ga uzaydi. Pushti gipotenuza ham 5 dan 10 ga uzaydi. Uni kvadratning bir tomoni deb oling. Yangi kvadratga yuzi 25 bo‘lgan to‘rtta kichik kvadrat sig‘adi.',
        math: '10^2 \\div 5^2 = 100 \\div 25 = 4',
        alt: '3, 4, 5 va 6, 8, 10 tomonli to‘g‘ri burchakli uchburchaklar. Gipotenuzalarga qurilgan kvadratlarning yuzalari 25 va 100.',
        mistakes: {
          '2 marta': '2 marta ortgan kattalik — tomon uzunligi.',
          '8 marta': 'Yuzani hisoblashda ikkita o‘lcham qatnashadi.',
        },
      },
    },
    {
      name: 'Misol',
      title: 'Gipotenuza ma’lum bo‘lsa-chi?',
      intro:
        '13 metrli sim ustunning uchidan yerdagi qoziqqacha tarang tortilgan. Ustun 12 metr baland va yerga tik. Qoziq ustun tagidan qancha uzoqda?',
      solution: [
        {
          why: 'Sim to‘g‘ri burchak qarshisida, demak u gipotenuza. Yerdagi masofani a deb belgilaymiz.',
          tex: 'a^2+12^2=13^2',
        },
        {
          why: 'Ikkala tomondan ham 12² ni ayiramiz. Shunda chap tomonda faqat a² qoladi.',
          tex: 'a^2=169-144=25',
        },
        {
          why: '5 ham, −5 ham kvadratga oshirilganda 25 chiqadi. Masofa musbat, demak javob 5 metr.',
          tex: '\\color{#07715d}{a=\\sqrt{25}=5\\;\\text{m}}',
        },
      ],
      check: {
        question: 'Katet 8, gipotenuza 10 bo‘lsa, ikkinchi katet qaysi ifoda bilan topiladi?',
        options: ['√(100 + 64)', '√(100 − 64)'],
        correct: 1,
        Visual: MissingLeg,
        explain:
          'Gipotenuzadagi kvadratning yuzi 100. Ma’lum katetdagi kvadratning yuzi 64. Qolgan 36 ni topgach, uning ildizini olamiz.',
        math: '\\sqrt{10^2-8^2}=\\sqrt{36}=6',
        alt: 'Uchburchakning tomonlariga qurilgan kvadratlar. 100 dan 64 ni ayirsak, noma’lum katetdagi kvadratning yuzi 36, tomoni 6 bo‘ladi.',
        mistakes: { '√(100 + 64)': '100 ikkala kichik kvadrat yuzining yig‘indisi.' },
      },
    },
  ],
})
