// The menu's prices, in dinars. Names and descriptions live in content.ts, under the same ids.
export type CategoryId = 'traditional' | 'pastries' | 'cakes' | 'drinks'
export type Unit = 'piece' | 'kilo' | 'cake' | 'cup'

export type MenuItem = { id: string; category: CategoryId; price: number; unit: Unit }

export const categories: CategoryId[] = ['traditional', 'pastries', 'cakes', 'drinks']

export const menu: MenuItem[] = [
  { id: 'baklawa', category: 'traditional', price: 4800, unit: 'kilo' },
  { id: 'makrout', category: 'traditional', price: 90, unit: 'piece' },
  { id: 'tcharek', category: 'traditional', price: 80, unit: 'piece' },
  { id: 'dziriette', category: 'traditional', price: 120, unit: 'piece' },
  { id: 'griwech', category: 'traditional', price: 1800, unit: 'kilo' },
  { id: 'kalbelouz', category: 'traditional', price: 100, unit: 'piece' },
  { id: 'croissant', category: 'pastries', price: 60, unit: 'piece' },
  { id: 'painchoco', category: 'pastries', price: 70, unit: 'piece' },
  { id: 'brioche', category: 'pastries', price: 50, unit: 'piece' },
  { id: 'msemen', category: 'pastries', price: 60, unit: 'piece' },
  { id: 'fraisier', category: 'cakes', price: 2800, unit: 'cake' },
  { id: 'lemontart', category: 'cakes', price: 2200, unit: 'cake' },
  { id: 'opera', category: 'cakes', price: 3200, unit: 'cake' },
  { id: 'royal', category: 'cakes', price: 3000, unit: 'cake' },
  { id: 'coffee', category: 'drinks', price: 80, unit: 'cup' },
  { id: 'mint', category: 'drinks', price: 70, unit: 'cup' },
  { id: 'orange', category: 'drinks', price: 200, unit: 'cup' },
  { id: 'cappuccino', category: 'drinks', price: 150, unit: 'cup' },
]

// Custom cakes: number of servings and starting price.
export const cakeSizes = [
  { servings: 8, price: 3500 },
  { servings: 12, price: 5000 },
  { servings: 20, price: 8000 },
  { servings: 30, price: 11500 },
]

// Opening hours, Sunday (0) to Saturday (6). Friday closes at noon.
export const openingHours: [string, string][] = [
  ['07:00', '20:00'],
  ['07:00', '20:00'],
  ['07:00', '20:00'],
  ['07:00', '20:00'],
  ['07:00', '20:00'],
  ['07:00', '12:00'],
  ['07:00', '20:00'],
]
