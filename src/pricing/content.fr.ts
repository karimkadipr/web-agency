import type { PricingContent } from './content'

export const fr: PricingContent = {
  meta: {
    title: 'Prix création site web en Algérie',
    description: 'Nos prix en dinars : landing page, site vitrine, boutique en ligne et sur mesure. Domaine et hébergement compris la première année.',
  },
  home: 'Accueil',
  title: 'Combien coûte votre site web ?',
  lead: 'Le prix est écrit. La première année est comprise.',
  details: 'Voir en détail',
  shop: {
    title: 'La boutique arrive prête à vendre.',
    lead: 'Nous l’installons avec vous. Vous n’avez plus qu’à répondre aux commandes.',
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
  extras: {
    title: 'Besoin d’un peu plus ?',
    lead: 'Vous ajoutez seulement ce qui vous sert.',
    items: ['Une page en plus', 'Une langue en plus', '20 produits ajoutés par nous'],
  },
  questionsTitle: 'Avant de choisir.',
  questions: [
    { question: 'Que se passe-t-il après la première année ?', answer: 'Vous payez le renouvellement écrit sous chaque prix. Il comprend le domaine, l’hébergement et le suivi.' },
    { question: 'Comment se passe le paiement ?', answer: 'La moitié au départ, la moitié quand le site est prêt, avant la mise en ligne.' },
    { question: 'Le prix peut-il changer en cours de route ?', answer: 'Non, sauf si vous ajoutez quelque chose. Vous voyez alors le prix avant de dire oui.' },
    { question: 'Pourquoi pas une plateforme moins chère ?', answer: 'Si vous avez le temps de tout installer vous-même, c’est une bonne solution. Chez nous, la boutique est montée pour vous et quelqu’un vous répond.' },
    { question: 'Qu’est-ce qui n’est pas compris ?', answer: 'Les frais de votre société de livraison et votre budget publicité. Vous les payez directement.' },
  ],
}
