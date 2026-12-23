import type { ServicesContent } from './content'

export const fr: ServicesContent = {
  home: 'Accueil',
  featuresTitle: 'Ce que vous recevez.',
  fitTitle: 'C’est pour vous si…',
  examplesTitle: 'À quoi ça ressemble.',
  priceTitle: 'Le prix.',
  questionsTitle: 'Bonnes questions.',
  othersTitle: 'Autre chose en tête ?',
  message: 'Bonjour, je suis intéressé par ce service :',
  items: {
    landing: {
      title: 'Création de landing page en Algérie',
      description: 'Une page de vente rapide pour vos publicités Facebook, Instagram et TikTok. Commande ou contact en quelques champs, en français et en arabe.',
      lead: 'Une page, une offre, un bouton. Faite pour vos publicités Facebook, Instagram et TikTok.',
      features: [
        { title: 'Une seule action', text: 'Commander, réserver ou écrire. Rien d’autre à chercher.' },
        { title: 'Formulaire court', text: 'Nom, téléphone, wilaya. C’est envoyé.' },
        { title: 'Ouverture rapide', text: 'Vous payez chaque clic : la page ne doit pas le perdre.' },
        { title: 'Pubs mesurées', text: 'Pixel Facebook et TikTok installé.' },
        { title: 'Pensée pour le téléphone', text: 'C’est là que vos pubs sont vues.' },
        { title: 'Arabe et français', text: 'Chaque client lit dans sa langue.' },
      ],
      fit: ['Vous lancez un produit ou une offre.', 'Vous faites de la publicité en ligne.', 'Vos clients se perdent dans vos messages privés.'],
      questions: [
        { question: 'Quelle différence avec un site vitrine ?', answer: 'La landing page présente une seule offre et mène à une seule action. Le site vitrine présente toute votre activité, sur plusieurs pages.' },
        { question: 'Peut-on commander avec paiement à la livraison ?', answer: 'Oui. Le client laisse son nom, son téléphone et sa wilaya, et paie à la réception.' },
        { question: 'Est-ce que vous gérez les publicités ?', answer: 'Non, nous créons la page. Elle est prête pour vos campagnes, que vous les gériez seul ou avec quelqu’un.' },
        { question: 'Et si j’ai plusieurs produits ?', answer: 'Une page par produit marche bien pour la publicité. À partir d’un vrai catalogue, une boutique en ligne est plus simple à gérer.' },
      ],
    },
    shop: {
      title: 'Création de boutique en ligne en Algérie',
      description: 'Votre site e-commerce avec paiement à la livraison, commande par wilaya et commune, et suivi après la mise en ligne. En français et en arabe.',
      lead: 'Vos produits, la commande par wilaya et le paiement à la livraison. Sans échanger dix messages par client.',
      features: [
        { title: 'Paiement à la livraison', text: 'Le client commande, il paie à la réception.' },
        { title: 'Wilaya et commune', text: 'Des listes à choisir, moins d’adresses fausses.' },
        { title: 'Livraison affichée', text: 'Le prix par wilaya, avant de commander.' },
        { title: 'Commande sans compte', text: 'Pas de mot de passe, pas d’abandon.' },
        { title: 'Tableau de bord', text: 'Produits, prix et commandes au même endroit.' },
        { title: 'Fiches produit claires', text: 'Photos, tailles, avis, prix en DA.' },
      ],
      fit: ['Vous vendez déjà sur Instagram ou Facebook.', 'Vous notez les commandes à la main.', 'Vous avez plusieurs produits à montrer.'],
      questions: [
        { question: 'Combien coûte une boutique en ligne en Algérie ?', answer: 'Le prix est écrit juste au-dessus : la boutique installée, 30 produits ajoutés par nous et la première année comprise.' },
        { question: 'Peut-on payer par carte CIB ou Edahabia ?', answer: 'C’est possible si votre dossier est accepté par le prestataire de paiement. On regarde ensemble au moment du devis.' },
        { question: 'Travaillez-vous avec ma société de livraison ?', answer: 'Dites-nous laquelle. Si elle permet de se connecter à son système, on l’étudie dans le devis.' },
        { question: 'Je peux ajouter mes produits moi-même ?', answer: 'Oui, depuis votre tableau de bord. On vous montre comment faire.' },
      ],
    },
    showcase: {
      title: 'Création de site vitrine en Algérie',
      description: 'Un site professionnel pour votre entreprise, cabinet ou commerce : services, horaires, carte et WhatsApp. En français et en arabe, prêt pour Google.',
      lead: 'Vos services, votre adresse et vos horaires, au même endroit. Et un bouton pour vous joindre.',
      features: [
        { title: 'Vos services expliqués', text: 'Le client sait ce que vous faites avant d’appeler.' },
        { title: 'Carte et horaires', text: 'On vous trouve, on sait quand venir.' },
        { title: 'Appel et WhatsApp', text: 'Un bouton toujours visible.' },
        { title: 'Trouvable sur Google', text: 'Votre métier et votre ville, écrits clairement.' },
        { title: 'Avis de vos clients', text: 'Les vrais, au bon endroit.' },
        { title: 'Arabe et français', text: 'Deux versions, pas une traduction automatique.' },
      ],
      fit: ['On vous cherche sur Google sans vous trouver.', 'Vous répétez les mêmes réponses au téléphone.', 'Vous voulez une adresse à mettre sur vos cartes.'],
      questions: [
        { question: 'Une page Facebook ne suffit pas ?', answer: 'Elle aide, mais elle appartient à Facebook. Un site se trouve sur Google et présente votre activité comme vous le voulez.' },
        { question: 'Combien de pages faut-il ?', answer: 'Souvent trois à cinq : accueil, services, à propos, contact. Notre offre va jusqu’à cinq pages.' },
        { question: 'Qui écrit les textes ?', answer: 'Vous nous donnez les informations, nous les mettons en forme. Vous validez avant la mise en ligne.' },
        { question: 'Peut-on prendre rendez-vous sur le site ?', answer: 'Oui, avec une demande simple qui arrive sur WhatsApp. Pour un agenda complet, on prépare un devis sur mesure.' },
      ],
    },
  },
}
