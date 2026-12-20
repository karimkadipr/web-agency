export type DeliveryMode = 'home' | 'desk'

// Wilayas of the South, where the courier charges more.
const southernWilayas = new Set([1, 8, 11, 30, 33, 37, 39, 47, 49, 50, 52, 53, 54, 55, 56, 57, 58])
const algiers = 16

// Delivery fee in dinars. Picking the parcel up at the courier's office costs 200 DA less.
export function deliveryFee(wilayaCode: number, mode: DeliveryMode): number {
  const toTheDoor = wilayaCode === algiers ? 400 : southernWilayas.has(wilayaCode) ? 900 : 600
  return mode === 'home' ? toTheDoor : toTheDoor - 200
}
