/**
 * CIST Schedule Integration
 * 
 * CIST API: https://cist.nure.ua/ias/app/tt/
 * When university provides API access, set:
 *   .env: CIST_API_URL=https://cist.nure.ua/ias/app/tt
 *   .env: PUBLIC_USE_MOCK=false
 * 
 * The mock data below simulates a week of classes for demo purposes.
 */

import { fetchLiveCistGroups, type LiveCistDirectory } from './nure-live';

const CIST_API_URL = import.meta.env.CIST_API_URL || 'https://cist.nure.ua/ias/app/tt';
const USE_MOCK = import.meta.env.PUBLIC_USE_MOCK === 'true';

export interface ScheduleGroup {
  id: number;
  name: string;
  nameEn?: string;
  faculty: string;
  facultyEn?: string;
}

export interface ScheduleLesson {
  id: number;
  subject: string;
  subjectEn?: string;
  type: 'lecture' | 'practice' | 'lab';
  teacher: string;
  teacherEn?: string;
  room: string;
  building: string;
  buildingEn?: string;
  startTime: string; // "08:30"
  endTime: string;   // "10:05"
  day: number;       // 1=Mon ... 6=Sat
  week: 1 | 2;       // odd/even week
}

export interface ScheduleDay {
  dayNum: number;
  dayName: string;
  lessons: ScheduleLesson[];
}

const dayNames: Record<number, { uk: string; en: string }> = {
  1: { uk: 'Понеділок', en: 'Monday' },
  2: { uk: 'Вівторок', en: 'Tuesday' },
  3: { uk: 'Середа', en: 'Wednesday' },
  4: { uk: 'Четвер', en: 'Thursday' },
  5: { uk: "П'ятниця", en: 'Friday' },
  6: { uk: 'Субота', en: 'Saturday' },
};

const typeLabels: Record<string, { uk: string; en: string; color: string }> = {
  lecture: { uk: 'Лекція', en: 'Lecture', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  practice: { uk: 'Практика', en: 'Practice', color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
  lab: { uk: 'Лабораторна', en: 'Lab', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
};

const buildingMapEn: Record<string, string> = {
  'А': 'A',
  'Б': 'B',
  'В': 'V',
  'Д': 'D',
  'І': 'I',
};

const subjectMapEn: Record<string, string> = {
  "Об'єктно-орієнтоване програмування": 'Object-Oriented Programming',
  'Бази даних': 'Databases',
  'Дискретна математика': 'Discrete Mathematics',
  'Web-програмування': 'Web Programming',
  'Алгоритми та структури даних': 'Algorithms & Data Structures',
  "Комп'ютерні мережі": 'Computer Networks',
  'Англійська мова': 'English for IT',
  'Фізика': 'Physics',
  'Архітектура програмних систем': 'Software Architecture',
  'Тестування та якість ПЗ': 'Software Testing & QA',
  'Операційні системи': 'Operating Systems',
  'Тестування ПЗ': 'Software Testing',
  'DevOps та CI/CD': 'DevOps & CI/CD',
  'Штучний інтелект': 'Artificial Intelligence',
  'Машинне навчання': 'Machine Learning',
  'Теорія ймовірностей': 'Probability Theory',
  'Аналіз даних на Python': 'Data Analysis with Python',
  'Нейронні мережі': 'Neural Networks',
  "Комп'ютерний зір": 'Computer Vision',
  'Криптографічні методи захисту': 'Cryptographic Security Methods',
  "Безпека комп'ютерних мереж": 'Computer Network Security',
  'Аналіз вразливостей (Pentest)': 'Vulnerability Analysis (Pentest)',
  'Захист в ОС Linux': 'Linux OS Security',
  'SIEM та реагування на інциденти': 'SIEM & Incident Response',
  "Системи мобільного зв'язку 5G": '5G Mobile Communication Systems',
  'Антенні системи та НВЧ': 'Antenna & Microwave Systems',
  'Програмно-визначуване радіо (SDR)': 'Software-Defined Radio (SDR)',
  'Оптичні мережі передачі даних': 'Optical Data Transmission Networks',
  'Промислові контролери PLC': 'Industrial PLC Controllers',
  'Робототехнічні комплекси': 'Robotic Systems',
  'SCADA-системи автоматизації': 'SCADA Automation Systems',
  'IoT-протоколи та сенсори': 'IoT Protocols & Sensors',
  'Обробка біосигналів': 'Biosignal Processing',
  'Медичні електронні прилади': 'Medical Electronic Devices',
  'Медична візуалізація та 3D': 'Medical Imaging & 3D',
  'Телемедичні системи': 'Telemedicine Systems',
  'Електронні видавничі системи': 'Electronic Publishing Systems',
  'Дизайн-системи та UX/UI': 'Design Systems & UX/UI',
  '3D-візуалізація та медіаграфіка': '3D Visualization & Media Graphics',
  'Технології цифрового друку': 'Digital Print Production',
};

const teacherMapEn: Record<string, string> = {
  'Дудар З.В.': 'Z. V. Dudar',
  'Шматков С.І.': 'S. I. Shmatkov',
  'Іванов О.П.': 'O. P. Ivanov',
  'Петренко А.М.': 'A. M. Petrenko',
  'Бодянський Є.В.': 'Ye. V. Bodyanskiy',
  'Безрук В.М.': 'V. M. Bezruk',
  'Сидоренко Л.К.': 'L. K. Sydorenko',
  'Коваленко В.С.': 'V. S. Kovalenko',
  'Коваленко О.М.': 'O. M. Kovalenko',
  'Савченко Р.П.': 'R. P. Savchenko',
  'Ткаченко М.О.': 'M. O. Tkachenko',
  'Кравченко І.Ю.': 'I. Yu. Kravchenko',
  'Руженцев В.І.': 'V. I. Ruzhentsev',
  'Гриценко В.А.': 'V. A. Hrytsenko',
  'Сидоров П.К.': 'P. K. Sydorov',
  'Невлюдов І.Ш.': 'I. Sh. Nevlyudov',
  "Дем'яненко О.В.": 'O. V. Demyanenko',
  'Аврунін О.Г.': 'O. H. Avrunin',
  'Тимкович М.Ю.': 'M. Yu. Tymkovych',
  'Дейнеко Ж.В.': 'Zh. V. Deineko',
  'Мельник О.С.': 'O. S. Melnyk',
};

export function getTypeLabel(type: string, lang: 'uk' | 'en' = 'uk') {
  const entry = typeLabels[type] || typeLabels.lecture;
  return { label: entry[lang], color: entry.color, uk: entry.uk, en: entry.en };
}

export function getDayName(day: number, lang: 'uk' | 'en' = 'uk'): string {
  return dayNames[day]?.[lang] || '';
}

export function localizeLesson(lesson: ScheduleLesson, lang: 'uk' | 'en'): ScheduleLesson {
  if (lang === 'uk') return lesson;
  return {
    ...lesson,
    subject: lesson.subjectEn || subjectMapEn[lesson.subject] || lesson.subject,
    teacher: lesson.teacherEn || teacherMapEn[lesson.teacher] || lesson.teacher,
    building: lesson.buildingEn || buildingMapEn[lesson.building] || lesson.building,
  };
}

// ─── Mock Groups ───
export const mockGroups: ScheduleGroup[] = [
  { id: 10306631, name: 'ПЗПІ-23-1', nameEn: 'PZPI-23-1', faculty: 'КН', facultyEn: 'CS' },
  { id: 10306632, name: 'ПЗПІ-23-2', nameEn: 'PZPI-23-2', faculty: 'КН', facultyEn: 'CS' },
  { id: 10306633, name: 'ПЗПІ-23-3', nameEn: 'PZPI-23-3', faculty: 'КН', facultyEn: 'CS' },
  { id: 10306641, name: 'КН-23-1', nameEn: 'KN-23-1', faculty: 'КН', facultyEn: 'CS' },
  { id: 10306651, name: 'КІБС-23-1', nameEn: 'KIBS-23-1', faculty: 'КБ', facultyEn: 'Cyber' },
  { id: 10306661, name: 'ІКІ-23-1', nameEn: 'IKI-23-1', faculty: 'КБ', facultyEn: 'Cyber' },
  { id: 10306671, name: 'АЕІТ-23-1', nameEn: 'AEIT-23-1', faculty: 'АКІТС', facultyEn: 'ACITS' },
  { id: 10306691, name: 'ТЕМВм-25-1', nameEn: 'TEMVm-25-1', faculty: 'АКІТС', facultyEn: 'ACITS' },
  { id: 10306681, name: 'БМІ-23-1', nameEn: 'BMI-23-1', faculty: 'ННІ ЛБІ', facultyEn: 'LBI Institute' },
];

// ─── Mock Schedule (ПЗПІ-23-1, week 1) ───
export const mockLessons: ScheduleLesson[] = [
  { id: 1, subject: "Об'єктно-орієнтоване програмування", type: 'lecture', teacher: 'Дудар З.В.', room: '285', building: 'Д', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
  { id: 2, subject: 'Бази даних', type: 'practice', teacher: 'Шматков С.І.', room: '415', building: 'Д', startTime: '10:25', endTime: '12:00', day: 1, week: 1 },
  { id: 3, subject: 'Дискретна математика', type: 'lecture', teacher: 'Іванов О.П.', room: '307', building: 'А', startTime: '08:30', endTime: '10:05', day: 2, week: 1 },
  { id: 4, subject: 'Web-програмування', type: 'lab', teacher: 'Петренко А.М.', room: '512', building: 'Д', startTime: '10:25', endTime: '12:00', day: 2, week: 1 },
  { id: 5, subject: 'Алгоритми та структури даних', type: 'lecture', teacher: 'Бодянський Є.В.', room: '285', building: 'Д', startTime: '12:20', endTime: '13:55', day: 2, week: 1 },
  { id: 6, subject: "Комп'ютерні мережі", type: 'lecture', teacher: 'Безрук В.М.', room: '210', building: 'А', startTime: '08:30', endTime: '10:05', day: 3, week: 1 },
  { id: 7, subject: "Об'єктно-орієнтоване програмування", type: 'lab', teacher: 'Дудар З.В.', room: '513', building: 'Д', startTime: '10:25', endTime: '12:00', day: 3, week: 1 },
  { id: 8, subject: 'Англійська мова', type: 'practice', teacher: 'Сидоренко Л.К.', room: '305', building: 'В', startTime: '08:30', endTime: '10:05', day: 4, week: 1 },
  { id: 9, subject: 'Алгоритми та структури даних', type: 'practice', teacher: 'Бодянський Є.В.', room: '415', building: 'Д', startTime: '10:25', endTime: '12:00', day: 4, week: 1 },
  { id: 10, subject: 'Фізика', type: 'lecture', teacher: 'Коваленко В.С.', room: '101', building: 'А', startTime: '08:30', endTime: '10:05', day: 5, week: 1 },
  { id: 11, subject: 'Web-програмування', type: 'practice', teacher: 'Петренко А.М.', room: '512', building: 'Д', startTime: '10:25', endTime: '12:00', day: 5, week: 1 },
];

export const mockSchedulesByGroup: Record<number, ScheduleLesson[]> = {
  10306631: [
    ...mockLessons,
    { id: 101, subject: 'Архітектура програмних систем', type: 'lecture', teacher: 'Дудар З.В.', room: '285', building: 'Д', startTime: '08:30', endTime: '10:05', day: 1, week: 2 },
    { id: 102, subject: 'Бази даних', type: 'lab', teacher: 'Шматков С.І.', room: '510', building: 'Д', startTime: '10:25', endTime: '12:00', day: 1, week: 2 },
    { id: 103, subject: 'Web-програмування', type: 'lecture', teacher: 'Петренко А.М.', room: '307', building: 'А', startTime: '10:25', endTime: '12:00', day: 2, week: 2 },
    { id: 104, subject: 'Тестування та якість ПЗ', type: 'practice', teacher: 'Коваленко О.М.', room: '412', building: 'Д', startTime: '08:30', endTime: '10:05', day: 3, week: 2 },
    { id: 105, subject: 'Операційні системи', type: 'lab', teacher: 'Савченко Р.П.', room: '514', building: 'Д', startTime: '10:25', endTime: '12:00', day: 4, week: 2 },
    { id: 106, subject: 'Англійська мова', type: 'practice', teacher: 'Сидоренко Л.К.', room: '305', building: 'В', startTime: '12:20', endTime: '13:55', day: 5, week: 2 },
  ],
  10306632: [
    { id: 201, subject: 'Web-програмування', type: 'lecture', teacher: 'Петренко А.М.', room: '285', building: 'Д', startTime: '10:25', endTime: '12:00', day: 1, week: 1 },
    { id: 202, subject: 'Бази даних', type: 'lab', teacher: 'Шматков С.І.', room: '510', building: 'Д', startTime: '12:20', endTime: '13:55', day: 1, week: 1 },
    { id: 203, subject: "Об'єктно-орієнтоване програмування", type: 'practice', teacher: 'Дудар З.В.', room: '415', building: 'Д', startTime: '08:30', endTime: '10:05', day: 2, week: 1 },
    { id: 204, subject: 'Алгоритми та структури даних', type: 'lab', teacher: 'Бодянський Є.В.', room: '513', building: 'Д', startTime: '10:25', endTime: '12:00', day: 3, week: 1 },
    { id: 205, subject: 'Операційні системи', type: 'lecture', teacher: 'Савченко Р.П.', room: '210', building: 'А', startTime: '08:30', endTime: '10:05', day: 4, week: 1 },
    { id: 206, subject: 'Англійська мова', type: 'practice', teacher: 'Сидоренко Л.К.', room: '308', building: 'В', startTime: '10:25', endTime: '12:00', day: 5, week: 1 },
    { id: 207, subject: 'Дискретна математика', type: 'practice', teacher: 'Іванов О.П.', room: '307', building: 'А', startTime: '08:30', endTime: '10:05', day: 1, week: 2 },
    { id: 208, subject: 'Архітектура програмних систем', type: 'lab', teacher: 'Дудар З.В.', room: '512', building: 'Д', startTime: '10:25', endTime: '12:00', day: 2, week: 2 },
    { id: 209, subject: "Комп'ютерні мережі", type: 'practice', teacher: 'Безрук В.М.', room: '215', building: 'А', startTime: '12:20', endTime: '13:55', day: 4, week: 2 },
  ],
  10306633: [
    { id: 301, subject: 'Алгоритми та структури даних', type: 'lecture', teacher: 'Бодянський Є.В.', room: '285', building: 'Д', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
    { id: 302, subject: 'Web-програмування', type: 'practice', teacher: 'Петренко А.М.', room: '512', building: 'Д', startTime: '10:25', endTime: '12:00', day: 2, week: 1 },
    { id: 303, subject: 'Бази даних', type: 'lecture', teacher: 'Шматков С.І.', room: '285', building: 'Д', startTime: '08:30', endTime: '10:05', day: 3, week: 1 },
    { id: 304, subject: 'Тестування ПЗ', type: 'lab', teacher: 'Коваленко О.М.', room: '514', building: 'Д', startTime: '10:25', endTime: '12:00', day: 5, week: 1 },
    { id: 305, subject: 'DevOps та CI/CD', type: 'lecture', teacher: 'Савченко Р.П.', room: '285', building: 'Д', startTime: '08:30', endTime: '10:05', day: 2, week: 2 },
    { id: 306, subject: 'DevOps та CI/CD', type: 'lab', teacher: 'Савченко Р.П.', room: '512', building: 'Д', startTime: '10:25', endTime: '12:00', day: 4, week: 2 },
  ],
  10306641: [
    { id: 401, subject: 'Штучний інтелект', type: 'lecture', teacher: 'Бодянський Є.В.', room: '285', building: 'Д', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
    { id: 402, subject: 'Машинне навчання', type: 'lab', teacher: 'Бодянський Є.В.', room: '515', building: 'Д', startTime: '10:25', endTime: '12:00', day: 1, week: 1 },
    { id: 403, subject: 'Теорія ймовірностей', type: 'lecture', teacher: 'Ткаченко М.О.', room: '301', building: 'А', startTime: '08:30', endTime: '10:05', day: 3, week: 1 },
    { id: 404, subject: 'Аналіз даних на Python', type: 'practice', teacher: 'Кравченко І.Ю.', room: '418', building: 'Д', startTime: '10:25', endTime: '12:00', day: 4, week: 1 },
    { id: 405, subject: 'Нейронні мережі', type: 'lecture', teacher: 'Бодянський Є.В.', room: '285', building: 'Д', startTime: '08:30', endTime: '10:05', day: 2, week: 2 },
    { id: 406, subject: "Комп'ютерний зір", type: 'lab', teacher: 'Кравченко І.Ю.', room: '515', building: 'Д', startTime: '10:25', endTime: '12:00', day: 5, week: 2 },
  ],
  10306651: [
    { id: 501, subject: 'Криптографічні методи захисту', type: 'lecture', teacher: 'Руженцев В.І.', room: '502', building: 'Д', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
    { id: 502, subject: "Безпека комп'ютерних мереж", type: 'lab', teacher: 'Гриценко В.А.', room: '508', building: 'Д', startTime: '10:25', endTime: '12:00', day: 2, week: 1 },
    { id: 503, subject: 'Аналіз вразливостей (Pentest)', type: 'practice', teacher: 'Гриценко В.А.', room: '509', building: 'Д', startTime: '08:30', endTime: '10:05', day: 4, week: 1 },
    { id: 504, subject: 'Захист в ОС Linux', type: 'lab', teacher: 'Руженцев В.І.', room: '508', building: 'Д', startTime: '10:25', endTime: '12:00', day: 1, week: 2 },
    { id: 505, subject: 'SIEM та реагування на інциденти', type: 'practice', teacher: 'Гриценко В.А.', room: '509', building: 'Д', startTime: '08:30', endTime: '10:05', day: 3, week: 2 },
  ],
  10306661: [
    { id: 601, subject: "Системи мобільного зв'язку 5G", type: 'lecture', teacher: 'Безрук В.М.', room: '410', building: 'А', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
    { id: 602, subject: 'Антенні системи та НВЧ', type: 'lab', teacher: 'Сидоров П.К.', room: '112', building: 'Б', startTime: '10:25', endTime: '12:00', day: 3, week: 1 },
    { id: 603, subject: 'Програмно-визначуване радіо (SDR)', type: 'lab', teacher: 'Безрук В.М.', room: '418', building: 'А', startTime: '08:30', endTime: '10:05', day: 2, week: 2 },
    { id: 604, subject: 'Оптичні мережі передачі даних', type: 'lecture', teacher: 'Сидоров П.К.', room: '410', building: 'А', startTime: '10:25', endTime: '12:00', day: 4, week: 2 },
  ],
  10306671: [
    { id: 701, subject: 'Промислові контролери PLC', type: 'lecture', teacher: 'Невлюдов І.Ш.', room: '510', building: 'А', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
    { id: 702, subject: 'Робототехнічні комплекси', type: 'lab', teacher: 'Невлюдов І.Ш.', room: '514', building: 'А', startTime: '10:25', endTime: '12:00', day: 2, week: 1 },
    { id: 703, subject: 'SCADA-системи автоматизації', type: 'practice', teacher: "Дем'яненко О.В.", room: '512', building: 'А', startTime: '08:30', endTime: '10:05', day: 4, week: 1 },
    { id: 704, subject: 'IoT-протоколи та сенсори', type: 'lab', teacher: "Дем'яненко О.В.", room: '514', building: 'А', startTime: '10:25', endTime: '12:00', day: 3, week: 2 },
  ],
  10306691: [
    { id: 901, subject: 'Електронні видавничі системи', type: 'lecture', teacher: 'Дейнеко Ж.В.', room: '305', building: 'І', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
    { id: 902, subject: 'Дизайн-системи та UX/UI', type: 'practice', teacher: 'Мельник О.С.', room: '312', building: 'І', startTime: '10:25', endTime: '12:00', day: 2, week: 1 },
    { id: 903, subject: '3D-візуалізація та медіаграфіка', type: 'lab', teacher: 'Дейнеко Ж.В.', room: '314', building: 'І', startTime: '08:30', endTime: '10:05', day: 4, week: 1 },
    { id: 904, subject: 'Технології цифрового друку', type: 'practice', teacher: 'Мельник О.С.', room: '305', building: 'І', startTime: '10:25', endTime: '12:00', day: 3, week: 2 },
  ],
  10306681: [
    { id: 801, subject: 'Обробка біосигналів', type: 'lecture', teacher: 'Аврунін О.Г.', room: '220', building: 'А', startTime: '08:30', endTime: '10:05', day: 1, week: 1 },
    { id: 802, subject: 'Медичні електронні прилади', type: 'lab', teacher: 'Аврунін О.Г.', room: '224', building: 'А', startTime: '10:25', endTime: '12:00', day: 3, week: 1 },
    { id: 803, subject: 'Медична візуалізація та 3D', type: 'practice', teacher: 'Тимкович М.Ю.', room: '222', building: 'А', startTime: '08:30', endTime: '10:05', day: 2, week: 2 },
    { id: 804, subject: 'Телемедичні системи', type: 'lecture', teacher: 'Аврунін О.Г.', room: '220', building: 'А', startTime: '10:25', endTime: '12:00', day: 5, week: 2 },
  ],
};

// ─── Live API calls (ready for production) ───

async function cistFetch<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${CIST_API_URL}${endpoint}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getLiveCistDirectory(): Promise<LiveCistDirectory> {
  if (!USE_MOCK) {
    const live = await fetchLiveCistGroups();
    if (live?.isLive && live.groups.length >= 20) {
      return live;
    }
  }
  const fallbackGroups = mockGroups.map(g => ({
    id: g.id,
    name: g.name,
    faculty: g.faculty,
  }));
  return {
    groups: fallbackGroups,
    faculties: Array.from(new Set(fallbackGroups.map(g => g.faculty))),
    isLive: false,
  };
}

export async function getGroups(): Promise<ScheduleGroup[]> {
  if (USE_MOCK) return mockGroups;

  const data = await cistFetch<any>('/P_API_GROUP_JSON');
  if (!data?.university?.faculties) return mockGroups;

  const groups: ScheduleGroup[] = [];
  for (const faculty of data.university.faculties) {
    for (const dir of faculty.directions || []) {
      for (const group of dir.groups || []) {
        groups.push({
          id: group.id,
          name: group.name,
          faculty: faculty.short_name,
        });
      }
    }
  }
  return groups.length > 0 ? groups : mockGroups;
}

export async function getSchedule(groupId: number): Promise<ScheduleLesson[]> {
  if (USE_MOCK) return [...mockLessons];

  try {
    const now = Math.floor(Date.now() / 1000);
    const weekLater = now + 7 * 86400;
    const data = await cistFetch<any>(`/P_API_EVENT_JSON?timetable_id=${groupId}&type_id=1&time_from=${now}&time_to=${weekLater}`);

    if (!data || !Array.isArray(data.events)) {
      console.warn('No events data received from API, using mock data');
      return [...mockLessons];
    }

    const lessons = data.events.map((e: any, i: number) => ({
      id: i,
      subject: e.subject_title || 'Unknown',
      type: e.type === 0 ? 'lecture' : e.type === 1 ? 'practice' : 'lab',
      teacher: e.teachers?.[0]?.full_name || '',
      room: e.auditory || '',
      building: '',
      startTime: new Date(e.start_time * 1000).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }),
      endTime: new Date(e.end_time * 1000).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }),
      day: new Date(e.start_time * 1000).getDay() || 7,
      week: 1,
    }));

    return lessons.length > 0 ? lessons : [...mockLessons];
  } catch (error) {
    console.error('Error fetching schedule:', error);
    return [...mockLessons];
  }
}

export function groupByDay(lessons: ScheduleLesson[] | null | undefined, lang: 'uk' | 'en' = 'uk'): ScheduleDay[] {
  if (!lessons || !Array.isArray(lessons)) {
    console.warn('Invalid lessons data provided to groupByDay, returning empty array');
    return [];
  }

  const days = new Map<number, ScheduleLesson[]>();
  for (const rawLesson of lessons) {
    const lesson = localizeLesson(rawLesson, lang);
    if (!days.has(lesson.day)) days.set(lesson.day, []);
    days.get(lesson.day)!.push(lesson);
  }

  return Array.from(days.entries())
    .sort(([a], [b]) => a - b)
    .map(([dayNum, list]) => ({
      dayNum,
      dayName: getDayName(dayNum, lang),
      lessons: list.sort((a, b) => a.startTime.localeCompare(b.startTime)),
    }));
}
