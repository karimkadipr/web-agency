import type { Language } from '../../i18n/language'

const fr = {
  announcement: ['Livraison dans les 58 wilayas', 'Paiement à la livraison', 'Récolte de novembre 2026', 'Pressée à froid en Kabylie'],
  nav: { product: 'L’huile', story: 'Notre histoire', reviews: 'Avis', faq: 'Questions', order: 'Commander' },
  product: {
    eyebrow: 'Extra vierge · Bouira, Kabylie',
    title: 'L’huile d’olive de nos montagnes',
    lead: 'Des olives Chemlal cueillies à la main sur les pentes du Djurdjura, pressées à froid moins de 24 heures après la cueillette.',
    rating: '4,9 sur 5 · 212 avis',
    size: 'Format',
    sizes: ['Bouteille 0,5 L', 'Bouteille 1 L', 'Bidon 5 L'],
    quantity: 'Quantité',
    less: 'Retirer une unité',
    more: 'Ajouter une unité',
    gallery: ['La bouteille', 'Le bidon', 'La récolte'],
    badge: 'Récolte 2026',
  },
  order: {
    title: 'Votre commande',
    lead: 'Vous payez au livreur, à la réception. Aucune carte bancaire.',
    name: 'Nom et prénom',
    phone: 'Téléphone',
    phonePlaceholder: '05 / 06 / 07 …',
    wilaya: 'Wilaya',
    wilayaPlaceholder: 'Choisir la wilaya',
    commune: 'Commune',
    delivery: 'Livraison',
    home: 'À domicile',
    desk: 'Au bureau du livreur',
    products: 'Produits',
    shipping: 'Livraison',
    shippingPending: 'selon la wilaya',
    total: 'À payer à la livraison',
    submit: 'Confirmer la commande',
    doneTitle: 'Merci, votre commande est reçue.',
    doneText: 'Nous vous appelons dans la journée pour confirmer l’adresse. Livraison en 2 à 5 jours.',
    again: 'Passer une autre commande',
  },
  details: [
    { title: 'Origine', text: 'Un seul verger familial à M’Chedallah, à 600 m d’altitude. Les oliviers ne reçoivent ni engrais chimiques ni pesticides.' },
    { title: 'Conservation', text: 'À l’abri de la lumière et de la chaleur, bouchon bien fermé. Elle garde tout son goût pendant 18 mois.' },
    { title: 'Livraison et retours', text: 'Expédition sous 24 heures. Si la bouteille arrive abîmée, nous la remplaçons sans frais.' },
  ],
  story: {
    eyebrow: 'Du verger à la bouteille',
    title: 'Trois gestes, et rien de plus.',
    steps: [
      { title: 'La cueillette', text: 'En novembre, à la main, quand les olives virent du vert au violet. C’est là qu’elles ont le plus de goût.' },
      { title: 'Le pressoir', text: 'Le jour même, au moulin du village. Pressage à froid, sous 27 °C, pour garder les arômes.' },
      { title: 'La mise en bouteille', text: 'Filtrée puis versée dans un verre teinté qui la protège de la lumière.' },
    ],
  },
  facts: [
    { value: '0,3 %', label: 'd’acidité, bien sous la limite de 0,8 % de l’extra vierge' },
    { value: '24 h', label: 'au plus entre la cueillette et le pressoir' },
    { value: '100 %', label: 'olives Chemlal, la variété de Kabylie' },
  ],
  reviews: {
    title: 'Ce qu’en disent nos clients',
    lead: '212 avis, et les photos qu’ils nous ont envoyées.',
    items: [
      { name: 'Samia B.', place: 'Alger', text: 'Le goût de l’huile de chez ma grand-mère. Livrée en deux jours, bien emballée.', photo: 'Une salade arrosée d’huile' },
      { name: 'Karim T.', place: 'Oran', text: 'J’ai pris le bidon de 5 L pour l’année. Le livreur a appelé avant de passer, rien à redire.', photo: 'Le bidon sur une table' },
      { name: 'Nadia H.', place: 'Sétif', text: 'Très fruitée, un peu piquante en fin de bouche. Parfaite sur le pain chaud.', photo: 'Du pain trempé dans l’huile' },
      { name: 'Yacine M.', place: 'Constantine', text: 'Deuxième commande. Ma mère, qui est difficile, l’a adoptée.', photo: 'Deux bouteilles dans une cuisine' },
    ],
  },
  faq: {
    title: 'Vos questions',
    items: [
      { question: 'Comment se passe le paiement ?', answer: 'Vous payez en espèces au livreur, quand vous recevez le colis. Vous pouvez ouvrir le colis avant de payer.' },
      { question: 'Combien de temps pour la livraison ?', answer: 'Deux jours à Alger et dans le Nord, jusqu’à cinq jours dans le Sud. Le livreur vous appelle avant de passer.' },
      { question: 'Pourquoi elle pique un peu ?', answer: 'C’est le signe d’une huile fraîche, riche en polyphénols. Le piquant s’adoucit avec les mois.' },
      { question: 'Vendez-vous aux restaurants ?', answer: 'Oui, à partir de 20 litres. Écrivez-nous sur WhatsApp pour un prix.' },
    ],
  },
  footer: {
    tagline: 'Huile d’olive extra vierge de Kabylie, livrée chez vous.',
    whatsapp: 'Écrire sur WhatsApp',
    rights: 'Projet concept, marque imaginaire.',
  },
}

export type ZitounaCopy = typeof fr

const ar: ZitounaCopy = {
  announcement: ['التوصيل إلى 58 ولاية', 'الدفع عند الاستلام', 'جني نوفمبر 2026', 'معصور على البارد في القبائل'],
  nav: { product: 'الزيت', story: 'قصتنا', reviews: 'الآراء', faq: 'أسئلة', order: 'اطلب' },
  product: {
    eyebrow: 'بكر ممتاز · البويرة، القبائل',
    title: 'زيت زيتون من جبالنا',
    lead: 'زيتون الشملال يُجنى باليد على سفوح جرجرة، ويُعصر على البارد في أقل من 24 ساعة بعد الجني.',
    rating: '4.9 من 5 · 212 رأيًا',
    size: 'الحجم',
    sizes: ['قارورة 0.5 لتر', 'قارورة 1 لتر', 'دلو 5 لتر'],
    quantity: 'الكمية',
    less: 'إنقاص وحدة',
    more: 'إضافة وحدة',
    gallery: ['القارورة', 'الدلو', 'الجني'],
    badge: 'جني 2026',
  },
  order: {
    title: 'طلبك',
    lead: 'تدفع لعامل التوصيل عند الاستلام. لا حاجة لبطاقة بنكية.',
    name: 'الاسم واللقب',
    phone: 'رقم الهاتف',
    phonePlaceholder: '05 / 06 / 07 …',
    wilaya: 'الولاية',
    wilayaPlaceholder: 'اختر الولاية',
    commune: 'البلدية',
    delivery: 'التوصيل',
    home: 'إلى المنزل',
    desk: 'إلى مكتب التوصيل',
    products: 'المنتجات',
    shipping: 'التوصيل',
    shippingPending: 'حسب الولاية',
    total: 'المبلغ عند الاستلام',
    submit: 'تأكيد الطلب',
    doneTitle: 'شكرًا، وصلنا طلبك.',
    doneText: 'سنتصل بك خلال اليوم لتأكيد العنوان. التوصيل خلال 2 إلى 5 أيام.',
    again: 'طلب جديد',
  },
  details: [
    { title: 'المصدر', text: 'بستان عائلي واحد في مشدالة، على ارتفاع 600 متر. لا أسمدة كيميائية ولا مبيدات.' },
    { title: 'طريقة الحفظ', text: 'بعيدًا عن الضوء والحرارة، مع غلق السدادة جيدًا. يحتفظ بمذاقه 18 شهرًا.' },
    { title: 'التوصيل والإرجاع', text: 'نرسل الطلب خلال 24 ساعة. إذا وصلت القارورة متضرّرة نستبدلها مجانًا.' },
  ],
  story: {
    eyebrow: 'من البستان إلى القارورة',
    title: 'ثلاث خطوات، لا أكثر.',
    steps: [
      { title: 'الجني', text: 'في نوفمبر، باليد، حين يتحوّل لون الزيتون من الأخضر إلى البنفسجي. عندها يكون في أوج مذاقه.' },
      { title: 'المعصرة', text: 'في اليوم نفسه، بمعصرة القرية. عصر على البارد تحت 27 درجة للحفاظ على النكهة.' },
      { title: 'التعبئة', text: 'يُصفّى ثم يُعبّأ في زجاج داكن يحميه من الضوء.' },
    ],
  },
  facts: [
    { value: '0.3 %', label: 'نسبة حموضة، أقل بكثير من حدّ 0.8 % للزيت البكر الممتاز' },
    { value: '24 سا', label: 'على الأكثر بين الجني والمعصرة' },
    { value: '100 %', label: 'زيتون الشملال، صنف منطقة القبائل' },
  ],
  reviews: {
    title: 'ماذا يقول زبائننا',
    lead: '212 رأيًا، والصور التي أرسلوها لنا.',
    items: [
      { name: 'سامية ب.', place: 'الجزائر', text: 'طعم زيت جدّتي. وصل في يومين وكان مغلّفًا جيدًا.', photo: 'سلطة بزيت الزيتون' },
      { name: 'كريم ت.', place: 'وهران', text: 'أخذت دلو 5 لتر للسنة كلها. اتصل عامل التوصيل قبل أن يأتي، كل شيء ممتاز.', photo: 'الدلو على الطاولة' },
      { name: 'نادية ح.', place: 'سطيف', text: 'فاكهي جدًا وحارّ قليلًا في آخره. رائع مع الخبز الساخن.', photo: 'خبز مغموس في الزيت' },
      { name: 'ياسين م.', place: 'قسنطينة', text: 'طلبي الثاني. أمي، وهي صعبة الإرضاء، أعجبها كثيرًا.', photo: 'قارورتان في المطبخ' },
    ],
  },
  faq: {
    title: 'أسئلتكم',
    items: [
      { question: 'كيف يتم الدفع؟', answer: 'تدفع نقدًا لعامل التوصيل عند استلام الطرد. يمكنك فتح الطرد قبل الدفع.' },
      { question: 'كم يستغرق التوصيل؟', answer: 'يومان في العاصمة والشمال، وحتى خمسة أيام في الجنوب. يتصل بك عامل التوصيل قبل المجيء.' },
      { question: 'لماذا فيه حرارة خفيفة؟', answer: 'هذه علامة زيت طازج غني بالبوليفينول. تخفّ الحرارة مع مرور الأشهر.' },
      { question: 'هل تبيعون للمطاعم؟', answer: 'نعم، ابتداءً من 20 لترًا. راسلنا على واتساب لمعرفة السعر.' },
    ],
  },
  footer: {
    tagline: 'زيت زيتون بكر ممتاز من القبائل، يصلك إلى البيت.',
    whatsapp: 'راسلنا على واتساب',
    rights: 'مشروع تجريبي، علامة تجارية خيالية.',
  },
}

const en: ZitounaCopy = {
  announcement: ['Delivery to all 58 wilayas', 'Cash on delivery', 'November 2026 harvest', 'Cold-pressed in Kabylie'],
  nav: { product: 'The oil', story: 'Our story', reviews: 'Reviews', faq: 'Questions', order: 'Order' },
  product: {
    eyebrow: 'Extra virgin · Bouira, Kabylie',
    title: 'Olive oil from our mountains',
    lead: 'Chemlal olives picked by hand on the slopes of the Djurdjura, cold-pressed less than 24 hours after the harvest.',
    rating: '4.9 out of 5 · 212 reviews',
    size: 'Size',
    sizes: ['Bottle 0.5 L', 'Bottle 1 L', 'Tin 5 L'],
    quantity: 'Quantity',
    less: 'Remove one',
    more: 'Add one',
    gallery: ['The bottle', 'The tin', 'The harvest'],
    badge: '2026 harvest',
  },
  order: {
    title: 'Your order',
    lead: 'You pay the courier when it arrives. No bank card needed.',
    name: 'Full name',
    phone: 'Phone',
    phonePlaceholder: '05 / 06 / 07 …',
    wilaya: 'Wilaya',
    wilayaPlaceholder: 'Choose your wilaya',
    commune: 'Commune',
    delivery: 'Delivery',
    home: 'To your door',
    desk: 'To the courier’s office',
    products: 'Products',
    shipping: 'Delivery',
    shippingPending: 'depends on the wilaya',
    total: 'To pay on delivery',
    submit: 'Confirm the order',
    doneTitle: 'Thank you, we have your order.',
    doneText: 'We will call you today to confirm the address. Delivery in 2 to 5 days.',
    again: 'Place another order',
  },
  details: [
    { title: 'Origin', text: 'One family orchard in M’Chedallah, 600 m up. No chemical fertilisers, no pesticides.' },
    { title: 'Storage', text: 'Away from light and heat, cap closed tight. It keeps its full taste for 18 months.' },
    { title: 'Delivery and returns', text: 'Shipped within 24 hours. If a bottle arrives damaged, we replace it for free.' },
  ],
  story: {
    eyebrow: 'From the orchard to the bottle',
    title: 'Three steps, and nothing more.',
    steps: [
      { title: 'The harvest', text: 'In November, by hand, when the olives turn from green to purple. That is when they taste the most.' },
      { title: 'The press', text: 'The same day, at the village mill. Cold-pressed below 27 °C to keep the aromas.' },
      { title: 'The bottling', text: 'Filtered, then poured into tinted glass that keeps the light out.' },
    ],
  },
  facts: [
    { value: '0.3 %', label: 'acidity, well under the 0.8 % limit for extra virgin' },
    { value: '24 h', label: 'at most between the tree and the press' },
    { value: '100 %', label: 'Chemlal olives, the Kabylie variety' },
  ],
  reviews: {
    title: 'What our customers say',
    lead: '212 reviews, and the photos they sent us.',
    items: [
      { name: 'Samia B.', place: 'Algiers', text: 'Tastes like my grandmother’s oil. Arrived in two days, well packed.', photo: 'A salad with olive oil' },
      { name: 'Karim T.', place: 'Oran', text: 'I took the 5 L tin for the year. The courier called before coming, no complaints.', photo: 'The tin on a table' },
      { name: 'Nadia H.', place: 'Sétif', text: 'Very fruity, a little peppery at the end. Perfect on warm bread.', photo: 'Bread dipped in oil' },
      { name: 'Yacine M.', place: 'Constantine', text: 'Second order. My mother, who is hard to please, loves it.', photo: 'Two bottles in a kitchen' },
    ],
  },
  faq: {
    title: 'Your questions',
    items: [
      { question: 'How do I pay?', answer: 'In cash, to the courier, when you receive the parcel. You can open it before paying.' },
      { question: 'How long does delivery take?', answer: 'Two days in Algiers and the North, up to five days in the South. The courier calls before coming.' },
      { question: 'Why is it a little peppery?', answer: 'That is the sign of a fresh oil, rich in polyphenols. It mellows over the months.' },
      { question: 'Do you sell to restaurants?', answer: 'Yes, from 20 litres. Message us on WhatsApp for a price.' },
    ],
  },
  footer: {
    tagline: 'Extra virgin olive oil from Kabylie, delivered to your door.',
    whatsapp: 'Message us on WhatsApp',
    rights: 'Concept project, imaginary brand.',
  },
}

export const copy: Record<Language, ZitounaCopy> = { fr, ar, en }

// Prices in dinars, in the order of the sizes above.
export const sizePrices = [900, 1600, 7200]
