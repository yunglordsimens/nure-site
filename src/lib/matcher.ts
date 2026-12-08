import type { TrackId } from './specialties';

export type InterestKey = 'code' | 'ai-data' | 'cyber-net' | 'hardware' | 'media' | 'biomed' | 'non-stem';
export type StyleKey = 'build' | 'research' | 'lab' | 'visual';
export type GoalKey = 'industry' | 'science' | 'intl';

export interface MatcherOption {
  id: string;
  label: { uk: string; en: string };
  hint?: { uk: string; en: string };
}

export const matcherSteps: {
  id: 'interest' | 'style' | 'goal';
  prompt: { uk: string; en: string };
  options: MatcherOption[];
}[] = [
  {
    id: 'interest',
    prompt: { uk: 'Що тобі найближче?', en: 'What interests you most?' },
    options: [
      { id: 'code', label: { uk: 'Код і цифрові продукти (веб, застосунки, бекенд)', en: 'Code & digital products (web, apps, backend)' } },
      { id: 'ai-data', label: { uk: 'Штучний інтелект, математика й аналіз даних', en: 'Artificial intelligence, math & data science' } },
      { id: 'cyber-net', label: { uk: 'Кібербезпека, криптографія, мережі та 5G', en: 'Cybersecurity, cryptography, networks & 5G' } },
      { id: 'hardware', label: { uk: 'Залізо, вбудовані системи, робототехніка та IoT', en: 'Hardware, embedded systems, robotics & IoT' } },
      { id: 'media', label: { uk: 'Дизайн, типографіка, інтерфейси та мультимедіа', en: 'Design, typography, interfaces & multimedia' } },
      { id: 'biomed', label: { uk: 'Медичні прилади, біосигнали та прикладна фізика', en: 'Medical devices, biosignals & applied physics' } },
      { id: 'non-stem', label: { uk: 'Право, філологія, медицина-практика або чисте мистецтво', en: 'Law, philology, clinical medicine, or fine arts' }, hint: { uk: 'Непрофільний напрям', en: 'Non-STEM check' } },
    ],
  },
  {
    id: 'style',
    prompt: { uk: 'Як тобі комфортніше працювати?', en: 'How do you prefer to work?' },
    options: [
      { id: 'build', label: { uk: 'Будувати готові продукти та інженерні системи в команді', en: 'Build shipping software and engineering systems in a team' } },
      { id: 'research', label: { uk: 'Досліджувати алгоритми, моделі та складні задачі', en: 'Explore algorithms, mathematical models & R&D problems' } },
      { id: 'lab', label: { uk: 'Працювати з апаратурою, схемами, сенсорами й мережами', en: 'Work with hardware, circuits, sensors & networks' } },
      { id: 'visual', label: { uk: 'Створювати візуальні рішення, медіа та бізнес-аналітику', en: 'Create visual design, media systems & business analytics' } },
    ],
  },
  {
    id: 'goal',
    prompt: { uk: 'Що важливіше на старті?', en: 'What matters most at the start?' },
    options: [
      { id: 'industry', label: { uk: 'Швидкий вихід в ІТ-індустрію та прикладні проєкти', en: 'Fast entry into tech industry & practical projects' } },
      { id: 'science', label: { uk: 'Глибока теорія, R&D або подальший PhD', en: 'Deep theory, R&D labs, or future PhD' } },
      { id: 'intl', label: { uk: 'Навчання англійською та міжнародний обмін Erasmus+', en: 'English-taught track & Erasmus+ exchange' } },
    ],
  },
];

export const specialtyDiffs: Record<string, { uk: string; en: string }> = {
  F2: {
    uk: 'Максимум командної розробки ПЗ, тестування, архітектури та DevOps на практиці.',
    en: 'Maximum practical software architecture, team delivery, QA, and DevOps.',
  },
  F3: {
    uk: 'ШІ, машинне навчання, комп\'ютерний зір та алгоритмічна база комп\'ютерних наук.',
    en: 'AI, machine learning, computer vision, and core computer science algorithms.',
  },
  F6: {
    uk: 'Корпоративні системи, бази даних, ERP/CRM, хмарні сервіси та бізнес-аналіз.',
    en: 'Enterprise software systems, databases, ERP/CRM, cloud integration, and BA.',
  },
  F7: {
    uk: 'Стик програмування і «заліза»: FPGA, вбудовані ARM/RISC-V, мережі та HPC.',
    en: 'Where software meets silicon: FPGA, embedded firmware, networking, and HPC.',
  },
  F5: {
    uk: 'Захист систем, пентест, прикладна криптографія, SOC та кіберстійкість мереж.',
    en: 'Offensive/defensive security, cryptography, SOC operations, and network defense.',
  },
  G5: {
    uk: '5G-комунікації, SDR-радіотехніка, оптичний зв\'язок та електронна схемотехніка.',
    en: '5G communications, SDR radio, fiber optics, and electronic circuit design.',
  },
  G7: {
    uk: 'Промислові роботи, PLC/SCADA-автоматизація, IoT-сенсори та мехатроніка.',
    en: 'Industrial robotics, PLC/SCADA automation, IoT devices, and mechatronics.',
  },
  G20: {
    uk: 'UI/UX і редакційний дизайн, типографіка, управління кольором (ICC) і мультимедіа.',
    en: 'UI/UX & publication design, typography, ICC color management, and multimedia.',
  },
  G22: {
    uk: 'Медичні прилади, обробка ЕКГ/ЕЕГ-сигналів, КТ/МРТ-візуалізація та телемедицина.',
    en: 'Medical hardware, ECG/EEG biosignal analysis, imaging, and telemedicine.',
  },
  F4: {
    uk: 'Data Science, математичні моделі прийняття рішень, прогнозування та BI-аналітика.',
    en: 'Data Science, decision optimization, statistical forecasting, and BI analytics.',
  },
  F1: {
    uk: 'Глибока математика, чисельні методи, криптоматематика та R&D-алгоритми.',
    en: 'Rigorous applied mathematics, numerical simulation, and crypto/ML math.',
  },
  C1: {
    uk: 'Економічна кібернетика, продуктова аналітика в ІТ, фінансові моделі та FinTech.',
    en: 'Economic cybernetics, IT product economics, risk modeling, and FinTech.',
  },
  G6: {
    uk: 'Розумні сенсорні системи, точність апаратних вимірювань і сертифікація.',
    en: 'Smart sensor platforms, precision instrumentation, and ISO metrology.',
  },
  E6: {
    uk: 'Лазерні технології, фотоніка, напівпровідники й наноматеріали для електроніки.',
    en: 'Lasers, photonics, semiconductors, and functional nanomaterials.',
  },
};

export const interestToTrack: Record<Exclude<InterestKey, 'non-stem'>, TrackId> = {
  code: 'it-ai',
  'ai-data': 'analytics-econ',
  'cyber-net': 'cyber-net',
  hardware: 'hardware-robotics',
  media: 'media-publishing',
  biomed: 'biomed-physics',
};
