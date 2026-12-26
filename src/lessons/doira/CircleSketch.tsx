import type { Diagram } from '../../course/types'
import { Guide, colors } from '../../course/Guide'
import { fmt } from '../../lesson/types'
import { SvgStage } from '../../visual/Controls'

type Disk = Extract<Diagram, { kind: 'circle' }>
type Pizzas = Extract<Diagram, { kind: 'pizzas' }>
const { 1: gold, 2: sky, 3: mint } = colors

function PizzaPair({ data: { small, large }, reveal }: { data: Pizzas; reveal: boolean }) {
  const ratio = fmt((large / small) ** 2)
  return (
    <SvgStage
      title="Ikki pitsa"
      desc={
        'Diametrlari ' +
        small +
        ' sm va ' +
        large +
        ' sm.' +
        (reveal ? ' Katta pitsaning yuzi ' + ratio + ' marta katta.' : '')
      }
    >
      {[small, large].map((diameter, i) => {
        const n = i === 0 ? 1 : 2,
          r = diameter * 3.65
        return (
          <g key={diameter} transform={'translate(' + (i === 0 ? 116 : 340) + ' 153)'}>
            <g transform={'scale(' + r / 100 + ')'}>
              <circle r="100" stroke="#e29849" strokeWidth="4" fill="#ffbf6e" />
              <circle r="90" stroke="#ae4629" strokeWidth="5" fill="#ffdb8d" />
              {Array.from({ length: 8 }, (_, k) => (
                <g key={k} transform={'rotate(' + k * 45 + ')'}>
                  <circle cy="-69" r="13" fill="#c95438" stroke="#a43c2b" strokeWidth="2" />
                  <ellipse cy="-44" cx="-7" rx="6" ry="10" transform="rotate(10)" fill="#48914f" />
                  <circle cy="-77" cx="21" r="5" fill="none" stroke="#644241" strokeWidth="4" />
                  <path d="M0 0V-97" transform="rotate(22.5)" stroke="#ab592f" strokeWidth="2" />
                </g>
              ))}
            </g>
            <Guide n={n} x={-82} y={142} reveal={reveal}>
              <path
                d={'M-' + r + ' -15V-119H' + r + 'V-15'}
                stroke={colors[n]}
                strokeWidth="1.8"
                fill="none"
              />
              <text y="-128" fontSize="21">
                d = {diameter} sm
              </text>
              <path d={'M-' + r + ' 0H' + r} stroke="#2d2322" strokeWidth="3" strokeDasharray="5 5" />
              {reveal && (
                <>
                  <path data-draw="" pathLength="1" d={'M0 0H' + r} stroke="#112f48" strokeWidth="5" />
                  <circle r="6" fill="#112f48" />
                  <rect x={r / 2 - 35} y="7" width="70" height="28" rx="6" fill="#14293b" />
                  <text x={r / 2} y="28" fontSize="20">
                    {diameter / 2} sm
                  </text>
                  <text y="150" fontSize="22">
                    {(diameter / 2) ** 2}π sm²
                  </text>
                </>
              )}
            </Guide>
          </g>
        )
      })}
      <Guide n={3} x={103} y={340} reveal={reveal}>
        <text x="249" y="348" fontSize="23">
          {reveal ? (large / 2) ** 2 + 'π ÷ (' + (small / 2) ** 2 + 'π) = ' + ratio : 'S₂ ÷ S₁ = ?'}
        </text>
      </Guide>
    </SvgStage>
  )
}

function PaintCan({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <path d="M-13 0q1 -30 26 0" fill="none" stroke="#bbe2ed" strokeWidth="2" />
      <path d="M-14 0v28q14 6 28 0V0" fill={color} />
      <path d="M-12 5v18" stroke="#112c47" opacity=".3" strokeWidth="4" />
      <ellipse rx="14" ry="4" stroke="#e2ecf3" strokeWidth="2" fill="#207ca2" />
    </g>
  )
}

function Paint({ radius: r, reveal }: { radius: number; reveal: boolean }) {
  const area = 3.14 * r * r
  const full = Math.floor(area / 20)
  return (
    <SvgStage
      title="Maydonni bo‘yash"
      desc={
        'Aylana uzunligi ' +
        2 * r +
        'π m. Har quti 20 m² ga yetadi.' +
        (reveal ? ' Yuzi taxminan ' + fmt(area) + ' m², ' + Math.ceil(area / 20) + ' quti kerak.' : '')
      }
    >
      <g transform="translate(145 178)">
        <circle r="116" fill="#214358" />
        <Guide n={2} x={-86} y={159} reveal={reveal}>
          {reveal && (
            <circle r="57" pathLength="1" data-draw="" stroke="#207fa7" strokeWidth="114" fill="none" />
          )}
          <text y="167" fontSize="22">
            {reveal ? 'S ≈ ' + fmt(area) + ' m²' : 'S = ?'}
          </text>
        </Guide>
        <Guide n={1} x={-73} y={-147} reveal={reveal}>
          <circle r="116" stroke={gold} fill="none" strokeWidth="4" />
          <text y="-140" fontSize="22">
            C = {2 * r}π m
          </text>
          {reveal && (
            <>
              <path d="M0 0h116" stroke={gold} strokeWidth="4" />
              <circle r="6" />
              <text x="54" y="-14">
                r = {r} m
              </text>
            </>
          )}
        </Guide>
      </g>
      <g transform="translate(368 63)">
        <PaintCan x={-55} y={-18} color="#c7dce5" />
        <text x="24" y="6" fontSize="22">
          20 m²
        </text>
        <Guide n={3} x={-62} y={274} reveal={reveal}>
          {reveal && (
            <>
              {Array.from({ length: full }, (_, i) => (
                <PaintCan key={i} x={((i % 5) - 2) * 36} y={64 + 56 * Math.floor(i / 5)} color={sky} />
              ))}
              <text y="183" fill={sky}>
                200 m²
              </text>
              <PaintCan x={-55} y={213} color={mint} />
              <text x="24" y="236">
                0,96 m²
              </text>
            </>
          )}
          <text x="10" y={reveal ? 282 : 145} fontSize="23">
            {reveal ? Math.ceil(area / 20) : '?'} quti
          </text>
        </Guide>
      </g>
    </SvgStage>
  )
}

export function Surface({ scene }: { scene: Disk['scene'] }) {
  if (scene === 'table')
    return (
      <>
        {Array.from({ length: 4 }, (_, i) => (
          <g key={i} transform={'rotate(' + (i * 90 + 45) + ')'}>
            <rect
              x="-32"
              y="-166"
              width="64"
              height="53"
              rx="15"
              stroke="#bc9979"
              strokeWidth="3"
              fill="#875637"
            />
            <path d="M-22 -154h44" stroke="#dfae7c" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        <circle r="126" stroke="#d7975c" strokeWidth="6" fill="#774831" />
        {[-96, -64, -32, 0, 32, 64, 96].map((v) => (
          <path
            key={v}
            d={'M' + v + ' ' + -Math.sqrt(123 ** 2 - v ** 2) + 'v' + 2 * Math.sqrt(123 ** 2 - v ** 2)}
            stroke="#b37c55"
            strokeWidth="2"
            opacity=".45"
          />
        ))}
      </>
    )
  const rug = scene === 'rug'
  return (
    <>
      <circle
        r="126"
        stroke={rug ? '#dd9d7d' : '#479b84'}
        strokeWidth="6"
        fill={rug ? '#663a45' : '#194c43'}
      />
      <circle r="95" stroke={rug ? '#ce866e' : '#55a483'} strokeWidth="2" fill="none" />
      {Array.from({ length: 24 }, (_, i) => (
        <g key={i} transform={'rotate(' + i * 15 + ')'}>
          {rug ? (
            <path d="M0 -119L9 -109 0 -99 -9 -109Z" stroke="#ffbf88" strokeWidth="2" fill="#364b5b" />
          ) : (
            <g transform="translate(0 -110)">
              {[0, 60, 120].map((a) => (
                <ellipse
                  key={a}
                  rx="4"
                  ry="10"
                  transform={'rotate(' + a + ')'}
                  fill={i % 2 ? '#ee978b' : '#f9d89a'}
                />
              ))}
              <circle r="4" fill="#973938" />
            </g>
          )}
        </g>
      ))}
    </>
  )
}

function RadiusSquare({ radius: r, reveal }: { radius: number; reveal: boolean }) {
  return (
    <SvgStage
      title="Doira va kvadrat"
      desc={
        'Radius ' +
        r +
        ' sm.' +
        (reveal ? ' Kvadrat yuzi ' + r * r + ' sm², doira yuzi ' + r * r + 'π sm².' : '')
      }
    >
      <g transform="translate(218 170)">
        <Guide n={3} x={-66} y={171} reveal={reveal}>
          <circle r="132" stroke={mint} strokeWidth="4" fill={reveal ? '#1e685e' : '#1f4557'} />
          <text x="22" y="179" fontSize="23">
            S = {reveal ? r * r : '?'}π sm²
          </text>
        </Guide>
        {reveal && (
          <Guide n={2} x={185} y={-99}>
            <rect
              x="0"
              y="-132"
              width="132"
              height="132"
              stroke={sky}
              fill="#215378"
              fillOpacity=".85"
              strokeWidth="3"
            />
            {Array.from({ length: r - 1 }, (_, i) => (
              <path
                key={i}
                d={'M' + (132 * (i + 1)) / r + ' 0v-132M0 ' + (-132 * (i + 1)) / r + 'h132'}
                opacity=".65"
                stroke={sky}
              />
            ))}
            <text x="185" y="-59" fontSize="22">
              {r * r} sm²
            </text>
          </Guide>
        )}
        <Guide n={1} x={20} y={33} reveal={reveal}>
          <path d="M0 0h132" stroke={gold} strokeWidth="5" data-draw="" pathLength="1" />
          <circle r="6" />
          <text x="87" y="40" fontSize="22">
            r = {r} sm
          </text>
        </Guide>
      </g>
    </SvgStage>
  )
}

export function CircleSketch({ data, reveal }: { data: Disk | Pizzas; reveal: boolean }) {
  if (data.kind === 'pizzas') return <PizzaPair data={data} reveal={reveal} />
  const { scene, radius: r, unit } = data
  if (scene === 'paint') return <Paint radius={r} reveal={reveal} />
  if (scene === 'area') return <RadiusSquare radius={r} reveal={reveal} />
  const table = scene === 'table',
    rug = scene === 'rug'
  const diameter = 'd = ' + fmt(2 * r) + ' ' + unit,
    radius = 'r = ' + fmt(r) + ' ' + unit
  const given = rug ? 'S = ' + r * r + 'π ' + unit + '²' : diameter
  const result = table ? radius : rug ? diameter : 'C = ' + fmt(2 * r) + 'π ' + unit
  return (
    <SvgStage
      title={table ? 'Dumaloq stol' : rug ? 'Dumaloq gilam' : 'Gulzor'}
      desc={given + (reveal ? '. ' + radius + '. ' + result : '')}
    >
      <g transform="translate(240 190)">
        <Surface scene={scene} />
        <Guide n={1} x={-87} y={-159} reveal={reveal}>
          <text y="-151" fontSize="23">
            {given}
          </text>
          {!rug && <path d="M-126 -8V-137H126V-8" fill="none" stroke={gold} strokeWidth="2" />}
          {rug && reveal && <text y="-50">r² = {r * r} dm²</text>}
          {!rug && <path d="M-126 0H126" stroke={gold} strokeWidth="4" />}
        </Guide>
        <Guide n={2} x={rug ? -59 : -56} y={rug ? 36 : -53} reveal={reveal}>
          {(reveal || table) && (
            <>
              <path d="M0 0H-126" stroke={sky} strokeWidth="5" />
              <text x={rug ? 5 : table ? -62 : -53} y={rug ? 43 : -15} fontSize="22">
                {reveal ? (table ? 'r' : radius) : 'r = ?'}
              </text>
              {table && reveal && (
                <text x="63" y="-15" fontSize="22">
                  r
                </text>
              )}
            </>
          )}
        </Guide>
        <Guide n={3} x={-86} y={158} reveal={reveal}>
          {scene === 'garden' ? (
            <circle data-draw="" pathLength="1" r="132" stroke={mint} strokeWidth="5" fill="none" />
          ) : (
            <path
              data-draw=""
              pathLength="1"
              d={rug && !reveal ? 'M-126 0H126' : 'M0 0H126'}
              stroke={mint}
              strokeWidth="5"
            />
          )}
          {rug && reveal && <path d="M-126 10V137H126V10" fill="none" stroke={mint} strokeWidth="2" />}
          <text y="166" fontSize="23">
            {reveal ? result : (table ? 'r' : rug ? 'd' : 'C') + ' = ?'}
          </text>
        </Guide>
        <circle r="6" fill="#fff" />
      </g>
    </SvgStage>
  )
}
