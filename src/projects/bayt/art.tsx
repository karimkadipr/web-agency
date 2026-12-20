import type { HomeType } from './listings'
import { colors } from './palette'

// Drawn building facades for Bayt Immo's listings, standing in for photos.

// Wall, sky and shutter colours, picked per listing so the grid does not repeat.
const palettes = [
  { sky: '#cfe0f7', wall: '#f1ece2', shutter: '#2357e8' },
  { sky: '#f6d9c4', wall: '#ffffff', shutter: '#2b7a62' },
  { sky: '#dbe8d4', wall: '#efe4d0', shutter: '#16181d' },
  { sky: '#e5dcf5', wall: '#f7f3ec', shutter: '#c2552f' },
]

export function Facade({ type, seed, className = '' }: { type: HomeType; seed: number; className?: string }) {
  const palette = palettes[seed % palettes.length]

  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice" className={className}>
      <rect width="400" height="300" fill={palette.sky} />
      <circle cx={60 + (seed % 3) * 120} cy="60" r="26" fill="#fff" opacity="0.6" />
      {type === 'villa' ? <Villa palette={palette} /> : <Apartment palette={palette} floors={4 + (seed % 3)} />}
      <rect y="276" width="400" height="24" fill="#cfcac0" />
    </svg>
  )
}

type Palette = (typeof palettes)[number]

// An Algiers-style block: white walls, coloured shutters, small balconies.
function Apartment({ palette, floors }: { palette: Palette; floors: number }) {
  const floorHeight = 220 / floors
  const rows = Array.from({ length: floors }, (_, index) => 276 - (index + 1) * floorHeight)

  return (
    <g>
      <rect x="90" y={276 - floors * floorHeight - 8} width="220" height={floors * floorHeight + 8} fill={palette.wall} />
      {rows.map((y) =>
        [112, 172, 232].map((x) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y + 8} width="44" height={floorHeight - 18} fill={palette.shutter} opacity="0.85" />
            <rect x={x - 4} y={y + floorHeight - 10} width="52" height="4" fill={colors.ink} opacity="0.5" />
          </g>
        )),
      )}
      <rect x="30" y="170" width="60" height="106" fill={palette.wall} opacity="0.6" />
      <rect x="310" y="140" width="70" height="136" fill={palette.wall} opacity="0.6" />
    </g>
  )
}

function Villa({ palette }: { palette: Palette }) {
  return (
    <g>
      <rect x="60" y="150" width="280" height="126" fill={palette.wall} />
      <path d="M44 152 200 80l156 72Z" fill={palette.shutter} />
      <rect x="90" y="186" width="50" height="50" fill={palette.sky} stroke={palette.shutter} strokeWidth="6" />
      <rect x="260" y="186" width="50" height="50" fill={palette.sky} stroke={palette.shutter} strokeWidth="6" />
      <rect x="175" y="196" width="50" height="80" rx="25" fill={palette.shutter} />
      <ellipse cx="30" cy="250" rx="34" ry="44" fill="#4f8a5b" />
      <ellipse cx="375" cy="245" rx="30" ry="48" fill="#4f8a5b" />
    </g>
  )
}
