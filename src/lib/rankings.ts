export interface RankingSource {
  id: string;
  group: 'ukraine' | 'global';
  badge: { uk: string; en: string };
  title: { uk: string; en: string };
  summary: { uk: string; en: string };
  metric: { uk: string; en: string };
  url: string;
  domainLabel: string;
}

export const rankingSources: RankingSource[] = [
  {
    id: 'vstup-osvita',
    group: 'ukraine',
    badge: { uk: 'UA Вступ', en: 'UA Admissions' },
    title: { uk: 'Вступ.ОСВІТА.UA', en: 'Vstup.OSVITA.UA' },
    summary: {
      uk: 'Прохідні бали НМТ, вартість контракту, статистика заяв і порівняння програм по Україні.',
      en: 'NMT admission cutoffs, tuition fees, applicant stats, and national program comparison.',
    },
    metric: { uk: 'Код ЗВО: 92', en: 'University ID: 92' },
    url: 'https://vstup.osvita.ua/uni/92/',
    domainLabel: 'vstup.osvita.ua/uni/92',
  },
  {
    id: 'registry-edbo',
    group: 'ukraine',
    badge: { uk: 'МОН / ЄДЕБО', en: 'MES / EDBO' },
    title: { uk: 'Реєстр ЄДЕБО', en: 'EDBO State Registry' },
    summary: {
      uk: 'Офіційний державний реєстр ліцензій, акредитованих спеціальностей та електронних договорів МОН.',
      en: 'Official Ministry of Education registry of licenses, accredited specialties, and electronic contracts.',
    },
    metric: { uk: 'ЄДРПОУ 02071197', en: 'EDRPOU 02071197' },
    url: 'https://registry.edbo.gov.ua/university/92/',
    domainLabel: 'registry.edbo.gov.ua',
  },
  {
    id: 'osvita-rating',
    group: 'ukraine',
    badge: { uk: 'UA Рейтинг', en: 'UA Ranking' },
    title: { uk: 'Консолідований рейтинг Освіта.ua', en: 'Osvita.ua Consolidated Ranking' },
    summary: {
      uk: 'Порівняння всіх українських університетів за даними «Топ-200 Україна», Scopus і балу НМТ.',
      en: 'Cross-university Ukrainian benchmark combining Top-200 Ukraine, Scopus, and NMT scores.',
    },
    metric: { uk: 'Топ-10 технічних ЗВО', en: 'Top-10 Technical Universities' },
    url: 'https://osvita.ua/vnz/rating/',
    domainLabel: 'osvita.ua/vnz/rating',
  },
  {
    id: 'dou-rating',
    group: 'ukraine',
    badge: { uk: 'IT-ринок', en: 'IT Market' },
    title: { uk: 'Рейтинг ІТ-вишів DOU.ua', en: 'DOU.ua IT University Ranking' },
    summary: {
      uk: 'Незалежні опитування студентів і випускників в ІТ-індустрії: зарплати, англійська, відгуки.',
      en: 'Independent Ukrainian IT industry surveys covering graduate salaries, English level, and student feedback.',
    },
    metric: { uk: 'Топ-10 ІТ-вишів', en: 'Top-10 IT Universities' },
    url: 'https://dou.ua/lenta/tags/%D0%92%D0%9D%D0%97/',
    domainLabel: 'dou.ua',
  },
  {
    id: 'qs-europe',
    group: 'global',
    badge: { uk: 'QS', en: 'QS' },
    title: { uk: 'QS World University Rankings', en: 'QS World University Rankings' },
    summary: {
      uk: 'Офіційний профіль ХНУРЕ у глобальному та європейському рейтингу Quacquarelli Symonds.',
      en: 'Official NURE profile in the Quacquarelli Symonds global and European university rankings.',
    },
    metric: { uk: 'QS Europe 2026', en: 'QS Europe 2026' },
    url: 'https://www.topuniversities.com/universities/kharkiv-national-university-radio-electronics',
    domainLabel: 'topuniversities.com',
  },
  {
    id: 'the-rankings',
    group: 'global',
    badge: { uk: 'THE', en: 'THE' },
    title: { uk: 'Times Higher Education (THE)', en: 'Times Higher Education (THE)' },
    summary: {
      uk: 'Позиції у предметних рейтингах Computer Science, Engineering та Natural Sciences.',
      en: 'Positions in THE Subject Rankings for Computer Science, Engineering, and Natural Sciences.',
    },
    metric: { uk: 'Subject Rankings', en: 'Subject Rankings' },
    url: 'https://www.timeshighereducation.com/world-university-rankings/kharkiv-national-university-radio-electronics',
    domainLabel: 'timeshighereducation.com',
  },
  {
    id: 'scopus-itssi',
    group: 'global',
    badge: { uk: 'Scopus', en: 'Scopus' },
    title: { uk: 'Scopus · Журнал ITSSI', en: 'Scopus · ITSSI Journal' },
    summary: {
      uk: 'Рецензований науковий журнал університету у міжнародній базі Scopus та категорії А.',
      en: 'Peer-reviewed university scientific journal indexed in Scopus and Ukraine Category A.',
    },
    metric: { uk: 'Категорія А', en: 'Category A' },
    url: 'https://itssi.nure.ua/',
    domainLabel: 'itssi.nure.ua',
  },
];

export function getRankingsByGroup(group: RankingSource['group']): RankingSource[] {
  return rankingSources.filter(r => r.group === group);
}
