import { colors } from './palette'

// Drawn product shots for Zitouna, standing in for photos.

export function Bottle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 420" aria-hidden="true" className={className}>
      <rect x="82" y="10" width="36" height="34" rx="6" fill={colors.lime} />
      <rect x="80" y="40" width="40" height="10" rx="3" fill={colors.ink} />
      <path d="M86 50h28v38c0 14 46 22 46 58v244a20 20 0 0 1-20 20H60a20 20 0 0 1-20-20V146c0-36 46-44 46-58Z" fill={colors.deep} />
      <path d="M58 160c0-20 10-30 22-36v270H66a8 8 0 0 1-8-8Z" fill="#fff" opacity="0.08" />
      <rect x="52" y="208" width="96" height="132" rx="6" fill={colors.cream} />
      <text x="100" y="250" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="24" fill={colors.ink}>
        zitouna
      </text>
      <Leaf x={100} y={282} />
      <text x="100" y="322" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" letterSpacing="1.5" fill={colors.olive}>
        EXTRA VIERGE
      </text>
    </svg>
  )
}

export function Tin({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 420" aria-hidden="true" className={className}>
      <path d="M100 40c0-18 60-18 60 0" fill="none" stroke={colors.ink} strokeWidth="8" strokeLinecap="round" />
      <rect x="40" y="52" width="180" height="350" rx="14" fill={colors.lime} />
      <rect x="40" y="52" width="180" height="26" rx="10" fill={colors.olive} />
      <circle cx="190" cy="65" r="8" fill={colors.ink} />
      <rect x="58" y="130" width="144" height="200" rx="8" fill={colors.cream} />
      <text x="130" y="186" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="30" fill={colors.ink}>
        zitouna
      </text>
      <Leaf x={130} y={226} scale={1.4} />
      <text x="130" y="296" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="34" fill={colors.olive}>
        5 L
      </text>
    </svg>
  )
}

export function Branch({ className = '' }: { className?: string }) {
  const leaves = [
    { x: 70, y: 120, r: -35 }, { x: 110, y: 150, r: 30 }, { x: 140, y: 195, r: -30 }, { x: 185, y: 220, r: 35 },
    { x: 215, y: 265, r: -25 }, { x: 255, y: 290, r: 40 }, { x: 95, y: 95, r: 50 }, { x: 165, y: 170, r: 60 },
  ]
  const olives = [
    { x: 128, y: 178, fill: colors.deep }, { x: 196, y: 248, fill: '#4b2d4f' }, { x: 240, y: 312, fill: colors.olive }, { x: 150, y: 225, fill: '#4b2d4f' },
  ]

  return (
    <svg viewBox="0 0 340 420" aria-hidden="true" className={className}>
      <path d="M40 70C120 120 200 200 300 340" fill="none" stroke={colors.ink} strokeWidth="5" strokeLinecap="round" />
      {leaves.map((leaf) => (
        <ellipse key={`${leaf.x}-${leaf.y}`} cx={leaf.x} cy={leaf.y} rx="34" ry="10" fill={colors.olive} transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`} />
      ))}
      {olives.map((olive) => (
        <ellipse key={`${olive.x}-${olive.y}`} cx={olive.x} cy={olive.y} rx="14" ry="18" fill={olive.fill} />
      ))}
    </svg>
  )
}

function Leaf({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={colors.olive}>
      <ellipse cx="-9" cy="0" rx="10" ry="4" transform="rotate(-25 -9 0)" />
      <ellipse cx="9" cy="0" rx="10" ry="4" transform="rotate(25 9 0)" />
      <circle cx="0" cy="6" r="4" fill={colors.deep} />
    </g>
  )
}

// A small, tilted product scene for each review "photo".
export function ReviewScene({ index }: { index: number }) {
  const scenes = [
    { background: colors.lime, tilt: -8, Art: Bottle },
    { background: '#e7dcc4', tilt: 6, Art: Tin },
    { background: '#c9b48b', tilt: -4, Art: Branch },
    { background: colors.olive, tilt: 8, Art: Bottle },
  ]
  const { background, tilt, Art } = scenes[index % scenes.length]

  return (
    <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl" style={{ background }}>
      <div className="h-[78%]" style={{ transform: `rotate(${tilt}deg)` }}>
        <Art className="h-full w-auto drop-shadow-[0_12px_18px_rgba(0,0,0,0.18)]" />
      </div>
    </div>
  )
}
