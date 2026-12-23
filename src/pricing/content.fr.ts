import type { PricingContent } from './content'

export const fr: PricingContent = {
  meta: {
    title: 'Prix création site web en Algérie',
    description: 'Nos prix en dinars : landing page, site vitrine, boutique en ligne et sur mesure. Boutique aussi en abonnement, 14 jours gratuits.',
  },
  home: 'Accueil',
  title: 'Combien coûte votre site web ?',
  lead: 'Payez une fois, ou au mois pour une boutique.',
  details: 'Voir en détail',
  shop: {
    title: 'Votre boutique : au mois ou en une fois.',
    lead: 'Dans les deux cas, nous l’installons et elle arrive prête à vendre.',
    plans: {
      subscription: {
        name: 'Abonnement',
        text: 'Pour commencer sans gros budget.',
        note: '14 jours gratuits, puis payé chaque mois',
        features: ['Thème, logo et prix de livraison installés', 'Vous ajoutez vos produits', 'Adresse sous notre domaine', '2 Go pour vos photos et vidéos', 'Hébergement et suivi compris'],
        cta: 'Essayer 14 jours',
        message: 'Bonjour, je voudrais essayer la boutique en ligne pendant 14 jours.',
      },
      oneTime: {
        name: 'Paiement unique',
        text: 'Pour une boutique à votre nom, montée de A à Z.',
        features: ['Tout est installé par nous', '30 produits ajoutés par nous', 'Votre propre domaine', '5 Go pour vos photos et vidéos', 'Hébergement et suivi compris la première année'],
        cta: 'Choisir',
      },
    },
    features: [
      'Prix de livraison par wilaya, à domicile ou au bureau',
      'Chaque commande suivie, de l’appel à la livraison',
      'Commandes abandonnées à rappeler',
      'Liste noire et doublons signalés',
      'Produits et commandes illimités',
      'Aucune commission sur vos ventes',
    ],
    screenshot: 'La page des commandes : ventes confirmées, taux de livraison et statut de chaque commande.',
    caption: 'L’espace commandes de votre boutique, avec des données d’exemple.',
  },
  runningCosts: {
    title: 'Pourquoi payer après ?',
    lead: 'La création se paie une fois. Garder un site en ligne coûte chaque année.',
    reasons: [
      { title: 'Le domaine', text: 'Votre adresse sur Internet. Elle se loue à l’année, elle ne s’achète pas.' },
      { title: 'L’hébergement', text: 'Le serveur qui garde votre site ouvert, jour et nuit.' },
      { title: 'Les mises à jour', text: 'La sécurité et les réparations, pour que tout continue à marcher.' },
      { title: 'Le suivi', text: 'Quelqu’un qui vous répond quand vous avez besoin d’aide.' },
    ],
    rows: [
      { name: 'Landing page ou site vitrine', text: 'Rien à payer la première année' },
      { name: 'Boutique, paiement unique', text: 'Rien à payer la première année. Plus qu’un site : commandes et photos s’ajoutent chaque jour' },
      { name: 'Boutique, abonnement', text: 'Dès la fin de l’essai, tout est dedans' },
    ],
    stopping: 'La mise en ligne est comprise dans le prix de départ. Si vous arrêtez de payer, le site n’est plus en ligne.',
  },
  extras: {
    title: 'Besoin d’un peu plus ?',
    lead: 'Vous ajoutez seulement ce qui vous sert.',
    items: ['Une page en plus', 'Une langue en plus', '20 produits ajoutés par nous'],
  },
  questionsTitle: 'Avant de choisir.',
  questions: [
    { question: 'Abonnement ou paiement unique ?', answer: 'L’abonnement pour démarrer à petit prix. Le paiement unique pour avoir votre domaine et nous laisser ajouter les produits.' },
    { question: 'Comment se passe le paiement ?', answer: 'La moitié au départ, la moitié quand le site est prêt, avant la mise en ligne. L’abonnement se paie chaque mois, après l’essai.' },
    { question: 'Le prix peut-il changer en cours de route ?', answer: 'Non, sauf si vous ajoutez quelque chose. Vous voyez alors le prix avant de dire oui.' },
    { question: 'Pourquoi pas une plateforme moins chère ?', answer: 'Si vous avez le temps de tout installer vous-même, c’est une bonne solution. Chez nous, la boutique est montée pour vous et quelqu’un vous répond.' },
    { question: 'Qu’est-ce qui n’est pas compris ?', answer: 'Les frais de votre société de livraison et votre budget publicité. Vous les payez directement.' },
  ],
}
