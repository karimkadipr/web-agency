import type { Language } from '../../i18n/language'

const fr = {
  nav: { care: 'Soins', doctor: 'Le docteur', info: 'Infos pratiques', book: 'Prendre rendez-vous' },
  hero: {
    eyebrow: 'Chirurgien-dentiste · El Biar, Alger',
    title: 'Votre sourire, entre de bonnes mains.',
    lead: 'Des soins doux et expliqués, pour toute la famille. Le Dr Nour Benali vous reçoit dans un cabinet calme, avec un matériel stérilisé à chaque patient.',
    primary: 'Demander un rendez-vous',
    secondary: 'Voir les soins',
    trust: ['Conventionné CNAS', 'Urgences le jour même', 'Paiement en plusieurs fois'],
    chips: ['4,9 ★ · 320 avis', 'Rendez-vous sous 48 h', 'Stérilisation classe B'],
  },
  appointment: {
    eyebrow: 'Rendez-vous',
    title: 'Une demande, trente secondes.',
    lead: 'Laissez votre nom et votre numéro. L’assistante du cabinet vous rappelle dans la journée pour fixer l’heure.',
    note: 'Pour une douleur forte, appelez directement : nous gardons des créneaux d’urgence chaque jour.',
    name: 'Nom et prénom',
    phone: 'Téléphone',
    reason: 'Motif',
    reasons: ['Contrôle et détartrage', 'Douleur ou urgence', 'Soin d’une carie', 'Blanchiment', 'Implant', 'Orthodontie', 'Autre'],
    slot: 'Vous préférez',
    slots: ['Le matin', 'L’après-midi', 'Peu importe'],
    submit: 'Envoyer la demande',
    doneTitle: 'Demande envoyée.',
    doneText: 'Nous vous rappelons avant 18 h pour confirmer le jour et l’heure.',
    again: 'Faire une autre demande',
  },
  care: {
    eyebrow: 'Les soins',
    title: 'Tout ce dont vos dents ont besoin, au même endroit.',
    from: 'À partir de',
    quote: 'Sur devis',
    items: [
      { name: 'Consultation', text: 'Examen complet, conseils et plan de soins écrit.' },
      { name: 'Détartrage', text: 'Aux ultrasons, avec polissage. Une fois par an suffit.' },
      { name: 'Soin de carie', text: 'Sous anesthésie locale, composite de la couleur de la dent.' },
      { name: 'Blanchiment', text: 'Au fauteuil puis gouttières à la maison, en deux semaines.' },
      { name: 'Implant', text: 'Implant en titane et couronne en céramique, pose en deux temps.' },
      { name: 'Orthodontie', text: 'Bagues ou gouttières transparentes, enfants et adultes.' },
    ],
  },
  doctor: {
    eyebrow: 'Le docteur',
    quote: '« Un patient qui comprend son soin a moins peur. Je prends le temps de tout expliquer, avant de commencer. »',
    name: 'Dr Nour Benali',
    role: 'Chirurgienne-dentiste',
    facts: [
      'Diplômée de la Faculté de médecine d’Alger, 2011',
      'Diplôme universitaire d’implantologie, 2016',
      'Quatorze ans d’exercice, dont huit à El Biar',
      'Consultations en arabe, en français et en anglais',
    ],
  },
  visit: {
    eyebrow: 'Première visite',
    title: 'Comment se passe le premier rendez-vous.',
    steps: [
      { title: 'L’accueil', text: 'Un court questionnaire sur votre santé et vos habitudes. Apportez votre carte Chifa.' },
      { title: 'L’examen', text: 'Un examen complet et, si besoin, une radio panoramique faite au cabinet.' },
      { title: 'Le plan de soins', text: 'Nous vous expliquons chaque soin, avec un devis écrit. Vous décidez ensuite.' },
    ],
  },
  info: {
    eyebrow: 'Infos pratiques',
    address: 'Adresse',
    addressText: '8 rue des Frères Bouadou, 1er étage, El Biar, Alger',
    access: 'Ascenseur dans l’immeuble, parking au pied du bâtiment.',
    hours: 'Horaires',
    hoursRows: [
      { days: 'Samedi – Jeudi', time: '08:30 – 17:00' },
      { days: 'Vendredi', time: 'Fermé' },
    ],
    phone: 'Téléphone',
    directions: 'Itinéraire',
  },
  urgent: {
    title: 'Une douleur ? Appelez, on vous reçoit aujourd’hui.',
    cta: 'Appeler le cabinet',
  },
  footer: { tagline: 'Cabinet dentaire à El Biar, Alger.', rights: 'Projet concept, cabinet imaginaire.' },
}

export type NourCopy = typeof fr

const ar: NourCopy = {
  nav: { care: 'العلاجات', doctor: 'الطبيبة', info: 'معلومات عملية', book: 'احجز موعدًا' },
  hero: {
    eyebrow: 'جراحة الأسنان · الأبيار، الجزائر',
    title: 'ابتسامتك في أيدٍ أمينة.',
    lead: 'علاج لطيف ومشروح لكل أفراد العائلة. تستقبلكم الدكتورة نور بن علي في عيادة هادئة، بأدوات معقّمة لكل مريض.',
    primary: 'اطلب موعدًا',
    secondary: 'شاهد العلاجات',
    trust: ['متعاقدة مع الضمان الاجتماعي', 'الاستعجالات في نفس اليوم', 'الدفع بالتقسيط'],
    chips: ['4.9 ★ · 320 رأيًا', 'موعد خلال 48 ساعة', 'تعقيم من الفئة B'],
  },
  appointment: {
    eyebrow: 'المواعيد',
    title: 'طلب واحد، ثلاثون ثانية.',
    lead: 'اترك اسمك ورقمك. تتصل بك مساعدة العيادة خلال اليوم لتحديد الساعة.',
    note: 'في حالة ألم شديد، اتصل مباشرة: نخصّص مواعيد للاستعجالات كل يوم.',
    name: 'الاسم واللقب',
    phone: 'رقم الهاتف',
    reason: 'سبب الزيارة',
    reasons: ['فحص وتنظيف الجير', 'ألم أو حالة مستعجلة', 'علاج تسوّس', 'تبييض', 'زرع', 'تقويم', 'سبب آخر'],
    slot: 'تفضّل',
    slots: ['الصباح', 'المساء', 'لا يهم'],
    submit: 'أرسل الطلب',
    doneTitle: 'تم إرسال طلبك.',
    doneText: 'سنتصل بك قبل الساعة 18:00 لتأكيد اليوم والساعة.',
    again: 'طلب آخر',
  },
  care: {
    eyebrow: 'العلاجات',
    title: 'كل ما تحتاجه أسنانك، في مكان واحد.',
    from: 'ابتداءً من',
    quote: 'حسب التقدير',
    items: [
      { name: 'استشارة', text: 'فحص كامل، نصائح وخطة علاج مكتوبة.' },
      { name: 'تنظيف الجير', text: 'بالموجات فوق الصوتية مع التلميع. مرة في السنة تكفي.' },
      { name: 'علاج التسوّس', text: 'تحت تخدير موضعي، بحشوة بلون السنّ.' },
      { name: 'التبييض', text: 'في العيادة ثم بقوالب في المنزل، خلال أسبوعين.' },
      { name: 'زرع الأسنان', text: 'زرعة من التيتانيوم وتاج من السيراميك، على مرحلتين.' },
      { name: 'التقويم', text: 'تقويم ثابت أو قوالب شفافة، للأطفال والكبار.' },
    ],
  },
  doctor: {
    eyebrow: 'الطبيبة',
    quote: '« المريض الذي يفهم علاجه يخاف أقل. آخذ وقتي لأشرح كل شيء قبل أن أبدأ. »',
    name: 'د. نور بن علي',
    role: 'جرّاحة أسنان',
    facts: [
      'خرّيجة كلية الطب بالجزائر، 2011',
      'شهادة جامعية في زراعة الأسنان، 2016',
      'أربع عشرة سنة من الممارسة، منها ثمانٍ في الأبيار',
      'الاستشارة بالعربية والفرنسية والإنجليزية',
    ],
  },
  visit: {
    eyebrow: 'الزيارة الأولى',
    title: 'كيف يجري الموعد الأول.',
    steps: [
      { title: 'الاستقبال', text: 'استبيان قصير عن صحتك وعاداتك. أحضر بطاقة الشفاء.' },
      { title: 'الفحص', text: 'فحص كامل، وصورة أشعة بانورامية في العيادة عند الحاجة.' },
      { title: 'خطة العلاج', text: 'نشرح لك كل علاج مع تقدير مكتوب للتكلفة. ثم تقرّر أنت.' },
    ],
  },
  info: {
    eyebrow: 'معلومات عملية',
    address: 'العنوان',
    addressText: '8 شارع الإخوة بوعدو، الطابق الأول، الأبيار، الجزائر',
    access: 'مصعد في العمارة، وموقف سيارات أمام المبنى.',
    hours: 'أوقات العمل',
    hoursRows: [
      { days: 'السبت – الخميس', time: '08:30 – 17:00' },
      { days: 'الجمعة', time: 'مغلق' },
    ],
    phone: 'الهاتف',
    directions: 'الاتجاهات',
  },
  urgent: {
    title: 'تشعر بألم؟ اتصل، نستقبلك اليوم.',
    cta: 'اتصل بالعيادة',
  },
  footer: { tagline: 'عيادة أسنان في الأبيار، الجزائر.', rights: 'مشروع تجريبي، عيادة خيالية.' },
}

const en: NourCopy = {
  nav: { care: 'Treatments', doctor: 'The doctor', info: 'Practical info', book: 'Book an appointment' },
  hero: {
    eyebrow: 'Dentist · El Biar, Algiers',
    title: 'Your smile, in good hands.',
    lead: 'Gentle, clearly explained care for the whole family. Dr Nour Benali sees you in a calm practice, with instruments sterilised for every patient.',
    primary: 'Request an appointment',
    secondary: 'See the treatments',
    trust: ['CNAS approved', 'Same-day emergencies', 'Pay in instalments'],
    chips: ['4.9 ★ · 320 reviews', 'Appointment within 48 h', 'Class B sterilisation'],
  },
  appointment: {
    eyebrow: 'Appointments',
    title: 'One request, thirty seconds.',
    lead: 'Leave your name and number. The practice assistant calls you back today to set the time.',
    note: 'For severe pain, call us directly: we keep emergency slots every day.',
    name: 'Full name',
    phone: 'Phone',
    reason: 'Reason',
    reasons: ['Check-up and cleaning', 'Pain or emergency', 'Filling', 'Whitening', 'Implant', 'Orthodontics', 'Other'],
    slot: 'You prefer',
    slots: ['Morning', 'Afternoon', 'Either'],
    submit: 'Send the request',
    doneTitle: 'Request sent.',
    doneText: 'We will call you before 6 pm to confirm the day and time.',
    again: 'Make another request',
  },
  care: {
    eyebrow: 'Treatments',
    title: 'Everything your teeth need, in one place.',
    from: 'From',
    quote: 'On quote',
    items: [
      { name: 'Consultation', text: 'Full examination, advice and a written treatment plan.' },
      { name: 'Cleaning', text: 'Ultrasonic scaling and polishing. Once a year is enough.' },
      { name: 'Filling', text: 'Under local anaesthetic, in a tooth-coloured composite.' },
      { name: 'Whitening', text: 'In the chair, then trays at home, over two weeks.' },
      { name: 'Implant', text: 'Titanium implant and ceramic crown, fitted in two stages.' },
      { name: 'Orthodontics', text: 'Braces or clear aligners, for children and adults.' },
    ],
  },
  doctor: {
    eyebrow: 'The doctor',
    quote: '“A patient who understands the treatment is less afraid. I take the time to explain everything before I start.”',
    name: 'Dr Nour Benali',
    role: 'Dental surgeon',
    facts: [
      'Graduated from the Algiers Faculty of Medicine, 2011',
      'University diploma in implantology, 2016',
      'Fourteen years in practice, eight of them in El Biar',
      'Consultations in Arabic, French and English',
    ],
  },
  visit: {
    eyebrow: 'First visit',
    title: 'How the first appointment goes.',
    steps: [
      { title: 'Welcome', text: 'A short form about your health and habits. Bring your Chifa card.' },
      { title: 'Examination', text: 'A full check-up and, if needed, a panoramic X-ray taken at the practice.' },
      { title: 'Treatment plan', text: 'We explain every treatment, with a written quote. Then you decide.' },
    ],
  },
  info: {
    eyebrow: 'Practical info',
    address: 'Address',
    addressText: '8 rue des Frères Bouadou, 1st floor, El Biar, Algiers',
    access: 'Lift in the building, parking in front.',
    hours: 'Opening hours',
    hoursRows: [
      { days: 'Saturday – Thursday', time: '08:30 – 17:00' },
      { days: 'Friday', time: 'Closed' },
    ],
    phone: 'Phone',
    directions: 'Directions',
  },
  urgent: {
    title: 'In pain? Call us, we will see you today.',
    cta: 'Call the practice',
  },
  footer: { tagline: 'Dental practice in El Biar, Algiers.', rights: 'Concept project, imaginary practice.' },
}

export const copy: Record<Language, NourCopy> = { fr, ar, en }

// Starting prices in dinars, in the order of the treatments. null means on quote.
export const carePrices: (number | null)[] = [1500, 3000, 4000, 25000, 90000, null]
