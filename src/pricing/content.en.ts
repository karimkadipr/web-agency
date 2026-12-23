import type { PricingContent } from './content'

export const en: PricingContent = {
  meta: {
    title: 'Website prices in Algeria',
    description: 'Our prices in dinars: landing page, business website, online shop and custom projects. Shops also by subscription, 14 days free.',
  },
  home: 'Home',
  title: 'What does your website cost?',
  lead: 'Pay once, or monthly for a shop.',
  details: 'See the details',
  shop: {
    title: 'Your shop: monthly or one payment.',
    lead: 'Either way, we set it up and it arrives ready to sell.',
    plans: {
      subscription: {
        name: 'Subscription',
        text: 'To start without a big budget.',
        note: '14 days free, then paid every month',
        features: ['Theme, logo and delivery prices set up', 'You add your products', 'Address under our domain', '2 GB for your photos and videos', 'Hosting and support included'],
        cta: 'Try it for 14 days',
        message: 'Hello, I would like to try the online shop for 14 days.',
      },
      oneTime: {
        name: 'One payment',
        text: 'For a shop under your own name, built from A to Z.',
        features: ['We set everything up', '30 products added by us', 'Your own domain', '5 GB for your photos and videos', 'Hosting and support included for the first year'],
        cta: 'Choose',
      },
    },
    features: [
      'Delivery price per wilaya, to the door or the office',
      'Every order tracked, from the call to the delivery',
      'Abandoned orders to call back',
      'Blacklist, and duplicate orders flagged',
      'Unlimited products and orders',
      'No commission on your sales',
    ],
    screenshot: 'The orders page: confirmed sales, delivery rate and the status of each order.',
    caption: 'Your shop’s orders page, with sample data. Also available in English.',
  },
  runningCosts: {
    title: 'Why pay afterwards?',
    lead: 'You pay once for the build. Keeping a site online costs money every year.',
    reasons: [
      { title: 'The domain', text: 'Your address on the internet. It’s rented by the year, never bought.' },
      { title: 'The hosting', text: 'The server that keeps your site open, day and night.' },
      { title: 'The updates', text: 'Security and repairs, so everything keeps working.' },
      { title: 'The support', text: 'Someone who answers when you need help.' },
    ],
    rows: [
      { name: 'Landing page or business website', text: 'Nothing to pay in the first year' },
      { name: 'Shop, one payment', text: 'Nothing to pay in the first year. More than a site: orders and photos add up every day' },
      { name: 'Shop, subscription', text: 'Starts after the trial, with everything included' },
    ],
    stopping: 'Going live is included in the starting price. If you stop paying, the site is no longer online.',
  },
  extras: {
    title: 'Need a little more?',
    lead: 'Add only what you’ll use.',
    items: ['One more page', 'One more language', '20 products added by us'],
  },
  questionsTitle: 'Before you choose.',
  questions: [
    { question: 'Subscription or one payment?', answer: 'The subscription to start small. One payment to have your own domain and let us add the products.' },
    { question: 'How do I pay?', answer: 'Half at the start, half when the site is ready, before it goes live. The subscription is paid monthly, after the trial.' },
    { question: 'Can the price change along the way?', answer: 'No, unless you add something. You then see the price before you say yes.' },
    { question: 'Why not a cheaper platform?', answer: 'If you have time to set everything up yourself, it’s a good solution. With us, the shop is built for you and someone answers when you write.' },
    { question: 'What isn’t included?', answer: 'Your delivery company’s fees and your advertising budget. You pay those directly.' },
  ],
}
