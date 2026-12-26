const range = (n: number) => Array.from({ length: n }, (_, i) => i)
export function Hero() {
  // The compass needle is the circle centre. The pencil and its antipode span the hypotenuse.
  const radius = 108,
    rise = Math.sqrt(radius ** 2 - 100 ** 2)
  const left = 154 - rise,
    bottom = 154 + rise
  const arm = (dx: number, dy: number) =>
    'rotate(' + (-Math.atan2(dx, dy) * 180) / Math.PI + ') scale(1 ' + Math.hypot(dx, dy) / 158 + ')'
  return (
    <svg viewBox="0 0 480 292" fill="none" aria-hidden="true">
      <defs>
        <pattern id="draft" x="6" y="10" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="#59847c" opacity=".34" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".42" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="paper">
          <ellipse cx="225" cy="147" rx="245" ry="155" fill="url(#fade)" />
        </mask>
        <linearGradient id="arm" x2="1" y2="0">
          <stop stopColor="#0d4948" />
          <stop offset=".16" stopColor="#168373" />
          <stop offset=".22" stopColor="#24a08a" />
          <stop offset=".66" stopColor="#168473" />
          <stop offset=".67" stopColor="#08665b" />
          <stop offset="1" stopColor="#084541" />
        </linearGradient>
        <linearGradient id="brass" x2="1" y2=".3">
          <stop stopColor="#bc7421" />
          <stop offset=".38" stopColor="#ffdc84" />
          <stop offset=".65" stopColor="#efb34d" />
          <stop offset="1" stopColor="#aa5f1c" />
        </linearGradient>
      </defs>
      <path d="M0 0H480V292H0Z" mask="url(#paper)" fill="url(#draft)" />
      <g stroke="#6b9187" strokeWidth="1.1">
        <path d="M44 154H402M222 11V285" strokeDasharray="5 6" />
        <path d="M70 59C205 -30 410 6 373 232M68 246Q203 127 413 112" opacity=".48" />
        <path d="M52 279L295 17M81 97L391 223" opacity=".64" />
        {range(72).map((i) => (
          <path
            key={i}
            transform={'translate(222 154) rotate(' + i * 5 + ')'}
            d={i % 9 ? 'M114 0h3' : 'M114 0h9'}
            opacity=".65"
          />
        ))}
      </g>
      <circle
        cx="222"
        cy="154"
        r={radius}
        stroke="#177d70"
        strokeWidth="2"
        data-draw=""
        pathLength="1"
        transform="rotate(22.19 222 154)"
      />
      <path
        d={'M122 ' + left + 'V' + bottom + 'H322Z'}
        fill="#f3b443"
        fillOpacity=".22"
        stroke="#c27c22"
        strokeWidth="2"
      />
      <path d={'M122 ' + (bottom - 13) + 'h13v13'} stroke="#a36a22" strokeWidth="1.5" />
      <path
        d={'M270 ' + bottom + 'a52 52 0 0 1 3.86 -19.64L322 ' + bottom + 'Z'}
        fill="#dda341"
        fillOpacity=".4"
        stroke="#be7a20"
      />
      <g fill="#153f40" fontFamily="Georgia, serif" fontStyle="italic" fontSize="19">
        <text x="96" y="108">
          A
        </text>
        <text x="97" y="215">
          B
        </text>
        <text x="334" y="211">
          C
        </text>
        <text x="214" y="180">
          O
        </text>
        <text x="250" y="189" fill="#955f16">
          α
        </text>
      </g>
      {[
        [122, left],
        [122, bottom],
        [322, bottom],
        [222, 154],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#133f41" />
      ))}
      <g transform="translate(328 37)" style={{ filter: 'drop-shadow(3px 4px 2px #29433127)' }}>
        <g transform="rotate(22.2)">
          <rect x="-7" y="-35" width="14" height="30" rx="4" fill="url(#arm)" stroke="#114447" />
          <path d="M-7 -26H7M-7 -21H7" stroke="#e1a650" strokeWidth="2" />
          <rect x="-50" y="68" width="100" height="4" rx="2" fill="url(#brass)" />
          <rect x="-6" y="57" width="12" height="26" rx="3" fill="url(#brass)" stroke="#955e1e" />
          {range(5).map((i) => (
            <path key={i} d={'M-5 ' + (61 + 4.5 * i) + 'h10'} stroke="#955e1e" />
          ))}
        </g>
        <g transform={arm(-106, 117)}>
          <path d="M-3 116H3L0 158Z" fill="#274344" />
          <path d="M-10 0H10L6 121H-6Z" fill="url(#arm)" stroke="#0a4640" />
          <path d="M-7 113H7L5 133H-5Z" fill="url(#brass)" stroke="#985d19" />
          <circle cy="120" r="2.6" fill="#623f25" />
        </g>
        <g transform={arm(-6, bottom - 37)}>
          <path d="M-11 0H11L7 115H-7Z" fill="url(#arm)" stroke="#0a4640" />
          <path d="M-6 96H6V137L0 158L-6 137Z" fill="#edb34b" stroke="#83541d" />
          <path d="M0 137H6L0 158L-6 137Z" fill="#f1d8ae" />
          <path d="M-2.7 149H2.7L0 158Z" fill="#192d3a" />
          <rect x="-11" y="94" width="22" height="22" rx="4" fill="url(#brass)" stroke="#84521a" />
          <circle cy="105" r="5" fill="#f8d582" stroke="#956725" />
          <path d="M-3 103L3 107" stroke="#805525" strokeWidth="2" />
        </g>
        <circle r="19" fill="#0b4644" />
        <circle r="16" stroke="#408679" strokeWidth="2" />
        <circle r="11" fill="url(#brass)" stroke="#442f19" />
        <circle r="6" fill="none" stroke="#966320" />
        <path d="M-3 3L3 -3" stroke="#653e13" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  )
}
const blue = '#50caff',
  yellow = '#ffce55',
  pink = '#ff719c',
  mint = '#45e7cc'
function Squares() {
  return (
    <g transform="translate(152 125) scale(.76)" strokeWidth="2" strokeLinejoin="round">
      {[
        [-60, 0, 60, blue, 'a²'],
        [0, 0, 80, yellow, 'b²'],
        [0, -100, 100, pink, 'c²'],
      ].map(([x, , l, color, name], i) => (
        <g
          key={i}
          transform={
            i === 2
              ? 'translate(0 -60) rotate(36.869898)'
              : 'translate(' + x + ' ' + (i === 0 ? -60 : 0) + ')'
          }
        >
          <rect
            x="0"
            y={i === 2 ? -100 : 0}
            width={l}
            height={l}
            stroke={String(color)}
            fill={String(color)}
            fillOpacity=".24"
            rx="1"
          />
          <text
            transform={
              'translate(' +
              Number(l) / 2 +
              ' ' +
              (i === 2 ? -50 : Number(l) / 2) +
              ') rotate(' +
              (i === 2 ? -36.87 : 0) +
              ')'
            }
            y="7"
            fill={String(color)}
            fontSize="25"
          >
            {name}
          </text>
        </g>
      ))}
      <path d="M0 0V-60L80 0Z" fill="#f3f6ff" fillOpacity=".14" />
      <path d="M0 -11H11V0" fill="none" stroke="white" />
    </g>
  )
}
function Disc() {
  return (
    <g transform="translate(180 107)" strokeLinejoin="round">
      {range(12).map((i) => (
        <path
          key={i}
          transform={'rotate(' + (i * 30 - 90) + ') translate(' + (i === 0 ? 13 : 0) + ' 0)'}
          d="M0 0L71 -19.024A73.5 73.5 0 0 1 71 19.024Z"
          fill={i === 0 ? yellow : i % 2 ? '#24b5ba' : '#257c94'}
          stroke="#101827"
          strokeWidth="2"
        />
      ))}
      <circle
        r="73.5"
        fill="none"
        stroke={mint}
        strokeWidth="2"
        strokeDasharray="423.3 39"
        transform="rotate(-75)"
      />
      <path d="M0 0H73" stroke="white" strokeWidth="2.5" />
      <circle r="4" fill="white" />
      <text x="37" y="-8" fontSize="24" fill="white">
        r
      </text>
      <path
        d="M-91 -13A92 92 0 0 1 -42 -82M91 13A92 92 0 0 1 42 82"
        stroke={mint}
        strokeDasharray="4 5"
        fill="none"
      />
    </g>
  )
}
function Wave() {
  return (
    <g transform="translate(93 104)">
      <path
        d="M-72 0H244l-6 -4m6 4-6 4M0 74V-76l-4 6m4-6 4 6M82 -64V64"
        fill="none"
        stroke="#90a0bc"
        strokeWidth="1.4"
      />
      <circle r="56" fill="#9475ff" fillOpacity=".11" stroke="#ac8dff" strokeWidth="2.5" />
      <path d="M0 0L28 -48.497" stroke="white" strokeWidth="2.4" />
      <path d="M28 0V-48.497H107V0" stroke={mint} strokeDasharray="4 4" strokeWidth="1.7" fill="none" />
      <path d="M19 0A19 19 0 0 0 9.5 -16.454" stroke={yellow} fill="none" strokeWidth="2" />
      <path
        d={range(151)
          .map((i) => (i ? 'L' : 'M') + (82 + i) + ' ' + -56 * Math.sin((i * Math.PI) / 75))
          .join('')}
        fill="none"
        stroke={mint}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {[28, 107].map((x) => (
        <circle key={x} cx={x} cy="-48.497" r="5.6" fill={yellow} stroke="#fff4b8" strokeWidth="1.4" />
      ))}
      <circle r="3" fill="white" />
      <text x="39" y="-9" fontSize="20" fill={yellow}>
        θ
      </text>
    </g>
  )
}
export function Thumbnail({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 360 204"
      aria-hidden="true"
      textAnchor="middle"
      fontStyle="italic"
      fontFamily="Georgia,serif"
    >
      {[<Squares />, <Disc />, <Wave />][index]}
    </svg>
  )
}
