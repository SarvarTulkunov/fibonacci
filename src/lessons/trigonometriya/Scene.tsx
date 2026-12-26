import { Guide, colors } from '../../course/Guide'
import { SolutionSteps, useGuide } from '../../course/SolutionSteps'
import { useId, useState, useSyncExternalStore } from 'react'
import { Choices, Feedback, Task, Checkpoint } from '../../lesson/LessonShell'
import { fmt, type Model } from '../../lesson/types'
import { Slider, SvgStage, Formula, TimelineControls, useMotion } from '../../visual/Controls'
import { DraggablePoint } from '../../visual/DraggablePoint'
import { angleAt, curve, clean, screen, unit } from './geometry'
import { exercise } from './assessment'
import type { Angle } from './steps'
import s from './Scene.module.css'
const gold = '#ffd361',
  mint = '#48e7ce',
  pink = '#ff86ab',
  axis = '#91a5c5'
const sin = curve('y'),
  cos = curve('x'),
  negative = curve('y', 180)
const media = matchMedia('(max-width: 600px)')
const listen = (cb: () => void) => {
  media.addEventListener('change', cb)
  return () => media.removeEventListener('change', cb)
}
function Plot({
  d,
  second,
  mark,
  trace,
}: {
  d: number
  second: boolean
  mark: boolean
  trace: boolean
}) {
  const clip = useId()
  const { x, y } = unit(d),
    u = d * 0.8
  return (
    <>
      <g stroke={axis} fill="none" strokeWidth="1.4">
        <path d="M-10 0H305l-6 -4m6 4-6 4M0 103V-110l-4 6m4 -6 4 6" />
        <path
          strokeDasharray="4 5"
          opacity=".55"
          d="M0 -88H288M0 88H288M72 -88V88M144 -88V88M216 -88V88M288 -88V88"
        />
      </g>
      {mark && <path d={negative + 'Z'} fill={mint} fillOpacity=".2" />}
      {trace && (
        <>
          <clipPath id={clip}>
            <rect x="0" y="-95" width={u} height="190" />
          </clipPath>
          <g opacity=".18" fill="none" strokeWidth="2">
            <path d={sin} stroke={mint} />
            {second && <path d={cos} stroke={pink} strokeDasharray="6 4" />}
          </g>
        </>
      )}
      <g clipPath={trace ? 'url(#' + clip + ')' : undefined}>
        <path d={sin} stroke={mint} strokeWidth={mark ? 2 : 3.3} fill="none" />
        {mark && <path d={negative} stroke={mint} strokeWidth="5" fill="none" />}
        {second && <path d={cos} stroke={pink} strokeWidth="3" strokeDasharray="6 4" fill="none" />}
      </g>
      <path d={'M' + u + ' -91V91'} stroke={gold} strokeDasharray="3 4" strokeWidth="1.6" />
      {second && <circle cx={u} cy={-88 * x} fill={pink} r="5" />}
      <circle cx={u} cy={-88 * y} fill={gold} stroke="white" strokeWidth="1.5" r="6" />
      <g fontSize="14">
        <text x="-14" y="-83">
          1
        </text>
        <text x="-17" y="92">
          −1
        </text>
        {[0, 90, 180, 270, 360].map((n) => (
          <text key={n} x={n * 0.8} y="115">
            {n}°
          </text>
        ))}
        <text x="298" y="-12">
          θ
        </text>
        <text x="116" y="-108" fill={mint}>
          sin θ
        </text>
        {second && (
          <text x="201" y="-108" fill={pink}>
            cos θ
          </text>
        )}
      </g>
    </>
  )
}
type Props = {
  d: number
  move?: (d: number) => void
  plot?: boolean
  second?: boolean
  trace?: boolean
  mark?: boolean
  hidden?: boolean
  wrong?: boolean
  predict?: boolean
}
export function Diagram({
  d,
  move,
  plot = false,
  second = false,
  trace = false,
  mark = false,
  hidden = false,
  wrong = false,
  predict = false,
}: Props) {
  const narrow = useSyncExternalStore(listen, () => media.matches),
    stack = narrow && plot
  const { x, y } = screen(d, 0, 0, 88),
    xx = fmt(clean(x / 88)),
    yy = fmt(clean(-y / 88))
  const box = stack ? '0 0 360 485' : plot ? '0 0 610 310' : '0 0 336 270'
  const origin = stack ? 'translate(180 119)' : plot ? 'translate(131 155)' : 'translate(168 135)'
  return (
    <>
      <SvgStage
        box={box}
        title="Birlik aylana"
        desc={
          'Radius 1. Burchak ' + fmt(d) + '°.' + (hidden || predict ? '' : ' x = ' + xx + ', y = ' + yy)
        }
      >
        <g transform={origin} fontSize={plot ? 15 : 13.5}>
          {mark && (
            <path
              d="M-88 0A88 88 0 0 0 88 0Z"
              fill={mint}
              fillOpacity=".18"
              stroke={mint}
              strokeWidth="4"
            />
          )}
          {wrong && (
            <path
              d={
                d === 150
                  ? 'M0 0H-88A88 88 0 0 1 0 -88Z'
                  : d === 210
                    ? 'M0 0H-88A88 88 0 0 0 0 88Z'
                    : 'M0 0L' + x + ' ' + y
              }
              stroke={gold}
              strokeWidth="4"
              fill={gold}
              fillOpacity=".25"
            />
          )}
          <circle r="88" stroke="#ae96ff" strokeWidth="2.4" fill="#9379ff" fillOpacity=".065" />
          <path
            d="M-112 0H115l-6 -4m6 4-6 4M0 108V-113l-4 6m4 -6 4 6"
            stroke={axis}
            strokeWidth="1.4"
            fill="none"
          />
          <text x="123" y="5" fill={pink}>
            x
          </text>
          <text x="14" y="-104" fill={mint}>
            y
          </text>
          <text x="-11" y="16">
            0
          </text>
          {!hidden && (
            <>
              <text x="99" y="20">
                1
              </text>
              <text x="-103" y="20">
                −1
              </text>
              {!predict && (
                <>
                  <text x="-21" y="-90">
                    1
                  </text>
                  <text x="-23" y="106">
                    −1
                  </text>
                </>
              )}
            </>
          )}
          {!predict && (
            <>
              <path d={'M0 0H' + x} stroke={pink} strokeWidth="4" strokeDasharray="6 3" />
              <path d={'M' + x + ' 0V' + y} stroke={mint} strokeWidth="4" />
              <path d={'M0 ' + y + 'H' + x} stroke={mint} strokeWidth="1.5" strokeDasharray="4 4" />
              {d === 360 ? (
                <circle r={22} stroke={gold} strokeWidth="2" fill="none" />
              ) : (
                d > 0 && (
                  <path
                    d={'M22 0A22 22 0 ' + (d > 180 ? 1 : 0) + ' 0 ' + x / 4 + ' ' + y / 4}
                    stroke={gold}
                    fill="none"
                    strokeWidth="2"
                  />
                )
              )}
            </>
          )}
          <path d={'M0 0L' + x + ' ' + y} stroke="white" strokeWidth="2.3" opacity=".88" />
          {predict && (
            <>
              <text x={x / 2 - 8} y={y / 2 - 14}>
                r = 1
              </text>
              <circle cy="-88" r="7" stroke={gold} strokeWidth="2" fill="none" strokeDasharray="3 2" />
              <text x="-21" y="-94" fill={gold}>
                ?
              </text>
            </>
          )}
          {plot && !stack && (
            <path
              d={'M' + x + ' ' + y + 'H' + (151 + d * 0.8)}
              stroke={gold}
              strokeDasharray="4 5"
              strokeWidth="1.4"
            />
          )}
          <circle r="3" fill="white" />
          <circle cx={x} cy={y} r="12" fill={gold} fillOpacity=".18" />
          <circle cx={x} cy={y} r="6.5" stroke="white" fill={gold} strokeWidth="1.5" />
          {move && (
            <DraggablePoint
              x={x}
              y={y}
              move={(u, v) => {
                const a = angleAt(u, v)
                if (a !== undefined) move(a)
              }}
            />
          )}
        </g>
        {plot && (
          <g transform={stack ? 'translate(36 358)' : 'translate(282 155)'}>
            <Plot d={d} second={second} mark={mark} trace={trace} />
          </g>
        )}
      </SvgStage>
      {!predict && (
        <div className={s.values}>
          <span style={{ color: gold }}>θ = {fmt(d, 1)}°</span>
          {!hidden && (
            <>
              <span style={{ color: pink }}>
                {plot ? 'cos θ' : 'x'} {d % 90 ? '≈' : '='} {xx}
              </span>
              <span style={{ color: mint }}>
                {plot ? 'sin θ' : 'y'} {d % 90 && d !== 30 ? '≈' : '='} {d === 30 ? '1/2' : yy}
              </span>
            </>
          )}
        </div>
      )}
    </>
  )
}
function SignComparison({ alt }: { alt: boolean }) {
  const { d, axis, point } = exercise(alt)
  const { x, y } = screen(d, 0, 0, 123)
  const other = screen(axis, 0, 0, 123)
  return (
    <SvgStage
      title="Birlik aylanadagi ikki nuqta"
      desc={d + '° da ' + exercise(alt).explain + ' ' + axis + '° dagi nuqta ' + point + '.'}
    >
      <g transform="translate(239 169)">
        <circle r="123" stroke="#90a5c5" fill="#243f59" strokeWidth="3" />
        <path
          d="M-183 0H183l-8 -5m8 5-8 5M0 148V-149l-5 8m5 -8 5 8"
          stroke="#c1d9e8"
          fill="none"
          strokeWidth="2"
        />
        <text x="202" y="6">
          x
        </text>
        <text x="19" y="-135">
          y
        </text>
        <text x="15" y="23">
          0
        </text>
        <path d={'M0 0L' + x + ' ' + y} stroke="#fff" strokeWidth="3" />
        <path
          d={'M0 ' + y + 'H' + x + 'V0'}
          stroke="#d3dce9"
          strokeWidth="2"
          strokeDasharray="5 6"
          fill="none"
        />
        <circle cx={x} cy={y} r="7" fill="#fff" />
        <text x="-147" y={y + (alt ? 26 : -13)}>
          {d}°
        </text>
        <Guide n={1} x={149} y={y}>
          <path d={'M0 0V' + y} stroke={colors[1]} strokeWidth="6" />
          <text x="68" y={y + 6}>
            {alt ? 'y < 0' : 'y > 0'}
          </text>
        </Guide>
        <Guide n={2} x={-83} y={alt ? -38 : 39}>
          <path d={'M0 0H' + x} stroke={colors[2]} strokeWidth="5" />
          <text x="-41" y={alt ? -31 : 46}>
            x &lt; 0
          </text>
        </Guide>
        <Guide n={3} x={-104} y={183}>
          <path
            d={'M0 0L' + other.x + ' ' + other.y}
            stroke={colors[3]}
            strokeDasharray="6 4"
            strokeWidth="3"
          />
          <circle cx={other.x} cy={other.y} r="7" stroke="#fff" strokeWidth="2" />
          <text x={alt ? -159 : 47} y={alt ? -20 : 133}>
            {axis}°
          </text>
          <text y="191" fontSize="24">
            {axis}° → {point}
          </text>
        </Guide>
        <circle r="5" fill="white" />
      </g>
    </SvgStage>
  )
}
function Final({ m }: { m: Model<Angle> }) {
  const { answers: v, answer } = m
  const alt = !!v.alt,
    { d, sign, axis, point, quadrant, explain } = exercise(alt)
  const [errors, count] = useState(0)
  const guide = useGuide()
  const first = (alt ? v.altSign : v.sign) === sign
  const key = (alt ? 'alt' : '') + (first ? 'point' : alt ? 'Sign' : 'sign')
  const value = v[key],
    correct = first ? point : sign,
    ok = value === correct
  const reviewing = !!v.revealed && !alt
  const done = first && ok && !reviewing
  const hint = first
    ? 'Koordinatalarda avval x, keyin y yoziladi. Markazdan nuqtagacha bir birlik bor.'
    : m.step.hint
  return (
    <Task
      m={m}
      prompt={
        reviewing
          ? 'Ikkala burchakni chizmada solishtiring'
          : first
            ? axis + '° da nuqta koordinatalari qanday?'
            : 'θ = ' + d + '° bo‘lsa, sinus va kosinus ishoralari qanday?'
      }
      lead={
        reviewing
          ? d +
            '° da sinus va kosinus ishoralarini, ' +
            axis +
            '° da esa nuqtaning koordinatalarini toping.'
          : first
            ? 'Koordinatalarni (x, y) tartibida tanlang.'
            : 'Avval sin θ, keyin cos θ ishorasini tanlang.'
      }
      highlight={guide.active}
      hint={hint}
      stage={
        reviewing || done ? (
          <SignComparison alt={alt} />
        ) : (
          <Diagram d={first ? axis : d} hidden wrong={!!value && !ok && !reviewing} />
        )
      }
      blocked={
        reviewing ? 'Yangi misolni mustaqil yeching.' : done ? '' : 'Ikkala savolga to‘g‘ri javob bering.'
      }
    >
      {!reviewing && (
        <>
          {first && (
            <p role="status">
              {d}° da (sin θ, cos θ) ishoralari {sign}. {explain}
            </p>
          )}
          <Choices
            vertical
            items={
              first
                ? ['(1, 0)', '(0, −1)', '(−1, 0)', '(0, 1)']
                : ['(+, +)', '(−, +)', '(+, −)', '(−, −)']
            }
            value={value}
            correct={correct}
            onPick={(x) => {
              answer(key, x)
              if (x !== correct) count(errors + 1)
              else if (!first) window.scrollTo(0, 0)
            }}
          />
          <Feedback
            result={
              value
                ? {
                    correct: ok,
                    message: ok
                      ? 'To‘g‘ri! Nuqta ' + point + ' da.'
                      : first
                        ? hint
                        : quadrant + ' chorak. ' + explain + ' Sinus y ga, kosinus x ga teng.',
                  }
                : undefined
            }
          />
        </>
      )}
      {(reviewing || done) && (
        <div>
          <SolutionSteps
            guide={guide}
            steps={[
              {
                why: alt
                  ? '210° da nuqta pastda va chapda. Sinus tik koordinataga teng.'
                  : '150° da nuqta yuqorida va chapda. Sinus tik koordinataga teng.',
                math: 'sin ' + d + '° = y ' + (alt ? '<' : '>') + ' 0',
              },
              {
                why: 'Nuqta chapda, shuning uchun kosinus manfiy. Bu savolda sinus ishorasini birinchi yozamiz.',
                math: 'cos ' + d + '° = x < 0  →  ' + sign,
              },
              {
                why: alt
                  ? '180° da nuqta markazdan bir birlik chapda. Avval x, keyin y yoziladi.'
                  : '270° da nuqta markazdan bir birlik pastda. Avval x, keyin y yoziladi.',
                math: axis + '° → ' + point,
              },
            ]}
          />
        </div>
      )}
      {!alt && (v.revealed || errors >= 2) && !done && (
        <>
          {v.revealed ? (
            <>
              <button
                className="primary"
                onClick={() => {
                  guide.clear()
                  answer('alt', '1')
                }}
              >
                Yangi misolni yechish
              </button>
            </>
          ) : (
            <button className="secondary" onClick={() => answer('revealed', '1')}>
              Yechimni ko‘rish
            </button>
          )}
        </>
      )}
    </Task>
  )
}
export default function Scene(m: Model<Angle>) {
  const { index, answers: v, answer, p } = m,
    d = p.theta
  const motion = useMotion(0, 7)
  const move = (theta: number) => {
    if (theta === d) return
    m.change({ theta })
    answer(index === 1 ? 'dragged' : 'plotted', '1')
  }
  const controls = (
    <>
      <Slider label="Burchak" max={360} value={Math.round(d)} set={move} display={fmt(d, 0) + '°'} />
      <div className={s.angles}>
        {[0, 30, 45, 60, 90, 180, 270, 360].map((a) => (
          <button key={a} aria-pressed={a === d} onClick={() => move(a)}>
            {a}°
          </button>
        ))}
      </div>
    </>
  )
  if (!index)
    return (
      <Task
        m={m}
        stage={<Diagram d={40} predict />}
        lead="Markaz (0, 0) da. Radius uzunligi 1 birlik, shuning uchun bu birlik aylana."
        blocked={v.guess ? '' : 'Taxminingizni tanlang.'}
      >
        <Choices items={['0', '1', '2']} value={v.guess} onPick={(x) => answer('guess', x)} />
        {v.guess && <p>Taxminingiz — {v.guess}. Endi 90° da tekshirib ko‘ring.</p>}
      </Task>
    )
  if (index === 1)
    return (
      <Task
        m={m}
        stage={<Diagram d={d} move={move} />}
        lead="Sariq nuqtani suring. Musbat yo‘nalish soat miliga teskari. Gorizontal koordinata x, vertikal koordinata y."
        blocked={v.dragged ? '' : 'Nuqtani suring yoki burchakni o‘zgartiring.'}
      >
        {controls}
        <p>
          {d === 90
            ? 'Eng yuqorida y = 1. Bu aylana radiusiga teng.'
            : d === 30
              ? '30° da y = 1/2. Balandlik radiusning yarmiga teng.'
              : '90° va 30° dagi balandliklarni solishtiring.'}
        </p>
      </Task>
    )
  if (index === 2)
    return (
      <Task
        m={m}
        stage={<Diagram d={d} plot move={move} second={v.cos === '1'} />}
        lead="Grafikda burchak o‘ngga qarab ortadi. Sinus grafigidagi nuqtaning balandligi aylanadagi y ga teng."
        blocked={v.plotted || v.cos ? '' : 'Burchakni o‘zgartiring yoki kosinusni ko‘rsating.'}
      >
        {controls}
        <label className={s.toggle}>
          <input
            type="checkbox"
            checked={v.cos === '1'}
            onChange={(e) => answer('cos', e.target.checked ? '1' : '0')}
          />
          Kosinusni ko‘rsating
        </label>
        <Formula tex={String.raw`\color{#b62963}{x=\cos\theta}\quad\color{#027b70}{y=\sin\theta}`} />
      </Task>
    )
  if (index === 3)
    return (
      <Task
        m={m}
        stage={<Diagram plot mark d={motion.t * 360} move={(x) => motion.seek(x / 360)} />}
        blocked={
          motion.t !== 1
            ? 'Bir aylanishni yakunlang.'
            : v.negative !== '180° < θ < 360°'
              ? 'Manfiy oraliqni toping.'
              : ''
        }
      >
        <TimelineControls motion={motion} angle label="Aylantiring" />
        <Checkpoint
          m={m}
          id="negative"
          correct="180° < θ < 360°"
          items={['0° < θ < 180°', '180° < θ < 360°', '180° ≤ θ ≤ 360°']}
          why="Pastki yarim aylanada y manfiy. 180° va 360° da sinus nol."
          wrong="Yoritilgan pastki qismga qarang. Chegaralarda sinus nol, manfiy emas."
        />
      </Task>
    )
  return <Final m={m} />
}
