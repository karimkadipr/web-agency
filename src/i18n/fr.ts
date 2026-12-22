import type { ProjectId } from '../data/projects'

type ProjectText = {
  name: string
  sector: string
  summary: string
  headline: string
  cta: string
  features: string[]
}

type Step = { title: string; text: string }
type Quality = { name: string; title: string; text: string; points: string[] }
type LinkedReason = { title: string; text: string; link: string }
type ChatMessage = { from: 'client' | 'studio'; text: string }
type Question = { question: string; answer: string }
type Service = { name: string; text: string }
type PackageText = { name: string; text: string; features: string[] }

export type Dictionary = {
  meta: { title: string; description: string }
  nav: { why: string; work: string; services: string; packages: string; faq: string; contact: string; whatsapp: string; language: string }
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string }
  promises: string[]
  why: {
    title: string
    lead: string
    design: Quality
    performance: Quality & { test: string; testNote: string }
    seo: Quality & { example: string; query: string }
    delivery: LinkedReason
    support: LinkedReason
  }
  work: { title: string; lead: string; concept: string; open: string; back: string; madeBy: string }
  projects: Record<ProjectId, ProjectText>
  process: { title: string; lead: string; steps: Step[] }
  support: { title: string; lead: string; items: Step[]; chatLabel: string; chat: ChatMessage[] }
  services: { title: string; items: Service[] }
  packages: {
    title: string
    lead: string
    from: string
    quote: string
    currency: string
    popular: string
    cta: string
    message: string
    items: PackageText[]
    includedTitle: string
    included: string[]
  }
  faq: { title: string; lead: string; items: Question[] }
  contact: {
    title: string
    lead: string
    direct: string
    whatsapp: string
    phone: string
    email: string
    city: string
    cityName: string
    form: {
      name: string
      business: string
      businessPlaceholder: string
      message: string
      messagePlaceholder: string
      submit: string
      greeting: string
      activity: string
    }
  }
  footer: { tagline: string; rights: string; pages: string; contact: string }
}

export const fr: Dictionary = {
  meta: {
    title: 'Studio web en Algérie',
    description: 'Landing pages, sites vitrines et boutiques en ligne pour les commerces et PME algériens. En arabe et en français : design soigné, pages rapides, prêtes pour Google, avec suivi après la mise en ligne.',
  },
  nav: { why: 'Pourquoi nous', work: 'Travaux', services: 'Services', packages: 'Offres', faq: 'Questions', contact: 'Contact', whatsapp: 'WhatsApp', language: 'Langue' },
  hero: {
    eyebrow: 'Studio web · Algérie',
    title: 'Des sites qui font venir des clients.',
    lead: 'Landing pages, sites vitrines et boutiques en ligne pour les entreprises algériennes. Un design soigné, des pages rapides, une livraison rapide et un vrai suivi une fois en ligne.',
    primary: 'Discuter sur WhatsApp',
    secondary: 'Voir nos travaux',
  },
  promises: ['Design soigné', 'Rapide sur téléphone', 'Prêt pour Google', 'Livraison rapide', 'Suivi après la mise en ligne'],
  why: {
    title: 'Beau, rapide, prêt pour Google.',
    lead: 'Votre site doit être trouvé, s’ouvrir vite et donner envie d’acheter. Nous travaillons les trois, sur chaque projet.',
    design: {
      name: 'Design',
      title: 'Un site qui vous ressemble.',
      text: 'Un cabinet dentaire ne doit pas ressembler à une pâtisserie. Nous choisissons les couleurs, la typographie et la mise en page pour votre activité et vos clients.',
      points: ['Dessiné pour votre activité', 'Clair sur un petit écran', 'Validé par vous avant le développement'],
    },
    performance: {
      name: 'Performance',
      title: 'Il s’ouvre avant qu’on parte.',
      text: 'Vos clients sont sur leur téléphone, souvent en 4G. Nous gardons des pages légères pour qu’elles s’ouvrent vite.',
      points: ['Des pages légères, sans pile de plugins', 'Des images à la taille du téléphone', 'Pensé pour la connexion mobile'],
      test: 'Tester cette page sur PageSpeed',
      testNote: 'Ne nous croyez pas sur parole : l’outil gratuit de Google mesure cette page même.',
    },
    seo: {
      name: 'SEO',
      title: 'Google comprend ce que vous faites.',
      text: 'Chaque page indique à Google votre métier, votre ville et vos langues, pour qu’il puisse vous montrer à ceux qui cherchent.',
      points: ['Titres et descriptions écrits pour la recherche', 'Versions arabe et française bien déclarées', 'Un bel aperçu quand on partage sur WhatsApp'],
      example: 'Exemple',
      query: 'dentiste alger',
    },
    delivery: { title: 'Livré vite.', text: 'Vous recevez une date de livraison avec votre devis, et vous suivez l’avancement sur WhatsApp.', link: 'Voir les étapes' },
    support: { title: 'Toujours là après.', text: 'Un problème une fois le site en ligne ? Écrivez-nous. Nous l’avons construit, nous le réparons.', link: 'Voir le suivi' },
  },
  work: {
    title: 'Imaginez le vôtre.',
    lead: 'Six projets concept, un pour chaque métier que nous servons le plus. Chacun montre comment on commande, réserve ou s’inscrit depuis la page.',
    concept: 'Projet concept',
    open: 'Voir la page',
    back: 'Retour aux travaux',
    madeBy: 'Une page imaginée par',
  },
  projects: {
    shop: {
      name: 'Zitouna',
      sector: 'Boutique en ligne',
      summary: 'Une page produit pour une huile d’olive, avec le formulaire de commande à côté des photos et le paiement à la livraison.',
      headline: 'L’huile d’olive de nos montagnes',
      cta: 'Commander',
      features: ['Paiement à la livraison', 'Wilaya et commune', 'Avis avec photos'],
    },
    restaurant: {
      name: 'Maison Lina',
      sector: 'Pâtisserie',
      summary: 'Le menu avec les prix, les gâteaux sur commande et la commande directe sur WhatsApp.',
      headline: 'Gâteaux faits maison, chaque matin',
      cta: 'Commander sur WhatsApp',
      features: ['Menu en DA', 'Gâteaux sur commande', 'Horaires et carte'],
    },
    clinic: {
      name: 'Cabinet Nour',
      sector: 'Dentiste',
      summary: 'Les soins, le médecin et une demande de rendez-vous en trois champs.',
      headline: 'Votre sourire, entre de bonnes mains',
      cta: 'Prendre rendez-vous',
      features: ['Demande de rendez-vous', 'Spécialités', 'Adresse et horaires'],
    },
    travel: {
      name: 'Rihla Voyages',
      sector: 'Agence de voyage',
      summary: 'Les offres Omra et séjours en cartes, avec les dates, l’hôtel et le prix.',
      headline: 'Omra et séjours, tout compris',
      cta: 'Voir les offres',
      features: ['Offres avec prix', 'Aide visa', 'Réservation WhatsApp'],
    },
    listings: {
      name: 'Bayt Immo',
      sector: 'Agence immobilière',
      summary: 'Des annonces filtrées par wilaya et budget, avec un bouton WhatsApp sur chaque bien.',
      headline: 'Trouvez votre appartement à Alger',
      cta: 'Voir les biens',
      features: ['Filtre par wilaya', 'Prix en DA', 'Contact direct'],
    },
    training: {
      name: 'Kalima',
      sector: 'École de langues',
      summary: 'Les cours, le programme, la prochaine rentrée et l’inscription par téléphone.',
      headline: 'Anglais et français, tous niveaux',
      cta: 'S’inscrire',
      features: ['Programme détaillé', 'Prochaine rentrée', 'Inscription rapide'],
    },
  },
  process: {
    title: 'Du premier message à la mise en ligne.',
    lead: 'Quatre étapes, et vous savez toujours où en est votre site.',
    steps: [
      { title: 'On en parle', text: 'Un appel ou un message WhatsApp pour comprendre votre activité et vos clients.' },
      { title: 'La maquette', text: 'Vous voyez la page et vous la validez avant la moindre ligne de code.' },
      { title: 'Le développement', text: 'Un site rapide sur téléphone, en arabe et en français.' },
      { title: 'La mise en ligne', text: 'Nom de domaine et hébergement, et nous restons là pour les modifications.' },
    ],
  },
  support: {
    title: 'Une fois en ligne, on reste.',
    lead: 'La livraison n’est pas la fin. Si quelque chose ne va pas sur votre site, c’est à nous de le régler, pas à vous.',
    items: [
      { title: 'Quelque chose ne marche pas ?', text: 'Dites-nous ce que vous voyez. Nous trouvons la cause et nous la corrigeons.' },
      { title: 'Quelque chose à changer ?', text: 'Nouveaux prix, nouveaux horaires, nouvelles photos : envoyez-les sur WhatsApp.' },
      { title: 'Une question ?', text: 'Vous parlez à ceux qui ont construit votre site.' },
    ],
    chatLabel: 'Exemple de conversation',
    chat: [
      { from: 'client', text: 'Bonjour, le formulaire de commande ne s’ouvre pas sur mon téléphone.' },
      { from: 'studio', text: 'Bonjour ! Merci de nous prévenir, on regarde.' },
      { from: 'studio', text: 'C’est corrigé. Vous pouvez réessayer ?' },
      { from: 'client', text: 'Ça marche, merci !' },
    ],
  },
  services: {
    title: 'Ce que nous faisons.',
    items: [
      { name: 'Landing pages', text: 'Une page pour une offre, une campagne Facebook ou un produit.' },
      { name: 'Boutiques avec paiement à la livraison', text: 'Un formulaire de commande avec wilaya et commune, prêt pour vos livreurs.' },
      { name: 'Sites vitrines', text: 'Restaurants, cabinets, agences, écoles : votre activité présentée clairement.' },
      { name: 'Réservations et rendez-vous', text: 'Vos clients réservent en ligne, vous recevez la demande sur WhatsApp.' },
      { name: 'Applications sur mesure', text: 'Outils de gestion et SaaS, quand une page ne suffit plus.' },
    ],
  },
  packages: {
    title: 'Des prix clairs.',
    lead: 'Un point de départ pour chaque besoin. Chaque projet commence par un devis gratuit.',
    from: 'À partir de',
    quote: 'Sur devis',
    currency: 'DA',
    popular: 'Le plus demandé',
    cta: 'Choisir cette offre',
    message: 'Bonjour, je suis intéressé par l’offre',
    items: [
      { name: 'Landing page', text: 'Une page pour vendre un produit ou une offre.', features: ['Une page, en arabe et en français', 'Formulaire de commande ou de contact', 'Bouton WhatsApp', 'Mise en ligne incluse'] },
      { name: 'Site vitrine', text: 'Pour présenter votre commerce, votre cabinet ou votre agence.', features: ['Jusqu’à 5 pages', 'Arabe et français', 'Carte Google Maps et horaires', 'Avis clients', 'Mise en ligne incluse'] },
      { name: 'Sur mesure', text: 'Boutique, réservations ou application.', features: ['Étude de votre besoin', 'Fonctions sur mesure', 'Tableau de bord', 'Mise en ligne incluse'] },
    ],
    includedTitle: 'Dans chaque offre',
    included: ['Un design fait pour vous', 'Des pages rapides sur téléphone', 'Prêt pour Google', 'Suivi après la mise en ligne'],
  },
  faq: {
    title: 'Bonnes questions.',
    lead: 'La vôtre n’est pas là ? Posez-la sur WhatsApp.',
    items: [
      { question: 'Combien de temps faut-il ?', answer: 'Cela dépend du nombre de pages et de fonctions : une landing page va plus vite qu’une boutique. Vous recevez la date de livraison avec le devis, avant de vous engager.' },
      { question: 'De quoi avez-vous besoin ?', answer: 'Un message sur votre activité suffit pour commencer. Ensuite, votre logo si vous en avez un, vos photos, vos prix et vos coordonnées.' },
      { question: 'Est-ce que je vois le site avant sa création ?', answer: 'Oui. Nous vous montrons d’abord la maquette, et le développement ne commence qu’après votre accord.' },
      { question: 'Et s’il y a un problème après la livraison ?', answer: 'Écrivez-nous sur WhatsApp et nous le corrigeons. Le suivi après la mise en ligne est compris dans chaque offre.' },
      { question: 'Est-ce que je serai premier sur Google ?', answer: 'Personne ne peut le promettre honnêtement. Nous faisons ce qui dépend du site : une page rapide, un contenu clair et un code propre que Google sait lire. Votre position dépend ensuite de vos concurrents et de votre réputation.' },
      { question: 'Combien ça coûte ?', answer: 'Les prix de départ sont affichés plus haut. Pour votre projet, le devis est gratuit.' },
    ],
  },
  contact: {
    title: 'Parlons de votre projet.',
    lead: 'Envoyez-nous quelques mots. Le formulaire ouvre WhatsApp avec votre message déjà rédigé.',
    direct: 'Nous joindre',
    whatsapp: 'WhatsApp',
    phone: 'Téléphone',
    email: 'E-mail',
    city: 'Ville',
    cityName: 'Alger',
    form: {
      name: 'Votre nom',
      business: 'Votre activité',
      businessPlaceholder: 'Restaurant, cabinet, boutique…',
      message: 'Votre projet',
      messagePlaceholder: 'Ce que vous voulez faire…',
      submit: 'Envoyer sur WhatsApp',
      greeting: 'Bonjour, je m’appelle',
      activity: 'Activité',
    },
  },
  footer: { tagline: 'Studio web pour les commerces algériens.', rights: 'Tous droits réservés.', pages: 'Pages', contact: 'Contact' },
}
