import { colors } from './palette'

// Drawn cakes and a street map for Maison Lina, standing in for photos.

export function LayerCake({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 300" aria-hidden="true" className={className}>
      <ellipse cx="160" cy="270" rx="150" ry="18" fill={colors.ink} opacity="0.15" />
      <rect x="20" y="250" width="280" height="14" rx="7" fill={colors.cream} />
      <rect x="50" y="150" width="220" height="100" rx="12" fill={colors.cream} />
      <rect x="50" y="185" width="220" height="12" fill={colors.butter} />
      <rect x="50" y="215" width="220" height="12" fill={colors.butter} />
      <path d="M50 162c20 18 30 18 44 0s30 18 44 0 30 18 44 0 30 18 44 0 30 18 44 0V150H50Z" fill={colors.ink} />
      <rect x="85" y="80" width="150" height="70" rx="10" fill={colors.blush} />
      <path d="M85 92c15 14 22 14 33 0s22 14 33 0 22 14 33 0 22 14 33 0 18 14 18 4V80H85Z" fill={colors.ink} />
      {[110, 140, 170, 200].map((x, index) => (
        <circle key={x} cx={x + 5} cy="68" r="10" fill={index % 2 ? colors.terracotta : '#d9573f'} />
      ))}
      <rect x="157" y="20" width="6" height="36" rx="3" fill={colors.butter} />
      <path d="M160 4c6 8 6 14 0 16-6-2-6-8 0-16Z" fill={colors.butter} />
    </svg>
  )
}

export function PastryPlate({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" aria-hidden="true" className={className}>
      <ellipse cx="120" cy="120" rx="110" ry="28" fill={colors.cream} />
      <ellipse cx="120" cy="116" rx="92" ry="20" fill={colors.blush} />
      {[
        { x: 70, color: colors.butter },
        { x: 120, color: '#e8a55b' },
        { x: 170, color: colors.butter },
      ].map((pastry) => (
        <g key={pastry.x}>
          <path d={`M${pastry.x - 28} 108c6-30 50-30 56 0Z`} fill={pastry.color} />
          <path d={`M${pastry.x - 12} 92l6 16M${pastry.x + 2} 88v20M${pastry.x + 14} 92l-4 16`} stroke={colors.ink} strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}

export function StreetMap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill={colors.blush} />
      <path d="M0 0h400v70C320 90 250 60 180 80S60 90 0 70Z" fill="#9cc3c9" />
      <g stroke={colors.cream} strokeWidth="14" strokeLinecap="round" fill="none">
        <path d="M-10 110C120 92 260 120 410 96" />
        <path d="M60 300 120 100M250 300l-20-200M330 300 370 104" />
        <path d="M-10 200h420M-10 260c140-14 280 10 420-6" />
      </g>
      <g transform="translate(232 148)">
        <circle r="26" fill={colors.terracotta} opacity="0.2" />
        <path d="M0 14C-14 -2 -14 -18 0 -20 14 -18 14 -2 0 14Z" fill={colors.terracotta} />
        <circle cy="-8" r="5" fill={colors.cream} />
      </g>
    </svg>
  )
}

// A ring of text that slowly turns, like a stamp on a pastry box.
export function StampBadge({ text }: { text: string }) {
  return (
    <svg viewBox="0 0 120 120" className="size-28 animate-[spin_24s_linear_infinite] motion-spin" aria-hidden="true">
      <defs>
        <path id="lina-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill={colors.butter} />
      <text fontSize="10" fill={colors.ink} fontWeight="600">
        {/* The ring is 2π × 44 ≈ 276 long: the text is stretched or squeezed to go round once. */}
        <textPath href="#lina-ring" textLength="272" lengthAdjust="spacingAndGlyphs">{text}</textPath>
      </text>
      <circle cx="60" cy="60" r="10" fill={colors.terracotta} />
    </svg>
  )
}
