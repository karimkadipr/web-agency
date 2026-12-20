import type { Language } from '../../i18n/language'
import type { Destination, Included, TripId } from './trips'

type TripText = { name: string; place: string; hotel: string }

const fr = {
  nav: { offers: 'Nos offres', visa: 'Visa', agency: 'L’agence', whatsapp: 'Réserver' },
  hero: {
    eyebrow: 'Agence de voyage agréée · Sétif',
    title: 'Omra et séjours, tout compris.',
    lead: 'Billet, visa, hôtel et accompagnateur : nous nous occupons de tout, vous n’avez qu’à faire votre valise. Paiement en deux fois.',
    primary: 'Voir les offres',
    secondary: 'Parler à un conseiller',
    board: 'Prochains départs',
    seats: (count: number) => `${count} places`,
  },
  offers: {
    eyebrow: 'Nos offres',
    title: 'Choisissez votre prochain voyage.',
    all: 'Toutes les offres',
    destinations: { omra: 'Omra', turkey: 'Turquie', tunisia: 'Tunisie', egypt: 'Égypte', malaysia: 'Malaisie' } satisfies Record<Destination, string>,
    count: (count: number) => (count > 1 ? `${count} offres` : '1 offre'),
    departure: 'Départ le',
    nights: (count: number) => `${count} nuits`,
    from: 'À partir de',
    perPerson: '/ pers.',
    isNew: 'Nouveau',
    seatsLeft: (count: number) => `Plus que ${count} places`,
    book: 'Réserver sur WhatsApp',
    message: 'Bonjour Rihla Voyages, je suis intéressé par l’offre',
    included: { flight: 'Vol', visa: 'Visa', hotel: 'Hôtel', meals: 'Repas', transfers: 'Transferts', guide: 'Accompagnateur', bus: 'Bus climatisé' } satisfies Record<Included, string>,
    trips: {
      omraRamadan: { name: 'Omra du Ramadan', place: 'La Mecque · Médine', hotel: 'Hôtel 5 ★ à 200 m du Haram' },
      omraWinter: { name: 'Omra d’hiver', place: 'La Mecque · Médine', hotel: 'Hôtel 3 ★ à 700 m, navette gratuite' },
      istanbul: { name: 'Istanbul et Bursa', place: 'Turquie', hotel: 'Hôtel 4 ★ à Sultanahmet' },
      hammamet: { name: 'Été à Hammamet', place: 'Tunisie', hotel: 'Hôtel 4 ★ pieds dans l’eau, tout inclus' },
      sharm: { name: 'Charm el-Cheikh', place: 'Égypte', hotel: 'Resort 5 ★ sur la mer Rouge, tout inclus' },
      malaysia: { name: 'Kuala Lumpur et Langkawi', place: 'Malaisie', hotel: 'Hôtels 4 ★, vols intérieurs compris' },
    } satisfies Record<TripId, TripText>,
  },
  included: {
    title: 'Tout compris, vraiment.',
    items: [
      { title: 'Le billet', text: 'Vols directs depuis Alger ou Constantine, bagages compris.' },
      { title: 'Le visa', text: 'Nous montons le dossier et le déposons pour vous.' },
      { title: 'L’hôtel', text: 'Des hôtels que nous avons visités, avec les distances exactes.' },
      { title: 'L’accompagnateur', text: 'Un guide de l’agence part avec chaque groupe.' },
    ],
  },
  visa: {
    eyebrow: 'Aide visa',
    title: 'Le dossier, c’est notre travail.',
    lead: 'Apportez ces documents à l’agence. Nous vérifions tout, nous prenons le rendez-vous et nous suivons le dossier jusqu’au visa.',
    documents: [
      'Passeport valable 6 mois après le retour',
      'Deux photos d’identité sur fond blanc',
      'Extrait de naissance n° 12 S',
      'Certificat de vaccination contre la méningite (Omra)',
    ],
    delay: 'Délai moyen : 10 jours ouvrés',
  },
  reviews: {
    title: 'Ils sont partis avec nous',
    items: [
      { quote: 'Notre première Omra avec mes parents. Tout était prévu, jusqu’au fauteuil roulant pour mon père.', name: 'Hocine R.', trip: 'Omra, mars 2026' },
      { quote: 'Le guide à Istanbul connaissait chaque rue. Et l’hôtel était vraiment à deux pas de Sainte-Sophie.', name: 'Lamia K.', trip: 'Istanbul, mai 2026' },
      { quote: 'Réservé sur WhatsApp un dimanche soir, tout confirmé le lundi matin. Très sérieux.', name: 'Farid A.', trip: 'Hammamet, juillet 2026' },
    ],
  },
  agency: {
    eyebrow: 'L’agence',
    title: 'Passez nous voir à Sétif.',
    address: '18 avenue du 8 Mai 1945, Sétif',
    license: 'Agrément du ministère du Tourisme n° 0000',
    hours: 'Du samedi au jeudi, 9 h – 18 h',
    directions: 'Itinéraire',
  },
  footer: { tagline: 'Omra et voyages organisés depuis Sétif.', rights: 'Projet concept, agence imaginaire.' },
}

export type RihlaCopy = typeof fr

const ar: RihlaCopy = {
  nav: { offers: 'عروضنا', visa: 'التأشيرة', agency: 'الوكالة', whatsapp: 'احجز' },
  hero: {
    eyebrow: 'وكالة سياحة معتمدة · سطيف',
    title: 'العمرة والرحلات، كل شيء مشمول.',
    lead: 'التذكرة والتأشيرة والفندق والمرافق: نتكفّل بكل شيء، وما عليك إلا تحضير حقيبتك. الدفع على دفعتين.',
    primary: 'شاهد العروض',
    secondary: 'تحدّث مع مستشار',
    board: 'الرحلات القادمة',
    seats: (count: number) => `${count} مقاعد`,
  },
  offers: {
    eyebrow: 'عروضنا',
    title: 'اختر رحلتك القادمة.',
    all: 'كل العروض',
    destinations: { omra: 'العمرة', turkey: 'تركيا', tunisia: 'تونس', egypt: 'مصر', malaysia: 'ماليزيا' },
    count: (count: number) => (count > 1 ? `${count} عروض` : 'عرض واحد'),
    departure: 'الانطلاق يوم',
    nights: (count: number) => `${count} ليلة`,
    from: 'ابتداءً من',
    perPerson: 'للشخص',
    isNew: 'جديد',
    seatsLeft: (count: number) => `بقيت ${count} مقاعد فقط`,
    book: 'احجز عبر واتساب',
    message: 'السلام عليكم رحلة للأسفار، أنا مهتم بعرض',
    included: { flight: 'الطيران', visa: 'التأشيرة', hotel: 'الفندق', meals: 'الوجبات', transfers: 'التنقلات', guide: 'مرافق', bus: 'حافلة مكيّفة' },
    trips: {
      omraRamadan: { name: 'عمرة رمضان', place: 'مكة · المدينة', hotel: 'فندق 5 نجوم على بعد 200 م من الحرم' },
      omraWinter: { name: 'عمرة الشتاء', place: 'مكة · المدينة', hotel: 'فندق 3 نجوم على بعد 700 م، نقل مجاني' },
      istanbul: { name: 'إسطنبول وبورصة', place: 'تركيا', hotel: 'فندق 4 نجوم في السلطان أحمد' },
      hammamet: { name: 'صيف في الحمامات', place: 'تونس', hotel: 'فندق 4 نجوم على البحر، كل شيء مشمول' },
      sharm: { name: 'شرم الشيخ', place: 'مصر', hotel: 'منتجع 5 نجوم على البحر الأحمر، كل شيء مشمول' },
      malaysia: { name: 'كوالالمبور ولنكاوي', place: 'ماليزيا', hotel: 'فنادق 4 نجوم، مع الرحلات الداخلية' },
    },
  },
  included: {
    title: 'كل شيء مشمول، حقًا.',
    items: [
      { title: 'التذكرة', text: 'رحلات مباشرة من الجزائر أو قسنطينة، مع الأمتعة.' },
      { title: 'التأشيرة', text: 'نحضّر الملف ونودعه بدلًا عنك.' },
      { title: 'الفندق', text: 'فنادق زرناها بأنفسنا، مع المسافات الدقيقة.' },
      { title: 'المرافق', text: 'مرشد من الوكالة يرافق كل مجموعة.' },
    ],
  },
  visa: {
    eyebrow: 'المساعدة في التأشيرة',
    title: 'الملف من شغلنا.',
    lead: 'أحضر هذه الوثائق إلى الوكالة. نتحقّق من كل شيء، ونحجز الموعد ونتابع الملف حتى الحصول على التأشيرة.',
    documents: [
      'جواز سفر صالح 6 أشهر بعد العودة',
      'صورتان شمسيتان بخلفية بيضاء',
      'شهادة ميلاد رقم 12 خ',
      'شهادة التلقيح ضد التهاب السحايا (للعمرة)',
    ],
    delay: 'المدة المتوسطة: 10 أيام عمل',
  },
  reviews: {
    title: 'سافروا معنا',
    items: [
      { quote: 'أول عمرة لنا مع والديّ. كل شيء كان محضّرًا، حتى الكرسي المتحرك لأبي.', name: 'حسين ر.', trip: 'عمرة، مارس 2026' },
      { quote: 'المرشد في إسطنبول كان يعرف كل شارع. والفندق كان فعلًا قرب آيا صوفيا.', name: 'لمياء ك.', trip: 'إسطنبول، ماي 2026' },
      { quote: 'حجزت عبر واتساب مساء الأحد، وتأكّد كل شيء صباح الإثنين. جدّية كبيرة.', name: 'فريد ع.', trip: 'الحمامات، جويلية 2026' },
    ],
  },
  agency: {
    eyebrow: 'الوكالة',
    title: 'زورونا في سطيف.',
    address: '18 شارع 8 ماي 1945، سطيف',
    license: 'اعتماد وزارة السياحة رقم 0000',
    hours: 'من السبت إلى الخميس، 9:00 – 18:00',
    directions: 'الاتجاهات',
  },
  footer: { tagline: 'العمرة والرحلات المنظّمة انطلاقًا من سطيف.', rights: 'مشروع تجريبي، وكالة خيالية.' },
}

const en: RihlaCopy = {
  nav: { offers: 'Our trips', visa: 'Visa', agency: 'The agency', whatsapp: 'Book' },
  hero: {
    eyebrow: 'Licensed travel agency · Sétif',
    title: 'Omra and holidays, all included.',
    lead: 'Ticket, visa, hotel and a guide: we handle everything, you only pack your bag. Pay in two instalments.',
    primary: 'See the trips',
    secondary: 'Talk to an adviser',
    board: 'Next departures',
    seats: (count: number) => `${count} seats`,
  },
  offers: {
    eyebrow: 'Our trips',
    title: 'Choose your next trip.',
    all: 'All trips',
    destinations: { omra: 'Omra', turkey: 'Turkey', tunisia: 'Tunisia', egypt: 'Egypt', malaysia: 'Malaysia' },
    count: (count: number) => (count > 1 ? `${count} trips` : '1 trip'),
    departure: 'Leaves on',
    nights: (count: number) => `${count} nights`,
    from: 'From',
    perPerson: 'per person',
    isNew: 'New',
    seatsLeft: (count: number) => `Only ${count} seats left`,
    book: 'Book on WhatsApp',
    message: 'Hello Rihla Voyages, I am interested in the trip',
    included: { flight: 'Flight', visa: 'Visa', hotel: 'Hotel', meals: 'Meals', transfers: 'Transfers', guide: 'Guide', bus: 'Air-con bus' },
    trips: {
      omraRamadan: { name: 'Ramadan Omra', place: 'Mecca · Medina', hotel: '5 ★ hotel, 200 m from the Haram' },
      omraWinter: { name: 'Winter Omra', place: 'Mecca · Medina', hotel: '3 ★ hotel, 700 m away, free shuttle' },
      istanbul: { name: 'Istanbul and Bursa', place: 'Turkey', hotel: '4 ★ hotel in Sultanahmet' },
      hammamet: { name: 'Summer in Hammamet', place: 'Tunisia', hotel: '4 ★ beachfront hotel, all inclusive' },
      sharm: { name: 'Sharm el-Sheikh', place: 'Egypt', hotel: '5 ★ Red Sea resort, all inclusive' },
      malaysia: { name: 'Kuala Lumpur and Langkawi', place: 'Malaysia', hotel: '4 ★ hotels, domestic flights included' },
    },
  },
  included: {
    title: 'All included, really.',
    items: [
      { title: 'The ticket', text: 'Direct flights from Algiers or Constantine, luggage included.' },
      { title: 'The visa', text: 'We put the file together and lodge it for you.' },
      { title: 'The hotel', text: 'Hotels we have visited ourselves, with exact distances.' },
      { title: 'The guide', text: 'Someone from the agency travels with every group.' },
    ],
  },
  visa: {
    eyebrow: 'Visa help',
    title: 'The paperwork is our job.',
    lead: 'Bring these documents to the agency. We check everything, book the appointment and follow the file until the visa is issued.',
    documents: [
      'Passport valid 6 months after your return',
      'Two ID photos on a white background',
      'Birth certificate no. 12 S',
      'Meningitis vaccination certificate (Omra)',
    ],
    delay: 'Average time: 10 working days',
  },
  reviews: {
    title: 'They travelled with us',
    items: [
      { quote: 'Our first Omra with my parents. Everything was planned, down to the wheelchair for my father.', name: 'Hocine R.', trip: 'Omra, March 2026' },
      { quote: 'Our guide in Istanbul knew every street. And the hotel really was a short walk from Hagia Sophia.', name: 'Lamia K.', trip: 'Istanbul, May 2026' },
      { quote: 'Booked on WhatsApp on a Sunday evening, all confirmed on Monday morning. Very reliable.', name: 'Farid A.', trip: 'Hammamet, July 2026' },
    ],
  },
  agency: {
    eyebrow: 'The agency',
    title: 'Come and see us in Sétif.',
    address: '18 avenue du 8 Mai 1945, Sétif',
    license: 'Ministry of Tourism licence no. 0000',
    hours: 'Saturday to Thursday, 9 am – 6 pm',
    directions: 'Directions',
  },
  footer: { tagline: 'Omra and organised trips from Sétif.', rights: 'Concept project, imaginary agency.' },
}

export const copy: Record<Language, RihlaCopy> = { fr, ar, en }
