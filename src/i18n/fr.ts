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
type Service = { name: string; text: string }
type PackageText = { name: string; text: string; features: string[] }

export type Dictionary = {
  meta: { title: string; description: string }
  nav: { work: string; services: string; packages: string; contact: string; whatsapp: string; language: string }
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string }
  work: { title: string; lead: string; concept: string; open: string; back: string; madeBy: string }
  projects: Record<ProjectId, ProjectText>
  process: { title: string; steps: Step[] }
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
  }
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
    description: 'Landing pages, sites vitrines et boutiques en ligne pour les commerces et PME algériens. En arabe et en français, pensés pour le téléphone.',
  },
  nav: { work: 'Travaux', services: 'Services', packages: 'Offres', contact: 'Contact', whatsapp: 'WhatsApp', language: 'Langue' },
  hero: {
    eyebrow: 'Studio web · Algérie',
    title: 'Des sites qui font venir des clients.',
    lead: 'Nous créons des landing pages, des sites vitrines et des boutiques en ligne pour les commerces et PME algériens. Pensés pour le téléphone, en arabe et en français, avec WhatsApp au centre.',
    primary: 'Discuter sur WhatsApp',
    secondary: 'Voir nos travaux',
  },
  work: {
    title: 'Travaux',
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
    title: 'Comment ça se passe',
    steps: [
      { title: 'On en parle', text: 'Un appel ou un message WhatsApp pour comprendre votre activité et vos clients.' },
      { title: 'La maquette', text: 'Vous voyez la page et vous la validez avant la moindre ligne de code.' },
      { title: 'Le développement', text: 'Un site rapide sur téléphone, en arabe et en français.' },
      { title: 'La mise en ligne', text: 'Nom de domaine et hébergement, et nous restons là pour les modifications.' },
    ],
  },
  services: {
    title: 'Ce que nous faisons',
    items: [
      { name: 'Landing pages', text: 'Une page pour une offre, une campagne Facebook ou un produit.' },
      { name: 'Boutiques avec paiement à la livraison', text: 'Un formulaire de commande avec wilaya et commune, prêt pour vos livreurs.' },
      { name: 'Sites vitrines', text: 'Restaurants, cabinets, agences, écoles : votre activité présentée clairement.' },
      { name: 'Réservations et rendez-vous', text: 'Vos clients réservent en ligne, vous recevez la demande sur WhatsApp.' },
      { name: 'Applications sur mesure', text: 'Outils de gestion et SaaS, quand une page ne suffit plus.' },
    ],
  },
  packages: {
    title: 'Offres',
    lead: 'Des prix clairs pour démarrer. Chaque projet commence par un devis gratuit.',
    from: 'À partir de',
    quote: 'Sur devis',
    currency: 'DA',
    popular: 'Le plus demandé',
    cta: 'Choisir cette offre',
    message: 'Bonjour, je suis intéressé par l’offre',
    items: [
      { name: 'Landing page', text: 'Une page pour vendre un produit ou une offre.', features: ['Une page, en arabe et en français', 'Formulaire de commande ou de contact', 'Bouton WhatsApp', 'Mise en ligne incluse'] },
      { name: 'Site vitrine', text: 'Pour présenter votre commerce, votre cabinet ou votre agence.', features: ['Jusqu’à 5 pages', 'Arabe et français', 'Carte Google Maps et horaires', 'Avis clients', 'Mise en ligne incluse'] },
      { name: 'Sur mesure', text: 'Boutique, réservations ou application.', features: ['Étude de votre besoin', 'Fonctions sur mesure', 'Tableau de bord', 'Suivi après la mise en ligne'] },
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
