import { Guide, colors } from '../../course/Guide'
import { useState, useImperativeHandle } from 'react'
import type { LessonVisualProps } from '../../course/types'
import { Figure, Switch } from '../../course/Figure'
import { fmt } from '../../lesson/types'
import { Slider, SvgStage, TimelineControls, useMotion } from '../../visual/Controls'
import { Diagram } from './Scene'
import { Cabins } from './WheelSketch'
import { screen, cabinHeight } from './geometry'
function Wheel({ d }: { d: number }) {
  const height = cabinHeight(12, 10, d)
  const point = screen(d, 215, 164, 108)
  return (
    <SvgStage
      title="Charxpalak"
      desc={'Burchak ' + fmt(d) + '°. Kabina markazi balandligi ' + fmt(height) + ' m.'}
    >
      <defs>
        <linearGradient id="skyline" x2="0" y2="1">
          <stop stopColor="#514cad" stopOpacity=".5" />
          <stop offset="1" stopColor="#212e50" />
        </linearGradient>
      </defs>
      <path
        d="M0 293.6V243H31V252H51V210H78V249H124V269H312V238H343V256H395V226H425V268H461V249H480V293.6Z"
        fill="url(#skyline)"
      />
      {Array.from({ length: 18 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 127 + 32) % 456}
          cy={24 + ((i * 79) % 169)}
          r={i % 3 === 0 ? 2 : 1}
          fill="#ffffff85"
        />
      ))}
      <path d="M0 293.6H480" stroke="#7186ac" strokeWidth="3" />
      <path
        d="M150 293.6L215 164L280 293.6"
        stroke="#95a3c4"
        fill="none"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <Cabins cx={215} cy={164} r={108} d={d} highlight={[0]} />
      <path d={'M215 164L' + point.x + ' ' + point.y} stroke="#ffd361" strokeWidth="3" />
      <path d="M45 164H363" stroke="#c2cef0" strokeDasharray="5 6" fill="none" />
      <path
        d={'M' + point.x + ' ' + point.y + 'H385'}
        stroke="#48e7ce"
        strokeWidth="2"
        strokeDasharray="5 6"
      />
      <path d={'M385 293.6V' + point.y + 'm-6 0h12'} stroke="#48e7ce" strokeWidth="3" fill="none" />
      <text x="433" y={(293.6 + point.y) / 2 + 5} fontSize="18" fill="#48e7ce">
        {fmt(height, 1)} m
      </text>
      <text x="53" y="152" fontSize="18">
        12 m
      </text>
      <circle cx={point.x} cy={point.y} r="5" fill="#ffd361" />
      <circle cx="215" cy="164" r="8" fill="white" />
      <text x="240" y="349" fill="#ffd361">
        θ = {fmt(d, 1)}°
      </text>
    </SvgStage>
  )
}
export default function Visual({ chapter, alignDiagram, answered }: LessonVisualProps) {
  const [angle, turn] = useState(answered ? 150 : 30)
  const m = useMotion(chapter === 0 ? (answered ? 0.5 : 1 / 12) : 0, 10)
  useImperativeHandle(alignDiagram, () => () => {
    if (chapter === 0) m.seek(0.5)
    if (chapter === 1) turn(150)
    if (chapter === 2) m.pause()
  })
  switch (chapter) {
    case 0:
      return (
        <Figure
          controls={<TimelineControls motion={m} angle label="Aylantiring" />}
          note="0° da kabina o‘ngda. 90° va 270° dagi balandliklarni solishtiring."
        >
          <Wheel d={360 * m.t} />
        </Figure>
      )
    case 1:
      return (
        <Figure
          controls={
            <>
              <Slider
                label="Burchak"
                value={Math.round(angle)}
                set={turn}
                max={360}
                display={fmt(angle, 0) + '°'}
              />
              <Switch
                labels={['30°', '90°', '150°', '270°']}
                index={[30, 90, 150, 270].indexOf(angle)}
                set={(i) => turn([30, 90, 150, 270][i])}
              />
            </>
          }
          note="Nuqtani suring. Pushti kesma x ni, yashil kesma y ni ko‘rsatadi."
        >
          <Diagram d={angle} move={turn} />
        </Figure>
      )
    case 2:
      return (
        <Figure
          controls={<TimelineControls motion={m} angle label="Aylantiring" />}
          note="Yashil chiziq balandlikni, pushti punktir gorizontal holatni yozib boradi."
        >
          <Diagram d={m.t * 360} move={(d) => m.seek(d / 360)} plot second trace />
        </Figure>
      )
    default:
      return (
        <Figure>
          <SvgStage
            title="Charxpalakdagi balandliklar"
            desc="Markaz yerdan 12 m balandda. 30° va 150° dagi kabinalar 17 m, 210° dagisi 7 m balandda."
          >
            <path
              d="M56 324H427M142 324L212 180L282 324"
              stroke="#648099"
              strokeWidth="5"
              strokeLinejoin="round"
              fill="none"
            />
            <Cabins cx={212} cy={180} r={120} d={0} highlight={[1, 5, 7]} />
            <g fontSize="21">
              {(
                [
                  [17, colors[2]],
                  [12, '#e1e9fa'],
                  [7, colors[3]],
                ] as const
              ).map(([h, color]) => (
                <g
                  key={h}
                  data-step={h === 12 ? undefined : h === 17 ? 2 : 3}
                  fill={color}
                  transform={'translate(0 ' + (324 - Number(h) * 12) + ')'}
                >
                  <path d="M91 0H366" stroke={color} strokeWidth="2" strokeDasharray="5 5" />
                  <text x="400" y="7">
                    {h} m
                  </text>
                </g>
              ))}
              <text x="400" y="352">
                0 m
              </text>
              {[30, 150, 210].map((d) => {
                const { x, y } = screen(d, 212, 180, 120)
                const color = d === 210 ? colors[3] : colors[2]
                return (
                  <g key={d} data-step={d === 210 ? 3 : 2} fill={color}>
                    <path
                      data-draw=""
                      pathLength="1"
                      d={'M212 180L' + x + ' ' + y}
                      stroke={color}
                      strokeWidth="3"
                    />
                    <circle cx={x} cy={y} r="4" stroke="#122435" strokeWidth="2" />
                    <text x={d === 30 ? 356 : 65} y={d === 210 ? 269 : 103}>
                      {d}°
                    </text>
                  </g>
                )
              })}
            </g>
            <Guide n={1} x={203} y={90}>
              <path
                data-draw=""
                pathLength="1"
                d="M212 180L315.92 120V180"
                stroke={colors[1]}
                strokeWidth="3"
                fill="none"
              />
              <path d="M304 180v-12h12" stroke={colors[1]} strokeWidth="2" fill="none" />
              <g stroke="#14283c" strokeWidth="5" paintOrder="stroke" strokeLinejoin="round">
                <text x="251" y="97">
                  10 m
                </text>
                <text x="356" y="158">
                  5 m
                </text>
              </g>
              <path d="M250 104L255 146" stroke={colors[1]} strokeWidth="1.5" />
            </Guide>
            <Guide n={2} x={448} y={120} />
            <Guide n={3} x={448} y={240} />
            <circle cx="212" cy="180" r="6" fill="white" />
          </SvgStage>
        </Figure>
      )
  }
}
