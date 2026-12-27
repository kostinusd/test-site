import { useId } from 'react'
import type { ArtKind } from './data'

interface ArtProps {
  kind: ArtKind
  className?: string
  label?: string
}

interface WindowsProps {
  x: number
  y: number
  cols: number
  rows: number
  dx?: number
  dy?: number
  w?: number
  h?: number
  lit?: number[]
}

function Windows({ x, y, cols, rows, dx = 22, dy = 26, w = 12, h = 16, lit = [] }: WindowsProps) {
  const cells = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c
      cells.push(
        <rect
          key={i}
          x={x + c * dx}
          y={y + r * dy}
          width={w}
          height={h}
          rx={1}
          className={lit.includes(i) ? 'art-window-lit' : 'art-window'}
        />,
      )
    }
  }
  return <g>{cells}</g>
}

function Scene({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case 'classic':
      return (
        <g>
          <rect x="70" y="70" width="260" height="190" className="art-building" strokeWidth="1.6" />
          <rect x="60" y="58" width="280" height="14" className="art-building-2" strokeWidth="1.6" />
          <path d="M150 58 V40 H250 V58" className="art-building" strokeWidth="1.6" fill="none" />
          <Windows x={92} y={92} cols={5} rows={4} dx={46} dy={38} w={26} h={26} lit={[2, 6, 13]} />
          <rect x="182" y="214" width="36" height="46" className="art-building-2" strokeWidth="1.4" />
          <circle cx="48" cy="222" r="26" className="art-tree" opacity="0.85" />
          <rect x="45" y="236" width="6" height="24" className="art-line" fill="currentColor" opacity="0" />
          <circle cx="356" cy="228" r="20" className="art-tree" opacity="0.85" />
        </g>
      )
    case 'tower':
      return (
        <g>
          <path d="M150 260 V60 L200 30 L250 60 V260 Z" className="art-building" strokeWidth="1.6" />
          <path d="M250 260 V110 L300 90 V260 Z" className="art-building-2" strokeWidth="1.6" />
          <path d="M100 260 V150 L150 130 V260 Z" className="art-building-2" strokeWidth="1.6" />
          <Windows x={166} y={76} cols={3} rows={7} dx={24} dy={25} w={14} h={16} lit={[1, 4, 8, 13, 17]} />
          <Windows x={262} y={124} cols={1} rows={5} dy={26} w={22} h={16} lit={[2]} />
          <Windows x={112} y={162} cols={1} rows={3} dy={30} w={24} h={18} lit={[1]} />
          <path d="M200 30 V12" className="art-gold" strokeWidth="1.6" />
          <circle cx="200" cy="10" r="3" className="art-gold" />
        </g>
      )
    case 'forest':
      return (
        <g>
          <path d="M110 170 L200 100 L290 170 V260 H110 Z" className="art-building" strokeWidth="1.6" />
          <path d="M96 176 L200 92 L304 176" className="art-line" strokeWidth="2" fill="none" />
          <rect x="182" y="200" width="36" height="60" className="art-building-2" strokeWidth="1.4" />
          <Windows x={128} y={186} cols={1} rows={1} w={34} h={30} lit={[0]} />
          <Windows x={238} y={186} cols={1} rows={1} w={34} h={30} />
          <Windows x={186} y={128} cols={1} rows={1} w={28} h={24} lit={[0]} />
          {[40, 66, 334, 362].map((x, i) => (
            <g key={x}>
              <path d={`M${x} ${150 + (i % 2) * 14} l-18 60 h36 z`} className="art-tree" opacity="0.9" />
              <path d={`M${x} ${176 + (i % 2) * 14} l-22 56 h44 z`} className="art-tree" opacity="0.9" />
              <rect x={x - 3} y="226" width="6" height="34" className="art-line" strokeWidth="1" opacity="0.6" />
            </g>
          ))}
        </g>
      )
    case 'heritage':
      return (
        <g>
          <rect x="80" y="64" width="240" height="196" className="art-building" strokeWidth="1.6" />
          <path d="M70 64 H330 L310 44 H90 Z" className="art-building-2" strokeWidth="1.6" />
          <path d="M80 120 H320 M80 176 H320" className="art-line" strokeWidth="1" opacity="0.5" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <path
                key={`${r}-${c}`}
                d={`M${100 + c * 42} ${104 + r * 36} v-18 a9 9 0 0 1 18 0 v18 z`}
                className={(r + c) % 3 === 0 ? 'art-window-lit' : 'art-window'}
                stroke="none"
              />
            )),
          )}
          <path d="M186 260 v-40 a14 14 0 0 1 28 0 v40 z" className="art-building-2" strokeWidth="1.4" />
        </g>
      )
    case 'mansion':
      return (
        <g>
          <rect x="90" y="96" width="220" height="164" className="art-building" strokeWidth="1.6" />
          <path d="M80 96 H320 L300 70 H100 Z" className="art-building-2" strokeWidth="1.6" />
          <rect x="160" y="50" width="80" height="20" className="art-building-2" strokeWidth="1.4" />
          {[120, 160, 240, 280].map((x) => (
            <rect key={x} x={x - 6} y="150" width="12" height="110" className="art-building-2" strokeWidth="1.2" />
          ))}
          <Windows x={140} y={112} cols={4} rows={1} dx={34} w={20} h={24} lit={[1, 2]} />
          <Windows x={140} y={176} cols={4} rows={2} dx={34} dy={40} w={20} h={28} lit={[5]} />
          <rect x="186" y="214" width="28" height="46" className="art-building-2" strokeWidth="1.4" />
        </g>
      )
    case 'villa':
      return (
        <g>
          <rect x="70" y="140" width="260" height="120" className="art-building" strokeWidth="1.6" />
          <rect x="56" y="128" width="288" height="14" className="art-building-2" strokeWidth="1.6" />
          <rect x="90" y="158" width="150" height="84" className="art-window" opacity="0.9" />
          <path d="M140 158 V242 M190 158 V242" className="art-line" strokeWidth="1.2" opacity="0.6" />
          <rect x="258" y="170" width="52" height="90" className="art-building-2" strokeWidth="1.4" />
          <path d="M40 250 Q200 236 360 250" className="art-gold" strokeWidth="1.4" fill="none" opacity="0.8" style={{ fill: 'none' }} />
          <circle cx="40" cy="190" r="22" className="art-tree" opacity="0.8" />
        </g>
      )
  }
}

export function PropertyArt({ kind, className, label }: ArtProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label={label ?? 'Архитектурная иллюстрация объекта'}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="art-sky-top" />
          <stop offset="1" className="art-sky-bottom" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#sky-${id})`} />
      <circle cx="330" cy="62" r="26" className="art-gold" opacity="0.35" stroke="none" />
      <Scene kind={kind} />
      <rect x="0" y="258" width="400" height="42" className="art-ground" />
      <path d="M0 258 H400" className="art-line" strokeWidth="1.2" opacity="0.6" />
      {/* floorplan accent */}
      <g transform="translate(318 206)" opacity="0.9">
        <rect width="66" height="44" rx="3" className="art-building" strokeWidth="1.2" />
        <path d="M26 0 V26 H66 M26 26 V44 M0 26 H14" className="art-line" strokeWidth="1.1" fill="none" />
        <path d="M40 44 a10 10 0 0 1 10 -10" className="art-gold" strokeWidth="1" fill="none" style={{ fill: 'none' }} />
      </g>
    </svg>
  )
}

export function HeroArt({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 560 640" className={className} role="img" aria-label="Архитектурная иллюстрация современного жилого дома">
      <defs>
        <linearGradient id={`hsky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="art-sky-top" />
          <stop offset="1" className="art-sky-bottom" />
        </linearGradient>
        <clipPath id={`hclip-${id}`}>
          <path d="M60 600 V250 C60 120 170 40 280 40 C390 40 500 120 500 250 V600 Z" />
        </clipPath>
      </defs>
      <path d="M60 600 V250 C60 120 170 40 280 40 C390 40 500 120 500 250 V600 Z" fill={`url(#hsky-${id})`} />
      <g clipPath={`url(#hclip-${id})`}>
        <circle cx="392" cy="140" r="44" className="art-gold" opacity="0.35" stroke="none" />
        {/* side towers */}
        <path d="M96 600 V330 L176 300 V600 Z" className="art-building-2" strokeWidth="1.6" />
        <path d="M384 600 V290 L470 320 V600 Z" className="art-building-2" strokeWidth="1.6" />
        {/* main building */}
        <rect x="170" y="190" width="220" height="410" className="art-building" strokeWidth="1.8" />
        <rect x="156" y="176" width="248" height="16" className="art-building-2" strokeWidth="1.6" />
        <path d="M226 176 V150 H334 V176" className="art-building" strokeWidth="1.6" />
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 4 }).map((_, c) => {
            const lit = (r * 3 + c * 5) % 7 === 0
            return (
              <rect
                key={`${r}-${c}`}
                x={192 + c * 48}
                y={214 + r * 44}
                width={28}
                height={30}
                rx={1.5}
                className={lit ? 'art-window-lit' : 'art-window'}
              />
            )
          }),
        )}
        {/* balconies */}
        {Array.from({ length: 4 }).map((_, r) => (
          <path key={r} d={`M170 ${250 + r * 88} H140 V${236 + r * 88} M390 ${250 + r * 88} H420 V${236 + r * 88}`} className="art-line" strokeWidth="1.4" fill="none" opacity="0.7" />
        ))}
        <rect x="256" y="540" width="48" height="60" className="art-building-2" strokeWidth="1.5" />
        <path d="M280 540 V600" className="art-line" strokeWidth="1.2" />
        <rect x="0" y="596" width="560" height="44" className="art-ground" />
        <path d="M60 596 H500" className="art-line" strokeWidth="1.4" opacity="0.6" />
        <circle cx="130" cy="566" r="28" className="art-tree" opacity="0.9" />
        <rect x="127" y="580" width="6" height="18" className="art-line" strokeWidth="1" opacity="0.5" />
        <circle cx="432" cy="570" r="24" className="art-tree" opacity="0.9" />
      </g>
      <path d="M60 600 V250 C60 120 170 40 280 40 C390 40 500 120 500 250 V600" className="art-gold" strokeWidth="1.5" fill="none" style={{ fill: 'none' }} />
      {/* dimension lines */}
      <g className="art-line" opacity="0.45" strokeWidth="1">
        <path d="M30 190 V600 M24 190 H36 M24 600 H36" />
        <path d="M60 622 H500 M60 616 V628 M500 616 V628" />
      </g>
    </svg>
  )
}
