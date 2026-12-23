import type { PricingContent } from './content'

export const en: PricingContent = {
  meta: {
    title: 'Website prices in Algeria',
    description: 'Our prices in dinars: landing page, business website, online shop and custom projects. Domain and hosting included for the first year.',
  },
  home: 'Home',
  title: 'What does your website cost?',
  lead: 'The price is written down. The first year is included.',
  details: 'See the details',
  shop: {
    title: 'Your shop arrives ready to sell.',
    lead: 'We set it up with you. All that’s left is answering orders.',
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
  extras: {
    title: 'Need a little more?',
    lead: 'Add only what you’ll use.',
    items: ['One more page', 'One more language', '20 products added by us'],
  },
  questionsTitle: 'Before you choose.',
  questions: [
    { question: 'What happens after the first year?', answer: 'You pay the renewal written under each price. It covers the domain, hosting and support.' },
    { question: 'How do I pay?', answer: 'Half at the start, half when the site is ready, before it goes live.' },
    { question: 'Can the price change along the way?', answer: 'No, unless you add something. You then see the price before you say yes.' },
    { question: 'Why not a cheaper platform?', answer: 'If you have time to set everything up yourself, it’s a good solution. With us, the shop is built for you and someone answers when you write.' },
    { question: 'What isn’t included?', answer: 'Your delivery company’s fees and your advertising budget. You pay those directly.' },
  ],
}
