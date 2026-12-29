// Site-wide facts. Everything here comes from the published westngg.com pages.

export const site = {
  name: 'WEST NGG',
  groupAr: 'نبيل غبريال جروب',
  groupEn: 'Nabil Ghobrial Group',
  url: 'https://westngg.com',
  lang: 'ar',
  summary:
    'في WEST Development، ننطلق من خبرة تتجاوز 20 عامًا في مجال الإنشاءات، لنقدم رؤية متكاملة للتطوير العقاري، تجمع بين المعرفة الفنية وفهم احتياجات السوق العقاري.',
  credit: { label: 'Orvann', url: 'http://orvann.com' },
};

export const contact = {
  phoneDisplay: '01094111644',
  phoneHref: 'tel:+201094111644',
  phoneIntl: '+201094111644',
  whatsappHref: 'https://wa.me/201094111644',
  whatsappText: 'مرحبًا، أريد معرفة المزيد عن مشروعاتكم.',
  email: 'info@westngg.com',
  address: '122 ج، حدائق الأهرام، البوابة الأولى، الجيزة',
  addressShort: '122 ج، حدائق الأهرام، الجيزة',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=122%20%D8%AC%20%D8%AD%D8%AF%D8%A7%D8%A6%D9%82%20%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%20%D8%A7%D9%84%D8%A8%D9%88%D8%A7%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89%20%D8%A7%D9%84%D8%AC%D9%8A%D8%B2%D8%A9',
};

export const social = [
  { key: 'facebook', label: 'فيسبوك', href: 'https://www.facebook.com/westdevelopmentNGG/' },
  { key: 'instagram', label: 'إنستغرام', href: 'https://www.instagram.com/westdevelopmentngg/' },
  { key: 'linkedin', label: 'لينكدإن', href: 'https://www.linkedin.com/company/west-ngg/' },
];

export const whatsappLink = (text = contact.whatsappText) =>
  `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;

// Existing routes on westngg.com are kept exactly as published.
export const routes = {
  home: '/',
  about: '/من-نحن/',
  projects: '/مشاريعنا/',
  mall: '/projects/',
  westen: '/غرب-الجامعة/',
  previous: '/أعمالنا-السابقة/',
  investment: '/الأسئلة-والاستثمار/',
  contact: '/تواصل-معنا/',
  privacy: '/privacy-policy/',
};

// Old links; the build writes small redirect pages for them.
export const redirects = {
  '/about/': routes.about,
  '/investment-faq/': routes.investment,
  '/projects/meeting-point-mall/': routes.mall,
  '/الكرمة/': `${routes.previous}#al-karma`,
  '/grand-hights/': `${routes.previous}#grand-heights`,
  '/جازل/': `${routes.previous}#jazel`,
};

export const nav = [
  { key: 'home', label: 'الرئيسية', href: routes.home },
  { key: 'about', label: 'قصتنا', href: routes.about },
  { key: 'projects', label: 'مشاريعنا', href: routes.projects, dropdown: true },
  { key: 'investment', label: 'الأسئلة والاستثمار', href: routes.investment },
  { key: 'contact', label: 'تواصل معنا', href: routes.contact },
];

// The contact endpoint is src/server/contact.php, built to /contact.php. It emails each
// enquiry to contact.email and only answers same-origin requests. Preview builds (BASE set,
// e.g. GitHub Pages) cannot run PHP, so they get no endpoint and show the phone fallback.
export const contactForm = {
  endpoint: process.env.BASE ? '' : '/contact.php',
  initAction: 'init',
  sendAction: 'send',
  interests: [
    { value: 'general', label: 'استفسار عام' },
    { value: 'projects', label: 'تفاصيل المشروعات' },
    { value: 'investment', label: 'فرص الاستثمار' },
    { value: 'visit', label: 'حجز موعد' },
  ],
  messages: {
    name: 'اكتب اسمك بالكامل.',
    phone: 'اكتب رقم هاتف صحيحًا من 7 إلى 15 رقمًا.',
    email: 'اكتب بريدًا إلكترونيًا صحيحًا، أو اترك الحقل فارغًا.',
    interest: 'اختر موضوع الاستفسار.',
    message: 'اكتب رسالة من 10 أحرف على الأقل.',
    consent: 'وافق على التواصل معك حتى نستطيع الرد عليك.',
    sending: 'جارٍ إرسال رسالتك…',
    success: 'وصلتنا رسالتك. سيتواصل معك فريق المبيعات.',
    unavailable:
      'النموذج غير متاح الآن. تواصل معنا بالهاتف أو واتساب أو البريد الإلكتروني.',
    timeout:
      'لم يصلنا رد من الخادم، فلا نعرف إن كانت رسالتك قد وصلت. بياناتك ما زالت في النموذج. حاول مرة أخرى أو راسلنا على واتساب.',
    network: 'تعذّر الاتصال. تأكد من الإنترنت ثم حاول مرة أخرى. بياناتك ما زالت في النموذج.',
    failed: 'لم نتمكن من إرسال رسالتك الآن. حاول لاحقًا أو تواصل معنا بالهاتف أو واتساب.',
  },
};
