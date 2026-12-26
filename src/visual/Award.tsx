import { useId } from 'react'
import s from './Award.module.css'

// Each lesson has its own engraving cast into the central enamel medallion.
function Emblem({ slug }: { slug: string }) {
  if (slug === 'pifagor')
    return (
      <g strokeLinejoin="round">
        <path d="M-11 8V-10L12 8ZM-11 2h6v6" />
      </g>
    )
  if (slug === 'doira')
    return (
      <g>
        <circle r="11.5" />
        <path d="M0 0L9.2 -6.9" />
        <circle r="1.6" fill="#ffebae" />
      </g>
    )
  return (
    <g strokeLinecap="round">
      <path d="M-14 0H14" strokeWidth="1.4" opacity=".55" />
      <path d="M-14 0C-9.5 -13 -4.5 -13 0 0S9.5 13 14 0" />
    </g>
  )
}

function Burst() {
  const inks = ['#d58a15', '#0a8874', '#eaa62e', '#488da3']
  return (
    <g className={s.burst}>
      {Array.from({ length: 24 }, (_, i) => {
        const angle = (i * Math.PI) / 12
        const x = Math.cos(angle) * (i % 2 ? 150 : 177)
        const y = Math.sin(angle) * (i % 3 ? 115 : 137)
        return (
          <g
            key={i}
            transform={`translate(${160 + x} ${94 + y}) rotate(${i * 47})`}
            fill={inks[i % 4]}
            style={{ animationDelay: 140 + (i % 5) * 31 + 'ms' }}
          >
            {i % 3 === 0 ? (
              <circle r="3" />
            ) : i % 3 === 1 ? (
              <path d="M-4 3L0 -5L4 3Z" />
            ) : (
              <rect x="-2" y="-5" width="4" height="10" rx="1" />
            )}
          </g>
        )
      })}
    </g>
  )
}

export function Award({ slug, celebrate = false }: { slug: string; celebrate?: boolean }) {
  const uid = useId()
  const paint = (name: string) => 'url(#' + uid + name + ')'
  const bowl = 'M101 48C102 100 118 132 153 140H167C202 132 218 100 219 48Z'
  const handle = 'M106 68C93 43 65 51 71 77C76 101 106 103 119 117'
  return (
    <svg
      viewBox="0 0 320 214"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className={s.award}
      data-celebrate={celebrate || undefined}
    >
      <defs>
        <linearGradient id={uid + 'gold'} x2="1" y2=".08">
          <stop stopColor="#c5761e" />
          <stop offset=".14" stopColor="#f3ae36" />
          <stop offset=".29" stopColor="#ffdc78" />
          <stop offset=".47" stopColor="#ffc552" />
          <stop offset=".69" stopColor="#efa133" />
          <stop offset=".87" stopColor="#cb6f1c" />
          <stop offset="1" stopColor="#f8b537" />
        </linearGradient>
        <linearGradient id={uid + 'trim'}>
          <stop stopColor="#bb671c" />
          <stop offset=".18" stopColor="#ffcd5d" />
          <stop offset=".35" stopColor="#fff3b7" />
          <stop offset=".6" stopColor="#ffcd5d" />
          <stop offset=".87" stopColor="#ce7420" />
          <stop offset="1" stopColor="#ffdb75" />
        </linearGradient>
        <linearGradient id={uid + 'jade'} x2=".95" y2=".3">
          <stop stopColor="#218778" />
          <stop offset=".55" stopColor="#096355" />
          <stop offset="1" stopColor="#073933" />
        </linearGradient>
        <clipPath id={uid + 'bowl'}>
          <path d={bowl} />
        </clipPath>
        <path id={uid + 'star'} d="M0 -9Q1 -1 8 0Q1 1 0 9Q-1 1 -8 0Q-1 -1 0 -9Z" />
      </defs>
      {celebrate && <Burst />}
      <g className={s.orbit} stroke="#63948a" strokeWidth="1">
        <circle cx="160" cy="111" r="95" opacity=".26" />
        <path
          d="M28 115H292M160 4V194M43 149L270 38M53 51L273 163"
          strokeDasharray="4 5"
          opacity=".38"
        />
        <ellipse cx="160" cy="108" rx="131" ry="51" transform="rotate(-17 160 108)" opacity=".42" />
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            d={i % 5 ? 'M0 -99v-3' : 'M0 -99v-8'}
            opacity={i % 5 ? 0.4 : 0.72}
            transform={'translate(160 111) rotate(' + i * 6 + ')'}
          />
        ))}
      </g>
      <g className={s.stars}>
        <use href={'#' + uid + 'star'} transform="translate(60 40) scale(1.18)" fill="#d9962e" />
        <use href={'#' + uid + 'star'} transform="translate(267 117)" fill="#118270" />
        <use href={'#' + uid + 'star'} transform="translate(80 149) scale(.8)" fill="#118270" />
        <use href={'#' + uid + 'star'} transform="translate(222 25) scale(.75)" fill="#d9962e" />
        <circle cx="41" cy="115" r="3" fill="#0b796a" />
        <circle cx="251" cy="47" r="3.5" fill="#e2a443" />
        <circle cx="233" cy="162" r="2.6" fill="#dc9527" />
      </g>
      <ellipse cx="160" cy="195" rx="85" ry="6" fill="#134d44" opacity=".09" />
      <ellipse cx="160" cy="195" rx="57" ry="3" fill="#134d44" opacity=".15" />
      <g className={s.cup} strokeLinejoin="round" strokeLinecap="round">
        {[1, -1].map((side) => (
          <g key={side} transform={side === 1 ? '' : 'translate(320 0) scale(-1 1)'}>
            <path d={handle} stroke="#9e561a" strokeWidth="11" />
            <path d={handle} stroke={paint('gold')} strokeWidth="8" />
            <path d="M103 67C92 47 67 52 73 76Q76 86 87 91" stroke="#ffe59b" strokeWidth="2.4" />
            <circle cx="105" cy="67" r="7" stroke="#a96219" fill={paint('trim')} />
          </g>
        ))}
        <path
          d="M152 135Q157 158 137 165V169H183V165Q163 158 168 135Z"
          fill={paint('trim')}
          stroke="#a85f1d"
          strokeWidth="1.6"
        />
        <rect
          x="147"
          y="139"
          width="26"
          height="7"
          rx="3.5"
          fill={paint('trim')}
          stroke="#a65c1c"
          strokeWidth="1.4"
        />
        <path d={bowl} fill={paint('gold')} stroke="#9e581d" strokeWidth="1.8" />
        <g clipPath={paint('bowl')}>
          <path d="M104 51H216V59Q160 65 104 59Z" fill="#aa5b16" opacity=".42" />
          <path
            d="M112 58C116 107 133 125 146 132C131 110 128 86 126 58Z"
            fill="#fff3b1"
            opacity=".65"
          />
          <path d="M205 58C201 98 190 130 164 141Q215 133 220 58Z" fill="#974519" opacity=".23" />
          <path d="M108 66Q109 80 114 92" stroke="#fff1a7" strokeWidth="3.5" />
          <path d="M106 99Q160 167 215 99Q190 170 110 150Z" fill="#b85d19" opacity=".32" />
          <path className={s.glint} d="M30 150L82 39H105L53 150Z" fill="white" />
        </g>
        <rect
          x="95"
          y="40"
          width="130"
          height="14"
          rx="6"
          stroke="#a75b1e"
          strokeWidth="1.8"
          fill={paint('trim')}
        />
        <path d="M100 44H218" stroke="#fff2ad" strokeWidth="2.5" />
        <path d="M102 51H220" stroke="#b95913" opacity=".55" strokeWidth="1.6" />
        <g transform="translate(160 94)">
          <circle cy="2" r="26" fill="#a45815" opacity=".55" />
          <circle r="26" fill={paint('trim')} stroke="#b36921" strokeWidth="1.2" />
          <circle r="22.5" fill={paint('jade')} stroke="#ffe098" strokeWidth="1.5" />
          <circle r="19" stroke="#ffe69d" strokeWidth="1.2" strokeDasharray=".5 3.2" opacity=".78" />
          <g stroke="#fff0b0" strokeWidth="2.8">
            <Emblem slug={slug} />
          </g>
        </g>
        <rect
          x="130"
          y="164"
          width="60"
          height="7"
          rx="3.5"
          fill={paint('trim')}
          stroke="#a75b1e"
          strokeWidth="1.5"
        />
        <path d="M120 170H200L205 192H115Z" fill={paint('jade')} stroke="#083e37" strokeWidth="1.8" />
        <path d="M124 173H140L134 191H119Z" fill="#29a588" opacity=".56" />
        <path d="M121 173H199" stroke="#52b39b" strokeWidth="1.5" />
        <rect x="110" y="189" width="100" height="7" rx="2.5" fill="#103f3b" />
        <path d="M114 190H206" stroke="#318577" strokeWidth="1.8" />
        <path
          d="M138 180H152M168 180H182M160 176L164 180L160 184L156 180Z"
          fill="#f3c369"
          stroke="#f3c369"
          strokeWidth="1.6"
        />
      </g>
    </svg>
  )
}
