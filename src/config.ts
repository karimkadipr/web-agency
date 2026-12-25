// Agency details shown across the site.
// Every value here is a placeholder: replace it before the site goes live.
export const site = {
  brand: 'MidLink',
  whatsappNumber: '213000000000', // international format, no "+" or spaces
  phoneDisplay: '+213 000 00 00 00',
  email: 'contact@example.com',
  // Where each product's own site is online, such as 'https://sahla.example.com' (no final slash).
  // While one is empty, its card says "coming soon" instead of linking to it.
  productSites: { sahla: '', stokaty: '', shops: '' },
  // The same for the gallery of example sites (the landing-gallery project).
  gallerySite: '',
}

export type ProductId = keyof typeof site.productSites
