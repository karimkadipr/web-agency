// The packages on sale. Their names and descriptions live in content.ts, under the same ids.
export type Destination = 'omra' | 'turkey' | 'tunisia' | 'egypt' | 'malaysia'
export type Included = 'flight' | 'visa' | 'hotel' | 'meals' | 'transfers' | 'guide' | 'bus'
export type Scene = 'mosque' | 'domes' | 'beach' | 'redsea' | 'towers'

export type Trip = {
  id: TripId
  destination: Destination
  departure: string
  nights: number
  price: number
  seatsLeft: number
  included: Included[]
  scene: Scene
  isNew?: boolean
}

export type TripId = 'omraRamadan' | 'omraWinter' | 'istanbul' | 'hammamet' | 'sharm' | 'malaysia'

export const destinations: Destination[] = ['omra', 'turkey', 'tunisia', 'egypt', 'malaysia']

export const trips: Trip[] = [
  { id: 'omraRamadan', destination: 'omra', departure: '2027-02-12', nights: 15, price: 389000, seatsLeft: 4, included: ['flight', 'visa', 'hotel', 'transfers', 'guide'], scene: 'mosque', isNew: true },
  { id: 'omraWinter', destination: 'omra', departure: '2027-01-10', nights: 15, price: 259000, seatsLeft: 12, included: ['flight', 'visa', 'hotel', 'transfers', 'guide'], scene: 'mosque' },
  { id: 'istanbul', destination: 'turkey', departure: '2027-03-20', nights: 8, price: 189000, seatsLeft: 7, included: ['flight', 'hotel', 'meals', 'transfers'], scene: 'domes' },
  { id: 'hammamet', destination: 'tunisia', departure: '2027-07-05', nights: 7, price: 98000, seatsLeft: 20, included: ['bus', 'hotel', 'meals'], scene: 'beach', isNew: true },
  { id: 'sharm', destination: 'egypt', departure: '2027-04-15', nights: 7, price: 215000, seatsLeft: 9, included: ['flight', 'visa', 'hotel', 'meals', 'transfers'], scene: 'redsea' },
  { id: 'malaysia', destination: 'malaysia', departure: '2027-05-02', nights: 10, price: 329000, seatsLeft: 6, included: ['flight', 'hotel', 'transfers', 'guide'], scene: 'towers' },
]

// The next departures, soonest first, for the board in the hero.
export function nextDepartures(count: number): Trip[] {
  return [...trips].sort((a, b) => a.departure.localeCompare(b.departure)).slice(0, count)
}
