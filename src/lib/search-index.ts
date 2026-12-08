import { faculties, getAllDepartments } from './faculties';
import { specialties, specialtyTracks } from './specialties';
import { ecosystemEntries } from './ecosystem';
import type { Lang } from './i18n';

export type SearchGroup = 'specialties' | 'units' | 'services' | 'pages';

export interface SearchEntry {
  title: string;
  subtitle: string;
  url: string;
  group: SearchGroup;
  badge: string;
  external?: boolean;
  tags: string;
}

export const searchGroupLabels: Record<Lang, Record<SearchGroup, string>> = {
  uk: {
    specialties: 'Спеціальності',
    units: 'Факультети і кафедри',
    services: 'Сервіси ХНУРЕ',
    pages: 'Сторінки',
  },
  en: {
    specialties: 'Specialties',
    units: 'Faculties & Departments',
    services: 'NURE Services',
    pages: 'Pages',
  },
};

export function buildSearchIndex(lang: Lang = 'uk'): SearchEntry[] {
  const entries: SearchEntry[] = [];

  // 1. Specialties (ISCED + legacy codes + track + careers)
  for (const spec of Object.values(specialties)) {
    const trackObj = specialtyTracks.find(tr => tr.id === spec.track);
    entries.push({
      title: `${spec.code} ${spec.name[lang]}`,
      subtitle:
        lang === 'uk'
          ? `Раніше ${spec.legacyCode} · ${spec.facultyCode}`
          : `Formerly ${spec.legacyCode} · ${spec.facultyCode}`,
      url: `/applicants/specialties/${spec.code}`,
      group: 'specialties',
      badge: `${spec.code} · ${spec.legacyCode}`,
      tags: [
        spec.code,
        spec.legacyCode,
        `ex-${spec.legacyCode}`,
        spec.name.uk,
        spec.name.en,
        spec.facultyCode,
        spec.faculty.uk,
        spec.faculty.en,
        trackObj?.label.uk || '',
        trackObj?.label.en || '',
        spec.careers.uk.join(' '),
        spec.careers.en.join(' '),
        'спеціальність вступ бакалаврат магістратура контракт вартість нмт',
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 2. Faculties & Institutes (7 units)
  for (const fac of Object.values(faculties)) {
    const legacyPart = fac.legacyCodes?.length ? ` (${fac.legacyNote?.[lang] || fac.legacyCodes.join(', ')})` : '';
    entries.push({
      title: `${fac.code} · ${fac.fullName[lang]}`,
      subtitle:
        lang === 'uk'
          ? `${fac.dean}${legacyPart} · ${fac.departments.length} кафедр`
          : `${fac.dean}${legacyPart} · ${fac.departments.length} departments`,
      url: `/faculties/${fac.slug}`,
      group: 'units',
      badge: fac.unitType === 'institute' ? 'ННІ' : fac.code,
      tags: [
        fac.code,
        fac.slug,
        fac.name.uk,
        fac.name.en,
        fac.fullName.uk,
        fac.fullName.en,
        fac.dean,
        fac.email,
        ...(fac.legacyCodes || []),
        fac.legacyNote?.uk || '',
        'факультет інститут деканат декан',
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 3. Departments (26 departments + legacy subdomains)
  for (const { department, faculty } of getAllDepartments()) {
    entries.push({
      title: `Кафедра ${department.code} · ${department.name[lang]}`,
      subtitle: department.legacySubdomain
        ? `${faculty.code} · ${department.legacySubdomain}`
        : faculty.fullName[lang],
      url: `/departments/${department.slug}`,
      group: 'units',
      badge: department.code,
      tags: [
        department.code,
        department.slug,
        department.name.uk,
        department.name.en,
        department.head || '',
        department.email || '',
        department.legacySubdomain || '',
        department.legacyNote?.uk || '',
        faculty.code,
        ...(faculty.legacyCodes || []),
        department.specialties.join(' '),
        'кафедра завідувач контакти',
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 4. Ecosystem digital services & state portals
  for (const item of ecosystemEntries) {
    entries.push({
      title: item.title[lang],
      subtitle: item.domainLabel,
      url: item.url,
      group: item.tier === 'portal' ? 'pages' : 'services',
      badge: item.domainLabel,
      external: item.external,
      tags: [
        item.title.uk,
        item.title.en,
        item.subtitle.uk,
        item.subtitle.en,
        item.domainLabel,
        item.keywords.join(' '),
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 5. Core pages & high-intent student/applicant synonyms
  const corePages: SearchEntry[] = [
    {
      title: lang === 'uk' ? 'Сервіси ХНУРЕ' : 'NURE Services',
      subtitle: '/ecosystem',
      url: '/ecosystem',
      group: 'pages',
      badge: 'Усі сервіси',
      tags: 'сервіси екосистема сайти хнуре moodle cist elar кнмз бібліотека',
    },
    {
      title: lang === 'uk' ? 'Вступна кампанія та вимоги' : 'Admissions & Requirements',
      subtitle: '/applicants',
      url: '/applicants',
      group: 'pages',
      badge: 'Абітурієнтам',
      tags: 'вступ абітурієнт документи нмт зно контракт вартість приймальна комісія',
    },
    {
      title: lang === 'uk' ? 'Підбір спеціальності (тест за 20 сек)' : 'Specialty Matcher (20-sec quiz)',
      subtitle: '/applicants#matcher',
      url: '/applicants#matcher',
      group: 'pages',
      badge: 'Підбір',
      tags: 'підбір тест квіз обрати спеціальність яка підходить порівняння',
    },
    {
      title: lang === 'uk' ? 'Вступ.ОСВІТА.UA: бали й конкурс ХНУРЕ' : 'Vstup.OSVITA.UA: Cutoffs & Stats',
      subtitle: 'vstup.osvita.ua/uni/92',
      url: 'https://vstup.osvita.ua/uni/92/',
      group: 'services',
      badge: 'UA Вступ',
      external: true,
      tags: 'освіта osvita бали нмт конкурс вступ порівняти виші',
    },
    {
      title: lang === 'uk' ? 'Реєстр ЄДЕБО (код закладу 92)' : 'EDBO State Registry (ID 92)',
      subtitle: 'registry.edbo.gov.ua/university/92',
      url: 'https://registry.edbo.gov.ua/university/92/',
      group: 'services',
      badge: 'МОН / ЄДЕБО',
      external: true,
      tags: 'єдебо реєстр ліцензія єдрпоу 02071197 мон акредитація',
    },
    {
      title: lang === 'uk' ? 'Рейтинг ІТ-вишів DOU.ua' : 'DOU.ua IT Ranking',
      subtitle: 'dou.ua',
      url: 'https://dou.ua/lenta/tags/%D0%92%D0%9D%D0%97/',
      group: 'services',
      badge: 'IT-ринок',
      external: true,
      tags: 'dou доу рейтинг іт виші відгуки зарплати',
    },
    {
      title: lang === 'uk' ? 'Консолідований рейтинг Освіта.ua' : 'Osvita.ua University Ranking',
      subtitle: 'osvita.ua/vnz/rating',
      url: 'https://osvita.ua/vnz/rating/',
      group: 'services',
      badge: 'UA Рейтинг',
      external: true,
      tags: 'освіта рейтинг топ 200 порівняти університети',
    },
    {
      title: lang === 'uk' ? 'Вступ для іноземців' : 'Admission for International Students',
      subtitle: '/applicants#foreign',
      url: '/applicants#foreign',
      group: 'pages',
      badge: 'International',
      tags: 'іноземні студенти foreign віза запрошення англійською english',
    },
    {
      title: lang === 'uk' ? 'Студентам: стипендії, гуртожитки, бібліотека' : 'Students: Scholarships, Dorms, Library',
      subtitle: '/students',
      url: '/students',
      group: 'pages',
      badge: 'Студентам',
      tags: 'студентам стипендія гуртожиток медпункт спорт erasmus бібліотека розклад',
    },
    {
      title: lang === 'uk' ? 'Наука, лабораторії та PhD' : 'Science, Labs & PhD',
      subtitle: '/science',
      url: '/science',
      group: 'pages',
      badge: 'Наука',
      tags: 'наука дослідження scopus аспірантура phd лабораторії itssi',
    },
    {
      title: lang === 'uk' ? 'Про університет та рейтинги QS / THE' : 'About NURE & Rankings',
      subtitle: '/about',
      url: '/about',
      group: 'pages',
      badge: 'Університет',
      tags: 'про університет історія рейтинги qs the партнери epam microsoft',
    },
    {
      title: lang === 'uk' ? 'Контакти підрозділів та деканатів' : 'Contacts & Offices',
      subtitle: '/contacts',
      url: '/contacts',
      group: 'pages',
      badge: 'Контакти',
      tags: 'контакти телефон email ректорат приймальна комісія деканат адреса',
    },
  ];

  // Avoid duplicate URLs when adding core pages
  const seenUrls = new Set(entries.map(e => e.url));
  for (const page of corePages) {
    if (!seenUrls.has(page.url)) {
      entries.push(page);
      seenUrls.add(page.url);
    }
  }

  return entries;
}
