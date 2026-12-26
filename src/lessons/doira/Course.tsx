import { Fence, TripleRadius, Chord, HalveDiameter } from './Checks'
import { Guide, colors } from '../../course/Guide'
import { useState } from 'react'
import { coursePage } from '../../course/CoursePage'
import { Figure, Switch } from '../../course/Figure'
import { fmt } from '../../lesson/types'
import { Slider, SvgStage, TimelineControls, useMotion } from '../../visual/Controls'
import { Pieces } from './Scene'
import { RadiusControl } from './RadiusControl'
import { measure } from './geometry'
import { counts } from './steps'
import { problems } from './problems'
function Pool({ rim, r, diameter = false }: { rim: boolean; r: number; diameter?: boolean }) {
  const R = r * 22
  return (
    <SvgStage
      title="Dumaloq hovuz"
      desc={
        'Radius ' + measure(r, 4, '') + ' metr. ' + (rim ? 'Cheti' : 'Ichki yuzasi') + ' ajratilgan.'
      }
    >
      <defs>
        <radialGradient id="water">
          <stop stopColor="#2785bb" />
          <stop offset="1" stopColor="#154f86" />
        </radialGradient>
        <pattern id="ripples" width="50" height="31" patternUnits="userSpaceOnUse">
          <path d="M0 10Q12 1 25 10T50 10" fill="none" stroke="#92fff5" strokeWidth="2" opacity=".27" />
        </pattern>
      </defs>
      <g transform="translate(240 190)">
        <circle
          r={R + 11}
          stroke="#879fc2"
          strokeWidth="17"
          fill="none"
          strokeDasharray="3 1"
          pathLength="160"
        />
        <circle r={R} fill="url(#water)" />
        <circle r={R} fill="url(#ripples)" />
        <circle
          r={R}
          stroke={rim ? '#ffcd57' : '#57ecce'}
          strokeWidth={rim ? 7 : 2}
          fill="#32f3cf"
          fillOpacity={rim ? 0 : 0.26}
        />
        <path
          d={'M' + (diameter ? -R : 0) + ' 0H' + R}
          stroke="white"
          strokeWidth="3"
          strokeDasharray={diameter ? '6 5' : undefined}
        />
        <circle r="5" fill="#fff" />
        <text
          x={diameter ? 0 : R / 2}
          y={diameter ? -R - 31 : -18}
          stroke="#114065"
          strokeWidth="4"
          paintOrder="stroke"
        >
          {diameter ? 'd ' + measure(2 * r) : 'r ' + measure(r)} m
        </text>
        <text y={R + 45} fill={rim ? '#ffcd57' : '#57ecce'}>
          {rim ? 'C ' + measure(2 * r) + 'π m' : 'S ' + measure(r * r, 6) + 'π m²'}
        </text>
      </g>
    </SvgStage>
  )
}
// A wheel travelling without slip covers rθ. One full turn spans π diameters.
function Roll({ r, t }: { r: number; t: number }) {
  const R = 55,
    d = R * 2,
    L = Math.PI * d,
    travel = L * t,
    cx = 67 + travel
  return (
    <SvgStage
      title="Bir to‘liq aylanish"
      desc={
        'Diametr ' +
        measure(2 * r, 4, '') +
        ' m. Bosib o‘tilgan yo‘l ' +
        fmt(2 * Math.PI * r * t) +
        ' m.'
      }
    >
      <path d={'M67 232h' + L} stroke="#7e8ca9" strokeWidth="2" />
      <g transform={'translate(' + cx + ' 177) rotate(' + 360 * t + ')'}>
        <circle r={R} fill="#114143" stroke="#52e8ce" strokeWidth="4" />
        <path d={'M-' + R + ' 0H' + R + 'M0 -' + R + 'V' + R} stroke="#9fe7d9" strokeWidth="2" />
        <path d={'M0 0V' + R} stroke="#ffd361" strokeWidth="5" />
        <circle r={5} fill="white" />
        <circle cy={R} r="7" fill="#ffd361" />
      </g>
      <path d={'M67 232h' + travel} stroke="#ffd361" strokeWidth="5" />
      {[0, 1, 2].map((j) => (
        <g key={j} transform={'translate(' + (67 + j * d) + ' 248)'}>
          <path
            d={'M0 0v12M0 6h' + d + 'M' + d + ' 0v12'}
            stroke="#48e7ce"
            strokeWidth="2"
            fill="none"
          />
          <text x={R} y="39" fill="#48e7ce" fontSize="18">
            {measure(2 * r, 2, '')} m
          </text>
        </g>
      ))}
      <text x="240" y="52" fill="#ffd361">
        Yo‘l ≈ {fmt(2 * Math.PI * r * t)} m
      </text>
      <text x="240" y="341">
        {t === 1 ? 'C ÷ d = π ≈ 3,14159' : 'Diametr ' + measure(2 * r) + ' m'}
      </text>
    </SvgStage>
  )
}
function Visual({ chapter }: { chapter: number }) {
  const [step, set] = useState(0),
    [r, radius] = useState(3),
    [i, select] = useState(2)
  const m = useMotion(),
    n = counts[i]
  switch (chapter) {
    case 0:
      return (
        <Figure
          controls={<Switch labels={['Hovuz cheti', 'Hovuz tubi']} index={step} set={set} />}
          note={
            step
              ? 'Kafel uchun butun ichki yuzani o‘lchaymiz. 16π ≈ 50,27 m².'
              : 'Chekka tasma uzunligi 8π ≈ 25,13 m. Hovuz tubini tanlab ko‘ring.'
          }
        >
          <Pool rim={!step} r={4} />
        </Figure>
      )
    case 1:
      return (
        <Figure
          controls={
            <>
              <Switch
                labels={['Radiusni tanlang', 'π ni o‘lchang']}
                index={step}
                set={(v) => {
                  m.seek(0)
                  set(v)
                }}
              />
              {step ? (
                <TimelineControls motion={m} label="Dumalating" />
              ) : (
                <RadiusControl value={r} set={radius} unit="m" />
              )}
            </>
          }
          note={
            step
              ? 'G‘ildirak sirpanmay bir marta aylanganda uchta diametrdan sal ko‘proq yo‘l bosadi.'
              : 'Diametr ' +
                measure(2 * r, 4, '') +
                ' m. Aylana uzunligi ≈ ' +
                fmt(2 * Math.PI * r) +
                ' m, doira yuzi ≈ ' +
                fmt(Math.PI * r * r) +
                ' m².'
          }
        >
          {step ? <Roll r={r} t={m.t} /> : <Pool rim={false} r={r} diameter />}
        </Figure>
      )
    case 2:
      return (
        <Figure
          controls={
            <>
              <TimelineControls motion={m} label="Bo‘laklarni tering" />
              <Slider
                label="Sektorlar"
                max={5}
                value={i}
                set={(v) => {
                  m.pause()
                  select(v)
                }}
                display={String(n)}
              />
            </>
          }
          note={
            'Radius 3. Yuqori vatarlar jami ≈ ' +
            fmt(3 * n * Math.sin(Math.PI / n), 4) +
            '. Yoylar jami 3π ≈ 9,4248.'
          }
        >
          <Pieces r={3} n={n} t={m.t} limit />
        </Figure>
      )
    default:
      return (
        <Figure>
          <SvgStage
            title="Dumaloq maydon"
            desc="Aylana uzunligi 10π m. Diametr 10 m, radius 5 m va bo‘yalgan yuza 25π m²."
          >
            <defs>
              <pattern
                id="areaHatch"
                width="9"
                height="9"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(35)"
              >
                <path d="M0 0V9" stroke="#6bffe0" opacity=".23" strokeWidth="2" />
              </pattern>
            </defs>
            <g data-step="3">
              <circle cx="240" cy="181" r="122" fill="#2fc5a3" fillOpacity=".18" />
              <circle cx="240" cy="181" r="122" fill="url(#areaHatch)" />
            </g>
            <Guide n={1} x={162} y={27}>
              <circle
                data-draw=""
                pathLength="1"
                cx="240"
                cy="181"
                r="122"
                fill="none"
                stroke="#ffd271"
                strokeWidth="5"
                transform="rotate(-90 240 181)"
              />
              <text x="240" y="34" fill="#ffd271" fontSize="22">
                C = 10π m
              </text>
              <path
                d="M118 181H240M118 184V334M362 184V334"
                stroke="#9cbbd0"
                strokeDasharray="5 6"
                fill="none"
                strokeWidth="1.6"
              />
              <path d="M118 323v13m0 -6h244m0 -7v13" stroke="#d3e2ef" fill="none" strokeWidth="2" />
              <text x="240" y="361" fontSize="22">
                d = 10 m
              </text>
            </Guide>
            <Guide n={2} x={244} y={156}>
              <path data-draw="" pathLength="1" d="M240 181H362" stroke={colors[2]} strokeWidth="5" />
              <circle cx="240" cy="181" r="5" fill="white" />
              <text x="294" y="164" fontSize="21" fill={colors[2]}>
                r = 5 m
              </text>
            </Guide>
            <Guide n={3} x={159} y={234}>
              <text x="240" y="242" fontSize="26" fill={colors[3]}>
                S = 25π m²
              </text>
            </Guide>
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
      title: 'Hovuz uchun qancha kafel kerak?',
      intro:
        'Radiusi 4 metr bo‘lgan dumaloq hovuz quryapsiz. Chetiga bir qator tasma, tekis tubiga esa kafel yotqiziladi. Ikkala xarid uchun nimani o‘lchaysiz?',
      body: 'Hovuz chegarasi aylana deyiladi. Chegara bo‘ylab bir marta yurib chiqsangiz, aylana uzunligini o‘lchaysiz. Chegara ichidagi butun joy esa doira. Uni qoplash uchun nechta birlik kvadrat kerakligini yuza ko‘rsatadi.',
      tex: 'C=2\\pi r \\qquad S=\\pi r^2',
      insight:
        'Hovuz chetiga 2 · π · 4 = 8π metr tasma kerak. Tubiga esa π · 4² = 16π kvadrat metr kafel ketadi. Chizmada chet va tubni navbat bilan tanlab, qaysi qism o‘lchanishini solishtiring.',
      check: {
        question: 'Dumaloq gulzorni panjara bilan o‘ramoqchisiz. Nimani topasiz?',
        options: ['Yuzani', 'Uzunlikni'],
        correct: 1,
        Visual: Fence,
        explain:
          'Panjara gulzorning faqat chetidan o‘tadi. Sariq chiziqning uzunligi qancha panjara kerakligini ko‘rsatadi.',
        math: 'C=2\\pi r',
        alt: 'Panjara gulzor chegarasi bo‘ylab bir marta aylanadi. Panjara uchun aylana uzunligi kerak.',
        mistakes: { Yuzani: 'Yuza gulzor ichida qancha joy borligini bildiradi.' },
      },
    },
    {
      name: 'Radius',
      title: 'π nimani o‘lchaydi?',
      intro:
        'Markazdan aylananing istalgan nuqtasigacha masofa radius r. Markaz orqali bir chetdan ikkinchisiga o‘tsak, ikki radius yo‘l bosamiz. Bu diametr, ya’ni d = 2r.',
      body: 'Aylana atrofiga ip o‘rab, keyin uni tekis yotqizganingizni tasavvur qiling. Ipga uchta diametr to‘liq sig‘adi va biroz joy ortadi. Har qanday aylanada uzunlikning diametrga nisbati bir xil son, π ≈ 3,14159.',
      tex: '\\frac C d=\\pi \\quad\\Rightarrow\\quad C=2\\pi r',
      insight:
        '“π ni o‘lchang” tugmasi bilan g‘ildirakni dumalatib ko‘ring. Radiusni 3 dan 6 ga oshiring. Chegara ikki baravar uzayadi. Ichki joy esa ikki yo‘nalishda kengaygani uchun yuza to‘rt baravar ortadi. Bu r² ni tushuntiradi. Endi koeffitsiyent nega aynan π ekanini ko‘ramiz.',
      check: {
        question: 'Radius 3 marta ortsa, doira yuzi necha marta ortadi?',
        options: ['3', '6', '9'],
        correct: 2,
        Visual: TripleRadius,
        explain:
          'Yuza formulasida radius o‘ziga ko‘paytiriladi. Radiusni uch baravar qilsak, yuza 3 × 3 marta ortadi. Katta doiraning har bir bo‘lagi kichik doira bilan teng yuzaga ega.',
        math: '\\pi(3r)^2=9\\pi r^2=9S',
        alt: 'Radiusi 3r bo‘lgan doira 9 ta teng sektorga bo‘lingan. Har bir sektorning yuzi radiusi r bo‘lgan kichik doira yuziga teng.',
        mistakes: {
          '3': '3 marta ortgan kattalik — radius.',
          '6': 'Bu yerda 3 bilan 3 ni ko‘paytiramiz.',
        },
      },
    },
    {
      name: 'Isbot',
      title: 'Yoylardan to‘g‘ri to‘rtburchakka',
      intro:
        'Doirani teng bo‘laklarga kesamiz. Har bir bo‘lak sektor deyiladi. Uning ikki yon tomoni radius, tashqi egri cheti esa yoy. Sektorlarni navbatma-navbat tepaga va pastga qaratib tering.',
      body: 'Yuqori chetda aylananing yarmi qoladi. Uning yoylari jami 2πr ÷ 2 = πr. Har bir yoy uchlarini to‘g‘ri chiziq bilan ulasak, vatar hosil bo‘ladi. Vatar yoydan qisqaroq. Shuning uchun qatorning tekis asosi hozircha πr dan qisqa.',
      tex: 'S=\\underbrace{\\pi r}_{\\text{asos}}\\cdot\\underbrace{r}_{\\text{balandlik}}=\\pi r^2',
      insight:
        'Sektorlar soni oshganda yoylar yassilanadi. Vatarlar yig‘indisi πr ga, balandlik r ga yaqinlashadi. Chegarada to‘g‘ri to‘rtburchak yuzini olamiz. Kesish va qayta terish umumiy yuzani o‘zgartirmadi.',
      check: {
        question:
          'Aylana 128 ta teng yoyga bo‘lindi. Bir yoyning uchlarini tutashtirgan vatar shu yoydan qisqami yoki uzunmi?',
        options: ['Qisqaroq', 'Teng', 'Uzunroq'],
        correct: 0,
        Visual: Chord,
        explain:
          'A va B ni tutashtirgan to‘g‘ri kesma vatar deyiladi. Yoy esa egri yo‘ldan boradi. Yoy juda kichik bo‘lsa ham, vatar qisqaroq.',
        math: '\\text{Vatar}<\\text{yoy}',
        alt: '128 bo‘lakdan bittasi ajratilgan. O‘ngda farqni ko‘rsatish uchun yoyning egriligi bo‘rttirilgan. Vatar yoydan qisqa.',
        mistakes: { Teng: 'Ko‘zga teng ko‘rinsa ham, kichik farq bor.' },
      },
    },
    {
      name: 'Misol',
      title: 'Uzunlikdan yuzani qanday topamiz?',
      intro:
        'Dumaloq maydon atrofidagi chiziqning uzunligi 10π metr. Maydonni to‘liq bo‘yash uchun necha kvadrat metr joyni qoplash kerak?',
      solution: [
        {
          why: 'Aylana uzunligi diametrdan π marta katta. Diametrni topish uchun uzunlikni π ga bo‘lamiz.',
          tex: 'd=\\frac{10\\pi}{\\pi}=10\\;\\text{m}',
        },
        {
          why: 'Markaz diametrni teng ikkiga bo‘ladi. Uning yarmi radiusga teng.',
          tex: 'r=10\\div 2=5\\;\\text{m}',
        },
        {
          why: 'Radiusni kvadratga oshirib, π ga ko‘paytiramiz. Taxminan 78,54 m² joyni bo‘yash kerak.',
          tex: '\\color{#07715d}{S=\\pi\\cdot 5^2=25\\pi\\;\\text{m}^2}',
        },
      ],
      check: {
        question: 'Aylana uzunligi 12π m bo‘lsa, radius qancha?',
        options: ['3 m', '6 m', '12 m'],
        correct: 1,
        Visual: HalveDiameter,
        explain:
          'Aylana uzunligini π ga bo‘lsak, diametr 12 m chiqadi. Markaz uni ikkita teng radiusga bo‘ladi.',
        math: 'r=\\frac{12\\pi}{2\\pi}=6\\,\\text{m}',
        alt: '12π m uzunlikdagi aylananing diametri 12 m. Diametr ikkita 6 metrli radiusdan iborat.',
        mistakes: {
          '12 m': '12 m butun diametrga teng.',
          '3 m': 'Diametrni bir marta ikkiga bo‘lish kifoya.',
        },
      },
    },
  ],
})
