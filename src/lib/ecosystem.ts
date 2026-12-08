export type EcosystemTier = 'portal' | 'services' | 'state';

export interface EcosystemEntry {
  id: string;
  tier: EcosystemTier;
  title: { uk: string; en: string };
  subtitle: { uk: string; en: string };
  url: string;
  domainLabel: string;
  external: boolean;
  keywords: string[];
  category: { uk: string; en: string };
}

export const ecosystemTiers: Record<
  EcosystemTier,
  {
    id: EcosystemTier;
    step: string;
    title: { uk: string; en: string };
    desc: { uk: string; en: string };
    badge: { uk: string; en: string };
  }
> = {
  portal: {
    id: 'portal',
    step: 'Рівень 1',
    title: { uk: 'Усередині єдиного порталу', en: 'Inside the Unified Portal' },
    desc: {
      uk: 'Сторінки факультетів, 26 кафедр (замість окремих розрізнених сайтів), спеціальності, розклад, кампус та новини зібрані в єдиній структурі навігації.',
      en: 'Faculties, 26 departments (instead of fragmented standalone micro-sites), degree programs, schedule, campus map, and news unified under one navigation system.',
    },
    badge: { uk: 'У порталі', en: 'Unified Portal' },
  },
  services: {
    id: 'services',
    step: 'Рівень 2',
    title: { uk: 'Цифрові сервіси ХНУРЕ', en: 'NURE Digital Services' },
    desc: {
      uk: 'Спеціалізовані академічні платформи університету для навчання, наукової бібліотеки, репозиторію робіт та конференцій по захищеному HTTPS.',
      en: 'Dedicated academic platforms for distance learning, research library, open thesis repository, and conferences over secure HTTPS.',
    },
    badge: { uk: 'Сервіс ХНУРЕ', en: 'NURE Service' },
  },
  state: {
    id: 'state',
    step: 'Рівень 3',
    title: { uk: 'Державні портали вступу', en: 'National Admission Portals' },
    desc: {
      uk: 'Офіційні загальноукраїнські системи подання заяв та перевірки освітніх документів Міністерства освіти і науки.',
      en: 'Official national platforms of the Ministry of Education and Science for applications and student records.',
    },
    badge: { uk: 'Держпортал', en: 'State Portal' },
  },
};

export const ecosystemEntries: EcosystemEntry[] = [
  // Tier 1: Unified inside this portal
  {
    id: 'faculties-hub',
    tier: 'portal',
    title: { uk: 'Факультети та інститут (7 підрозділів)', en: 'Faculties & Institute (7 Units)' },
    subtitle: {
      uk: 'Актуальна структура 2026: КН, КІІТ, АКІТС, ІТМ, КБ, ІРТМ, ННІ ЛБІ з контактами деканатів і кафедр.',
      en: '2026 structure: CS, CEIT, ACITS, ITM, Cyber, IRTM, LBI Institute with dean and department contacts.',
    },
    url: '/faculties',
    domainLabel: 'nure.ua/faculties',
    external: false,
    keywords: ['факультети', 'структура', 'деканат', 'кафедри', 'акітс', 'кііт', 'кн', 'ітм', 'кб', 'іртм', 'лбі'],
    category: { uk: 'Структура', en: 'Structure' },
  },
  {
    id: 'specialties-catalog',
    tier: 'portal',
    title: { uk: 'Каталог спеціальностей 2025/2026', en: '2025/2026 Specialties Catalog' },
    subtitle: {
      uk: 'Фільтр за інтересами, ступенями та новими кодами (F2, F3, G20, G22) з відповідністю попереднім кодам.',
      en: 'Filter by interest track, degree, and updated codes (F2, F3, G20, G22) mapped to legacy codes.',
    },
    url: '/applicants#specialties',
    domainLabel: 'nure.ua/applicants',
    external: false,
    keywords: ['спеціальності', 'вступ', 'абітурієнт', 'f2', 'f3', 'g20', '121', '122', '186', 'контракт'],
    category: { uk: 'Абітурієнтам', en: 'Admissions' },
  },
  {
    id: 'schedule-portal',
    tier: 'portal',
    title: { uk: 'Інтерактивний розклад занять', en: 'Interactive Class Timetable' },
    subtitle: {
      uk: 'Швидкий перегляд тижнів для академічних груп ХНУРЕ прямо у вебпорталі з переходом до повного CIST.',
      en: 'Instant weekly schedule view for NURE study groups with direct bridge to full CIST.',
    },
    url: '/schedule',
    domainLabel: 'nure.ua/schedule',
    external: false,
    keywords: ['розклад', 'пари', 'група', 'тиждень', 'cist', 'schedule'],
    category: { uk: 'Навчання', en: 'Timetable' },
  },
  {
    id: 'campus-map',
    tier: 'portal',
    title: { uk: 'Кампус та навігація корпусами', en: 'Campus & Building Locator' },
    subtitle: {
      uk: 'Корпуси А, Б, В, Д, І, маршрути від метро «Наукова», лабораторії та інтерактивна карта.',
      en: 'Campus buildings A, B, V, D, I, transit from Naukova metro, labs, and interactive map.',
    },
    url: '/campus',
    domainLabel: 'nure.ua/campus',
    external: false,
    keywords: ['кампус', 'корпус', 'карта', 'наукова', 'гуртожиток', 'campus'],
    category: { uk: 'Інфраструктура', en: 'Campus' },
  },
  {
    id: 'events-calendar',
    tier: 'portal',
    title: { uk: 'Календар подій ХНУРЕ', en: 'NURE Events Calendar' },
    subtitle: {
      uk: 'Дні відкритих дверей, вступна кампанія, наукові конференції та студентські івенти 2026 року.',
      en: 'Open doors, admissions milestones, scientific conferences, and student events in 2026.',
    },
    url: '/events',
    domainLabel: 'nure.ua/events',
    external: false,
    keywords: ['події', 'календар', 'конференція', 'день відкритих дверей', 'events'],
    category: { uk: 'Події', en: 'Events' },
  },
  {
    id: 'news-portal',
    tier: 'portal',
    title: { uk: 'Офіційні новини та рейтинги', en: 'Official News & Rankings' },
    subtitle: {
      uk: 'QS Europe, THE Rankings, наукові відкриття та оголошення університету з єдиної стрічки.',
      en: 'QS Europe, THE Rankings, research milestones, and announcements in one editorial stream.',
    },
    url: '/news',
    domainLabel: 'nure.ua/news',
    external: false,
    keywords: ['новини', 'рейтинги', 'qs', 'the', 'scopus', 'news'],
    category: { uk: 'Новини', en: 'News' },
  },

  // Tier 2: External NURE Digital Services
  {
    id: 'dl-moodle',
    tier: 'services',
    title: { uk: 'Система дистанційного навчання (Moodle)', en: 'Distance Learning Platform (Moodle)' },
    subtitle: {
      uk: 'Навчальні курси, лекційні матеріали, тести та здача завдань студентів ХНУРЕ.',
      en: 'Coursework, lectures, quizzes, and assignment submissions for NURE students.',
    },
    url: 'https://dl.nure.ua/',
    domainLabel: 'dl.nure.ua',
    external: true,
    keywords: ['moodle', 'dl', 'дистанційне', 'курси', 'тести', 'завдання'],
    category: { uk: 'Навчання', en: 'LMS' },
  },
  {
    id: 'cist-full',
    tier: 'services',
    title: { uk: 'Повна система розкладу CIST', en: 'Full CIST Timetable System' },
    subtitle: {
      uk: 'Повний розклад усіх груп, викладачів та аудиторій університету в реальному часі.',
      en: 'Complete real-time timetable covering every student group, lecturer, and room.',
    },
    url: 'https://cist.nure.ua/',
    domainLabel: 'cist.nure.ua',
    external: true,
    keywords: ['cist', 'ціст', 'розклад', 'пари', 'викладач', 'аудиторія'],
    category: { uk: 'Розклад', en: 'Timetable' },
  },
  {
    id: 'library-nure',
    tier: 'services',
    title: { uk: 'Наукова бібліотека ХНУРЕ', en: 'NURE Scientific Library' },
    subtitle: {
      uk: 'Електронний каталог понад 500 000 видань, доступ до IEEE Xplore, Scopus та Web of Science.',
      en: 'Electronic catalog with 500,000+ resources plus IEEE Xplore, Scopus, and Web of Science access.',
    },
    url: 'https://lib.nure.ua/',
    domainLabel: 'lib.nure.ua',
    external: true,
    keywords: ['бібліотека', 'книги', 'ieee', 'lib', 'library'],
    category: { uk: 'Ресурси', en: 'Library' },
  },
  {
    id: 'elar-repository',
    tier: 'services',
    title: { uk: 'Електронний архів ElAr KhNURE', en: 'ElAr KhNURE Open Repository' },
    subtitle: {
      uk: 'Відкритий інституційний репозиторій наукових статей, монографій та кваліфікаційних робіт.',
      en: 'Open institutional repository of papers, monographs, and student graduation theses.',
    },
    url: 'https://openarchive.nure.ua/',
    domainLabel: 'openarchive.nure.ua',
    external: true,
    keywords: ['elar', 'репозиторій', 'архів', 'диплом', 'статті', 'openarchive'],
    category: { uk: 'Наука', en: 'Repository' },
  },
  {
    id: 'knmz-catalog',
    tier: 'services',
    title: { uk: 'Каталог освітніх програм та КНМЗ', en: 'Curriculum & Courseware Catalog (KNMZ)' },
    subtitle: {
      uk: 'Офіційні силабуси дисциплін, освітні програми та методичне забезпечення кафедр.',
      en: 'Official discipline syllabi, degree programs, and department methodical guides.',
    },
    url: 'https://catalogue.nure.ua/knmz/',
    domainLabel: 'catalogue.nure.ua/knmz',
    external: true,
    keywords: ['кнмз', 'силабус', 'освітня програма', 'каталог', 'методичка', 'catalogue'],
    category: { uk: 'Навчальні плани', en: 'Curricula' },
  },
  {
    id: 'international-portal',
    tier: 'services',
    title: { uk: 'Міжнародне співробітництво та Erasmus+', en: 'International Office & Erasmus+' },
    subtitle: {
      uk: 'Програми академічної мобільності, подвійні дипломи та підтримка іноземних студентів.',
      en: 'Academic mobility calls, double-degree tracks, and international student support.',
    },
    url: 'https://i.nure.ua/',
    domainLabel: 'i.nure.ua',
    external: true,
    keywords: ['erasmus', 'international', 'мобільність', 'обмін', 'гранти', 'іноземні'],
    category: { uk: 'Міжнародна діяльність', en: 'International' },
  },
  {
    id: 'itssi-journal',
    tier: 'services',
    title: { uk: 'Журнал ITSSI (Scopus · Категорія А)', en: 'ITSSI Journal (Scopus · Category A)' },
    subtitle: {
      uk: 'Рецензований науковий журнал «Innovative Technologies and Scientific Solutions for Industries».',
      en: 'Peer-reviewed scientific journal indexed in Scopus and Ukraine Category A.',
    },
    url: 'https://itssi.nure.ua/',
    domainLabel: 'itssi.nure.ua',
    external: true,
    keywords: ['itssi', 'scopus', 'журнал', 'публікація', 'науковий'],
    category: { uk: 'Публікації', en: 'Journal' },
  },
  {
    id: 'pmw-conferences',
    tier: 'services',
    title: { uk: 'Наукові конференції ХНУРЕ', en: 'NURE Scientific Conferences' },
    subtitle: {
      uk: 'Платформа реєстрації тез, програм конференцій та міжнародних наукових семінарів.',
      en: 'Registration platform for conference proceedings, programs, and symposiums.',
    },
    url: 'https://pmw.nure.ua/',
    domainLabel: 'pmw.nure.ua',
    external: true,
    keywords: ['конференції', 'pmw', 'форум', 'тези', 'наука'],
    category: { uk: 'Конференції', en: 'Conferences' },
  },

  // Tier 3: National Portals
  {
    id: 'edbo-vstup',
    tier: 'state',
    title: { uk: 'Вступна кампанія ЄДЕБО', en: 'EDBO Admissions Portal' },
    subtitle: {
      uk: 'Офіційний державний портал подання заяв на вступ до закладів вищої освіти України.',
      en: 'Official national portal for submitting higher education applications in Ukraine.',
    },
    url: 'https://vstup.edbo.gov.ua/',
    domainLabel: 'vstup.edbo.gov.ua',
    external: true,
    keywords: ['єдебо', 'вступ', 'заява', 'конкурс', 'edbo', 'нмт'],
    category: { uk: 'Держпортал', en: 'State' },
  },
  {
    id: 'edbo-cabinet',
    tier: 'state',
    title: { uk: 'Електронний кабінет вступника і студента', en: 'EDBO Electronic Account' },
    subtitle: {
      uk: 'Особистий кабінет для реєстрації результатів НМТ, ЄВІ/ЄФВВ та підтвердження місця навчання.',
      en: 'Personal government account for NMT/EVI score registration and enrollment confirmation.',
    },
    url: 'https://cabinet.edbo.gov.ua/',
    domainLabel: 'cabinet.edbo.gov.ua',
    external: true,
    keywords: ['кабінет', 'єдебо', 'edbo', 'реєстрація', 'документи'],
    category: { uk: 'Держпортал', en: 'State' },
  },
];
