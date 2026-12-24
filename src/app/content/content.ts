export type Lang = 'en' | 'ar';

export interface Project {
  slug: string;
  status: string;
  name: string;
  result: string;
  stack: string[];
  image: string;
  link: { href: string; label: string };
  code?: { href: string; label: string };
  category?: Category;
}

export type Category = 'app' | 'store' | 'clinic';
export type Filter = 'all' | Category;

export interface Certificate {
  slug: string;
  width: number;
  height: number;
  issuer: string;
  title: string;
  detail: string;
  date?: string;
}

export interface MoreWork {
  label: string;
  title: string;
  intro: string;
  filterLabel: string;
  filters: Record<Filter, string>;
  projects: Project[];
}

export interface Content {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  meta: { title: string; description: string };
  skip: string;
  nav: { work: string; services: string; about: string; certificates: string; contact: string; label: string; home: string };
  langSwitch: { label: string; href: string; aria: string; hreflang: Lang };
  talk: string;
  cv: string;
  hero: {
    label: string;
    line1: string;
    line2: string;
    lead: string;
    start: string;
    work: string;
    available: string;
    codeAria: string;
  };
  code: string[][]; // each line: [kind, text] pairs flattened as "kind:text"
  stats: { value: number; prefix?: string; suffix?: string; label: string }[];
  statsAria: string;
  stackLabel: string;
  stack: { name: string; on?: boolean }[];
  services: {
    label: string;
    title: string;
    items: { icon: 'code' | 'bag' | 'chart' | 'bolt'; title: string; text: string; tags: string[] }[];
  };
  work: { label: string; title: string; all: string; projects: Project[] };
  more: MoreWork;
  process: { label: string; title: string; steps: { title: string; text: string }[] };
  about: {
    label: string;
    title: string;
    text: string;
    photoAlt: string;
    jobs: { company: string; role: string; dates: string }[];
    trainingLabel: string;
    training: string[];
  };
  certificates: { label: string; title: string; view: string; close: string; items: Certificate[] };
  contact: {
    label: string;
    title: string;
    text: string;
    start: string;
    whatsapp: string;
    rows: { key: string; value: string; href: string }[];
  };
  footer: { copy: string; tagline: string };
}

const EMAIL = 'muhmed.abdelaziem@gmail.com';
const WHATSAPP = 'https://wa.me/201037161025';
const GITHUB = 'https://github.com/muhmed-abdelaziem';
const LINKEDIN = 'https://www.linkedin.com/in/muhmaedabdelaziem/';

const LINKS = {
  basma: 'https://basma-web-lciq.onrender.com/',
  riyada: 'https://riyadaclinics.com/',
  masa: 'https://masababy.store/',
  lookak: 'https://lookak-frontend-ykk6.vercel.app/',
  lookakCode: 'https://github.com/muhmed-abdelaziem/lookak-frontend',
};

const STACK = [
  { name: 'MERN', on: true },
  { name: 'MEAN', on: true },
  ...['Angular', 'React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'Shopify', 'WordPress', 'WooCommerce', 'REST APIs', 'Webhooks', 'Automation workflows'].map(
    (name) => ({ name }),
  ),
];

// The rest of the real projects (from the previous portfolio), shown under "More projects".
type MoreBase = Omit<Project, 'name' | 'result' | 'link' | 'code' | 'status'> & {
  href: string;
  repo?: string;
  category: Category;
  text: Record<Lang, { name: string; result: string }>;
};

const MORE: MoreBase[] = [
  {
    slug: 'sahret-domino', category: 'app', image: 'sahret-domino', href: 'https://sahret-domino.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Web Push'],
    text: {
      en: { name: 'Sahret Domino: league app for café nights', result: 'Friends log each round from their phones, and no score counts until the referee approves it. Standings update on their own, with notifications and a visible record of every edit.' },
      ar: { name: 'سهرة دومنة: تطبيق دوري الدومينو', result: 'يسجّل الأصدقاء نتيجة كل دور من هواتفهم، ولا تُحتسب أي نتيجة قبل اعتماد الحكم. يتحدّث الترتيب تلقائيًا، مع إشعارات وسجل ظاهر لكل تعديل.' },
    },
  },
  {
    slug: 'dr-huda-clinic', category: 'clinic', image: 'huda', href: 'https://drhudaalmusalem.com/',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'WP Rocket'],
    text: {
      en: { name: 'Dr. Huda Al Musalem Clinic', result: 'Patients read about each service, then book or send an inquiry online, with payment built in.' },
      ar: { name: 'عيادة د. هدى المسلم', result: 'يطّلع المرضى على كل خدمة، ثم يحجزون أو يرسلون استفسارهم عبر الإنترنت، مع إمكانية الدفع الإلكتروني.' },
    },
  },
  {
    slug: 'alhilal-labs', category: 'clinic', image: 'hilal', href: 'https://alhilalmedlabs.com/',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'Telr'],
    text: {
      en: { name: 'Alhilal Medical Labs', result: 'Visitors compare lab test packages and pay online through Telr, with clear details for every screening.' },
      ar: { name: 'مختبرات الهلال الطبية', result: 'يقارن الزوار باقات التحاليل ويدفعون عبر الإنترنت من خلال Telr، مع تفاصيل واضحة لكل فحص.' },
    },
  },
  {
    slug: 'wethaq-store', category: 'store', image: 'wethaq', href: 'https://wethaqstore.com/',
    stack: ['Shopify', 'Liquid', 'Shopify Flow', 'Loox'],
    text: {
      en: { name: 'Wethaq Store', result: 'A modest-fashion store built to convert: seasonal collections, targeted promotions, reviews and WhatsApp automation.' },
      ar: { name: 'متجر وثاق', result: 'متجر أزياء محتشمة مصمم لرفع المبيعات: مجموعات موسمية، وعروض ترويجية موجّهة، وتقييمات، وأتمتة عبر واتساب.' },
    },
  },
  {
    slug: 'crm', category: 'app', image: 'crm', href: 'https://crm-frontend-liard-eight.vercel.app/',
    repo: 'https://github.com/muhmed-abdelaziem/crm-frontend',
    stack: ['Angular', 'TypeScript', 'RxJS', 'PrimeNG'],
    text: {
      en: { name: 'CRM for sales teams', result: 'Teams track deals, leads, customers and daily tasks in one fast dashboard.' },
      ar: { name: 'نظام CRM لفرق المبيعات', result: 'تتابع الفرق الصفقات والعملاء المحتملين والعملاء والمهام اليومية في لوحة تحكم واحدة سريعة.' },
    },
  },
  {
    slug: 'e-commerce-app', category: 'app', image: 'e-commerce', href: 'https://e-commerce-61cz.vercel.app/#/home',
    repo: 'https://github.com/muhmed-abdelaziem/E-Commerce',
    stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS'],
    text: {
      en: { name: 'E-Commerce App', result: 'Shoppers browse the catalog and manage a live cart, all connected to a REST API.' },
      ar: { name: 'تطبيق متجر إلكتروني', result: 'يتصفح المتسوقون المنتجات ويديرون سلة مشترياتهم لحظيًا، مع ربط كامل بواجهة REST API.' },
    },
  },
  {
    slug: 'enquiry-system', category: 'app', image: 'enquiry', href: 'https://enquiry-system.vercel.app/',
    repo: 'https://github.com/muhmed-abdelaziem/Enquiry_system',
    stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS'],
    text: {
      en: { name: 'Enquiry Management System', result: 'Staff sign in securely, follow every enquiry and service request, and get instant notifications.' },
      ar: { name: 'نظام إدارة الاستفسارات', result: 'يسجّل الموظفون دخولهم بأمان، ويتابعون كل استفسار وطلب خدمة، ويتلقون تنبيهات فورية.' },
    },
  },
  {
    slug: 'fees-tracker', category: 'app', image: 'fees', href: 'https://fees-tracker-app.vercel.app/login',
    repo: 'https://github.com/muhmed-abdelaziem/Fees-Tracker-App',
    stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS'],
    text: {
      en: { name: 'Fees Tracker', result: 'Admins track student fees, enrollments and batches, with a full record of every payment.' },
      ar: { name: 'متتبّع الرسوم الدراسية', result: 'يتابع المسؤولون رسوم الطلاب والتسجيلات والدفعات، مع سجل كامل لكل عملية دفع.' },
    },
  },
  {
    slug: 'note-app', category: 'app', image: 'notes', href: 'https://note-app-sage-nu.vercel.app/',
    repo: 'https://github.com/muhmed-abdelaziem/NoteApp',
    stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS'],
    text: {
      en: { name: 'Note App', result: 'Create, edit and organize notes in a clean, fast interface.' },
      ar: { name: 'تطبيق الملاحظات', result: 'أنشئ ملاحظاتك وعدّلها ونظّمها في واجهة نظيفة وسريعة.' },
    },
  },
];

function moreProjects(lang: Lang): Project[] {
  const open = lang === 'ar' ? { site: 'زيارة الموقع ↗', app: 'افتح التطبيق ↗', code: 'الكود ↗' } : { site: 'Visit site ↗', app: 'Open app ↗', code: 'Code ↗' };
  return MORE.map(({ text, href, repo, ...p }) => ({
    ...p,
    status: 'live',
    ...text[lang],
    link: { href, label: p.category === 'app' ? open.app : open.site },
    code: repo ? { href: repo, label: open.code } : undefined,
  }));
}

const TRAINING = ['MEAN Stack · NTI', 'Full Stack · ITI', 'Frontend Angular · Route', 'Freelancing · ITIDA'];

/** The CV behind every "Download CV" button. Replace the file in public/files to update it. */
export const CV_FILE = '/files/Mohamed-Abdelaziem-CV.pdf';

// Certificates: details as printed on each one.
const CERTIFICATES: (Omit<Certificate, 'title' | 'detail' | 'date'> & { text: Record<Lang, Pick<Certificate, 'title' | 'detail' | 'date'>> })[] = [
  {
    slug: 'nti', width: 563, height: 396, issuer: 'NTI',
    text: {
      en: { title: 'MEAN Stack Web Developer', detail: 'Digital Egypt Youth career accelerator: 90 technical hours and 30 freelancing hours, with a 97% score.', date: 'Aug to Nov 2025' },
      ar: { title: 'مطوّر ويب MEAN Stack', detail: 'برنامج شباب مصر الرقمية: 90 ساعة تقنية و30 ساعة عمل حر، بنتيجة 97%.', date: 'أغسطس إلى نوفمبر 2025' },
    },
  },
  {
    slug: 'iti', width: 1086, height: 1448, issuer: 'ITI',
    text: {
      en: { title: 'Full Stack Web Development using PHP', detail: '120 hours of client-side technologies, PHP, Laravel and MySQL.', date: 'Jun to Jul 2025' },
      ar: { title: 'تطوير الويب المتكامل باستخدام PHP', detail: '120 ساعة في تقنيات الواجهة وPHP وLaravel وMySQL.', date: 'يونيو إلى يوليو 2025' },
    },
  },
  {
    slug: 'route', width: 580, height: 408, issuer: 'Route',
    text: {
      en: { title: 'Frontend Development Diploma', detail: 'Full frontend diploma at Route IT Training Center.', date: 'Sep 2025' },
      ar: { title: 'دبلومة تطوير الواجهات الأمامية', detail: 'دبلومة الواجهات الأمامية من مركز Route للتدريب.', date: 'سبتمبر 2025' },
    },
  },
  {
    slug: 'itida', width: 1280, height: 900, issuer: 'ITIDA Gigs',
    text: {
      en: { title: 'Freelance Training Program', detail: 'A 3-month freelancing program by ITIDA and EYouth.' },
      ar: { title: 'برنامج التدريب على العمل الحر', detail: 'برنامج مدته 3 أشهر من ITIDA وEYouth.' },
    },
  },
];

const certificates = (lang: Lang): Certificate[] => CERTIFICATES.map(({ text, ...c }) => ({ ...c, ...text[lang] }));

// Code card lines. Each token is "k:" keyword/comment, "s:" string, "n:" number, "t:" plain text.
const codeLines = (last: string[][]): string[][] => [
  ['k:const', 't: mohamed = {'],
  ['t:  role: ', 's:"Software Engineer"', 't:,'],
  ['t:  stack: [', 's:"MERN"', 't:, ', 's:"MEAN"', 't:],'],
  ['t:  platforms: [', 's:"Shopify"', 't:, ', 's:"WordPress"', 't:],'],
  ['t:  automation: [', 's:"workflows"', 't:, ', 's:"APIs"', 't:, ', 's:"integrations"', 't:],'],
  ['t:  experience: ', 'n:2', 't:, ', 'k:// years'],
  ...last,
  ['t:  status: ', 's:"open to freelance"', 't:,'],
  ['t:};'],
];

export const CONTENT: Record<Lang, Content> = {
  en: {
    lang: 'en',
    dir: 'ltr',
    meta: {
      title: 'Mohamed Abdelaziem · Software Engineer',
      description:
        'Mohamed Abdelaziem, software engineer. Web apps, SaaS products, dashboards, online stores and automations for clients in Egypt, the Gulf and worldwide.',
    },
    skip: 'Skip to content',
    nav: { work: 'Work', services: 'Services', about: 'About', certificates: 'Certificates', contact: 'Contact', label: 'Main', home: 'MA, home' },
    langSwitch: { label: 'EN / ع', href: '/ar', aria: 'العربية', hreflang: 'ar' },
    talk: "Let's talk",
    cv: 'Download CV ↓',
    hero: {
      label: '// SOFTWARE ENGINEER',
      line1: 'Calm mind.',
      line2: 'Bold builds.',
      lead: "I'm Mohamed. I build web apps, SaaS products, dashboards, online stores and automations. Custom code when it matters, ready-made platforms when they're smarter.",
      start: 'Start a project →',
      work: 'View my work',
      available: 'Open to freelance projects',
      codeAria:
        'Code card: Mohamed is a software engineer working with MERN, MEAN, Shopify and WordPress, 2 years of experience, based in Egypt, open to freelance.',
    },
    code: codeLines([
      ['t:  basedIn: ', 's:"Egypt"', 't:,'],
      ['t:  servingFrom: [', 's:"Egypt"', 't:, ', 's:"Gulf"', 't:, ', 's:"Worldwide"', 't:],'],
    ]),
    statsAria: 'In numbers',
    stats: [
      { value: 2, suffix: '+', label: 'years shipping products' },
      { value: 12, suffix: '+', label: 'projects: apps, stores, medical sites' },
      { value: 2, label: 'engineering teams: NZM, Torvo' },
      { value: 4, label: 'tracks: ITI, NTI, Route, ITIDA' },
    ],
    stackLabel: '// STACK',
    stack: STACK,
    services: {
      label: '// SERVICES',
      title: 'Right stack, right speed.',
      items: [
        { icon: 'code', title: 'Custom Builds', text: 'Web apps and SaaS products, built to scale from the first user to the thousandth.', tags: ['MERN', 'MEAN', 'Next.js'] },
        { icon: 'bag', title: 'Commerce & CMS', text: 'Stores and sites that sell: fast themes, payment gateways, booking, Arabic and English.', tags: ['Shopify', 'WordPress', 'WooCommerce'] },
        { icon: 'chart', title: 'Dashboards & Admin', text: 'CRMs, HR and booking systems, admin panels: your data and daily work in one place.', tags: ['Angular', 'React', 'REST APIs'] },
        { icon: 'bolt', title: 'Automation', text: 'Workflows that run on their own: connect your store, CRM, forms and messages, and stop doing it by hand.', tags: ['Workflows', 'REST APIs', 'Webhooks'] },
      ],
    },
    work: {
      label: '// SELECTED WORK',
      title: 'Shipped, not just started.',
      all: 'All projects on GitHub →',
      projects: [
        {
          slug: 'basma', status: 'live demo', name: 'Basma: HR, attendance & payroll SaaS',
          result: 'Employees clock in from their phone by GPS or a rotating QR code, and month-end payroll comes out with Egyptian social insurance and income tax already calculated.',
          stack: ['Angular', 'NestJS', 'PostgreSQL', 'React Native'], image: 'basma',
          link: { href: LINKS.basma, label: 'Open live demo ↗' },
        },
        {
          slug: 'riyada-clinics', status: 'live', name: 'Riyada Dhahran Medical Complex',
          result: 'Patients book online or on WhatsApp across eight specialist clinics, with pages for offers, doctors, insurance and installment plans.',
          stack: ['WordPress', 'Elementor', 'WooCommerce', 'Fluent Forms'], image: 'riyada',
          link: { href: LINKS.riyada, label: 'Visit site ↗' },
        },
        {
          slug: 'masa-store', status: 'live', name: 'Masa Store',
          result: 'A baby and nursery store that sells on its own: customer reviews, upsells and WhatsApp chat automation built into a fast Shopify theme.',
          stack: ['Shopify', 'Liquid', 'Shopify Flow', 'Loox'], image: 'masa',
          link: { href: LINKS.masa, label: 'Visit store ↗' },
        },
        {
          slug: 'lookak-app', status: 'live', name: 'Lookak: salon booking platform',
          result: 'Clients find and book beauty and wellness appointments in a few taps, and salons manage bookings with real-time notifications for every role.',
          stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS'], image: 'lookak',
          link: { href: LINKS.lookak, label: 'Open app ↗' },
          code: { href: LINKS.lookakCode, label: 'Code on GitHub ↗' },
        },
      ],
    },
    more: {
      label: '// MORE PROJECTS',
      title: 'More from the workshop.',
      intro: 'Medical sites, stores and web apps, each one live and clickable.',
      filterLabel: 'Filter projects',
      filters: { all: 'All', app: 'Web apps', store: 'Stores', clinic: 'Medical sites' },
      projects: moreProjects('en'),
    },
    process: {
      label: '// HOW I WORK',
      title: 'No drama. Just a clear process.',
      steps: [
        { title: 'Discover', text: 'We agree on the goal, the budget and the deadline before any code.' },
        { title: 'Choose the stack', text: 'Custom code or a ready-made platform, whichever serves you better.' },
        { title: 'Build & ship', text: 'Weekly updates, clean code, and a live link you can test early.' },
        { title: 'Support', text: 'Launch, fixes and speed improvements after go-live.' },
      ],
    },
    about: {
      label: '// ABOUT',
      title: 'Engineer by day, builder for clients.',
      text: "I'm Mohamed Abdelaziem, a software engineer with 2+ years of experience. I work on the engineering team at NZM, and I take freelance projects for startups, businesses and store owners in Egypt, the Gulf and beyond. I'm always learning, and every project gets that.",
      photoAlt: 'Portrait of Mohamed Abdelaziem',
      jobs: [
        { company: 'NZM', role: 'Frontend & E-Commerce Engineer', dates: '2025 — now' },
        { company: 'Torvo Solutions', role: 'Frontend & Automation Engineer', dates: '2024 — 2025' },
      ],
      trainingLabel: '// TRAINING',
      training: TRAINING,
    },
    certificates: { label: '// CERTIFICATES', title: 'Trained, tested, certified.', view: 'View certificate', close: 'Close', items: certificates('en') },
    contact: {
      label: '// CONTACT',
      title: "Let's build something.",
      text: 'Tell me what you need. I reply within one working day with a plan, a stack and a timeline.',
      start: 'Start a project →',
      whatsapp: 'WhatsApp',
      rows: [
        { key: 'email', value: EMAIL, href: `mailto:${EMAIL}` },
        { key: 'whatsapp', value: '+20 10 3716 1025', href: WHATSAPP },
        { key: 'github', value: 'muhmed-abdelaziem ↗', href: GITHUB },
        { key: 'linkedin', value: 'muhmaedabdelaziem ↗', href: LINKEDIN },
      ],
    },
    footer: { copy: '© 2026 Mohamed Abdelaziem', tagline: 'Calm mind. Bold builds.' },
  },

  ar: {
    lang: 'ar',
    dir: 'rtl',
    meta: {
      title: 'محمد عبد العظيم · مهندس برمجيات',
      description:
        'محمد عبد العظيم، مهندس برمجيات. أبني تطبيقات الويب ومنتجات SaaS ولوحات البيانات والمتاجر الإلكترونية وأنظمة الأتمتة لعملاء في مصر والخليج وحول العالم.',
    },
    skip: 'انتقل إلى المحتوى',
    nav: { work: 'أعمالي', services: 'خدماتي', about: 'نبذة عني', certificates: 'الشهادات', contact: 'تواصل', label: 'القائمة الرئيسية', home: 'MA، الصفحة الرئيسية' },
    langSwitch: { label: 'ع / EN', href: '/', aria: 'English', hreflang: 'en' },
    talk: 'لنتحدث',
    cv: 'تنزيل السيرة الذاتية ↓',
    hero: {
      label: 'SOFTWARE ENGINEER //',
      line1: 'عقلٌ هادئ.',
      line2: 'تنفيذٌ جريء.',
      lead: 'أنا محمد عبد العظيم، مهندس برمجيات. أبني تطبيقات الويب ومنتجات SaaS ولوحات البيانات والمتاجر الإلكترونية، وأنظمة أتمتة تُنجز المهام المتكررة تلقائيًا. أكتب كودًا مخصصًا حين يلزم، وأختار المنصات الجاهزة حين تكون الخيار الأذكى.',
      start: 'ابدأ مشروعك ←',
      work: 'تصفّح أعمالي',
      available: 'متاح للعمل الحر',
      codeAria:
        'بطاقة كود: محمد مهندس برمجيات يعمل بـ MERN وMEAN وShopify وWordPress، خبرة سنتين، يتحدث العربية والإنجليزية، ومتاح للعمل الحر.',
    },
    code: codeLines([['t:  languages: [', 's:"العربية"', 't:, ', 's:"English"', 't:],']]),
    statsAria: 'بالأرقام',
    stats: [
      { value: 2, prefix: '+', label: 'سنوات من تسليم المنتجات' },
      { value: 12, prefix: '+', label: 'مشروعًا: تطبيقات ومتاجر ومواقع طبية' },
      { value: 2, label: 'فريقا هندسة: NZM وTorvo' },
      { value: 4, label: 'مسارات تدريبية: ITI وNTI وRoute وITIDA' },
    ],
    stackLabel: 'STACK //',
    stack: STACK,
    services: {
      label: 'SERVICES //',
      title: 'التقنية المناسبة، بالسرعة المناسبة.',
      items: [
        { icon: 'code', title: 'برمجة مخصصة', text: 'تطبيقات ويب ومنتجات SaaS مبنية لتنمو معك، من المستخدم الأول حتى الألف.', tags: ['MERN', 'MEAN', 'Next.js'] },
        { icon: 'bag', title: 'متاجر وأنظمة إدارة محتوى', text: 'متاجر ومواقع تبيع: قوالب سريعة، وبوابات دفع، وحجوزات، بالعربية والإنجليزية.', tags: ['Shopify', 'WordPress', 'WooCommerce'] },
        { icon: 'chart', title: 'لوحات البيانات والإدارة', text: 'أنظمة CRM والموارد البشرية والحجوزات ولوحات الإدارة: بياناتك وعملك اليومي في مكان واحد.', tags: ['Angular', 'React', 'REST APIs'] },
        { icon: 'bolt', title: 'الأتمتة', text: 'مهام تُنجز نفسها: نربط متجرك ونظام CRM والنماذج والرسائل، فلا تضطر إلى القيام بكل شيء يدويًا.', tags: ['Workflows', 'REST APIs', 'Webhooks'] },
      ],
    },
    work: {
      label: 'SELECTED WORK //',
      title: 'مشاريع مُسلَّمة، لا مجرد بدايات.',
      all: 'جميع المشاريع على GitHub ←',
      projects: [
        {
          slug: 'basma', status: 'live demo', name: 'بصمة: نظام موارد بشرية وحضور ورواتب',
          result: 'يسجّل الموظف حضوره من هاتفه عبر الموقع الجغرافي أو رمز QR متغيّر، ويصدر كشف الرواتب في نهاية الشهر محسوبًا بالتأمينات الاجتماعية والضرائب المصرية.',
          stack: ['Angular', 'NestJS', 'PostgreSQL', 'React Native'], image: 'basma',
          link: { href: LINKS.basma, label: 'افتح النسخة التجريبية ↗' },
        },
        {
          slug: 'riyada-clinics', status: 'live', name: 'مجمع ريادة الظهران الطبي',
          result: 'يحجز المرضى مواعيدهم عبر الإنترنت أو واتساب في ثماني عيادات تخصصية، مع صفحات للعروض والأطباء والتأمين والتقسيط.',
          stack: ['WordPress', 'Elementor', 'WooCommerce', 'Fluent Forms'], image: 'riyada',
          link: { href: LINKS.riyada, label: 'زيارة الموقع ↗' },
        },
        {
          slug: 'masa-store', status: 'live', name: 'متجر ماسا',
          result: 'متجر لمستلزمات الأطفال وحديثي الولادة يبيع دون تدخل: تقييمات العملاء، وعروض إضافية، وردود واتساب تلقائية، على قالب Shopify سريع.',
          stack: ['Shopify', 'Liquid', 'Shopify Flow', 'Loox'], image: 'masa',
          link: { href: LINKS.masa, label: 'زيارة المتجر ↗' },
        },
        {
          slug: 'lookak-app', status: 'live', name: 'لوكك: منصة حجز صالونات التجميل',
          result: 'يجد العميل موعده في صالون تجميل أو مركز عناية ويحجزه في بضع نقرات، ويدير الصالون حجوزاته بتنبيهات فورية لجميع الأدوار.',
          stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS'], image: 'lookak',
          link: { href: LINKS.lookak, label: 'افتح التطبيق ↗' },
          code: { href: LINKS.lookakCode, label: 'الكود على GitHub ↗' },
        },
      ],
    },
    more: {
      label: 'MORE PROJECTS //',
      title: 'المزيد من أعمالي.',
      intro: 'مواقع طبية ومتاجر وتطبيقات ويب، جميعها منشورة ويمكنك تجربتها.',
      filterLabel: 'تصفية المشاريع',
      filters: { all: 'الكل', app: 'تطبيقات ويب', store: 'متاجر', clinic: 'مواقع طبية' },
      projects: moreProjects('ar'),
    },
    process: {
      label: 'HOW I WORK //',
      title: 'بلا تعقيد. خطوات واضحة.',
      steps: [
        { title: 'فهم المتطلبات', text: 'نتفق على الهدف والميزانية والموعد النهائي قبل كتابة أي سطر من الكود.' },
        { title: 'اختيار التقنية', text: 'كود مخصص أو منصة جاهزة، أيهما يخدمك على نحو أفضل.' },
        { title: 'البناء والتسليم', text: 'تحديثات أسبوعية، وكود نظيف، ورابط حي تجرّبه مبكرًا.' },
        { title: 'الدعم بعد التسليم', text: 'الإطلاق، وإصلاح الأخطاء، وتحسين السرعة بعد نشر الموقع.' },
      ],
    },
    about: {
      label: 'ABOUT //',
      title: 'مهندس في عملي، وبنّاء لعملائي.',
      text: 'أنا محمد عبد العظيم، مهندس برمجيات بخبرة تزيد على سنتين. أعمل ضمن فريق الهندسة في NZM، وأتولى مشاريع حرة للشركات الناشئة والأعمال وأصحاب المتاجر في مصر والخليج وخارجهما. أتعلم باستمرار، وينعكس ذلك على كل مشروع.',
      photoAlt: 'صورة محمد عبد العظيم',
      jobs: [
        { company: 'NZM', role: 'مهندس واجهات أمامية وتجارة إلكترونية', dates: '2025 — الآن' },
        { company: 'Torvo Solutions', role: 'مهندس واجهات أمامية وأتمتة', dates: '2024 — 2025' },
      ],
      trainingLabel: 'TRAINING //',
      training: TRAINING,
    },
    certificates: { label: 'CERTIFICATES //', title: 'شهادات من جهات موثوقة.', view: 'عرض الشهادة', close: 'إغلاق', items: certificates('ar') },
    contact: {
      label: 'CONTACT //',
      title: 'لنبنِ شيئًا معًا.',
      text: 'أخبرني بما تحتاج إليه، وسأرد عليك خلال يوم عمل واحد بخطة واضحة والتقنيات المقترحة وجدول زمني.',
      start: 'ابدأ مشروعك ←',
      whatsapp: 'واتساب',
      rows: [
        { key: 'البريد الإلكتروني', value: EMAIL, href: `mailto:${EMAIL}` },
        { key: 'واتساب', value: '+20 10 3716 1025', href: WHATSAPP },
        { key: 'GitHub', value: 'muhmed-abdelaziem ↗', href: GITHUB },
        { key: 'LinkedIn', value: 'muhmaedabdelaziem ↗', href: LINKEDIN },
      ],
    },
    footer: { copy: '© 2026 محمد عبد العظيم', tagline: 'عقلٌ هادئ. تنفيذٌ جريء.' },
  },
};

export const GITHUB_REPOS = `${GITHUB}?tab=repositories`;
