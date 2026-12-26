import { Guide, colors } from '../../course/Guide'
import { Choices, Checkpoint, Task } from '../../lesson/LessonShell'
import { Practice } from '../../lesson/Practice'
import type { Model, Result } from '../../lesson/types'
import { SvgStage, Slider, Formula, RootText, useMotion, TimelineControls } from '../../visual/Controls'
import { layout } from './geometry'
import { assess } from './assessment'
import type { Legs } from './steps'
const blue = '#58caff',
  yellow = '#ffd15e',
  pink = '#ff7ea9'
function Triangle() {
  return (
    <SvgStage title="To‘g‘ri burchakli uchburchak" desc="Katetlar 3 va 4 birlik. c — gipotenuza.">
      <path d="M146 312V64L332 312Z" fill="#627eff22" />
      <g fill="none" strokeWidth="5" strokeLinecap="round">
        <path stroke={yellow} d="M146 312V64" />
        <path stroke={blue} d="M146 312H332" />
        <path stroke={pink} d="M146 64L332 312" />
        <path stroke="white" d="M146 291h21v21" strokeWidth="2.5" />
      </g>
      <text fill={yellow} x="101" y="196">
        b = 4
      </text>
      <text x="239" y="347" fill={blue}>
        a = 3
      </text>
      <text x="284" y="173" fill={pink}>
        c = ?
      </text>
      {[
        [146, 64],
        [146, 312],
        [332, 312],
      ].map(([x, y]) => (
        <circle key={x + y} cx={x} cy={y} r="5" fill="#fff" />
      ))}
    </SvgStage>
  )
}
export function Length({ a, b }: Legs) {
  const area = a * a + b * b
  const c = Math.sqrt(area)
  return <RootText>{'c = √' + area + (Number.isInteger(c) ? ' = ' + c : '')}</RootText>
}
export function Squares({ a, b }: Legs) {
  const k = Math.min(396 / (a + 2 * b), 304 / (2 * a + b)),
    x = k * a,
    y = k * b,
    c = Math.hypot(a, b)
  return (
    <SvgStage
      title="Uch tomondagi kvadratlar"
      desc={'a² = ' + a * a + ', b² = ' + b * b + ', c² = ' + (a * a + b * b)}
    >
      <g transform={'translate(' + (240 - x / 2) + ' ' + (190 + y / 2) + ')'}>
        <g strokeWidth="2.6" fillOpacity=".23" strokeLinejoin="round">
          <rect width={x} height={x} fill={blue} stroke={blue} />
          <rect x={-y} y={-y} width={y} height={y} fill={yellow} stroke={yellow} />
          <polygon
            points={[
              [0, -y],
              [y, -x - y],
              [x + y, -x],
              [x, 0],
            ].join(' ')}
            fill={pink}
            stroke={pink}
          />
          <path d={'M0 0V' + -y + 'L' + x + ' 0Z'} fill="white" fillOpacity=".06" />
          <path d="M0 -10H10V0" fill="none" stroke="white" strokeWidth="1.7" />
        </g>
        <g dominantBaseline="central" fontWeight="800" fontSize="24">
          <text fill={blue} x={x / 2} y={x / 2}>
            {a * a}
          </text>
          <text fill={yellow} x={-y / 2} y={-y / 2}>
            {b * b}
          </text>
          <text fill={pink} x={(x + y) / 2} y={-(x + y) / 2}>
            {a * a + b * b}
          </text>
        </g>
        <text fill={blue} x={x / 2} y={x + 23}>
          a = {a}
        </text>
        <text fill={yellow} x={-y / 2} y={-y - 11}>
          b = {b}
        </text>
        <text
          transform={
            'translate(' +
            (y + x / 2) +
            ' ' +
            (-x - y / 2) +
            ') rotate(' +
            (Math.atan2(b, a) * 180) / Math.PI +
            ')'
          }
          y="-11"
          fill={pink}
        >
          {Number.isInteger(c) ? 'c = ' + c : 'c'}
        </text>
      </g>
    </SvgStage>
  )
}
export function Proof({ a, b, t, reason = false }: Legs & { t: number; reason?: boolean }) {
  const { L, inner, poses, area } = layout(a, b, t),
    k = 274 / L,
    x = a * k,
    y = b * k
  const alpha = Math.atan2(a, b),
    beta = Math.PI / 2 - alpha
  return (
    <SvgStage
      title="Teng yuzalar"
      desc={
        'Katta kvadrat tomoni ' +
        a +
        ' + ' +
        b +
        ' = ' +
        L +
        '. ' +
        (t === 0 || t === 1 ? 'Bo‘sh yuza ' + area : 'Uchburchaklar ko‘chmoqda')
      }
    >
      <g transform="translate(103 70)">
        <rect width="274" height="274" fill="#fff1" stroke="white" strokeWidth="3" />
        {t === 0 && (
          <polygon
            points={inner.map(([u, v]) => [u * k, v * k]).join(' ')}
            fill={pink}
            fillOpacity=".22"
            stroke={pink}
            strokeWidth="4"
          />
        )}
        {t === 1 && (
          <>
            <rect width={x} height={x} fill={blue} fillOpacity=".23" stroke={blue} strokeWidth="3" />
            <rect
              x={x}
              y={x}
              width={y}
              height={y}
              fill={yellow}
              fillOpacity=".2"
              stroke={yellow}
              strokeWidth="3"
            />
          </>
        )}
        {poses.map(([u, v, r], i) => (
          <g key={i} transform={'translate(' + u * k + ' ' + v * k + ') rotate(' + r + ')'}>
            <path
              d={'M0 0H' + x + 'L0 ' + y + 'Z'}
              stroke="#a8e7ff"
              strokeWidth="1.6"
              fill="#316fa1"
              fillOpacity=".95"
            />
            <path d="M0 14H14V0" stroke="#fff" fill="none" strokeWidth="1.7" />
          </g>
        ))}
        {t === 0 && (
          <>
            <text x="137" y="146" fill={pink} fontSize="27">
              c² = {area}
            </text>
            <g transform={'translate(' + x + ' 0)'}>
              <path
                transform={'rotate(' + (alpha * 180) / Math.PI + ')'}
                d="M0 18H18V0"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
              {reason && (
                <>
                  {[alpha, beta].map((r, i) => (
                    <g key={i} transform={i ? 'scale(-1 1)' : ''}>
                      <path
                        d={'M0 0H38A38 38 0 0 1 ' + 38 * Math.cos(r) + ' ' + 38 * Math.sin(r) + 'Z'}
                        fill={i ? yellow : blue}
                      />
                      <text
                        transform={i ? 'scale(-1 1)' : ''}
                        x={(i ? -1 : 1) * Math.max(54 * Math.cos(r / 2), 13 / Math.tan(r / 2))}
                        y={Math.max(13, 54 * Math.sin(r / 2)) + 6}
                      >
                        {i ? 'β' : 'α'}
                      </text>
                    </g>
                  ))}
                </>
              )}
            </g>
          </>
        )}
        {t === 1 && (
          <>
            <text fill={blue} x={x / 2} y={x / 2 + 7}>
              {x > 86 ? 'a² = ' + a * a : 'a²'}
            </text>
            <text fill={yellow} x={x + y / 2} y={x + y / 2 + 7}>
              {y > 86 ? 'b² = ' + b * b : 'b²'}
            </text>
          </>
        )}
        <text x="137" y="-47">
          a + b = {a} + {b} = {L}
        </text>
        <path d={'M0 0H' + x} stroke={blue} strokeWidth="5" />
        <path d={'M' + x + ' 0H274'} stroke={yellow} strokeWidth="5" />
        {[0, x, 274].map((u) => (
          <path key={u} d={'M' + u + ' -7v13'} stroke="white" strokeWidth="2" />
        ))}
        <text x={x / 2} y="-13" fill={blue}>
          a = {a}
        </text>
        <text x={x + y / 2} y="-13" fill={yellow}>
          b = {b}
        </text>
        <path d={'M' + x + ' 0L274 ' + x} stroke={pink} strokeWidth="3.5" />
        <text
          x={x + y * 0.62}
          y={x * 0.62 + 6}
          fill={pink}
          stroke="#15283a"
          strokeWidth="6"
          paintOrder="stroke"
          fontSize="22"
        >
          c
        </text>
        <text x="137" y="303">
          {reason && t === 0
            ? '180° − (α + β) = 90°'
            : t === 1
              ? a * a + ' + ' + b * b + ' = ' + area
              : 'Katta kvadrat tomoni: ' + L}
        </text>
      </g>
    </SvgStage>
  )
}
function Ladder(alt: boolean, result: Result | undefined, solved: boolean) {
  const a = alt ? 6 : 5,
    b = alt ? 8 : 12,
    x = (252 * a) / b,
    path = result?.highlight === 'path',
    area = result?.highlight === 'area'
  return (
    <SvgStage title="Devor va narvon" desc={'Balandlik ' + b + ' m, devorgacha ' + a + ' m.'}>
      <g transform={'translate(' + (235 - x / 2) + ' 61)'}>
        <path d="M-25 -22H0V252H-25Z" fill="#40506a" />
        <path d="M-42 252H238" stroke="#7286a4" strokeWidth="4" />
        <path
          data-step={solved ? 2 : undefined}
          d="M0 252V0"
          stroke={solved ? colors[2] : yellow}
          strokeWidth={path ? 9 : 4}
        />
        <path
          data-step={solved ? 1 : undefined}
          d={'M0 252H' + x}
          stroke={solved ? colors[1] : blue}
          strokeWidth={path ? 9 : 4}
        />
        <path d="M0 234H18V252" fill="none" stroke="white" strokeWidth="2" />
        <g
          transform={'rotate(' + (-Math.atan2(a, b) * 180) / Math.PI + ')'}
          data-step={solved ? 3 : undefined}
          stroke={solved ? colors[3] : pink}
          strokeWidth={path ? 6 : 4}
        >
          {[-7, 7].map((d) => (
            <path key={d} d={'M' + d + ' 0v' + Math.hypot(x, 252)} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={'M-7 ' + ((i + 1) * Math.hypot(x, 252)) / 12 + 'h14'} />
          ))}
        </g>
        <Guide n={2} reveal={solved} x={-60} y={91}>
          <text fill={solved ? colors[2] : yellow} x="-57" y="132">
            {b} m
          </text>
        </Guide>
        <Guide n={1} reveal={solved} x={x / 2 - 46} y={280}>
          <text fill={solved ? colors[1] : blue} x={x / 2} y="287">
            {a} m
          </text>
        </Guide>
        {area ? (
          <g transform="translate(135 0)">
            <rect
              width="105"
              height="105"
              stroke={pink}
              strokeWidth="2"
              fill={pink}
              fillOpacity=".18"
            />
            <text fill={pink} x="52.5" y="61">
              c² = {a * a + b * b}
            </text>
            <text x="52.5" y="132">
              c = ?
            </text>
          </g>
        ) : (
          <Guide n={3} reveal={solved} x={x / 2 + 66} y={74}>
            <text fill={solved ? colors[3] : pink} x={x / 2 + 66} y="116">
              {solved ? Math.hypot(a, b) + ' m' : 'c = ?'}
            </text>
          </Guide>
        )}
      </g>
    </SvgStage>
  )
}
export default function Scene(m: Model<Legs>) {
  const { p, answers: v, answer, index } = m,
    { a, b } = p
  const motion = useMotion()
  if (index === 0)
    return (
      <Task
        m={m}
        stage={<Triangle />}
        blocked={v.guess ? '' : 'Taxminingizni tanlang.'}
        lead="Katetlar 3 va 4 birlik. To‘g‘ri burchak qarshisidagi c tomon — gipotenuza."
      >
        <Choices items={['5', '6', '7']} value={v.guess} onPick={(x) => answer('guess', x)} />
        {v.guess && <p>Taxminingiz — {v.guess}. Endi kvadratlar yordamida tekshiramiz.</p>}
      </Task>
    )
  if (index === 1)
    return (
      <Task
        m={m}
        stage={<Squares {...p} />}
        lead="Katetlarni o‘zgartiring. Pushti kvadrat ichidagi son uning yuzi (c²). Gipotenuza uzunligini topish uchun shu sondan kvadrat ildiz olamiz."
        blocked={
          !v.changed
            ? 'Kamida bitta katetni o‘zgartiring.'
            : v.sum !== 'a² + b²'
              ? 'Teng yuzalarni toping.'
              : ''
        }
      >
        <p>
          Gipotenuza uzunligi <Length {...p} />.
        </p>
        {(['a', 'b'] as const).map((key) => (
          <Slider
            key={key}
            label={key}
            min={2}
            max={8}
            value={p[key]}
            set={(n) => {
              m.change({ [key]: n })
              answer('changed', '1')
            }}
          />
        ))}
        <Checkpoint
          m={m}
          id="sum"
          items={['a² + c²', 'a² + b²', 'b² + c²']}
          correct="a² + b²"
          why={`Katetlardagi kvadratlar yuzalarini qo‘shamiz. ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}. Bu pushti kvadratning yuzi.`}
          wrong="Pushti kvadrat eng katta. Qolgan ikki yuzani qo‘shib ko‘ring."
        />
      </Task>
    )
  if (index === 2)
    return (
      <Task
        m={m}
        stage={<Proof {...p} t={motion.t ** 2 * (3 - 2 * motion.t)} />}
        lead={
          <>
            Oldingi qadamdagi uchburchakdan to‘rttasini oldik. Dastlab katta kvadratning yuqori tomonida
            bir uchburchakning a = {a} kateti bilan qo‘shni uchburchakning b = {b} kateti yonma-yon
            turibdi. Shu sababli katta kvadratning bir tomoni {a} + {b} = {a + b} birlik.
          </>
        }
        blocked={motion.t === 1 ? '' : 'Harakatni oxirigacha olib boring.'}
      >
        <p>
          Pushti kesma — gipotenuza. Dastlab to‘rtta gipotenuza ichki kvadratni hosil qiladi. Oldingi
          qadamda uning yuzini topdik. Bu yerda c² = {a}² + {b}² = {a * a + b * b}, demak{' '}
          <Length {...p} />.
        </p>
        <TimelineControls motion={motion} label="Qayta joylang" />
        {motion.t === 1 && (
          <p>
            Avval bir kvadrat bor edi. Endi ikkita kvadrat qoldi. Umumiy yuza o‘sha {a * a + b * b}{' '}
            kvadrat birlik.
          </p>
        )}
      </Task>
    )
  if (index === 3)
    return (
      <Task
        m={m}
        stage={<Proof {...p} t={0} reason />}
        lead="Katta kvadrat ham, to‘rtta uchburchak ham o‘zgarmadi. Demak, qolgan yuza ham teng."
        blocked=""
      >
        <p>
          Uchburchakning ikki o‘tkir burchagi yig‘indisi α + β = 90°. To‘g‘ri chiziqdagi qolgan burchak
          ham 90°. Ichki shaklning to‘rt tomoni c, demak u kvadrat.
        </p>
        <Formula tex={String.raw`\color{#c32f69}{c^2}\color{#222442}{\;=(a+b)^2-4\cdot\frac{ab}{2}}`} />
        <Formula tex="c^2 = a^2 + \cancel{2ab} + b^2 - \cancel{2ab}" />
        <p>Musbat va manfiy 2ab hadlari qisqaradi.</p>
        <Formula
          tex={String.raw`\color{#c32f69}{c^2}\color{black}{\;=\;}\color{#0077bc}{a^2}\color{black}{\;+\;}\color{#a56800}{b^2}`}
        />
      </Task>
    )
  return (
    <Practice
      m={m}
      assess={assess}
      unit="m"
      lead={(alt) =>
        'Narvon devordan ' +
        (alt ? 6 : 5) +
        ' m uzoqda turibdi. U ' +
        (alt ? 8 : 12) +
        ' m balandlikka yetadi.'
      }
      render={Ladder}
      solution={(alt) => {
        const a = alt ? 6 : 5,
          b = alt ? 8 : 12,
          c = Math.hypot(a, b)
        return [
          {
            why: 'Narvonning pastki uchidan devorgacha bo‘lgan masofa birinchi katet.',
            math: 'a² = ' + a + '² = ' + a * a,
          },
          {
            why: 'Devordagi balandlik ikkinchi katet. Ikkala katet kvadratini qo‘shamiz.',
            math: 'c² = ' + a + '² + ' + b + '² = ' + a * a + ' + ' + b * b + ' = ' + c * c,
          },
          {
            why: 'Narvon qiya tomonda. Uning uzunligini topish uchun ildiz olamiz.',
            math: 'c = √' + c * c + ' = ' + c + ' m',
          },
        ]
      }}
    />
  )
}
