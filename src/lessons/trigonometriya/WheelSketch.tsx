import { useImperativeHandle, type Ref } from 'react'
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import { Guide, colors } from '../../course/Guide'
import type { Diagram } from '../../course/types'
import { fmt } from '../../lesson/types'
import { SvgStage, useMotion } from '../../visual/Controls'
import { screen, cabinHeight } from './geometry'
import s from './WheelSketch.module.css'

export function Cabins({
  cx,
  cy,
  r,
  d,
  highlight = [],
}: {
  cx: number
  cy: number
  r: number
  d: number
  highlight?: number[]
}) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="#5681bb13" stroke="#90b5d3" strokeWidth="3" />
      <circle cx={cx} cy={cy} r={r - 13} fill="none" stroke="#5784a5" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const { x, y } = screen(d + i * 30, cx, cy, r)
        const lit = highlight.includes(i)
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#6995b6" opacity=".65" strokeWidth="1.7" />
            <g transform={'translate(' + x + ' ' + y + ')'}>
              <path d="M-9 -5L0 -16L9 -5" stroke="#b1c7db" fill="none" strokeWidth="1.8" />
              <rect
                x="-12"
                y="-8"
                width="24"
                height="17"
                rx="5"
                fill={lit ? '#ffc249' : '#2e5e84'}
                stroke={lit ? '#fff5b4' : '#9ab6cf'}
                strokeWidth={lit ? 2.5 : 1.6}
              />
              <rect x="-8" y="-5" width="16" height="8" rx="2" fill={lit ? '#704423' : '#12293e'} />
              <path d="M0 -5V3" stroke={lit ? '#ffd269' : '#89aac8'} strokeWidth="2" />
            </g>
          </g>
        )
      })}
    </>
  )
}

type Wheel = Extract<Diagram, { kind: 'wheel' }>
export function WheelSketch({
  data,
  reveal,
  restore,
  onReplay,
}: {
  data: Wheel
  reveal: boolean
  restore: Ref<() => void>
  onReplay: () => void
}) {
  const { height, radius, angle } = data
  const motion = useMotion(1, 5.5)
  useImperativeHandle(restore, () => () => motion.seek(1))
  const d = angle * motion.t
  const cx = 210,
    cy = 164,
    r = 110,
    ground = cy + (height * r) / radius
  const cabin = screen(d, cx, cy, r),
    end = screen(angle, cx, cy, r)
  const finalHeight = cabinHeight(height, radius, angle),
    drop = height - finalHeight,
    arc = screen(angle, cx, cy, r + 25)
  const { 1: gold, 2: sky, 3: mint } = colors
  const atEnd = motion.t === 1
  const manual = matchMedia('(prefers-reduced-motion: reduce)').matches
  const label =
    manual && atEnd
      ? 'Boshlang‘ich holat'
      : motion.playing
        ? 'Pauza'
        : atEnd
          ? 'Aylantiring'
          : 'Davom etish'
  return (
    <>
      <SvgStage
        title="Charxpalak"
        desc={
          'Kabina o‘ng chetdan soat miliga teskari ' +
          angle +
          '° aylanadi. Markaz yerdan ' +
          height +
          ' m, radius ' +
          radius +
          ' m.' +
          (!atEnd
            ? ' Hozirgi burchak ' + Math.round(d) + '°.'
            : reveal
              ? ' Kabina markazdan ' +
                fmt(drop) +
                ' m pastda, yerdan ' +
                fmt(finalHeight) +
                ' m balandda.'
              : '')
        }
      >
        <g fill="#d2e7fb" opacity=".55">
          {Array.from({ length: 27 }, (_, i) => (
            <circle
              key={i}
              cx={14 + ((i * 137) % 450)}
              cy={12 + ((i * 63) % 265)}
              r={i % 5 === 0 ? 1.8 : 1}
            />
          ))}
        </g>
        <path
          d="M0 329V294H19V276H37V284H64V305H100V273H114V254H129V300H160V329M260 329V305H297V288H318V276H335V302H366V294H393V307H429V285H451V260H470V296H480V329"
          fill="#345570"
          opacity=".6"
        />
        <path d={'M0 ' + ground + 'H480'} stroke="#a4bdc8" strokeWidth="3" />
        <path
          d={'M146 ' + ground + 'L210 164L274 ' + ground}
          fill="none"
          stroke="#7898b0"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path d="M130 326h34M256 326h34" stroke="#9bb6cb" strokeWidth="6" />
        <text x="210" y="357" fontSize="20">
          Yer
        </text>
        <g data-step={reveal && atEnd ? 3 : undefined}>
          <path d="M35 164V329M28 164H42M28 329H42" stroke="#d7e3ed" strokeWidth="2.5" fill="none" />
          <text x="70" y="254" fontSize="21">
            {height} m
          </text>
        </g>
        <Cabins cx={cx} cy={cy} r={r} d={d} highlight={[0]} />
        <path d="M35 164H370" stroke="#d9e7f2" strokeDasharray="5 6" strokeWidth="1.7" />
        <text x="365" y="143" className={s.label}>
          0°
        </text>
        <Guide n={1} x={44} y={46} reveal={reveal && atEnd}>
          <text x="86" y="53" fontSize="22">
            {atEnd ? angle : Math.round(d)}°
          </text>
          {atEnd && <path d="M110 50L124 58" stroke={gold} strokeWidth="1.7" />}
          <path
            d={'M345 164 A135 135 0 1 0 ' + arc.x + ' ' + arc.y}
            stroke={gold}
            strokeWidth="2"
            strokeDasharray="5 5"
            fill="none"
            opacity=".75"
          />
          <path
            d={'M345 164 A135 135 0 1 0 ' + arc.x + ' ' + arc.y}
            stroke={gold}
            strokeWidth="3"
            strokeDasharray={motion.t + ' 1'}
            pathLength="1"
            fill="none"
          />
          <path d="M314 238L328 229L326 245ZM343 118L331 106L330 123Z" />
          {reveal && atEnd && (
            <>
              <path d={'M210 164H' + end.x + 'V' + end.y + 'Z'} fillOpacity=".15" />
              <path
                data-draw=""
                pathLength="1"
                d="M252 164A42 42 0 0 1 246.37 185"
                stroke={gold}
                strokeWidth="3"
                fill="none"
              />
              <text x="277" y="188" className={s.label}>
                30°
              </text>
            </>
          )}
        </Guide>
        {atEnd ? (
          <>
            <Guide n={2} x={400} y={191.5} reveal={reveal}>
              <path d={'M210 164L' + end.x + ' ' + end.y} stroke={sky} strokeWidth="4" fill="none" />
              <text
                transform={'translate(210 164) rotate(' + (360 - angle) + ')'}
                x="57"
                y="25"
                className={s.label}
              >
                r = {radius} m
              </text>
              {reveal && (
                <>
                  <path
                    data-draw=""
                    pathLength="1"
                    d={'M' + end.x + ' 164V' + end.y}
                    stroke={sky}
                    strokeWidth="4"
                  />
                  <path
                    d={'M' + (end.x - 11) + ' 164v11h11'}
                    fill="none"
                    stroke={sky}
                    strokeWidth="2"
                  />
                  <path
                    d={'M370 164V' + end.y + 'M364 164h12'}
                    fill="none"
                    stroke={sky}
                    strokeWidth="3"
                  />
                  <text x="439" y="199" fontSize="22">
                    {fmt(drop)} m
                  </text>
                </>
              )}
            </Guide>
            <Guide n={3} x={400} y={273} reveal={reveal}>
              <path
                d={'M' + end.x + ' ' + end.y + 'H370'}
                stroke={mint}
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <path
                data-draw=""
                pathLength="1"
                d={'M370 ' + ground + 'V' + end.y}
                stroke={mint}
                strokeWidth="3"
              />
              <path d={'M362 ' + end.y + 'h16M362 ' + ground + 'h16'} stroke={mint} strokeWidth="3" />
              <text x={reveal ? 442 : 418} y="281" fontSize="22">
                {reveal ? fmt(finalHeight) + ' m' : 'h = ?'}
              </text>
            </Guide>
          </>
        ) : (
          <>
            <path d={'M210 164L' + cabin.x + ' ' + cabin.y} stroke={gold} strokeWidth="3" />
            <path
              d={'M' + cabin.x + ' ' + cabin.y + 'H385'}
              fill="none"
              stroke={mint}
              strokeWidth="2"
              strokeDasharray="5 6"
            />
            <path
              d={'M385 ' + ground + 'V' + cabin.y + 'm-6 0h12'}
              fill="none"
              stroke={mint}
              strokeWidth="3"
            />
            <text x="432" y={(ground + cabin.y) / 2 + 7} fill={mint} fontSize="21">
              {reveal ? fmt(cabinHeight(height, radius, d), 1) + ' m' : 'h = ?'}
            </text>
          </>
        )}
        <circle cx={cx} cy={cy} r="8" fill="#f3fbff" stroke="#163047" strokeWidth="3" />
        <circle cx={cabin.x} cy={cabin.y} r="4" fill="#fff6a6" data-cabin="" />
      </SvgStage>
      <div className={s.playback} onPointerDown={onReplay} onKeyDown={onReplay}>
        <button
          type="button"
          aria-label={label}
          title={label}
          onClick={() => {
            if (manual) motion.seek(atEnd ? 0 : 1)
            else if (motion.playing) motion.pause()
            else motion.play()
          }}
        >
          {manual && atEnd ? <RotateCcw /> : motion.playing ? <Pause /> : <Play fill="currentColor" />}
        </button>
        <input
          type="range"
          min={0}
          max={angle}
          step={1}
          aria-label="Kabinaning burilish burchagi"
          aria-valuetext={Math.round(d) + '°'}
          value={Math.round(d)}
          onPointerDown={motion.pause}
          onChange={(e) => motion.seek(e.currentTarget.valueAsNumber / angle)}
        />
        <output>{Math.round(d)}°</output>
        <button
          type="button"
          title="Oxirgi holat"
          aria-label="Oxirgi holat"
          onClick={() => motion.seek(1)}
          disabled={atEnd}
        >
          <SkipForward />
        </button>
      </div>
    </>
  )
}
