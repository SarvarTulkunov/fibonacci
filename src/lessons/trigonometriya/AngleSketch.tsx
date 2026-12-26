import type { Diagram } from '../../course/types'
import { Guide, colors } from '../../course/Guide'
import { SvgStage } from '../../visual/Controls'
import { fmt } from '../../lesson/types'
import { clean, curve, screen } from './geometry'

const { 1: gold, 2: sky, 3: mint } = colors
const axis = '#8eaec7'

function Wave({ angle, reveal }: { angle: number; reveal: boolean }) {
  const turn = 360,
    rest = angle % turn,
    full = angle - rest
  const factor = 396 / (angle * 0.8)
  const left = 48,
    x = (d: number) => left + d * 0.8 * factor
  const answer = 'sin ' + angle + '° = sin ' + rest + '° = 1'
  return (
    <SvgStage
      title="Sinus grafigi"
      desc={
        reveal
          ? 'Ikkita to‘liq to‘lqin va yana chorak to‘lqin. ' + answer
          : 'Burchaklar gorizontal o‘qda, sinus vertikal o‘qda.'
      }
    >
      <path
        d="M32 177H461l-8 -5m8 5-8 5M48 291V58l-5 8m5 -8 5 8"
        stroke={axis}
        strokeWidth="2"
        fill="none"
      />
      <path d="M48 89H445M48 265H445" stroke={axis} strokeDasharray="5 6" fill="none" />
      <text x="26" y="95">
        1
      </text>
      <text x="22" y="272">
        −1
      </text>
      {[0, turn, full, angle].map((d) => (
        <g key={d}>
          <path d={'M' + x(d) + ' 82V285'} stroke={axis} strokeDasharray="4 5" opacity=".8" />
          <text x={x(d)} y="307" fontSize="19">
            {d}°
          </text>
        </g>
      ))}
      <Guide n={1} x={98} y={41} reveal={reveal}>
        <path
          transform={'translate(48 177) scale(' + factor + ' 1)'}
          vectorEffect="non-scaling-stroke"
          d={curve('y', 0, full)}
          stroke={reveal ? gold : sky}
          strokeWidth="3"
          fill="none"
        />
        {reveal &&
          [0, turn].map((start) => (
            <g key={start}>
              <path
                d={'M' + x(start) + ' 70V61H' + x(start + turn) + 'V70'}
                stroke={gold}
                strokeWidth="2"
                fill="none"
              />
              <text x={x(start + turn / 2)} y="48">
                360°
              </text>
            </g>
          ))}
      </Guide>
      <Guide n={2} x={381} y={41} reveal={reveal}>
        <path
          data-draw=""
          pathLength="1"
          transform={'translate(48 177) scale(' + factor + ' 1)'}
          vectorEffect="non-scaling-stroke"
          d={curve('y', full, angle)}
          stroke={sky}
          strokeWidth="4"
          fill="none"
        />
        {reveal && (
          <>
            <path
              d={'M' + x(full) + ' 70V61H' + x(angle) + 'V70'}
              stroke={sky}
              strokeWidth="2"
              fill="none"
            />
            <text x={x((full + angle) / 2)} y="48">
              {rest}°
            </text>
          </>
        )}
      </Guide>
      {reveal && (
        <Guide n={3} x={388} y={126}>
          <path d="M48 89H444V177" stroke={mint} fill="none" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="444" cy="89" r="7" stroke="#fff" strokeWidth="2" />
          <text x="240" y="354" fontSize="24">
            {answer}
          </text>
        </Guide>
      )}
    </SvgStage>
  )
}

type Props = { data: Extract<Diagram, { kind: 'angle' | 'wave' }>; reveal: boolean }
export function AngleSketch({ data, reveal }: Props) {
  if (data.kind === 'wave') return <Wave angle={data.angle} reveal={reveal} />
  const { scene, angle } = data
  const sine = scene === 'sine',
    signs = scene === 'signs',
    cosine = scene === 'cosine',
    vertical = scene === 'coordinates'
  const center = 236,
    axisY = 166,
    radius = 117
  const point = screen(angle, 0, 0, radius)
  const x = clean(point.x),
    y = clean(point.y),
    arc = screen(angle, 0, 0, 36)
  const result = vertical ? '(0, 1)' : sine ? 'sin 30° = 0,5' : signs ? '(−, −)' : 'cos θ = −0,8'
  const desc = cosine ? 'Ikkinchi chorak, y = 0,6.' : 'Burchak ' + fmt(angle) + '°.'
  return (
    <SvgStage title="Birlik aylana" desc={desc + (reveal ? ' ' + result : '')}>
      <g transform={'translate(' + center + ' ' + axisY + ')'}>
        <circle r={radius} fill="#527eae1a" stroke="#9eacd9" strokeWidth="3" />
        <path
          d="M-177 0H178l-8 -5m8 5-8 5M0 148V-149l-5 8m5 -8 5 8"
          stroke={axis}
          strokeWidth="2"
          fill="none"
        />
        <text x="193" y="7" fill="#cadbe9">
          x
        </text>
        <text x="18" y="-135" fill="#cadbe9">
          y
        </text>
        <text x={x < 0 ? 14 : -14} y={y > 0 ? -10 : 22} fontSize="17">
          0
        </text>
        <path d="M-117 -5v10M117 -5v10M-5 -117h10M-5 117h10" stroke={axis} strokeWidth="2" />
        {!cosine && (
          <text x="-137" y="24" fontSize="17">
            −1
          </text>
        )}
        {(!sine || !reveal) && (
          <text x="134" y="24" fontSize="17">
            1
          </text>
        )}
        {!vertical && (
          <text x="-15" y="-122" fontSize="17">
            1
          </text>
        )}
        <text x="-18" y="133" fontSize="17">
          −1
        </text>
        {!vertical && (
          <>
            <path d={'M0 0H' + x + 'V' + y + 'Z'} fill="#9ad6ff1c" />
            <path
              d={'M0 ' + y + 'H' + x + 'V0'}
              stroke="#adcbdc"
              strokeDasharray="5 5"
              strokeWidth="2"
              fill="none"
            />
            <path
              d={'M' + (x - Math.sign(x) * 11) + ' 0v' + Math.sign(y) * 11 + 'h' + Math.sign(x) * 11}
              fill="none"
              stroke="#e4eef7"
              strokeWidth="1.7"
            />
          </>
        )}
        <Guide
          n={1}
          reveal={reveal}
          x={cosine ? -197 : sine ? 119 : 117}
          y={cosine ? -67 : sine ? -86 : -84}
        >
          <path d={'M0 0L' + x + ' ' + y} stroke={gold} strokeWidth="3.5" />
          {cosine ? (
            <>
              <path d={'M' + x + ' ' + y + 'V0'} stroke={gold} strokeWidth="4" />
              <path
                d={'M36 0A36 36 0 0 0 ' + arc.x + ' ' + arc.y}
                stroke={gold}
                fill="none"
                strokeWidth="2"
              />
              <text x="20" y="-48" fontSize="22">
                θ
              </text>
              <text x="-149" y="-60">
                y = 0,6
              </text>
              <text x="-42" y="-50">
                r = 1
              </text>
            </>
          ) : (
            <>
              <path
                d={'M36 0A36 36 0 ' + (angle > 180 ? 1 : 0) + ' 0 ' + arc.x + ' ' + arc.y}
                stroke={gold}
                strokeWidth="3"
                fill="none"
              />
              {sine && (
                <>
                  <path d="M105 -78L62 -36" stroke={gold} fill="none" strokeWidth="1.5" />
                  <text x="163" y="-79">
                    r = 1
                  </text>
                </>
              )}
              <text x={sine ? 68 : 163} y={sine ? -9 : -77} fontSize="21">
                {angle}°
              </text>
            </>
          )}
        </Guide>
        {reveal && (
          <>
            <Guide
              n={2}
              x={sine ? 188 : cosine ? -49 : vertical ? -73 : -201}
              y={sine ? -37 : cosine ? 71 : vertical ? 48 : -47}
            >
              {sine ? (
                <>
                  <path
                    data-draw=""
                    pathLength="1"
                    d={'M' + x + ' 0V' + y}
                    stroke={sky}
                    strokeWidth="5"
                  />
                  <path
                    d={'M0 0L' + x + ' ' + -y + 'V0'}
                    stroke={sky}
                    strokeDasharray="5 5"
                    strokeWidth="2"
                    fill="#79d4ff14"
                  />
                  <path
                    d={'M' + (x - 6) + ' -29h12M' + (x - 6) + ' 29h12'}
                    stroke={sky}
                    strokeWidth="2.5"
                  />
                  <text x="146" y="36" fontSize="20">
                    0,5
                  </text>
                  <text x="146" y="-23" fontSize="20">
                    0,5
                  </text>
                </>
              ) : vertical ? (
                <>
                  <circle data-draw="" pathLength="1" r="9" stroke={sky} strokeWidth="3" fill="none" />
                  <text x="-31" y="55">
                    x = 0
                  </text>
                </>
              ) : (
                <>
                  <path data-draw="" pathLength="1" d={'M0 0H' + x} stroke={sky} strokeWidth="6" />
                  <text x={cosine ? -49 : -156} y={cosine ? 42 : -40}>
                    {cosine ? '|x| = 0,8' : 'x < 0'}
                  </text>
                </>
              )}
            </Guide>
            <Guide n={3} x={signs ? 110 : -201} y={vertical ? -117 : signs ? 79 : cosine ? 40 : -58}>
              {cosine ? (
                <>
                  <path d="M-10 17H-92l9 -5m-9 5 9 5" stroke={mint} fill="none" strokeWidth="2.5" />
                  <text x="-157" y="47">
                    x &lt; 0
                  </text>
                </>
              ) : (
                <>
                  <path d={'M0 0V' + y} stroke={mint} strokeWidth="5" />
                  {!signs && (
                    <path
                      d={'M-111 ' + y + 'H-10'}
                      stroke={mint}
                      strokeWidth="1.5"
                      strokeDasharray="4 5"
                    />
                  )}
                  <text x={vertical ? -156 : signs ? 155 : -150} y={vertical ? -110 : signs ? 86 : -51}>
                    {vertical ? 'y = 1' : signs ? 'y < 0' : 'y = 0,5'}
                  </text>
                </>
              )}
              <text y="189" fontSize="25">
                {result}
              </text>
            </Guide>
          </>
        )}
        <circle r="4" fill="white" />
        <circle cx={x} cy={y} r="7" fill={gold} stroke="#fff" strokeWidth="2" />
        {!reveal && (
          <text y="187" fontSize="22">
            {cosine ? 'x = ?' : vertical ? '(x, y) = ?' : sine ? 'sin 30° = ?' : '(cos θ, sin θ)'}
          </text>
        )}
      </g>
    </SvgStage>
  )
}
