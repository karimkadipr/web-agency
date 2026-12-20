import { colors } from './palette'

// Drawn images for Cabinet Nour, standing in for photos.

// A calm, faceless portrait of the doctor in a white coat.
// "fit" keeps the whole figure in a wide frame; "fill" crops to cover the frame.
export function Portrait({ background = colors.sand, fit = 'fill', className = '' }: { background?: string; fit?: 'fit' | 'fill'; className?: string }) {
  return (
    <svg viewBox="0 0 300 380" aria-hidden="true" className={className} style={{ background }} preserveAspectRatio={fit === 'fit' ? 'xMidYMax meet' : 'xMidYMax slice'}>
      <rect width="300" height="380" fill={background} />
      <circle cx="235" cy="70" r="90" fill={colors.mint} opacity="0.6" />
      <path d="M40 380c4-90 50-130 110-130s106 40 110 130Z" fill={colors.white} />
      <path d="M128 252l22 52 22-52" fill="none" stroke={colors.green} strokeWidth="4" />
      <path d="M150 304v76" stroke={colors.green} strokeOpacity="0.2" strokeWidth="3" />
      <path d="M96 290c-6 30 0 60 20 70" fill="none" stroke={colors.green} strokeWidth="5" strokeLinecap="round" />
      <circle cx="118" cy="362" r="9" fill={colors.green} />
      <rect x="132" y="196" width="36" height="60" rx="16" fill="#c99a7a" />
      <ellipse cx="150" cy="160" rx="50" ry="58" fill="#d6a886" />
      <path d="M98 158c-6-60 34-86 70-80 34 6 46 40 34 84-8-30-26-44-54-46-24-2-42 14-50 42Z" fill="#2b1d17" />
      <path d="M100 150c-8 40 0 90 20 110l-24-4c-14-40-10-80 4-106Z" fill="#2b1d17" />
    </svg>
  )
}

// Concentric arcs, a quiet graphic for the side panel.
export function Arcs({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 380" aria-hidden="true" className={className} preserveAspectRatio="xMinYMid slice">
      <rect width="200" height="380" fill={colors.mint} />
      {[40, 75, 110, 145, 180, 215].map((radius) => (
        <circle key={radius} cx="0" cy="190" r={radius} fill="none" stroke={colors.green} strokeWidth="2" />
      ))}
    </svg>
  )
}

const toothPath = 'M12 3c-2 0-3 1-5 1S3 4 3 8c0 3 1 5 2 8s1 5 3 5 2-4 4-4 2 4 4 4 2-2 3-5 2-5 2-8c0-4-2-4-4-4s-3-1-5-1Z'

// One line icon per treatment, in the order of the list.
export function CareIcon({ index }: { index: number }) {
  const marks = [
    <circle key="m" cx="12" cy="10" r="2.2" />,
    <path key="m" d="M8 8h8M8 11h8" />,
    <circle key="m" cx="14" cy="9" r="1.6" fill="currentColor" />,
    <path key="m" d="M18 2l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" fill="currentColor" />,
    <path key="m" d="M12 14v8M9.5 16h5M10 19h4" />,
    <path key="m" d="M4 11h16" />,
  ]

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" className="size-9">
      <path d={toothPath} />
      {marks[index % marks.length]}
    </svg>
  )
}
