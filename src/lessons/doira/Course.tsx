import { Guide, colors } from '../../course/Guide'
import { useState } from 'react'
import { Figure, Switch } from '../../course/Figure'
import { fmt } from '../../lesson/types'
import { Slider, SvgStage, TimelineControls, useMotion } from '../../visual/Controls'
import { Pieces } from './Scene'
import { RadiusControl } from './RadiusControl'
import { measure } from './geometry'
import { counts } from './steps'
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
export default function Visual({ chapter }: { chapter: number }) {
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
