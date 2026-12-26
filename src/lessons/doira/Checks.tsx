import type { CheckFrame } from '../../course/types'
import { colors } from '../../course/Guide'
import { Surface } from './CircleSketch'
const { 1: gold, 2: sky, 3: mint } = colors

export function Fence({ t }: CheckFrame) {
  const turn = Math.min(t / 0.9, 1)
  return (
    <>
      <g transform="translate(149 126)">
        <g transform="scale(.75)">
          <Surface scene="garden" />
        </g>
        <text y="7" fill={mint} fontSize="22">
          Gulzor
        </text>
        <circle
          transform="rotate(-90)"
          r="101"
          stroke={gold}
          strokeWidth="4"
          pathLength="1"
          strokeDasharray={turn + ' 1'}
        />
        {Array.from({ length: 32 }, (_, i) => (
          <rect
            key={i}
            x="-3.5"
            y="-108"
            width="7"
            height="14"
            rx="1.5"
            transform={'rotate(' + (i * 360) / 32 + ')'}
            stroke="#986425"
            fill="#ffe59e"
            opacity={i / 32 <= turn ? 1 : 0}
          />
        ))}
      </g>
      <path d="M239 80L272 62H322" stroke={gold} strokeWidth="2" />
      <circle cx="239" cy="80" r="4" fill={gold} />
      <text x="332" y="50" fontSize="21" fill={gold}>
        Panjara
      </text>
      <path d="M249 126H380" stroke="#90a5bb" strokeWidth="1.3" strokeDasharray="4 4" />
      <text x="327" y="157">
        Aylana
      </text>
      <text x="327" y="182">
        uzunligi
      </text>
    </>
  )
}

export function TripleRadius({ t }: CheckFrame) {
  const sectors = 9
  const side = (2 * Math.PI) / sectors
  return (
    <>
      <g transform="translate(65 122)">
        <circle r="31" stroke={sky} strokeWidth="2" fill="#285570" />
        <path d="M0 0H31" stroke={gold} strokeWidth="3" />
        <circle r="3" fill={gold} />
        <text x="14" y="-7" fill={gold}>
          r
        </text>
        <text y="68" fontSize="22" fill={sky}>
          S
        </text>
      </g>
      <path d="M117 122h39l-8 -7m8 7-8 7" stroke="#93acc6" strokeWidth="2.4" />
      <text x="137" y="105" fill={gold}>
        × 3
      </text>
      <g transform="translate(287 117)">
        <circle r="93" stroke={mint} strokeWidth="2.5" fill="#233d52" />
        {Array.from({ length: sectors }, (_, i) => (
          <g
            key={i}
            transform={'rotate(' + i * 40 + ')'}
            opacity={Math.min(1, Math.max(0, t * 10 - i))}
          >
            <path
              d={'M0 0H93A93 93 0 0 1 ' + 93 * Math.cos(side) + ' ' + 93 * Math.sin(side) + 'Z'}
              stroke="#87dac4"
              strokeWidth="1.5"
              fill={i % 2 ? '#186354' : '#255d71'}
            />
            <text
              transform={'rotate(20) translate(68 0) rotate(' + (-20 - i * 40) + ')'}
              y="6"
              fontSize="18"
            >
              {i + 1}
            </text>
          </g>
        ))}
        <path d="M0 0H93" stroke={gold} strokeWidth="3.5" />
        <circle r="3" fill={gold} />
        <path d="M31 -5v10M62 -5v10" stroke={gold} strokeWidth="2" />
        <text
          x="36"
          y="-8"
          fontSize="18"
          stroke="#14364b"
          strokeWidth="4"
          paintOrder="stroke"
          fill={gold}
        >
          3r
        </text>
        <text y="121" fill={mint} fontSize="22">
          9S
        </text>
      </g>
    </>
  )
}

export function Chord({ t }: CheckFrame) {
  const angle = 360 / 128
  return (
    <>
      <g transform="translate(91 120)">
        <circle r="70" stroke="#95b2c9" strokeWidth="2" fill="#1e4057" />
        {Array.from({ length: 128 }, (_, i) => (
          <path
            key={i}
            d="M0 0H70"
            transform={'rotate(' + (i - 0.5) * angle + ')'}
            stroke="#91b8d5"
            strokeWidth=".7"
            opacity=".58"
          />
        ))}
        <path d="M0 0L70 -1.72V1.72Z" fill={gold} />
        <circle cx="70" r="7" stroke={gold} strokeWidth="2" />
        <text y="104" fill="#ccdeec">
          128 bo‘lak
        </text>
      </g>
      <path
        d="M168 115L219 85M168 125L219 160"
        stroke="#93abc0"
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />
      <g transform="translate(221 137)">
        <path
          d="M0 0A104 104 0 0 1 173 0"
          stroke={gold}
          strokeWidth="4"
          pathLength="1"
          strokeDasharray={Math.min(1, t * 1.6) + ' 1'}
        />
        <path
          d="M0 0H173"
          stroke={mint}
          strokeWidth="4"
          pathLength="1"
          strokeDasharray={Math.max(0, Math.min(1, (t - 0.36) * 2)) + ' 1'}
        />
        <circle r="5" fill="white" />
        <circle cx="173" r="5" fill="white" />
        <text x="0" y="26">
          A
        </text>
        <text x="173" y="26">
          B
        </text>
        <text x="86" y="-61" fill={gold} fontSize="22">
          Yoy
        </text>
        <text x="86" y="27" fill={mint} fontSize="22">
          Vatar
        </text>
        <text x="86" y="71" fontSize="17" fill="#ccdeec">
          Farq bo‘rttirib
        </text>
        <text x="86" y="91" fontSize="17" fill="#ccdeec">
          ko‘rsatilgan
        </text>
      </g>
    </>
  )
}

export function HalveDiameter({ t }: CheckFrame) {
  return (
    <g transform="translate(210 118)">
      <circle r="83" stroke="#3b6379" strokeWidth="3" fill="#204357" />
      <circle
        r="83"
        transform="rotate(-90)"
        strokeWidth="4"
        stroke={gold}
        pathLength="1"
        strokeDasharray={Math.min(t * 2.7, 1) + ' 1'}
      />
      <text y="-94" fontSize="21" fill={gold}>
        C = 12π m
      </text>
      <g opacity={Math.max(0, Math.min(1, (t - 0.25) * 3))}>
        <path d="M-83 0H83M-83 8V96H83V8" stroke={sky} strokeWidth="2" />
        <text y="122" fontSize="21" fill={sky}>
          d = 12 m
        </text>
      </g>
      <g opacity={Math.max(0, Math.min(1, (t - 0.55) * 3))}>
        <path d="M-83 0H0M0 0H83" stroke={mint} strokeWidth="5" />
        <path d="M-40 -6l-4 12M44 -6l-4 12" stroke="white" strokeWidth="2.5" />
        <text x="-41" y="-15" fontSize="20" fill={mint}>
          6 m
        </text>
        <text x="41" y="-15" fontSize="20" fill={mint}>
          6 m
        </text>
        <circle r="5" fill="white" />
        <path d="M50 8L107 40H152" stroke={mint} strokeWidth="1.8" />
        <text x="143" y="29" fill={mint}>
          Radius
        </text>
      </g>
    </g>
  )
}
