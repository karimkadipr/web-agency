// Candy colours handed out in turn to steps, services and stickers.
export const candy = ['bg-lime', 'bg-lilac', 'bg-pink', 'bg-sky'] as const

export function candyAt(index: number): string {
  return candy[index % candy.length]
}

export const hardShadow = 'shadow-[5px_5px_0_var(--color-ink)] rtl:shadow-[-5px_5px_0_var(--color-ink)]'
