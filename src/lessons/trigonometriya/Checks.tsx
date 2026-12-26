import type { CheckFrame } from '../../course/types'
import { colors } from '../../course/Guide'
import { fmt } from '../../lesson/types'
import { cabinHeight, screen } from './geometry'
import { Cabins } from './WheelSketch'
const { 1: gold, 2: sky, 3: mint } = colors
const white = '#f3f8ff',
  pink = '#ff9ab3'

function Measure({
  x,
  y,
  ground,
  color,
  label,
  tx,
  ty,
}: {
  x: number
  y: number
  ground: number
  color: string
  label: string
  tx: number
  ty: number
}) {
  return (
    <g>
      <path
        d={'M' + x + ' ' + y + 'V' + ground + 'm-6 0h12M' + (x - 6) + ' ' + y + 'h12'}
        stroke={color}
        strokeWidth="2.6"
      />
      <text x={tx} y={ty} fill={color} fontSize="21">
        {label}
      </text>
    </g>
  )
}

function Wheel({ t, lift }: { t: number; lift: boolean }) {
  const height = lift ? 15 : 12,
    radius = lift ? 8 : 10,
    r = lift ? 66 : 88
  const cx = lift ? 144 : 210,
    cy = lift ? 101 : 118,
    ground = cy + (height * r) / radius
  const target = lift ? 30 : 180,
    angle = target * Math.min(1, t / 0.82)
  const cabin = screen(angle, cx, cy, r)
  const level = cabinHeight(height, radius, angle)
  const x = lift ? 341 : 81
  return (
    <>
      <path d={'M0 ' + ground + 'H420'} stroke="#a2c2d6" strokeWidth="3" />
      <path
        d={'M' + (cx - 42) + ' ' + ground + 'L' + cx + ' ' + cy + 'L' + (cx + 42) + ' ' + ground}
        stroke="#6e93ad"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <g transform={'translate(' + cx + ' ' + cy + ') scale(' + r / 110 + ')'}>
        <Cabins cx={0} cy={0} r={110} d={angle} highlight={[0]} />
      </g>
      <path
        d={'M' + (lift ? 55 : 82) + ' ' + cy + 'H' + (lift ? 265 : 345)}
        stroke={white}
        strokeDasharray="5 5"
        strokeWidth="1.8"
      />
      <line x1={cx} y1={cy} x2={cabin.x} y2={cabin.y} stroke={gold} strokeWidth="3.5" />
      <path
        d={'M' + cabin.x + ' ' + cabin.y + 'H' + x}
        stroke={mint}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <circle cx={cx} cy={cy} r="5" fill={white} stroke="#112337" strokeWidth="2" />
      <circle cx={cabin.x} cy={cabin.y} r="3.5" fill="#ffffcd" />
      <text x={cx} y="246" fontSize="17">
        Yer
      </text>
      <Measure
        x={x}
        y={cabin.y}
        ground={ground}
        color={mint}
        label={fmt(level, 1) + ' m'}
        tx={lift ? 382 : 41}
        ty={178}
      />
      <Measure
        x={lift ? 55 : 345}
        y={cy}
        ground={ground}
        color={white}
        label={height + ' m'}
        tx={lift ? 27 : 380}
        ty={178}
      />
      {lift ? (
        <>
          <path d={'M' + cabin.x + ' ' + cabin.y + 'V' + cy} stroke={sky} strokeWidth="3" />
          <path
            d={
              'M' +
              (cx + 36) +
              ' ' +
              cy +
              'A36 36 0 0 0 ' +
              screen(angle, cx, cy, 36).x +
              ' ' +
              screen(angle, cx, cy, 36).y
            }
            stroke={gold}
            strokeWidth="2.5"
          />
          <text x="237" y="52" fill={gold} fontSize="21">
            {fmt(angle, 0)}°
          </text>
          <path d="M215 47L188 77" stroke={gold} strokeWidth="1.5" opacity={t > 0.8 ? 1 : 0} />
          <text x="271" y="24" fill={gold}>
            r = {radius} m
          </text>
          <g opacity={Math.min(1, Math.max(0, (t - 0.79) / 0.15))}>
            <Measure x={265} y={cabin.y} ground={cy} color={sky} label="+4 m" tx={302} ty={92} />
          </g>
        </>
      ) : (
        <>
          <path
            d="M314 118A104 104 0 0 0 106 118"
            stroke={gold}
            opacity=".45"
            strokeWidth="1.7"
            strokeDasharray="4 5"
          />
          <path
            d="M314 118A104 104 0 0 0 106 118"
            stroke={gold}
            strokeWidth="3"
            pathLength="1"
            strokeDasharray={angle / 180 + ' 1'}
          />
          <path d="M100 106L106 120L113 106Z" fill={gold} />
          <text x="55" y="69" fill={gold}>
            Chap chet
          </text>
          <text x="55" y="94" fill={gold}>
            180°
          </text>
          <text x="365" y="69">
            O‘ng chet
          </text>
          <text x="365" y="94">
            0°
          </text>
        </>
      )}
    </>
  )
}
export function HalfTurn({ t }: CheckFrame) {
  return <Wheel lift={false} t={t} />
}
export function HeightAtThirty({ t }: CheckFrame) {
  return <Wheel lift t={t} />
}

function Axes() {
  return (
    <>
      <circle r="88" fill="#547bab20" stroke="#799eba" strokeWidth="2.6" />
      <path d="M-131 0H131l-7 -4m7 4-7 4M0 108V-109l-4 7m4 -7 4 7" stroke="#aec3d9" strokeWidth="1.8" />
      <text x="145" y="6">
        x
      </text>
      <text x="16" y="-98">
        y
      </text>
      <text x="12" y="20" fontSize="16">
        0
      </text>
    </>
  )
}

export function Projection({ t }: CheckFrame) {
  const d = 150 * Math.min(1, t / 0.75),
    p = screen(d, 0, 0, 88),
    arc = screen(d, 0, 0, 27)
  return (
    <g transform="translate(207 125)">
      <Axes />
      <path d={'M27 0A27 27 0 0 0 ' + arc.x + ' ' + arc.y} stroke={gold} strokeWidth="2.3" />
      <path d={'M0 0L' + p.x + ' ' + p.y} stroke={gold} strokeWidth="3" />
      <path
        d={'M0 ' + p.y + 'H' + p.x + 'V0'}
        strokeDasharray="5 5"
        strokeWidth="1.7"
        stroke="#cee1f7"
      />
      <path d={'M0 0H' + p.x} stroke={pink} strokeWidth="6" />
      <path d={'M0 0V' + p.y} stroke={mint} strokeWidth="6" />
      <circle r="4" fill="white" />
      <circle cx={p.x} cy={p.y} r="6" fill={gold} stroke="white" strokeWidth="2" />
      <text x="65" y="-81" fill={gold} fontSize="22">
        {fmt(d, 0)}°
      </text>
      <g opacity={Math.min(1, Math.max(0, (t - 0.7) / 0.18))}>
        <path d="M-36 8L-84 50H-135" stroke={pink} strokeWidth="1.7" />
        <text x="-127" y="77" fill={pink} fontSize="21">
          cos θ = x &lt; 0
        </text>
        <path d="M8 -24L90 -54H138" stroke={mint} strokeWidth="1.7" />
        <text x="136" y="-65" fill={mint} fontSize="21">
          sin θ = y &gt; 0
        </text>
      </g>
    </g>
  )
}
export function ExtraQuarter({ t }: CheckFrame) {
  const d = 450 * Math.min(1, t / 0.9),
    p = screen(d, 0, 0, 88)
  return (
    <g transform="translate(200 126)">
      <Axes />
      <circle
        r="88"
        stroke={sky}
        strokeWidth="4"
        transform="scale(1 -1)"
        pathLength="1"
        strokeDasharray={Math.min(1, d / 360) + ' 1'}
      />
      <path
        d="M99 0A99 99 0 0 0 0 -99"
        stroke={gold}
        strokeWidth="4"
        pathLength="1"
        strokeDasharray={Math.max(0, (d - 360) / 90) + ' 1'}
      />
      <path d={'M0 0L' + p.x + ' ' + p.y} stroke={mint} strokeWidth="4" />
      <circle cx={p.x} cy={p.y} r="6" fill={gold} stroke="white" strokeWidth="2" />
      <circle r="4" fill="white" />
      <path d="M-94 -24L-87 -11L-81 -25Z" fill={sky} />
      <text x="-136" y="-42" fill={sky} fontSize="22">
        360°
      </text>
      <text x="110" y="-74" fill={gold} fontSize="22">
        +90°
      </text>
      <text x="130" y="72" fontSize="22">
        {fmt(d, 0)}°
      </text>
      <g opacity={Math.min(1, Math.max(0, (t - 0.87) / 0.1))}>
        <path d="M-99 -88H-9" stroke={mint} strokeDasharray="4 5" strokeWidth="2" />
        <text x="-133" y="-81" fill={mint} fontSize="22">
          y = 1
        </text>
      </g>
    </g>
  )
}
