import type { GallerySiteId } from '../data/gallerySites'
import type { ProductId } from '../config'
import type { ProductPageId } from '../data/products'
import type { ProjectId } from '../data/projects'

type ProjectText = {
  name: string
  sector: string
  summary: string
  headline: string
  cta: string
  features: string[]
}

type ProductText = { name: string; sector: string; summary: string; screen: string }
type ExampleText = { name: string; sector: string; feature: string }
type Step = { title: string; text: string }
type Quality = { name: string; title: string; points: string[] }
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
    design: Quality
    performance: Quality & { test: string }
    seo: Quality & { example: string; query: string }
    delivery: LinkedReason
    support: LinkedReason
  }
  products: { title: string; lead: string; soon: string; open: Record<ProductPageId, string>; items: Record<ProductId, ProductText> }
  work: { title: string; lead: string; concept: string; open: string; back: string; madeBy: string }
  examples: { title: string; lead: string; all: string; items: Record<GallerySiteId, ExampleText> }
  projects: Record<ProjectId, ProjectText>
  process: { title: string; steps: Step[] }
  support: { title: string; items: Step[]; chatLabel: string; chat: ChatMessage[] }
  services: { title: string; items: Service[] }
  packages: {
    title: string
    lead: string
    from: string
    fixed: string
    // What it costs after the first year.
    renewal: { then: string; year: string; onQuote: string }
    // Our software, whose prices are on each product's site.
    products: { title: string; open: string; ask: string; message: string }
    customTitle: string
    currency: string
    popular: string
    cta: string
    allPrices: string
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
    title: 'Création de site web en Algérie',
    description: 'Création de sites vitrines, landing pages et boutiques en ligne en Algérie. En français et en arabe, rapides et prêts pour Google. Devis gratuit.',
  },
  nav: { why: 'Pourquoi nous', work: 'Travaux', services: 'Services', packages: 'Tarifs', faq: 'Questions', contact: 'Contact', whatsapp: 'WhatsApp', language: 'Langue' },
  hero: {
    eyebrow: 'Studio web · Algérie',
    title: 'Des sites qui font venir des clients.',
    lead: 'Création de sites web en Algérie : landing pages, sites vitrines et boutiques en ligne.',
    primary: 'Discuter sur WhatsApp',
    secondary: 'Voir nos travaux',
  },
  promises: ['Design soigné', 'Rapide sur téléphone', 'Prêt pour Google', 'Livraison rapide', 'Suivi après la mise en ligne'],
  why: {
    title: 'Pourquoi nous choisir ?',
    design: {
      name: 'Design',
      title: 'Un site qui vous ressemble.',
      points: ['Dessiné pour votre activité', 'Clair sur téléphone', 'Validé par vous'],
    },
    performance: {
      name: 'Performance',
      title: 'Il s’ouvre avant qu’on parte.',
      points: ['Pages légères', 'Images optimisées', 'Pensé pour la 4G'],
      test: 'Tester notre vitesse',
    },
    seo: {
      name: 'SEO',
      title: 'Google comprend ce que vous faites.',
      points: ['Votre métier et votre ville', 'Arabe et français', 'Bel aperçu sur WhatsApp'],
      example: 'Exemple',
      query: 'dentiste alger',
    },
    delivery: { title: 'Livré vite.', text: 'La date est fixée dès le devis.', link: 'Voir les étapes' },
    support: { title: 'Toujours là après.', text: 'Un problème ? On le répare.', link: 'Voir le suivi' },
  },
  products: {
    title: 'Nos logiciels.',
    lead: 'Conçus et développés par nous, pour l’Algérie.',
    soon: 'Bientôt en ligne',
    open: { site: 'Voir le site', clinics: 'Pour les cabinets', patients: 'Pour les patients' },
    items: {
      sahla: { name: 'Sahla', sector: 'Rendez-vous médicaux', summary: 'L’agenda du cabinet, même sans internet, et la demande de rendez-vous en ligne pour les patients.', screen: 'L’agenda d’un cabinet dans Sahla Pro' },
      stokaty: { name: 'Stokaty', sector: 'Caisse et stock', summary: 'La caisse, le stock et le kridi d’un magasin. Elle vend même quand internet coupe.', screen: 'La caisse de Stokaty avec un panier' },
      shops: { name: 'Boutiques en ligne', sector: 'E-commerce', summary: 'Une boutique prête à vendre : paiement à la livraison, prix par wilaya et vingt et un thèmes.', screen: 'La page d’accueil d’une boutique de vêtements' },
    },
  },
  work: {
    title: 'Imaginez le vôtre.',
    lead: 'Six projets concept, un par métier.',
    concept: 'Projet concept',
    open: 'Voir la page',
    back: 'Retour aux travaux',
    madeBy: 'Une page imaginée par',
  },
  examples: {
    title: 'Essayez-les.',
    lead: 'Huit autres exemples\u00a0: réservez une table, remplissez un panier, calculez un devis.',
    all: 'Voir toute la galerie',
    items: {
      kanoun: { name: 'El Kanoun', sector: 'Restaurant', feature: 'Carte et réservation de table' },
      triq: { name: 'Triq', sector: 'Location de voitures', feature: 'Prix calculé selon les jours' },
      hadid: { name: 'Hadid Club', sector: 'Salle de sport', feature: 'Planning des cours et abonnements' },
      mizan: { name: 'Mizan', sector: 'Cabinet d’avocats', feature: 'Domaines expliqués et prise de rendez-vous' },
      bunn: { name: 'Bunn!', sector: 'Torréfacteur de café', feature: 'Petite boutique avec panier' },
      sahn: { name: 'Atelier Sahn', sector: 'Studio d’architecture', feature: 'Projets avec leurs plans' },
      warda: { name: 'Warda', sector: 'Institut de beauté', feature: 'Choix des soins, durée et total' },
      qasr: { name: 'Qasr El Layl', sector: 'Salle des fêtes', feature: 'Dates libres et devis selon les invités' },
    },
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
    steps: [
      { title: 'On en parle', text: 'Un appel ou un message.' },
      { title: 'La maquette', text: 'Vous voyez, vous validez.' },
      { title: 'Le développement', text: 'Nous construisons le site.' },
      { title: 'La mise en ligne', text: 'Domaine, hébergement, c’est en ligne.' },
    ],
  },
  support: {
    title: 'Une fois en ligne, on reste.',
    items: [
      { title: 'Une panne ?', text: 'On la répare.' },
      { title: 'Un prix à changer ?', text: 'Envoyez-le sur WhatsApp.' },
      { title: 'Une question ?', text: 'On vous répond directement.' },
    ],
    chatLabel: 'Exemple de conversation',
    chat: [
      { from: 'client', text: 'Bonjour, le formulaire ne s’ouvre pas.' },
      { from: 'studio', text: 'C’est corrigé. Vous pouvez réessayer ?' },
      { from: 'client', text: 'Ça marche, merci !' },
    ],
  },
  services: {
    title: 'Nous créons votre site web.',
    items: [
      { name: 'Landing pages', text: 'Une page, une offre.' },
      { name: 'Boutiques avec paiement à la livraison', text: 'Commande par wilaya et commune.' },
      { name: 'Sites vitrines', text: 'Votre activité, bien présentée.' },
      { name: 'Réservations et rendez-vous', text: 'La demande arrive sur WhatsApp.' },
      { name: 'Applications sur mesure', text: 'Outils de gestion et SaaS.' },
    ],
  },
  packages: {
    title: 'Combien ça coûte\u00a0?',
    lead: 'Nos logiciels ont chacun leurs prix, sur leur site. Un projet fait pour vous se paie une fois.',
    from: 'À partir de',
    fixed: 'Prix fixe',
    renewal: { then: 'Première année comprise, puis', year: 'par an', onQuote: 'Hébergement et suivi chiffrés dans le devis' },
    products: { title: 'Un logiciel prêt', open: 'Voir les tarifs', ask: 'Demander le prix', message: 'Bonjour, je voudrais connaître le prix de' },
    customTitle: 'Un projet fait pour vous',
    currency: 'DA',
    popular: 'Le plus demandé',
    cta: 'Choisir',
    allPrices: 'Options et questions sur les prix',
    message: 'Bonjour, je suis intéressé par l’offre',
    items: [
      { name: 'Landing page', text: 'Pour vendre un produit ou une offre.', features: ['Une page', 'Arabe et français', 'Formulaire et bouton WhatsApp', 'Pixel Facebook et TikTok'] },
      { name: 'Site vitrine', text: 'Pour présenter votre activité.', features: ['Jusqu’à 5 pages', 'Arabe et français', 'Carte, horaires et avis clients', 'Formulaire et bouton WhatsApp'] },
      { name: 'Sur mesure', text: 'Réservations, outil de gestion ou application.', features: ['Étude de votre besoin', 'Fonctions sur mesure', 'Tableau de bord', 'Prix fixé avant de commencer'] },
    ],
    includedTitle: 'Dans chaque offre',
    included: ['Design à vos couleurs', 'Rapide et prêt pour Google', 'Mise en ligne', 'Suivi après livraison'],
  },
  faq: {
    title: 'Bonnes questions.',
    lead: 'La vôtre n’est pas là ? Posez-la sur WhatsApp.',
    items: [
      { question: 'Combien coûte un site web en Algérie ?', answer: 'Cela dépend de ce qu’il vous faut. Nos prix de départ sont juste au-dessus, et le devis est gratuit.' },
      { question: 'Combien de temps faut-il ?', answer: 'Cela dépend du projet. Vous avez la date avec le devis, avant de vous engager.' },
      { question: 'De quoi avez-vous besoin ?', answer: 'Un message suffit pour commencer. Ensuite : logo, photos, prix et coordonnées.' },
      { question: 'Et s’il y a un problème après la livraison ?', answer: 'Écrivez-nous, on le corrige. C’est compris dans chaque offre.' },
      { question: 'Est-ce que je serai premier sur Google ?', answer: 'Personne ne peut le promettre. Nous vous donnons un site rapide et clair, que Google lit bien.' },
    ],
  },
  contact: {
    title: 'Parlons de votre projet.',
    lead: 'Trois champs, et votre message est prêt sur WhatsApp.',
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
