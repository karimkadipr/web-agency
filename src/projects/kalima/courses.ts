// The school's courses: the same five levels in English and in French. Texts live in content.ts.
export type CourseLanguage = 'english' | 'french'
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'

export const courseLanguages: CourseLanguage[] = ['english', 'french']
export const levels: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1']

export const nextStart = '2027-01-10'
export const weeks = 12
export const maxGroupSize = 12

// Price of one term (12 weeks) in dinars.
export const termPrices: Record<Level, number> = { A1: 18000, A2: 18000, B1: 20000, B2: 20000, C1: 24000 }

// Seats left in the next term, per course.
export const seatsLeft: Record<CourseLanguage, Record<Level, number>> = {
  english: { A1: 3, A2: 7, B1: 5, B2: 9, C1: 10 },
  french: { A1: 8, A2: 4, B1: 11, B2: 6, C1: 12 },
}

// Whole days from today until the next term starts.
export function daysUntilStart(): number {
  const start = new Date(`${nextStart}T08:00:00`).getTime()
  return Math.max(0, Math.ceil((start - Date.now()) / 86_400_000))
}
