import type { Diagram } from '../../course/types'
import { Guide, colors } from '../../course/Guide'
import { SvgStage } from '../../visual/Controls'
import { fmt } from '../../lesson/types'
type Triangle = Extract<Diagram, { kind: 'triangle' }>
type Props = { data: Triangle; reveal: boolean }
const { 1: gold, 2: sky, 3: mint } = colors
// The radical and the number rotate together, including in WebKit.
function HypotenuseLabel({ label }: { label: string }) {
  const match = label.match(/^(.+)√([\d.,]+)(.*)$/)
  if (!match)
    return (
      <text y="-19" fill={mint}>
        {label}
      </text>
    )
  const [, prefix, digits, unit] = match
  const width = digits.length * 11
  return (
    <g
      transform={'translate(' + (-8 - width / 2) + ' -19)'}
      fill={mint}
      fontSize="21"
      aria-label={label}
    >
      <text x="-2" textAnchor="end">
        {prefix.trimEnd()}
      </text>
      <path
        d={'M0 -6L3 -8 7 1 13 -17H' + (17 + width)}
        fill="none"
        stroke={mint}
        strokeWidth="1.85"
        strokeLinejoin="round"
      />
      <text x="15" textAnchor="start" textLength={width} lengthAdjust="spacingAndGlyphs">
        {digits}
      </text>
      {unit && (
        <text x={21 + width} textAnchor="start">
          {unit.trim()}
        </text>
      )}
    </g>
  )
}
function Roof({
  data: { a, b, wallHeight },
  reveal,
}: {
  data: Extract<Triangle, { scene: 'roof' }>
  reveal: boolean
}) {
  const scale = 12.5,
    base = a * scale,
    rise = b * scale,
    wall = wallHeight * scale
  const slope = Math.hypot(a, b)
  const angle = (Math.atan2(b, a) * 180) / Math.PI
  return (
    <SvgStage
      title="Uyning yerdan cho‘qqigacha balandligi"
      desc={
        'Devor ' +
        wallHeight +
        ' m. Tom asosi ' +
        2 * a +
        ' m. Ikkala qiya tomon ' +
        slope +
        ' m.' +
        (reveal ? ' Tom ' + b + ' m. Jami ' + (wallHeight + b) + ' m.' : '')
      }
    >
      <g transform="translate(207 187)" strokeLinejoin="round">
        <path d={'M-190 ' + wall + 'H222'} stroke="#94aec1" strokeWidth="3" />
        <rect x="-140" width="280" height={wall} fill="#28425a" stroke="#7993ae" strokeWidth="3" />
        {[-83, 83].map((x) => (
          <g key={x} transform={'translate(' + x + ' 51)'}>
            <rect
              x="-20"
              y="-16"
              width="40"
              height="32"
              fill="#efc688"
              stroke="#88a5bc"
              strokeWidth="3"
            />
            <path d="M0 -16V16M-20 0H20" stroke="#395263" strokeWidth="3" />
          </g>
        ))}
        <rect
          x="-18"
          y={wall - 52}
          width="36"
          height="52"
          stroke="#839fb8"
          strokeWidth="2"
          fill="#15293b"
        />
        <circle cx="9" cy={wall - 24} r="2" fill={gold} />
        <path
          d={'M-' + base + ' 0L0 -' + rise + 'L' + base + ' 0Z'}
          fill="#704945"
          stroke="#df9875"
          strokeWidth="6"
        />
        <path d={'M0 -' + rise + 'L' + base + ' 0H0Z'} fill="#28536c" />
        <text transform={'translate(-85 -50) rotate(-' + angle + ')'} fill="#ffbf9b">
          {slope} m
        </text>
        <Guide n={1} reveal={reveal} x={-54} y={128}>
          <path d={'M-' + base + ' 0H' + base} stroke={gold} strokeWidth="4" />
          <path
            d={'M-' + base + ' 8V105H' + base + 'V8'}
            stroke={gold}
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="5 3"
          />
          <text y="135" fontSize="22">
            {2 * a} m
          </text>
          {reveal && (
            <>
              <path d="M-73 -6l-4 12M77 -6l-4 12" stroke={gold} strokeWidth="3" />
              <text x="-76" y="24">
                {a} m
              </text>
              <text x="76" y="24">
                {a} m
              </text>
            </>
          )}
        </Guide>
        <Guide n={2} reveal={reveal} x={121} y={-59}>
          <path d={'M0 -' + rise + 'L' + base + ' 0'} stroke={sky} strokeWidth="5" />
          <text transform={'translate(83 -51) rotate(' + angle + ')'}>{slope} m</text>
          <path data-draw="" pathLength="1" d={'M0 0V-' + rise} stroke={sky} strokeWidth="4" />
          <path d="M0 -13H13V0" fill="none" stroke="white" strokeWidth="2" />
          <text x="-36" y="-13">
            {reveal ? b + ' m' : 'h = ?'}
          </text>
        </Guide>
        <Guide n={3} reveal={reveal} x={201} y={-91}>
          <path d={'M-178 0h16m-8 0V' + wall + 'm-8 0h16'} stroke={mint} strokeWidth="3" fill="none" />
          <text transform={'translate(-181 ' + wall / 2 + ') rotate(-90)'}>{wallHeight} m</text>
          <path
            d={'M0 -' + rise + 'H58M143 -' + rise + 'H202M' + base + ' 0H202'}
            fill="none"
            stroke={mint}
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            d={'M192 -' + rise + 'h20m-10 0V' + wall + 'm-10 0h20'}
            stroke={mint}
            strokeWidth="3"
            fill="none"
          />
          <text transform={'translate(231 ' + (wall - rise) / 2 + ') rotate(-90)'} fontSize="22">
            {reveal ? 'H = ' + (wallHeight + b) + ' m' : 'H = ?'}
          </text>
          <text x="201" y={wall + 25} fill="#bfd3df">
            Yer
          </text>
        </Guide>
      </g>
    </SvgStage>
  )
}
function Ladder({ data: { a, b }, reveal }: Props) {
  const x = a * 29,
    y = b * 29,
    c = Math.hypot(a, b)
  return (
    <SvgStage
      title="Devorga suyangan narvon"
      desc={c + ' m narvon, devorgacha ' + a + ' m.' + (reveal ? ' Balandlik ' + b + ' m.' : '')}
    >
      <g transform="translate(159 295)">
        <path d="M-34 -264H0V0H-34Z" fill="#445f74" />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={'M-34 ' + -26 * i + 'h34'} stroke="#25384a" strokeWidth="2" />
        ))}
        <path d="M-115 0H280" stroke="#94a9bc" strokeWidth="3" />
        <Guide n={1} reveal={reveal} x={114} y={-187}>
          <g
            transform={'translate(0 ' + -y + ') rotate(' + (-Math.atan2(a, b) * 180) / Math.PI + ')'}
            stroke={gold}
            strokeWidth="4"
            strokeLinecap="round"
          >
            <path d={'M-8 0v' + c * 29 + 'M8 0v' + c * 29} />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d={'M-8 ' + ((i + 1) * c * 29) / 13 + 'h16'} strokeWidth="3" />
            ))}
            <text x="23" y={(c * 29) / 2 + 6} textAnchor="start" stroke="none" fontSize="22">
              {c} m
            </text>
          </g>
        </Guide>
        <Guide n={2} reveal={reveal} x={48} y={34}>
          <path d={'M0 0H' + x} stroke={sky} strokeWidth="5" />
          <text x={x / 2} y="41" fontSize="22">
            {a} m
          </text>
        </Guide>
        <Guide n={3} reveal={reveal} x={-86} y={-148}>
          <path data-draw="" pathLength="1" d={'M0 0V-' + y} stroke={mint} strokeWidth="5" />
          <path d={'M-48 0V-' + y + 'm-6 0h12M-54 0h12'} stroke={mint} strokeWidth="2" fill="none" />
          <text x="-86" y="-108" fontSize="23">
            {reveal ? b + ' m' : '? m'}
          </text>
        </Guide>
        <path d="M0 -18H18V0" stroke="white" strokeWidth="2" fill="none" />
      </g>
    </SvgStage>
  )
}
export function TriangleSketch({ data, reveal }: Props) {
  if (data.scene === 'roof') return <Roof data={data} reveal={reveal} />
  if (data.scene === 'ladder') return <Ladder data={data} reveal={reveal} />
  const { a, b, hide, unit = '', scene } = data
  const c = Math.hypot(a, b),
    scale = Math.min(249 / a, 204 / b),
    x = a * scale,
    y = b * scale
  const length = Number.isInteger(c) ? fmt(c) : a === b ? fmt(a) + '√2' : '√' + (a * a + b * b)
  const A = 'a = ' + a + unit,
    B = 'b = ' + b + unit,
    C = 'c = ' + (hide && !reveal ? '?' : length + unit)
  const isScreen = scene === 'screen',
    isSquare = scene === 'square'
  return (
    <SvgStage
      title={
        isScreen ? 'Ekran diagonali' : isSquare ? 'Kvadrat diagonali' : 'To‘g‘ri burchakli uchburchak'
      }
      desc={[A, B, C].join(', ')}
    >
      <g transform={'translate(' + (264 - x / 2) + ' ' + ((isScreen ? 142 : 181) + y / 2) + ')'}>
        {isScreen && (
          <>
            <rect
              x="-8"
              y={-y - 8}
              width={x + 16}
              height={y + 16}
              rx="8"
              stroke="#aec4d5"
              strokeWidth="4"
              fill="#214566"
            />
            <path
              transform={'translate(' + x / 2 + ' 8)'}
              d="M-18 0v58l-35 9h106l-35 -9V0"
              fill="#5a758c"
            />
            <path
              transform={'translate(' + x / 2 + ' 76)'}
              d="M-54 0H54"
              stroke="#adc5d4"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </>
        )}
        {(isSquare || isScreen) && (
          <path d={'M0 ' + -y + 'H' + x + 'V0'} stroke="#a9bbd4" strokeWidth="2" fill="none" />
        )}
        <path d={'M0 0H' + x + 'L0 ' + -y + 'Z'} fill={reveal ? '#83c4fc28' : '#96aaff15'} />
        <Guide n={1} x={x / 2 - (unit ? 70 : 52)} y={isScreen ? 116 : 38} reveal={reveal}>
          <path d={'M0 0H' + x} stroke={gold} strokeWidth="5" />
          <text y={isScreen ? 123 : 45} x={x / 2} fontSize="22">
            {A}
          </text>
        </Guide>
        <Guide n={2} x={-64} y={-y / 2 - 34} reveal={reveal}>
          <path d={'M0 0V' + -y} stroke={sky} strokeWidth="5" />
          <text x={-18} textAnchor="end" y={-y / 2 + 6} fontSize="22">
            {B}
          </text>
        </Guide>
        <Guide n={3} x={x / 2 + 76} y={-y / 2 - 58} reveal={reveal}>
          <path
            data-draw=""
            pathLength="1"
            d={'M0 ' + -y + 'L' + x + ' 0'}
            stroke={mint}
            strokeWidth={reveal ? 6 : 4}
          />
          <g
            transform={
              'translate(' +
              x / 2 +
              ' ' +
              -y / 2 +
              ') rotate(' +
              (Math.atan2(b, a) * 180) / Math.PI +
              ')'
            }
          >
            <HypotenuseLabel label={C} />
          </g>
        </Guide>
        <path d="M0 -18H18V0" fill="none" stroke="white" strokeWidth="2" />
      </g>
    </SvgStage>
  )
}
