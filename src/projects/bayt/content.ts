import type { Language } from '../../i18n/language'
import type { Deal, DistrictId, Feature } from './listings'

const fr = {
  nav: { listings: 'Annonces', sell: 'Vendre', agency: 'L’agence', whatsapp: 'WhatsApp' },
  hero: {
    eyebrow: 'Agence immobilière · Alger Centre',
    title: 'Trouvez votre appartement à Alger.',
    lead: 'Des biens visités et vérifiés, avec les papiers en règle. Écrivez-nous sur WhatsApp depuis l’annonce, un agent vous répond en moins d’une heure.',
  },
  search: {
    deals: { sale: 'Acheter', rent: 'Louer' } satisfies Record<Deal, string>,
    wilaya: 'Wilaya',
    anyWilaya: 'Toutes',
    type: 'Type',
    anyType: 'Tous',
    villa: 'Villa',
    budget: 'Budget max.',
    noLimit: 'Sans limite',
    results: (count: number) => (count > 1 ? `${count} biens` : count === 1 ? '1 bien' : 'Aucun bien'),
  },
  listing: {
    perMonth: '/ mois',
    rooms: { F2: 'F2', F3: 'F3', F4: 'F4', F5: 'F5', villa: 'Villa' },
    floor: (floor: number) => (floor === 0 ? 'Rez-de-chaussée' : floor === 1 ? '1er étage' : `${floor}e étage`),
    exclusive: 'Exclusivité',
    isNew: 'Nouveau',
    contact: 'Ce bien m’intéresse',
    message: (ref: string) => `Bonjour Bayt Immo, je suis intéressé par le bien ${ref}. Est-il toujours disponible ?`,
    districts: {
      hydra: 'Hydra', babEzzouar: 'Bab Ezzouar', cheraga: 'Chéraga', kouba: 'Kouba', dely: 'Dély Ibrahim',
      bordjKiffan: 'Bordj El Kiffan', blida: 'Blida', boumerdes: 'Boumerdès', tipaza: 'Tipaza', birDjir: 'Bir El Djir',
    } satisfies Record<DistrictId, string>,
    features: {
      parking: 'Parking', seaView: 'Vue mer', garden: 'Jardin', elevator: 'Ascenseur', renovated: 'Refait à neuf', deed: 'Acte notarié',
    } satisfies Record<Feature, string>,
  },
  empty: {
    title: 'Rien pour l’instant avec ces critères.',
    text: 'De nouveaux biens arrivent chaque semaine. Dites-nous ce que vous cherchez, nous vous écrivons dès qu’un bien correspond.',
    reset: 'Effacer les filtres',
    alert: 'Être prévenu sur WhatsApp',
    message: 'Bonjour Bayt Immo, je cherche un bien et je voudrais être prévenu dès qu’il y en a un.',
  },
  sell: {
    eyebrow: 'Vendre ou louer',
    title: 'Vous avez un bien ? Nous nous occupons du reste.',
    steps: [
      { title: 'Estimation gratuite', text: 'Un agent visite le bien et vous donne un prix juste sous 48 heures.' },
      { title: 'Photos et annonce', text: 'Photos professionnelles, annonce en arabe et en français, diffusion sur nos réseaux.' },
      { title: 'Visites et notaire', text: 'Nous filtrons les acheteurs, organisons les visites et vous accompagnons chez le notaire.' },
    ],
    cta: 'Demander une estimation',
    message: 'Bonjour Bayt Immo, je voudrais faire estimer mon bien.',
  },
  numbers: [
    { value: '312', label: 'biens vendus ou loués depuis 2015' },
    { value: '48 h', label: 'pour une estimation' },
    { value: '0 DA', label: 'à payer avant la vente' },
  ],
  footer: {
    tagline: 'Agence immobilière, 42 rue Didouche Mourad, Alger Centre.',
    rights: 'Projet concept, agence imaginaire.',
  },
}

export type BaytCopy = typeof fr

const ar: BaytCopy = {
  nav: { listings: 'العروض', sell: 'بِع عقارك', agency: 'الوكالة', whatsapp: 'واتساب' },
  hero: {
    eyebrow: 'وكالة عقارية · الجزائر الوسطى',
    title: 'اعثر على شقتك في العاصمة.',
    lead: 'عقارات زرناها وتحقّقنا منها، بوثائق قانونية. راسلنا على واتساب من الإعلان، ويرد عليك وكيل في أقل من ساعة.',
  },
  search: {
    deals: { sale: 'شراء', rent: 'كراء' },
    wilaya: 'الولاية',
    anyWilaya: 'الكل',
    type: 'النوع',
    anyType: 'الكل',
    villa: 'فيلا',
    budget: 'الميزانية القصوى',
    noLimit: 'بدون حدّ',
    results: (count: number) => (count > 2 ? `${count} عقارات` : count === 2 ? 'عقاران' : count === 1 ? 'عقار واحد' : 'لا يوجد عقار'),
  },
  listing: {
    perMonth: '/ شهريًا',
    rooms: { F2: 'F2', F3: 'F3', F4: 'F4', F5: 'F5', villa: 'فيلا' },
    floor: (floor: number) => (floor === 0 ? 'الطابق الأرضي' : `الطابق ${floor}`),
    exclusive: 'حصري',
    isNew: 'جديد',
    contact: 'هذا العقار يهمّني',
    message: (ref: string) => `السلام عليكم بيت إيمو، أنا مهتم بالعقار ${ref}. هل ما زال متوفرًا؟`,
    districts: {
      hydra: 'حيدرة', babEzzouar: 'باب الزوار', cheraga: 'الشراقة', kouba: 'القبة', dely: 'دالي إبراهيم',
      bordjKiffan: 'برج الكيفان', blida: 'البليدة', boumerdes: 'بومرداس', tipaza: 'تيبازة', birDjir: 'بئر الجير',
    },
    features: {
      parking: 'موقف سيارات', seaView: 'إطلالة على البحر', garden: 'حديقة', elevator: 'مصعد', renovated: 'مجدّد بالكامل', deed: 'عقد موثّق',
    },
  },
  empty: {
    title: 'لا شيء حاليًا بهذه المعايير.',
    text: 'تصلنا عقارات جديدة كل أسبوع. أخبرنا بما تبحث عنه، ونراسلك فور توفّر عقار مناسب.',
    reset: 'مسح المعايير',
    alert: 'أعلِمني عبر واتساب',
    message: 'السلام عليكم بيت إيمو، أبحث عن عقار وأريد أن تُعلموني عند توفّره.',
  },
  sell: {
    eyebrow: 'البيع أو الكراء',
    title: 'عندك عقار؟ نحن نتكفّل بالباقي.',
    steps: [
      { title: 'تقييم مجاني', text: 'يزور وكيل العقار ويعطيك سعرًا عادلًا خلال 48 ساعة.' },
      { title: 'الصور والإعلان', text: 'صور احترافية، إعلان بالعربية والفرنسية، ونشر على صفحاتنا.' },
      { title: 'الزيارات والموثّق', text: 'ننتقي المشترين، وننظّم الزيارات ونرافقك عند الموثّق.' },
    ],
    cta: 'اطلب تقييمًا',
    message: 'السلام عليكم بيت إيمو، أريد تقييم عقاري.',
  },
  numbers: [
    { value: '312', label: 'عقارًا بيع أو أُجّر منذ 2015' },
    { value: '48 سا', label: 'للحصول على تقييم' },
    { value: '0 دج', label: 'تدفعها قبل البيع' },
  ],
  footer: {
    tagline: 'وكالة عقارية، 42 شارع ديدوش مراد، الجزائر الوسطى.',
    rights: 'مشروع تجريبي، وكالة خيالية.',
  },
}

const en: BaytCopy = {
  nav: { listings: 'Listings', sell: 'Sell', agency: 'The agency', whatsapp: 'WhatsApp' },
  hero: {
    eyebrow: 'Real estate agency · Algiers Centre',
    title: 'Find your apartment in Algiers.',
    lead: 'Homes we have visited and checked, with their papers in order. Message us on WhatsApp from any listing and an agent replies within the hour.',
  },
  search: {
    deals: { sale: 'Buy', rent: 'Rent' },
    wilaya: 'Wilaya',
    anyWilaya: 'All',
    type: 'Type',
    anyType: 'All',
    villa: 'Villa',
    budget: 'Max. budget',
    noLimit: 'No limit',
    results: (count: number) => (count > 1 ? `${count} homes` : count === 1 ? '1 home' : 'No homes'),
  },
  listing: {
    perMonth: '/ month',
    rooms: { F2: '1 bed', F3: '2 beds', F4: '3 beds', F5: '4 beds', villa: 'Villa' },
    floor: (floor: number) => (floor === 0 ? 'Ground floor' : `Floor ${floor}`),
    exclusive: 'Exclusive',
    isNew: 'New',
    contact: 'I’m interested',
    message: (ref: string) => `Hello Bayt Immo, I am interested in listing ${ref}. Is it still available?`,
    districts: {
      hydra: 'Hydra', babEzzouar: 'Bab Ezzouar', cheraga: 'Chéraga', kouba: 'Kouba', dely: 'Dély Ibrahim',
      bordjKiffan: 'Bordj El Kiffan', blida: 'Blida', boumerdes: 'Boumerdès', tipaza: 'Tipaza', birDjir: 'Bir El Djir',
    },
    features: {
      parking: 'Parking', seaView: 'Sea view', garden: 'Garden', elevator: 'Lift', renovated: 'Renovated', deed: 'Notarised deed',
    },
  },
  empty: {
    title: 'Nothing with these filters yet.',
    text: 'New homes come in every week. Tell us what you are looking for and we will message you as soon as one fits.',
    reset: 'Clear the filters',
    alert: 'Get alerts on WhatsApp',
    message: 'Hello Bayt Immo, I am looking for a home and would like to hear when one comes up.',
  },
  sell: {
    eyebrow: 'Sell or let',
    title: 'Have a property? We handle the rest.',
    steps: [
      { title: 'Free valuation', text: 'An agent visits and gives you a fair price within 48 hours.' },
      { title: 'Photos and listing', text: 'Professional photos, a listing in Arabic and French, shared on our channels.' },
      { title: 'Viewings and notary', text: 'We screen buyers, arrange viewings and go with you to the notary.' },
    ],
    cta: 'Ask for a valuation',
    message: 'Hello Bayt Immo, I would like my property valued.',
  },
  numbers: [
    { value: '312', label: 'homes sold or let since 2015' },
    { value: '48 h', label: 'for a valuation' },
    { value: '0 DA', label: 'to pay before the sale' },
  ],
  footer: {
    tagline: 'Real estate agency, 42 rue Didouche Mourad, Algiers Centre.',
    rights: 'Concept project, imaginary agency.',
  },
}

export const copy: Record<Language, BaytCopy> = { fr, ar, en }
