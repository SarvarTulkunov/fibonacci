import { Guide, colors } from '../../course/Guide'
import styles from './Park.module.css'
import { useState } from 'react'
import { Figure, Switch } from '../../course/Figure'
import { Slider, SvgStage, TimelineControls, useMotion } from '../../visual/Controls'
import { Squares, Proof, Length } from './Scene'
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
export default function Visual({ chapter }: { chapter: number }) {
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
