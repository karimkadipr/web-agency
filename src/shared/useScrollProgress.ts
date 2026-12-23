import { useEffect, useState, type RefObject } from 'react'

// How far the reader has scrolled through an element, from 0 to 1.
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  return useScrollValue(ref, measureProgress, 1)
}

// How many of an element's stops (its descendants marked data-stop) the reader has scrolled past.
export function useReachedStops(ref: RefObject<HTMLElement | null>): number {
  return useScrollValue(ref, countReachedStops, Infinity)
}

// Measures an element again on every scroll. Keeps the resting value without JavaScript
// or when the visitor prefers reduced motion.
function useScrollValue(ref: RefObject<HTMLElement | null>, measure: (element: HTMLElement) => number, restingValue: number): number {
  const [value, setValue] = useState(restingValue)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return

    const update = () => setValue(measure(element))
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ref, measure])

  return value
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Starts when the element's top enters the lower part of the screen, ends when its foot is comfortably in view.
const startLine = 0.85
const endLine = 0.7

function measureProgress(element: HTMLElement): number {
  const { top, height } = element.getBoundingClientRect()
  const start = window.innerHeight * startLine
  const end = window.innerHeight * endLine
  return clampToUnit((start - top) / (height + start - end))
}

function countReachedStops(element: HTMLElement): number {
  const { top, height } = element.getBoundingClientRect()
  const reachedLine = top + height * measureProgress(element)
  const stops = [...element.querySelectorAll('[data-stop]')]
  return stops.filter((stop) => stop.getBoundingClientRect().top <= reachedLine).length
}

function clampToUnit(value: number): number {
  return Math.min(1, Math.max(0, value))
}
