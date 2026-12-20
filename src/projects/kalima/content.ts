import type { Language } from '../../i18n/language'
import type { CourseLanguage, Level } from './courses'

// A piece of the hero title; marked words sit on a coloured shape.
type TitlePart = { text: string; mark?: 'coral' | 'sky' }
type Module = { title: string; topics: string[] }
type LevelText = { name: string; goal: string; modules: Module[] }

const fr = {
  nav: { courses: 'Les cours', learn: 'Ce que vous apprendrez', team: 'Les professeurs', signup: 'S’inscrire' },
  hero: {
    eyebrow: 'École de langues · Blida',
    title: [{ text: 'Anglais', mark: 'coral' }, { text: ' et ' }, { text: 'français', mark: 'sky' }, { text: ', tous niveaux.' }] as TitlePart[],
    lead: 'Des groupes de douze au maximum, deux soirs par semaine, avec des professeurs qui vous font parler dès le premier cours.',
    primary: 'Choisir mon cours',
    secondary: 'Test de niveau gratuit',
    startLabel: 'Prochaine rentrée',
    daysLeft: (days: number) => (days > 1 ? `dans ${days} jours` : days === 1 ? 'demain' : 'aujourd’hui'),
    bubbles: ['Hello!', 'Bonjour !', 'مرحبا'],
  },
  courses: {
    eyebrow: 'Les cours',
    title: 'Trouvez votre cours.',
    languages: { english: 'Anglais', french: 'Français' } satisfies Record<CourseLanguage, string>,
    weeksLabel: (from: number, to: number) => `Semaines ${from} – ${to}`,
    levels: {
      A1: { name: 'Débutant', goal: 'Se présenter, comprendre et poser des questions simples, au quotidien.', modules: [
        { title: 'Premiers pas', topics: ['Se présenter', 'Les chiffres et l’heure', 'La famille'] },
        { title: 'La vie de tous les jours', topics: ['Faire des courses', 'Demander son chemin', 'Parler de sa journée'] },
        { title: 'Premières conversations', topics: ['Au téléphone', 'Au café', 'Petit exposé oral'] },
      ] },
      A2: { name: 'Élémentaire', goal: 'Échanger sur des sujets familiers et raconter ce que l’on a fait.', modules: [
        { title: 'Raconter', topics: ['Le passé', 'Les vacances', 'Les souvenirs'] },
        { title: 'Organiser', topics: ['Prendre rendez-vous', 'Faire des projets', 'Écrire un message'] },
        { title: 'Comprendre', topics: ['Annonces et horaires', 'Courtes vidéos', 'Bilan oral'] },
      ] },
      B1: { name: 'Intermédiaire', goal: 'Se débrouiller en voyage, au travail, et donner son avis.', modules: [
        { title: 'Donner son avis', topics: ['Argumenter simplement', 'Comparer', 'Débattre en groupe'] },
        { title: 'Le monde du travail', topics: ['CV et lettre', 'Entretien d’embauche', 'E-mails professionnels'] },
        { title: 'Médias', topics: ['Lire un article', 'Écouter un podcast', 'Présentation finale'] },
      ] },
      B2: { name: 'Avancé', goal: 'Parler avec aisance et comprendre l’essentiel d’un texte complexe.', modules: [
        { title: 'Nuancer', topics: ['Exprimer le doute', 'Concéder', 'Reformuler'] },
        { title: 'Écrire', topics: ['Synthèse', 'Essai argumenté', 'Rapport'] },
        { title: 'Préparer un examen', topics: ['Format IELTS ou DELF', 'Épreuves blanches', 'Oral face au jury'] },
      ] },
      C1: { name: 'Autonome', goal: 'S’exprimer couramment, avec précision, dans un cadre pro ou universitaire.', modules: [
        { title: 'Langue précise', topics: ['Registres de langue', 'Expressions idiomatiques', 'Prononciation fine'] },
        { title: 'Parler en public', topics: ['Exposé long', 'Animer une réunion', 'Répondre aux questions'] },
        { title: 'Écrit avancé', topics: ['Article', 'Courrier officiel', 'Mémoire et résumé'] },
      ] },
    } satisfies Record<Level, LevelText>,
    card: {
      duration: 'Durée',
      durationValue: (count: number) => `${count} semaines`,
      schedule: 'Horaires',
      scheduleValue: 'Dim. et mer., 17 h 30 – 19 h 30',
      group: 'Groupe',
      groupValue: (count: number) => `${count} élèves au maximum`,
      start: 'Rentrée',
      price: 'Le trimestre',
      seats: (count: number) => `Plus que ${count} places`,
      cta: 'S’inscrire à ce cours',
    },
  },
  learn: {
    title: 'Ce que vous apprendrez',
    lead: 'Les quatre compétences, travaillées à chaque séance.',
    items: [
      { title: 'Parler', text: 'Jeux de rôle et débats : vous parlez au moins vingt minutes par séance.' },
      { title: 'Écouter', text: 'Vidéos, podcasts et accents différents, du plus lent au plus rapide.' },
      { title: 'Lire', text: 'Articles, histoires courtes et documents du quotidien.' },
      { title: 'Écrire', text: 'Messages, e-mails, puis textes plus longs, corrigés chaque semaine.' },
    ],
  },
  team: {
    title: 'Les professeurs',
    items: [
      { name: 'Meriem Saadi', role: 'Anglais · B1 à C1', text: 'Huit ans d’enseignement, préparatrice IELTS.' },
      { name: 'Amine Boudiaf', role: 'Anglais · A1 et A2', text: 'Ancien guide touristique, il fait parler les plus timides.' },
      { name: 'Claire Hamidi', role: 'Français · tous niveaux', text: 'Examinatrice DELF, elle prépare aux examens officiels.' },
    ],
  },
  test: {
    title: 'Pas sûr de votre niveau ?',
    text: 'Un test gratuit de quinze minutes, à l’école ou au téléphone. Nous vous orientons vers le bon groupe.',
    cta: 'Réserver mon test',
    message: 'Bonjour Kalima, je voudrais passer le test de niveau gratuit.',
  },
  signup: {
    eyebrow: 'Inscription',
    title: 'Réservez votre place.',
    lead: 'Remplissez le formulaire : nous vous appelons pour confirmer et vous expliquer le paiement, sur place ou en deux fois.',
    name: 'Nom et prénom',
    phone: 'Téléphone',
    language: 'Langue',
    level: 'Niveau',
    unsure: 'Je ne sais pas, je veux faire le test',
    submit: 'Envoyer mon inscription',
    doneTitle: 'C’est noté !',
    doneText: 'Nous vous appelons sous 24 heures pour confirmer votre place.',
    again: 'Inscrire quelqu’un d’autre',
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      { question: 'Et si je rate une séance ?', answer: 'Les supports sont envoyés sur le groupe WhatsApp de la classe, et vous pouvez rattraper avec un autre groupe du même niveau.' },
      { question: 'Y a-t-il un certificat ?', answer: 'Oui, une attestation de niveau est remise à la fin de chaque trimestre réussi.' },
      { question: 'Acceptez-vous les enfants ?', answer: 'À partir de 12 ans, dans des groupes à part le samedi matin.' },
      { question: 'Comment payer ?', answer: 'En espèces à l’école ou par virement CCP, en une ou deux fois.' },
    ],
  },
  footer: { tagline: 'École de langues, 7 boulevard Larbi Tebessi, Blida.', rights: 'Projet concept, école imaginaire.' },
}

export type KalimaCopy = typeof fr

const ar: KalimaCopy = {
  nav: { courses: 'الدروس', learn: 'ماذا ستتعلّم', team: 'الأساتذة', signup: 'سجّل الآن' },
  hero: {
    eyebrow: 'مدرسة لغات · البليدة',
    title: [{ text: 'الإنجليزية', mark: 'coral' }, { text: ' و' }, { text: 'الفرنسية', mark: 'sky' }, { text: '، لكل المستويات.' }],
    lead: 'أفواج من اثني عشر متعلّمًا على الأكثر، مساءين في الأسبوع، مع أساتذة يجعلونك تتكلّم من أول درس.',
    primary: 'اختر دورتك',
    secondary: 'اختبار مستوى مجاني',
    startLabel: 'الدخول القادم',
    daysLeft: (days: number) => (days > 1 ? `بعد ${days} يومًا` : days === 1 ? 'غدًا' : 'اليوم'),
    bubbles: ['Hello!', 'Bonjour !', 'مرحبا'],
  },
  courses: {
    eyebrow: 'الدروس',
    title: 'اعثر على دورتك.',
    languages: { english: 'الإنجليزية', french: 'الفرنسية' },
    weeksLabel: (from: number, to: number) => `الأسابيع ${from} – ${to}`,
    levels: {
      A1: { name: 'مبتدئ', goal: 'تقديم نفسك، وفهم الأسئلة البسيطة وطرحها في الحياة اليومية.', modules: [
        { title: 'الخطوات الأولى', topics: ['التعريف بالنفس', 'الأرقام والوقت', 'العائلة'] },
        { title: 'الحياة اليومية', topics: ['التسوّق', 'السؤال عن الطريق', 'الحديث عن يومك'] },
        { title: 'أولى المحادثات', topics: ['على الهاتف', 'في المقهى', 'عرض شفهي قصير'] },
      ] },
      A2: { name: 'أساسي', goal: 'التحاور في مواضيع مألوفة وسرد ما فعلته.', modules: [
        { title: 'السرد', topics: ['الماضي', 'العطل', 'الذكريات'] },
        { title: 'التنظيم', topics: ['أخذ موعد', 'وضع مشاريع', 'كتابة رسالة'] },
        { title: 'الفهم', topics: ['الإعلانات والمواعيد', 'فيديوهات قصيرة', 'تقييم شفهي'] },
      ] },
      B1: { name: 'متوسط', goal: 'التصرّف في السفر وفي العمل، وإبداء رأيك.', modules: [
        { title: 'إبداء الرأي', topics: ['الحجاج البسيط', 'المقارنة', 'النقاش في مجموعة'] },
        { title: 'عالم الشغل', topics: ['السيرة الذاتية والرسالة', 'مقابلة التوظيف', 'البريد المهني'] },
        { title: 'الإعلام', topics: ['قراءة مقال', 'الاستماع إلى بودكاست', 'عرض ختامي'] },
      ] },
      B2: { name: 'متقدّم', goal: 'التحدّث بسهولة وفهم جوهر نص معقّد.', modules: [
        { title: 'التدقيق', topics: ['التعبير عن الشك', 'التنازل', 'إعادة الصياغة'] },
        { title: 'الكتابة', topics: ['التلخيص', 'المقال الحجاجي', 'التقرير'] },
        { title: 'التحضير للامتحان', topics: ['صيغة IELTS أو DELF', 'امتحانات تجريبية', 'الشفهي أمام اللجنة'] },
      ] },
      C1: { name: 'مستقل', goal: 'التعبير بطلاقة ودقة، في إطار مهني أو جامعي.', modules: [
        { title: 'لغة دقيقة', topics: ['مستويات اللغة', 'العبارات الاصطلاحية', 'النطق الدقيق'] },
        { title: 'التحدّث أمام الجمهور', topics: ['عرض طويل', 'تسيير اجتماع', 'الرد على الأسئلة'] },
        { title: 'الكتابة المتقدّمة', topics: ['المقال', 'المراسلة الرسمية', 'المذكّرة والملخّص'] },
      ] },
    },
    card: {
      duration: 'المدة',
      durationValue: (count: number) => `${count} أسبوعًا`,
      schedule: 'التوقيت',
      scheduleValue: 'الأحد والأربعاء، 17:30 – 19:30',
      group: 'الفوج',
      groupValue: (count: number) => `${count} متعلّمًا على الأكثر`,
      start: 'الدخول',
      price: 'الفصل',
      seats: (count: number) => `بقيت ${count} أماكن فقط`,
      cta: 'سجّل في هذه الدورة',
    },
  },
  learn: {
    title: 'ماذا ستتعلّم',
    lead: 'المهارات الأربع، في كل حصة.',
    items: [
      { title: 'التحدّث', text: 'لعب أدوار ونقاشات: تتكلّم عشرين دقيقة على الأقل في كل حصة.' },
      { title: 'الاستماع', text: 'فيديوهات وبودكاست ولكنات مختلفة، من الأبطأ إلى الأسرع.' },
      { title: 'القراءة', text: 'مقالات وقصص قصيرة ووثائق من الحياة اليومية.' },
      { title: 'الكتابة', text: 'رسائل وبريد إلكتروني ثم نصوص أطول، تُصحَّح كل أسبوع.' },
    ],
  },
  team: {
    title: 'الأساتذة',
    items: [
      { name: 'مريم سعدي', role: 'الإنجليزية · من B1 إلى C1', text: 'ثماني سنوات من التدريس، تحضّر لامتحان IELTS.' },
      { name: 'أمين بوضياف', role: 'الإنجليزية · A1 و A2', text: 'مرشد سياحي سابق، يجعل أكثر الناس خجلًا يتكلّمون.' },
      { name: 'كلير حميدي', role: 'الفرنسية · كل المستويات', text: 'ممتحِنة DELF، تحضّر للامتحانات الرسمية.' },
    ],
  },
  test: {
    title: 'لست متأكدًا من مستواك؟',
    text: 'اختبار مجاني مدّته خمس عشرة دقيقة، في المدرسة أو عبر الهاتف. نوجّهك إلى الفوج المناسب.',
    cta: 'احجز اختباري',
    message: 'السلام عليكم كلمة، أريد إجراء اختبار المستوى المجاني.',
  },
  signup: {
    eyebrow: 'التسجيل',
    title: 'احجز مكانك.',
    lead: 'املأ الاستمارة: نتصل بك لتأكيد التسجيل وشرح طريقة الدفع، في المدرسة أو على دفعتين.',
    name: 'الاسم واللقب',
    phone: 'رقم الهاتف',
    language: 'اللغة',
    level: 'المستوى',
    unsure: 'لا أعرف، أريد إجراء الاختبار',
    submit: 'أرسل تسجيلي',
    doneTitle: 'تم التسجيل!',
    doneText: 'نتصل بك خلال 24 ساعة لتأكيد مكانك.',
    again: 'تسجيل شخص آخر',
  },
  faq: {
    title: 'أسئلة شائعة',
    items: [
      { question: 'ماذا لو فاتتني حصة؟', answer: 'نرسل الدروس في مجموعة واتساب القسم، ويمكنك التعويض مع فوج آخر من نفس المستوى.' },
      { question: 'هل توجد شهادة؟', answer: 'نعم، تُمنح شهادة مستوى في نهاية كل فصل ناجح.' },
      { question: 'هل تقبلون الأطفال؟', answer: 'ابتداءً من 12 سنة، في أفواج خاصة يوم السبت صباحًا.' },
      { question: 'كيف أدفع؟', answer: 'نقدًا في المدرسة أو بتحويل بريدي CCP، دفعة واحدة أو على دفعتين.' },
    ],
  },
  footer: { tagline: 'مدرسة لغات، 7 شارع العربي التبسي، البليدة.', rights: 'مشروع تجريبي، مدرسة خيالية.' },
}

const en: KalimaCopy = {
  nav: { courses: 'Courses', learn: 'What you will learn', team: 'Teachers', signup: 'Sign up' },
  hero: {
    eyebrow: 'Language school · Blida',
    title: [{ text: 'English', mark: 'coral' }, { text: ' and ' }, { text: 'French', mark: 'sky' }, { text: ', all levels.' }],
    lead: 'Groups of twelve at most, two evenings a week, with teachers who get you speaking from the very first class.',
    primary: 'Choose my course',
    secondary: 'Free level test',
    startLabel: 'Next term starts',
    daysLeft: (days: number) => (days > 1 ? `in ${days} days` : days === 1 ? 'tomorrow' : 'today'),
    bubbles: ['Hello!', 'Bonjour !', 'مرحبا'],
  },
  courses: {
    eyebrow: 'Courses',
    title: 'Find your course.',
    languages: { english: 'English', french: 'French' },
    weeksLabel: (from: number, to: number) => `Weeks ${from} – ${to}`,
    levels: {
      A1: { name: 'Beginner', goal: 'Introduce yourself, understand and ask simple everyday questions.', modules: [
        { title: 'First steps', topics: ['Introducing yourself', 'Numbers and time', 'Family'] },
        { title: 'Everyday life', topics: ['Shopping', 'Asking the way', 'Talking about your day'] },
        { title: 'First conversations', topics: ['On the phone', 'At the café', 'A short talk'] },
      ] },
      A2: { name: 'Elementary', goal: 'Talk about familiar topics and tell what you did.', modules: [
        { title: 'Telling stories', topics: ['The past', 'Holidays', 'Memories'] },
        { title: 'Getting organised', topics: ['Making appointments', 'Making plans', 'Writing a message'] },
        { title: 'Understanding', topics: ['Notices and timetables', 'Short videos', 'Speaking review'] },
      ] },
      B1: { name: 'Intermediate', goal: 'Get by when travelling or at work, and give your opinion.', modules: [
        { title: 'Giving your opinion', topics: ['Simple arguments', 'Comparing', 'Group debate'] },
        { title: 'The world of work', topics: ['CV and cover letter', 'Job interview', 'Work e-mails'] },
        { title: 'Media', topics: ['Reading an article', 'Listening to a podcast', 'Final presentation'] },
      ] },
      B2: { name: 'Upper intermediate', goal: 'Speak with ease and follow the gist of a complex text.', modules: [
        { title: 'Nuance', topics: ['Expressing doubt', 'Conceding', 'Rephrasing'] },
        { title: 'Writing', topics: ['Summary', 'Argumentative essay', 'Report'] },
        { title: 'Exam preparation', topics: ['IELTS or DELF format', 'Mock exams', 'Speaking before a panel'] },
      ] },
      C1: { name: 'Advanced', goal: 'Speak fluently and precisely, at work or at university.', modules: [
        { title: 'Precise language', topics: ['Registers', 'Idioms', 'Fine pronunciation'] },
        { title: 'Public speaking', topics: ['Long talk', 'Leading a meeting', 'Taking questions'] },
        { title: 'Advanced writing', topics: ['Article', 'Formal letters', 'Thesis and abstract'] },
      ] },
    },
    card: {
      duration: 'Length',
      durationValue: (count: number) => `${count} weeks`,
      schedule: 'Schedule',
      scheduleValue: 'Sun. and Wed., 5:30 – 7:30 pm',
      group: 'Group',
      groupValue: (count: number) => `${count} students at most`,
      start: 'Starts',
      price: 'Per term',
      seats: (count: number) => `Only ${count} seats left`,
      cta: 'Sign up for this course',
    },
  },
  learn: {
    title: 'What you will learn',
    lead: 'All four skills, practised in every class.',
    items: [
      { title: 'Speaking', text: 'Role plays and debates: you speak for at least twenty minutes a class.' },
      { title: 'Listening', text: 'Videos, podcasts and different accents, from slow to fast.' },
      { title: 'Reading', text: 'Articles, short stories and everyday documents.' },
      { title: 'Writing', text: 'Messages, e-mails, then longer texts, corrected every week.' },
    ],
  },
  team: {
    title: 'The teachers',
    items: [
      { name: 'Meriem Saadi', role: 'English · B1 to C1', text: 'Eight years of teaching, IELTS trainer.' },
      { name: 'Amine Boudiaf', role: 'English · A1 and A2', text: 'A former tour guide who gets the shyest people talking.' },
      { name: 'Claire Hamidi', role: 'French · all levels', text: 'DELF examiner, prepares students for official exams.' },
    ],
  },
  test: {
    title: 'Not sure of your level?',
    text: 'A free fifteen-minute test, at the school or by phone. We point you to the right group.',
    cta: 'Book my test',
    message: 'Hello Kalima, I would like to take the free level test.',
  },
  signup: {
    eyebrow: 'Sign-up',
    title: 'Save your seat.',
    lead: 'Fill in the form: we call you to confirm and explain payment, at the school or in two instalments.',
    name: 'Full name',
    phone: 'Phone',
    language: 'Language',
    level: 'Level',
    unsure: 'I don’t know, I want to take the test',
    submit: 'Send my sign-up',
    doneTitle: 'Got it!',
    doneText: 'We will call you within 24 hours to confirm your seat.',
    again: 'Sign someone else up',
  },
  faq: {
    title: 'Common questions',
    items: [
      { question: 'What if I miss a class?', answer: 'Materials are shared in the class WhatsApp group, and you can catch up with another group of the same level.' },
      { question: 'Is there a certificate?', answer: 'Yes, a level certificate is given at the end of every term you pass.' },
      { question: 'Do you take children?', answer: 'From age 12, in separate groups on Saturday mornings.' },
      { question: 'How do I pay?', answer: 'In cash at the school or by CCP transfer, in one or two instalments.' },
    ],
  },
  footer: { tagline: 'Language school, 7 boulevard Larbi Tebessi, Blida.', rights: 'Concept project, imaginary school.' },
}

export const copy: Record<Language, KalimaCopy> = { fr, ar, en }
