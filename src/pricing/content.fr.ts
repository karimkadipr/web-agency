import type { PricingContent } from './content'

export const fr: PricingContent = {
  meta: {
    title: 'Prix création site web en Algérie',
    description: 'Nos prix en dinars pour une landing page, un site vitrine ou un projet sur mesure. Et où trouver les tarifs de nos logiciels.',
  },
  home: 'Accueil',
  title: 'Combien ça coûte\u00a0?',
  lead: 'Un logiciel prêt a ses prix sur son site. Un projet fait pour vous se paie une fois.',
  details: 'Voir en détail',
  runningCosts: {
    title: 'Pourquoi payer après ?',
    lead: 'La création se paie une fois. Garder un site en ligne coûte chaque année.',
    reasons: [
      { title: 'Le domaine', text: 'Votre adresse sur Internet. Elle se loue à l’année, elle ne s’achète pas.' },
      { title: 'L’hébergement', text: 'Le serveur qui garde votre site ouvert, jour et nuit.' },
      { title: 'Les mises à jour', text: 'La sécurité et les réparations, pour que tout continue à marcher.' },
      { title: 'Le suivi', text: 'Quelqu’un qui vous répond quand vous avez besoin d’aide.' },
    ],
    row: { name: 'Landing page ou site vitrine', text: 'Rien à payer la première année' },
    stopping: 'La mise en ligne est comprise dans le prix de départ. Si vous arrêtez de payer, le site n’est plus en ligne.',
  },
  extras: {
    title: 'Besoin d’un peu plus ?',
    lead: 'Vous ajoutez seulement ce qui vous sert.',
    items: ['Une page en plus', 'Une langue en plus'],
  },
  questionsTitle: 'Avant de choisir.',
  questions: [
    { question: 'Quelle différence entre un logiciel prêt et un projet sur mesure ?', answer: 'Le logiciel existe déjà : vous l’essayez, puis vous payez au mois ou à l’année. Le projet sur mesure est créé pour vous, et vous le payez une fois.' },
    { question: 'Comment se passe le paiement ?', answer: 'La moitié au départ, la moitié quand le site est prêt, avant la mise en ligne.' },
    { question: 'Le prix peut-il changer en cours de route ?', answer: 'Non, sauf si vous ajoutez quelque chose. Vous voyez alors le prix avant de dire oui.' },
  ],
}
