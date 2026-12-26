import type { CheckFrame } from '../../course/types'
import { colors } from '../../course/Guide'
const { 1: gold, 2: sky, 3: mint } = colors
const coral = '#ffa5ac'
function Road({ angle }: { angle: number }) {
  const theta = (angle * Math.PI) / 180
  const x = 108 * Math.cos(theta),
    y = -108 * Math.sin(theta)
  const right = angle === 90
  return (
    <>
      <path d={'M0 0H144L' + x + ' ' + y + 'Z'} fill="#7faac020" />
      <path d="M0 0H144" stroke={sky} strokeWidth="5" />
      <path d={'M0 0L' + x + ' ' + y} stroke={gold} strokeWidth="5" />
      <path d={'M' + x + ' ' + y + 'L144 0'} stroke={right ? mint : coral} strokeWidth="4" />
      {right ? (
        <path d="M0 -18H18V0" stroke={mint} strokeWidth="2.5" />
      ) : (
        <path
          d={'M25 0A25 25 0 0 0 ' + 25 * Math.cos(theta) + ' ' + -25 * Math.sin(theta)}
          stroke={coral}
          strokeWidth="2.5"
        />
      )}
      <text x="72" y="24" fill={sky}>
        a
      </text>
      <text x={x / 2 - 19} y={y / 2} fill={gold}>
        b
      </text>
      <text x={(144 + x) / 2 + 17} y={y / 2 - 12} fill={right ? mint : coral}>
        c
      </text>
      <text x={right ? 49 : 56} y="-12" fontSize="20" fill={right ? mint : coral}>
        {Math.round(angle)}°
      </text>
    </>
  )
}

export function AngleTest({ t }: CheckFrame) {
  const turn = Math.min(t / 0.76, 1)
  return (
    <>
      <g transform="translate(36 159)">
        <Road angle={90} />
      </g>
      <g transform="translate(240 159)">
        <Road angle={90 - 30 * turn} />
      </g>
      <path d="M210 27V225" stroke="#90a5bb" opacity=".55" strokeDasharray="4 5" />
      <text x="102" y="219" fontSize="22" fill={mint}>
        a² + b² = c²
      </text>
      <text
        x="312"
        y="219"
        fontSize="22"
        fill={coral}
        opacity={Math.min(1, Math.max(0, (turn - 0.4) * 2))}
      >
        a² + b² ≠ c²
      </text>
    </>
  )
}
export function SquareSide({ t }: CheckFrame) {
  const count = Math.floor(36 * Math.min(1, t / 0.88))
  return (
    <g transform="translate(125 30)">
      <rect width="180" height="180" fill="#192d46" stroke={mint} strokeWidth="2" />
      {Array.from({ length: 36 }, (_, i) => (
        <rect
          key={i}
          x={(i % 6) * 30 + 1}
          y={Math.floor(i / 6) * 30 + 1}
          width="28"
          height="28"
          fill={i < 6 ? '#ebaf48' : '#42b9a2'}
          fillOpacity={i < count ? 0.9 : 0.1}
        />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <text key={i} fontSize="17" x={i * 30 + 15} y="21" fill="#142d39" opacity={i < count ? 1 : 0}>
          {i + 1}
        </text>
      ))}
      <path
        d="M-21 0V180M-27 0h12M-27 180h12M0 194H180M0 188v12M180 188v12"
        stroke={sky}
        strokeWidth="2"
      />
      <text x="-54" y="97" fill={sky} fontSize="23">
        6
      </text>
      <text x="90" y="218" fill={sky} fontSize="22" transform="translate(0 -3)">
        6
      </text>
      <text x="236" y="96" fontSize="26" fill={mint}>
        {count}
      </text>
      <text x="236" y="120" fontSize="18">
        katak
      </text>
    </g>
  )
}

function ScaledTriangle({ factor, split }: { factor: number; split: number }) {
  const size = 64 * factor
  const x = size * 0.36,
    y = -size * 0.48
  const labels = factor === 1 || factor === 2
  return (
    <>
      <path d={`M0 0L${x} ${y}L${size} 0Z`} fill="#284459" />
      <path d={`M0 0L${x} ${y}`} stroke={sky} strokeWidth="4" />
      <path d={`M${x} ${y}L${size} 0`} stroke={gold} strokeWidth="4" />
      <path
        transform={`translate(${x} ${y}) rotate(36.87)`}
        d="M0 8H8V0"
        stroke="white"
        strokeWidth="1.6"
      />
      <rect width={size} height={size} stroke={coral} strokeWidth="2" fill="#57364b" />
      <path d={'M0 0H' + size} stroke={coral} strokeWidth="4" />
      {labels && (
        <g fontSize="18">
          <text x={x / 2 - 13} y={y / 2 - 3} fill={sky}>
            {3 * factor}
          </text>
          <text x={(size + x) / 2 + 11} y={y / 2 - 6} fill={gold}>
            {4 * factor}
          </text>
          <text x={size / 2} y={-6} fontSize={factor === 1 ? 15 : 19} fill={coral}>
            {5 * factor}
          </text>
        </g>
      )}
      {factor === 1 && (
        <text x="32" y="40" fill={coral} fontSize="22">
          25
        </text>
      )}
      {factor === 2 && (
        <>
          <path
            d="M64 0V128M0 64H128"
            stroke={coral}
            strokeWidth="2"
            strokeDasharray="5 4"
            opacity={Math.min(1, split * 5)}
          />
          {[0, 1, 2, 3].map((i) => (
            <g
              key={i}
              transform={`translate(${64 * (i % 2)} ${64 * Math.floor(i / 2)})`}
              opacity={Math.min(1, Math.max(0, split * 5 - i))}
            >
              <rect x="2" y="2" width="60" height="60" fill="#82445b" />
              <text x="32" y="40" fontSize="22" fill="#ffe1e7">
                25
              </text>
            </g>
          ))}
        </>
      )}
    </>
  )
}
export function ScaleSquare({ t }: CheckFrame) {
  const u = Math.min(1, t / 0.48)
  const growth = u * u * (3 - 2 * u)
  return (
    <>
      <g transform="translate(48 118)">
        <ScaledTriangle factor={1} split={0} />
      </g>
      <text x="80" y="210" fill={coral}>
        5² = 25
      </text>
      <path d="M143 127h54l-9 -8m9 8-9 8" stroke="#d3e2ec" strokeWidth="2.7" />
      <text x="170" y="112">
        × 2
      </text>
      <g transform={`translate(${270 - 32 * growth} ${118 - 33 * growth})`}>
        <ScaledTriangle factor={1 + growth} split={(t - 0.48) / 0.52} />
      </g>
      <text x="302" y="239" fill={coral} opacity={Math.min(1, Math.max(0, (t - 0.82) * 6))}>
        10² = 100
      </text>
    </>
  )
}
export function MissingLeg({ t }: CheckFrame) {
  const known = Math.min(1, t * 3),
    given = Math.min(1, Math.max(0, (t - 0.3) * 3)),
    missing = Math.min(1, Math.max(0, (t - 0.63) * 3))
  return (
    <g transform="translate(177 168)">
      <g opacity={0.28 + 0.72 * known}>
        <path d="M0 -88L66 0L154 -66L88 -154Z" fill="#705732" stroke={gold} strokeWidth="2.5" />
        <text x="77" y="-69" fill={gold} fontSize="26">
          100
        </text>
      </g>
      <g opacity={0.28 + 0.72 * given}>
        <rect x="-88" y="-88" width="88" height="88" stroke={sky} strokeWidth="2.5" fill="#274d6a" />
        <text x="-44" y="-36" fill={sky} fontSize="25">
          64
        </text>
      </g>
      <rect
        width="66"
        height="66"
        stroke={mint}
        fill="#205e58"
        strokeWidth="2.5"
        opacity={0.25 + 0.75 * missing}
      />
      <text x="33" y="41" fill={mint} fontSize="24">
        {missing > 0 ? '36' : '?'}
      </text>
      <path d="M0 0V-88L66 0Z" fill="#112639" stroke="#d4e4ee" strokeWidth="1.7" />
      <path d="M0 -10H10V0" stroke="#f1f8ff" strokeWidth="1.6" />
      <text x="13" y="-31" fill={sky} fontSize="18">
        8
      </text>
      <text x="43" y="-8" fill={mint} fontSize="18" opacity={missing}>
        6
      </text>
      <text transform="translate(45 -52) rotate(53.13)" fill={gold} fontSize="18">
        10
      </text>
    </g>
  )
}
