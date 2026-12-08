export interface CalendarEvent {
  id: number;
  title: { uk: string; en: string };
  date: string;
  endDate?: string;
  type: 'academic' | 'admission' | 'science' | 'culture' | 'sport';
  description?: { uk: string; en: string };
  location?: { uk: string; en: string };
  url?: string;
}

export const typeColors: Record<string, string> = {
  academic: 'bg-blue-500',
  admission: 'bg-green-500',
  science: 'bg-purple-500',
  culture: 'bg-pink-500',
  sport: 'bg-orange-500',
};

export const typeLabels: Record<string, { uk: string; en: string }> = {
  academic: { uk: 'Навчання', en: 'Academic' },
  admission: { uk: 'Вступ', en: 'Admission' },
  science: { uk: 'Наука', en: 'Science' },
  culture: { uk: 'Культура', en: 'Culture' },
  sport: { uk: 'Спорт', en: 'Sport' },
};

export const mockEvents: CalendarEvent[] = [
  {
    id: 1,
    title: { uk: 'Зимова екзаменаційна сесія', en: 'Winter examination session' },
    date: '2026-12-18',
    endDate: '2026-12-26',
    type: 'academic',
    description: { uk: 'Проведення заліків та іспитів зимової сесії осіннього семестру 2026/2027.', en: 'Fall semester 2026/2027 winter exams and assessments.' },
  },
  {
    id: 2,
    title: { uk: 'Захист кваліфікаційних робіт магістрів', en: "Master's Thesis Defenses" },
    date: '2026-12-21',
    endDate: '2026-12-24',
    type: 'academic',
    description: { uk: 'Засідання екзаменаційних комісій факультетів ХНУРЕ.', en: 'Examination board sessions across NURE faculties.' },
    location: { uk: 'Корпус А та онлайн', en: 'Building A & Online' },
  },
  {
    id: 3,
    title: { uk: 'Початок весняного семестру', en: 'Spring semester start' },
    date: '2027-02-08',
    type: 'academic',
    description: { uk: 'Початок навчальних занять весняного семестру 2026/2027.', en: 'Spring semester 2026/2027 classes begin.' },
  },
  {
    id: 4,
    title: { uk: 'День відкритих дверей ХНУРЕ', en: 'NURE Open Day' },
    date: '2027-03-14',
    type: 'admission',
    description: { uk: 'Зустріч абітурієнтів та батьків з деканами факультетів, консультації щодо НМТ і спеціальностей.', en: 'Meet faculty deans and admission advisors for prospective students and parents.' },
    location: { uk: 'Актова зала, корпус А', en: 'Assembly Hall, Building A' },
  },
  {
    id: 5,
    title: { uk: 'Хакатон NURE AI Challenge', en: 'NURE AI Challenge Hackathon' },
    date: '2027-03-27',
    endDate: '2027-03-28',
    type: 'science',
    description: { uk: '48-годинний хакатон з AI/ML за участі партнерів EPAM і Sigma Software.', en: '48-hour AI/ML hackathon with EPAM and Sigma Software mentors.' },
    location: { uk: 'Корпус Д, коворкінг', en: 'Building D, Coworking' },
  },
  {
    id: 6,
    title: { uk: 'Наукова конференція «Радіоелектроніка та інформатика»', en: 'Scientific Conference "Radioelectronics and Informatics"' },
    date: '2027-04-16',
    endDate: '2027-04-18',
    type: 'science',
    location: { uk: 'Корпус А, конференц-зала', en: 'Building A, Conference Hall' },
  },
  {
    id: 7,
    title: { uk: 'Весняний спортивний фестиваль', en: 'Spring Sports Festival' },
    date: '2027-05-15',
    type: 'sport',
    location: { uk: 'Стадіон ХНУРЕ', en: 'NURE Stadium' },
  },
  {
    id: 8,
    title: { uk: 'Початок вступної кампанії', en: 'Admission campaign start' },
    date: '2027-07-01',
    type: 'admission',
    description: { uk: 'Старт реєстрації електронних кабінетів та подання заяв в ЄДЕБО.', en: 'Electronic account registration and application submission opens.' },
  },
  {
    id: 9,
    title: { uk: 'Концерт до Дня студента', en: 'Student Day Concert' },
    date: '2026-11-17',
    type: 'culture',
    location: { uk: 'Актова зала', en: 'Assembly Hall' },
  },
  {
    id: 10,
    title: { uk: 'Посвята першокурсників ХНУРЕ', en: 'NURE Freshmen Initiation' },
    date: '2026-09-01',
    type: 'culture',
    location: { uk: 'Головний корпус', en: 'Main Building' },
  },
];

export function getUpcomingEvents(count = 5): CalendarEvent[] {
  const now = new Date().toISOString().split('T')[0];
  return mockEvents
    .filter(e => e.date >= now)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count);
}

export function getEventsByMonth(year: number, month: number): CalendarEvent[] {
  const prefix = `${year}-${String(month).padStart(2, '0')}`;
  return mockEvents.filter(e => e.date.startsWith(prefix));
}
