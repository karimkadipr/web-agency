import type { JSX } from 'react'
import type { Scene } from './trips'
import { colors } from './palette'

// Drawn landscapes for Rihla Voyages, one per kind of trip, standing in for photos.

export function TripScene({ scene, className = '' }: { scene: Scene; className?: string }) {
  const Drawing = drawings[scene]
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice" className={className}>
      <Drawing />
    </svg>
  )
}

const drawings: Record<Scene, () => JSX.Element> = { mosque: Mosque, domes: Domes, beach: Beach, redsea: RedSea, towers: Towers }

function Mosque() {
  return (
    <>
      <rect width="400" height="300" fill="#16324a" />
      <circle cx="300" cy="70" r="26" fill={colors.gold} />
      <circle cx="312" cy="62" r="24" fill="#16324a" />
      {[[60, 40], [120, 90], [200, 30], [350, 140], [30, 150]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill={colors.sand} />
      ))}
      <path d="M0 230h400v70H0Z" fill="#0d2334" />
      <path d="M110 230v-60a50 50 0 0 1 100 0v60Z" fill="#e8dcc4" />
      <path d="M150 120a10 10 0 0 1 20 0" fill={colors.gold} />
      <rect x="70" y="110" width="16" height="120" fill="#e8dcc4" />
      <path d="M66 110l12-26 12 26Z" fill={colors.gold} />
      <rect x="234" y="110" width="16" height="120" fill="#e8dcc4" />
      <path d="M230 110l12-26 12 26Z" fill={colors.gold} />
      <rect x="140" y="190" width="40" height="40" rx="20" fill="#16324a" />
      <rect x="270" y="170" width="120" height="60" fill="#e8dcc4" opacity="0.6" />
    </>
  )
}

function Domes() {
  return (
    <>
      <rect width="400" height="300" fill="#f2b880" />
      <circle cx="90" cy="110" r="40" fill="#f7d9a8" />
      <path d="M0 240h400v60H0Z" fill="#2c5f73" />
      <path d="M0 250c60-6 120 6 200 0s140-6 200 0" stroke="#f7d9a8" strokeOpacity="0.5" strokeWidth="2" fill="none" />
      <g fill="#5b3a3f">
        <path d="M130 240v-50a70 70 0 0 1 140 0v50Z" />
        <path d="M170 140a30 30 0 0 1 60 0Z" />
        <rect x="196" y="100" width="8" height="40" />
        <rect x="100" y="90" width="10" height="150" />
        <path d="M98 90l7-30 7 30Z" />
        <rect x="290" y="90" width="10" height="150" />
        <path d="M288 90l7-30 7 30Z" />
        <path d="M300 240v-30a30 30 0 0 1 60 0v30Z" />
        <path d="M40 240v-24a24 24 0 0 1 48 0v24Z" />
      </g>
    </>
  )
}

function Beach() {
  return (
    <>
      <rect width="400" height="300" fill="#bfe3ef" />
      <circle cx="310" cy="80" r="34" fill="#ffd36b" />
      <path d="M0 170h400v60H0Z" fill="#3aa0b8" />
      <path d="M0 185c40-8 80 8 120 0s80-8 120 0 80 8 160 0" stroke="#e7f7fb" strokeWidth="3" fill="none" opacity="0.7" />
      <path d="M0 220c100-20 260-20 400 0v80H0Z" fill="#f3dfb5" />
      <path d="M90 230c4-50 10-80 30-110" stroke="#6b4a2f" strokeWidth="7" fill="none" strokeLinecap="round" />
      {[-60, -20, 20, 60, 100].map((angle) => (
        <ellipse key={angle} cx="120" cy="120" rx="44" ry="9" fill="#2f7d4f" transform={`rotate(${angle} 120 120) translate(30 0)`} />
      ))}
      <path d="M250 262l40-40 40 40Z" fill={colors.clay} />
      <path d="M290 222v50" stroke={colors.teal} strokeWidth="3" />
    </>
  )
}

function RedSea() {
  return (
    <>
      <rect width="400" height="300" fill="#f6c99a" />
      <path d="M0 170l70-70 60 50 80-90 90 80 50-30 50 40v40H0Z" fill="#b5523a" />
      <path d="M0 175l90-40 70 30 90-50 150 60v15H0Z" fill="#8e3a2c" />
      <path d="M0 190h400v110H0Z" fill="#1f8fa1" />
      <path d="M0 210c50-6 100 6 150 0s100-6 150 0 70 6 100 0" stroke="#bdeef3" strokeWidth="3" fill="none" opacity="0.6" />
      <path d="M0 260c120-16 260-16 400 0v40H0Z" fill="#f3dfb5" />
      <circle cx="80" cy="70" r="28" fill="#fff1c9" />
    </>
  )
}

function Towers() {
  return (
    <>
      <rect width="400" height="300" fill="#2a2f5a" />
      <circle cx="320" cy="70" r="30" fill="#f5a974" opacity="0.9" />
      <path d="M0 210c80-30 160-20 240-30s110 10 160 0v120H0Z" fill="#1d6b52" />
      <g fill="#c9cfe0">
        <path d="M150 260V100l15-30 15 30v160Z" />
        <path d="M210 260V100l15-30 15 30v160Z" />
        <rect x="180" y="150" width="30" height="8" />
        <rect x="80" y="180" width="40" height="80" opacity="0.6" />
        <rect x="270" y="160" width="36" height="100" opacity="0.6" />
      </g>
      <path d="M0 260h400v40H0Z" fill="#14193a" />
    </>
  )
}
