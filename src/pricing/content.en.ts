import type { PricingContent } from './content'

export const en: PricingContent = {
  meta: {
    title: 'Website prices in Algeria',
    description: 'Our prices in dinars for a landing page, a business website or a custom project. And where to find the prices of our software.',
  },
  home: 'Home',
  title: 'What does it cost?',
  lead: 'Ready-made software has its prices on its own site. A project made for you is paid once.',
  details: 'See the details',
  runningCosts: {
    title: 'Why pay afterwards?',
    lead: 'You pay once for the build. Keeping a site online costs money every year.',
    reasons: [
      { title: 'The domain', text: 'Your address on the internet. It’s rented by the year, never bought.' },
      { title: 'The hosting', text: 'The server that keeps your site open, day and night.' },
      { title: 'The updates', text: 'Security and repairs, so everything keeps working.' },
      { title: 'The support', text: 'Someone who answers when you need help.' },
    ],
    row: { name: 'Landing page or business website', text: 'Nothing to pay in the first year' },
    stopping: 'Going live is included in the starting price. If you stop paying, the site is no longer online.',
  },
  extras: {
    title: 'Need a little more?',
    lead: 'Add only what you’ll use.',
    items: ['One more page', 'One more language'],
  },
  questionsTitle: 'Before you choose.',
  questions: [
    { question: 'What is the difference between ready-made software and a custom project?', answer: 'The software already exists: you try it, then pay by the month or the year. A custom project is built for you, and you pay for it once.' },
    { question: 'How do I pay?', answer: 'Half at the start, half when the site is ready, before it goes live.' },
    { question: 'Can the price change along the way?', answer: 'No, unless you add something. You then see the price before you say yes.' },
  ],
}
