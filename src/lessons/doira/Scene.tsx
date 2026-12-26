import { Guide, colors } from '../../course/Guide'
import { memo, useMemo, useState } from 'react'
import { Choices, Checkpoint, Task } from '../../lesson/LessonShell'
import { Practice } from '../../lesson/Practice'
import { fmt, type Model, type Result } from '../../lesson/types'
import { SvgStage, Slider, Formula, useMotion, TimelineControls } from '../../visual/Controls'
import { counts, type CircleParams } from './steps'
import { measure, sectors } from './geometry'
import { RadiusControl } from './RadiusControl'
import { assess } from './assessment'
const mint = '#49e8ce',
  blue = '#6dbaff',
  gold = '#ffd25d'
function Compare({ answer = false }: { answer?: boolean }) {
  return (
    <SvgStage
      title="Ikki doira"
      desc={answer ? 'Radiuslar r va 2r. Yuzalar πr² va 4πr².' : 'Radiuslar r va 2r.'}
    >
      {[1, 2].map((n) => (
        <g key={n} transform={'translate(' + (n === 1 ? 98 : 316) + ' 190)'}>
          <circle r={62 * n} stroke={mint} fill={mint} strokeWidth="3" fillOpacity=".15" />
          <circle r="5" fill="#fff" />
          <path d={'M0 0h' + 62 * n} stroke={gold} strokeWidth="3" />
          <text x={31 * n} y="-11" fill={gold}>
            {n === 1 ? 'r' : '2r'}
          </text>
          {answer && (
            <text y="165" fill={mint}>
              {n === 1 ? 'S = πr²' : 'S = 4πr²'}
            </text>
          )}
        </g>
      ))}
    </SvgStage>
  )
}
export const Pieces = memo(function Pieces({
  r,
  n,
  t,
  limit = false,
  split = false,
}: CircleParams & { t: number; limit?: boolean; split?: boolean }) {
  // The radius control uses a fixed scale. Once r is chosen, fit the full row to the stage.
  const radius = split ? 22 * r : 110
  const { w, h, path, pieces } = useMemo(() => sectors(radius, n), [radius, n])
  const rw = r * Math.sin(Math.PI / n) * n
  const u = t * t * (3 - 2 * t)
  return (
    <SvgStage
      title="Teng sektorlar"
      desc={
        n +
        ' ta sektor, radius ' +
        measure(r, 4, '') +
        '. Yuqori yoylar uzunligi ' +
        measure(r, 4, '') +
        'π. Vatarlar yig‘indisi taxminan ' +
        fmt(rw, 4) +
        '.'
      }
    >
      <g transform="translate(240 190)">
        {pieces.map(({ x, y, start, end, up }, i) => {
          const dx = (x - ((n - 1) * w) / 2) * u
          const dy = (h / 2 - y) * u + (up ? -1 : 1) * (split ? 10 : Math.sin(t * Math.PI) * 18)
          return (
            <path
              key={i}
              d={path}
              transform={'translate(' + dx + ' ' + dy + ') rotate(' + (start + (end - start) * u) + ')'}
              fill={split && i === n - 2 ? gold : up ? '#26b9ab' : '#4787df'}
              fillOpacity=".94"
              stroke="#101827"
              strokeLinejoin="round"
              strokeWidth={Math.min(w * 0.47, n >= 64 ? 0.7 : 1.55)}
            />
          )
        })}
        {split && (
          <>
            <path d={'M0 -10H' + radius} stroke={gold} strokeWidth="3" />
            {Array.from({ length: Math.floor(r) }, (_, i) => (
              <path key={i} d={'M' + (i + 1) * 22 + ' -14v8'} stroke="white" strokeWidth="2" />
            ))}
            <circle cy="-10" r="4" fill="white" />
            <text x={Math.min(radius + 55, 183)} y="-5" fontSize="19" fill={gold}>
              r {measure(r)}
            </text>
            <text y="-160" fill={mint}>
              {n / 2} ta sektor
            </text>
            <text y="176" fill={blue}>
              {n / 2} ta sektor
            </text>
          </>
        )}
        {t === 1 && (
          <>
            <text y="-117" fill={mint}>
              Yuqori yoylar: {r === 1 ? '' : measure(r, 4, '')}π
            </text>
            <text y="132" fill={blue}>
              Pastki yoylar: {r === 1 ? '' : measure(r, 4, '')}π
            </text>
            {limit && (
              <>
                <rect
                  x={(-Math.PI * radius) / 2}
                  y={-radius / 2}
                  width={Math.PI * radius}
                  height={radius}
                  stroke="#fff"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="6 5"
                />
                <text y="-83">Asos = πr</text>
                <text y="93" fill={gold}>
                  Radius r {measure(r)}
                </text>
                <text x={(Math.PI * radius) / 2 + 27} y="6" fill={gold}>
                  r
                </text>
              </>
            )}
          </>
        )}
      </g>
    </SvgStage>
  )
})
function Example(alt: boolean, result: Result | undefined, solved: boolean) {
  const d = alt ? 8 : 10,
    r = d / 2,
    rim = result?.highlight === 'rim'
  return (
    <SvgStage title="Doira" desc={'Diametr ' + d + ' sm.'}>
      <g transform="translate(240 190)">
        <circle
          data-step={solved ? 3 : undefined}
          r="126"
          stroke={mint}
          strokeWidth={rim ? 9 : 3}
          fill={mint}
          fillOpacity={rim ? 0.06 : 0.22}
        />
        <path
          data-step={solved ? 1 : undefined}
          d="M-126 0H126"
          stroke="#fff"
          strokeWidth="3"
          strokeDasharray={result || solved ? '7 5' : undefined}
        />
        <Guide n={1} x={-72} y={-27} reveal={solved}>
          <text y="-20">d = {d} sm</text>
        </Guide>
        {(result || solved) && (
          <>
            <Guide n={2} x={20} y={33} reveal={solved}>
              <path d="M0 0H126" stroke={colors[2]} strokeWidth="5" />
              <text x="77" y="40">
                r = {r} sm
              </text>
            </Guide>
          </>
        )}
        <circle r="5" fill="white" />
        {rim && (
          <text y="165" fill={mint}>
            C = {d}π sm
          </text>
        )}
        {solved && (
          <Guide n={3} x={-84} y={158}>
            <text y="165">S = {r * r}π sm²</text>
          </Guide>
        )}
      </g>
    </SvgStage>
  )
}
export default function Scene(m: Model<CircleParams>) {
  const { index, p, answers: v, answer } = m,
    { n, r } = p
  const motion = useMotion(),
    [show, reveal] = useState(false)
  const select = (
    <Slider
      pause={motion.pause}
      label="Sektorlar"
      min={0}
      max={5}
      value={counts.indexOf(n)}
      display={String(n)}
      set={(i) => {
        motion.pause()
        m.change({ n: counts[i] })
        answer(index === 1 ? 'divided' : 'varied', '1')
      }}
    />
  )
  if (!index)
    return (
      <Task
        m={m}
        stage={<Compare />}
        lead="Doiralar bir xil masshtabda chizilgan. Ularning egallagan joyini solishtiring."
        blocked={v.guess ? '' : 'Taxminingizni tanlang.'}
      >
        <Choices items={['2', '4', '8']} value={v.guess} onPick={(x) => answer('guess', x)} />
        {v.guess && <p>Taxminingiz — {v.guess} marta. Buni bo‘laklar yordamida tekshiramiz.</p>}
      </Task>
    )
  if (index === 1)
    return (
      <Task
        m={m}
        stage={<Pieces {...p} t={0} split />}
        lead="Sektorlar sonini o‘zgartiring. Yuqori va pastki guruhlar teng. Sariq bo‘lak bitta sektorni bildiradi."
        blocked={v.divided ? '' : 'Sektorlar sonini o‘zgartiring.'}
      >
        {select}
        <RadiusControl value={r} set={(r) => m.change({ r })} />
        <Formula tex="\frac{2\pi}{n}=\frac{360^\circ}{n}" />
        <p>
          Har bir sektorning markaziy burchagi 360° ÷ {n} = {fmt(360 / n, 4)}°.
        </p>
      </Task>
    )
  if (index === 2)
    return (
      <Task
        m={m}
        stage={<Pieces {...p} t={motion.t} />}
        blocked={
          motion.t !== 1
            ? 'Sektorlarni oxirigacha tering.'
            : !v.varied
              ? 'Sektorlar sonini o‘zgartirib ko‘ring.'
              : v.edge !== 'Tekisroq bo‘ladi'
                ? 'Yuqori chetni tasvirlang.'
                : ''
        }
      >
        <TimelineControls motion={motion} label="Bo‘laklarni tering" />
        {select}
        <Checkpoint
          m={m}
          id="edge"
          items={['Ko‘proq egiladi', 'Tekisroq bo‘ladi', 'Uzunligi ikki marta oshadi']}
          correct="Tekisroq bo‘ladi"
          why="Har bir yoy kichrayadi. Ularning umumiy uzunligi esa o‘zgarmaydi."
          wrong="Sektorlar sonini 4 dan 128 gacha oshiring. Har bir yoyga qarang."
        />
      </Task>
    )
  if (index === 3) {
    const correct = 'Yuqorida yoylarning yarmi bor'
    const understood = v.why === correct
    return (
      <Task
        m={m}
        stage={show ? <Compare answer /> : <Pieces {...p} t={1} limit />}
        prompt={show ? 'Radius ikki baravar oshsa, yuza qanday o‘zgaradi?' : undefined}
        lead={
          show
            ? undefined
            : 'Sektorlar sonini o‘zgartiring. Bo‘laklar ko‘paygan sari shakl punktir bilan chizilgan to‘g‘ri to‘rtburchakka yaqinlashadi. Yuqori va pastki yoylarni solishtiring.'
        }
        blocked={
          show
            ? ''
            : understood
              ? 'Radiusni ikki baravar oshirib ko‘ring.'
              : 'Asos uzunligini izohlaydigan javobni tanlang.'
        }
      >
        {show ? (
          <>
            <p>Taxminingiz — {v.guess} marta. Radius ikki baravar oshsa, yuza to‘rt baravar oshadi.</p>
            <Formula tex="\pi(2r)^2=4\pi r^2" />
            <button className="secondary" onClick={() => reveal(false)}>
              Bo‘laklarga qaytish
            </button>
          </>
        ) : (
          <>
            {select}
            <Checkpoint
              m={m}
              id="why"
              items={[correct, 'Radius ikki baravar qisqardi', 'Barcha yoylar yuqorida']}
              correct={correct}
              why="Aylana uzunligi 2πr. Yoylarning yarmi yuqorida, yarmi pastda. Shuning uchun bir chetdagi yoylarning uzunligi 2πr ÷ 2 = πr."
              wrong={
                'Yoylarning rangiga qarang. Yuqorida ' +
                n / 2 +
                ' ta, pastda ham ' +
                n / 2 +
                ' ta yoy bor. Radius o‘zgarmaydi.'
              }
            />
            {understood && (
              <>
                <p>
                  Har bir yoyning uchlarini to‘g‘ri kesma bilan tutashtirsak, vatar hosil bo‘ladi.
                  Yuqoridagi vatarlarning jami uzunligi ≈ {fmt(n * r * Math.sin(Math.PI / n), 4)}.
                  Sektorlar ko‘paygan sari bu qiymat πr ≈ {fmt(Math.PI * r, 4)} ga yaqinlashadi.
                </p>
                <p>Bo‘laklarni qayta terish yuzani o‘zgartirmaydi. Asosni balandlikka ko‘paytiramiz.</p>
                <Formula tex="S=\pi r\cdot r=\pi r^2" />
                <button className="secondary" onClick={() => reveal(true)}>
                  Radiusni ikki baravar oshiring
                </button>
              </>
            )}
          </>
        )}
      </Task>
    )
  }
  return (
    <Practice
      m={m}
      assess={assess}
      render={Example}
      unit="π sm²"
      lead={(alt) => 'Diametr ' + (alt ? 8 : 10) + ' sm. Faqat π oldidagi sonni yozing.'}
      solution={(alt) => {
        const d = alt ? 8 : 10,
          r = d / 2
        return [
          {
            why: 'Bir chetdan ikkinchisigacha markaz orqali o‘tgan kesma diametr.',
            math: 'd = ' + d + ' sm',
          },
          {
            why: 'Markaz diametrni teng ikkiga bo‘ladi. Uning yarmi radiusga teng.',
            math: 'r = ' + d + ' ÷ 2 = ' + r + ' sm',
          },
          {
            why: 'Doira yuzini topish uchun radius kvadratini π ga ko‘paytiramiz.',
            math: 'S = π · ' + r + '² = ' + r * r + 'π sm²',
          },
        ]
      }}
    />
  )
}
