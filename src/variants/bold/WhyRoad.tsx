import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useReachedStops, useScrollProgress } from '../../shared/useScrollProgress'
import { hardShadow } from './styles'

export type RoadStop = { id: string; icon: ReactNode; surface: string; content: ReactNode }

// A vertical road that fills in orange as you scroll, with a card branching off at every stop.
// Down the side on phones; down the middle on large screens, cards alternating left and right
// (Wise's timeline and Apollo's icon stops on Mobbin).
export function WhyRoad({ stops }: { stops: RoadStop[] }) {
  const road = useRef<HTMLDivElement>(null)
  const travelled = useScrollProgress(road)
  const reachedStops = useReachedStops(road)

  return (
    <div ref={road} className="relative pb-10 lg:pb-16">
      <RoadLine travelled={travelled} />
      <ol className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-32 lg:gap-y-8">
        {stops.map((stop, index) => (
          <Stop key={stop.id} stop={stop} index={index} isReached={index < reachedStops} />
        ))}
      </ol>
    </div>
  )
}

function RoadLine({ travelled }: { travelled: number }) {
  return (
    <div aria-hidden="true" className="absolute inset-y-0 start-3.5 w-3 border-2 border-ink bg-card lg:start-[calc(50%-0.375rem)]">
      <div className="w-full bg-accent" style={{ height: `${travelled * 100}%` }} />
    </div>
  )
}

type StopProps = { stop: RoadStop; index: number; isReached: boolean }

// Each stop starts halfway down the previous one, so the two sides interlock.
function Stop({ stop, index, isReached }: StopProps) {
  const side = index % 2 === 0 ? 'left' : 'right'

  return (
    <li
      style={{ '--rows': `${index + 1} / span 2` } as CSSProperties}
      className={`relative ps-14 lg:self-start lg:ps-0 lg:[grid-row:var(--rows)] ${columnOf[side]}`}
    >
      <Branch side={side} isReached={isReached} />
      <StopIcon side={side} surface={stop.surface} isReached={isReached}>
        {stop.icon}
      </StopIcon>
      <article className={`overflow-hidden rounded-[2rem] border-2 border-ink p-5 transition-shadow duration-300 motion-reduce:transition-none sm:p-8 ${stop.surface} ${isReached ? hardShadow : ''}`}>
        {stop.content}
      </article>
    </li>
  )
}

type Side = 'left' | 'right'

// "Left" and "right" as read in French; Arabic mirrors them.
const columnOf: Record<Side, string> = { left: 'lg:col-start-1', right: 'lg:col-start-2' }
const branchSide: Record<Side, string> = { left: 'lg:start-auto lg:-end-8', right: 'lg:-start-8' }
const iconSide: Record<Side, string> = { left: 'lg:start-auto lg:-end-24', right: 'lg:-start-24' }

function Branch({ side, isReached }: { side: Side; isReached: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute start-10 top-[2.375rem] h-3 w-4 border-y-2 border-ink transition-colors duration-300 motion-reduce:transition-none lg:top-[4.125rem] lg:w-8 ${branchSide[side]} ${isReached ? 'bg-accent' : 'bg-card'}`}
    />
  )
}

type StopIconProps = { side: Side; surface: string; isReached: boolean; children: ReactNode }

function StopIcon({ side, surface, isReached, children }: StopIconProps) {
  return (
    <span
      data-stop
      aria-hidden="true"
      className={`absolute start-0 top-6 z-10 grid size-10 place-items-center rounded-full border-2 border-ink transition-colors duration-300 motion-reduce:transition-none lg:top-10 lg:size-16 ${iconSide[side]} ${isReached ? surface : 'bg-card'}`}
    >
      {children}
    </span>
  )
}
