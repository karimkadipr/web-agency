// The agency's listings. District names and feature labels live in content.ts.
export type Deal = 'sale' | 'rent'
export type HomeType = 'F2' | 'F3' | 'F4' | 'F5' | 'villa'
export type Feature = 'parking' | 'seaView' | 'garden' | 'elevator' | 'renovated' | 'deed'
export type DistrictId = 'hydra' | 'babEzzouar' | 'cheraga' | 'kouba' | 'dely' | 'bordjKiffan' | 'blida' | 'boumerdes' | 'tipaza' | 'birDjir'

export type Listing = {
  ref: string
  deal: Deal
  type: HomeType
  wilaya: number
  district: DistrictId
  area: number
  floor: number | null
  price: number
  features: Feature[]
  isExclusive?: boolean
  isNew?: boolean
}

export const homeTypes: HomeType[] = ['F2', 'F3', 'F4', 'F5', 'villa']

// Highest price a visitor can pick, per kind of deal. null means no limit.
export const budgets: Record<Deal, (number | null)[]> = {
  sale: [15000000, 20000000, 30000000, 50000000, null],
  rent: [40000, 60000, 100000, null],
}

export const listings: Listing[] = [
  { ref: 'BI-1042', deal: 'sale', type: 'F3', wilaya: 16, district: 'hydra', area: 98, floor: 4, price: 32500000, features: ['elevator', 'parking', 'deed'], isExclusive: true },
  { ref: 'BI-1043', deal: 'rent', type: 'F3', wilaya: 16, district: 'babEzzouar', area: 85, floor: 6, price: 65000, features: ['elevator', 'renovated'] },
  { ref: 'BI-1044', deal: 'sale', type: 'F4', wilaya: 16, district: 'cheraga', area: 120, floor: 2, price: 28000000, features: ['parking', 'deed'] },
  { ref: 'BI-1045', deal: 'rent', type: 'F2', wilaya: 16, district: 'kouba', area: 60, floor: 3, price: 45000, features: ['renovated'], isNew: true },
  { ref: 'BI-1046', deal: 'sale', type: 'villa', wilaya: 16, district: 'dely', area: 320, floor: null, price: 95000000, features: ['garden', 'parking', 'deed'], isExclusive: true },
  { ref: 'BI-1047', deal: 'sale', type: 'F3', wilaya: 16, district: 'bordjKiffan', area: 90, floor: 1, price: 17500000, features: ['seaView', 'deed'], isNew: true },
  { ref: 'BI-1048', deal: 'rent', type: 'F4', wilaya: 9, district: 'blida', area: 110, floor: 2, price: 40000, features: ['parking'] },
  { ref: 'BI-1049', deal: 'sale', type: 'F3', wilaya: 35, district: 'boumerdes', area: 92, floor: 5, price: 14800000, features: ['elevator', 'seaView', 'deed'] },
  { ref: 'BI-1050', deal: 'rent', type: 'F2', wilaya: 42, district: 'tipaza', area: 55, floor: 0, price: 30000, features: ['seaView', 'garden'], isNew: true },
  { ref: 'BI-1051', deal: 'sale', type: 'F5', wilaya: 31, district: 'birDjir', area: 150, floor: 7, price: 26000000, features: ['elevator', 'parking', 'deed'] },
  { ref: 'BI-1052', deal: 'rent', type: 'villa', wilaya: 16, district: 'cheraga', area: 250, floor: null, price: 180000, features: ['garden', 'parking'] },
  { ref: 'BI-1053', deal: 'sale', type: 'F2', wilaya: 16, district: 'kouba', area: 62, floor: 4, price: 15500000, features: ['elevator', 'renovated', 'deed'] },
]

// The wilayas the agency has listings in, by number.
export const listingWilayas = [...new Set(listings.map((listing) => listing.wilaya))].sort((a, b) => a - b)

export type Filters = { deal: Deal; wilaya: number | null; type: HomeType | null; budget: number | null }

export function filterListings(filters: Filters): Listing[] {
  return listings.filter(
    (listing) =>
      listing.deal === filters.deal &&
      (filters.wilaya === null || listing.wilaya === filters.wilaya) &&
      (filters.type === null || listing.type === filters.type) &&
      (filters.budget === null || listing.price <= filters.budget),
  )
}
