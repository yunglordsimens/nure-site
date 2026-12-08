export type TrackId =
  | 'it-ai'
  | 'cyber-net'
  | 'hardware-robotics'
  | 'media-publishing'
  | 'biomed-physics'
  | 'analytics-econ';

export interface SpecialtyTrack {
  id: TrackId;
  label: { uk: string; en: string };
}

export const specialtyTracks: SpecialtyTrack[] = [
  { id: 'it-ai', label: { uk: 'IT та ШІ', en: 'IT & AI' } },
  { id: 'cyber-net', label: { uk: 'Кібербезпека та мережі', en: 'Cybersecurity & Networks' } },
  { id: 'hardware-robotics', label: { uk: 'Залізо та робототехніка', en: 'Hardware & Robotics' } },
  { id: 'media-publishing', label: { uk: 'Медіа та видавництво', en: 'Media & Publishing' } },
  { id: 'biomed-physics', label: { uk: 'Біомед та фізика', en: 'Biomed & Physics' } },
  { id: 'analytics-econ', label: { uk: 'Аналітика та економіка', en: 'Analytics & Economics' } },
];

export interface SpecialtyDetail {
  code: string;
  legacyCode: string;
  name: { uk: string; en: string };
  faculty: { uk: string; en: string };
  facultyCode: string;
  facultySlug: string;
  departmentSlug: string;
  track: TrackId;
  degrees: ('bachelor' | 'master' | 'phd')[];
  description: { uk: string; en: string };
  duration: { bachelor: string; master: string; phd?: string };
  credits: { bachelor: number; master: number };
  languages: ('uk' | 'en')[];
  careers: { uk: string[]; en: string[] };
  skills: { uk: string[]; en: string[] };
  subjects: { uk: string[]; en: string[] };
  contacts: {
    department: { uk: string; en: string };
    head?: { uk: string; en: string };
    email: string;
    phone: string;
  };
}

export const specialties: Record<string, SpecialtyDetail> = {
  F2: {
    code: 'F2',
    legacyCode: '121',
    name: { uk: 'Інженерія програмного забезпечення', en: 'Software Engineering' },
    faculty: { uk: "Факультет комп'ютерних наук", en: 'Faculty of Computer Science' },
    facultyCode: 'КН',
    facultySlug: 'kn',
    departmentSlug: 'pi',
    track: 'it-ai',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Спеціальність готує фахівців з проєктування, розробки та супроводу програмних систем. Студенти вивчають повний цикл створення ПЗ: від аналізу вимог до розгортання, тестування та DevOps у командних проєктах.',
      en: 'Trains professionals in software architecture, development, testing, and lifecycle management with a strong focus on engineering practice and teamwork.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['Software Engineer', 'Full-Stack Developer', 'DevOps Engineer', 'QA Engineer', 'Technical Lead', 'Solution Architect'],
      en: ['Software Engineer', 'Full-Stack Developer', 'DevOps Engineer', 'QA Engineer', 'Technical Lead', 'Solution Architect'],
    },
    skills: {
      uk: ['Java, C++, Python, TypeScript', 'Бази даних та SQL/NoSQL', 'Архітектура програмних систем', 'CI/CD та хмарні платформи', 'Agile та Scrum', 'Автоматизоване тестування'],
      en: ['Java, C++, Python, TypeScript', 'SQL & NoSQL Databases', 'Software Architecture', 'CI/CD & Cloud Platforms', 'Agile & Scrum', 'Automated Testing'],
    },
    subjects: {
      uk: ["Об'єктно-орієнтоване програмування", 'Алгоритми та структури даних', 'Бази даних', 'Web-програмування', 'Архітектура ПЗ', 'Операційні системи', 'Якість і тестування ПЗ', 'Управління IT-проєктами'],
      en: ['Object-Oriented Programming', 'Algorithms & Data Structures', 'Databases', 'Web Programming', 'Software Architecture', 'Operating Systems', 'Software Quality & Testing', 'IT Project Management'],
    },
    contacts: {
      department: { uk: 'Кафедра програмної інженерії (ПІ)', en: 'Department of Software Engineering' },
      head: { uk: 'Проф. Смеляков К.С.', en: 'Prof. Smelyakov K.S.' },
      email: 'd_se@nure.ua',
      phone: '+380 57 702 13 54',
    },
  },

  F3: {
    code: 'F3',
    legacyCode: '122',
    name: { uk: "Комп'ютерні науки", en: 'Computer Science' },
    faculty: { uk: "Факультет комп'ютерних наук", en: 'Faculty of Computer Science' },
    facultyCode: 'КН',
    facultySlug: 'kn',
    departmentSlug: 'ai',
    track: 'it-ai',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Фундаментальна спеціальність, що охоплює штучний інтелект, машинне навчання, інтелектуальний аналіз даних, комп\'ютерний зір та алгоритмічні основи сучасних обчислень.',
      en: 'Foundational program covering artificial intelligence, machine learning, data science, computer vision, and algorithmic computing.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['ML Engineer', 'Data Scientist', 'AI Engineer', 'Backend Developer', 'Research Scientist', 'Computer Vision Engineer'],
      en: ['ML Engineer', 'Data Scientist', 'AI Engineer', 'Backend Developer', 'Research Scientist', 'Computer Vision Engineer'],
    },
    skills: {
      uk: ['Python, C++, PyTorch', 'Machine Learning та Deep Learning', 'NLP та Computer Vision', 'Математична статистика', 'Big Data технології', 'Наукові дослідження'],
      en: ['Python, C++, PyTorch', 'Machine Learning & Deep Learning', 'NLP & Computer Vision', 'Statistical Analysis', 'Big Data Stacks', 'R&D Methodology'],
    },
    subjects: {
      uk: ['Дискретна математика', 'Теорія ймовірностей', 'Штучний інтелект', 'Машинне навчання', 'Нейронні мережі', 'Аналіз даних', 'Паралельні обчислення'],
      en: ['Discrete Mathematics', 'Probability Theory', 'Artificial Intelligence', 'Machine Learning', 'Neural Networks', 'Data Mining', 'Parallel Computing'],
    },
    contacts: {
      department: { uk: 'Кафедра штучного інтелекту (ШІ)', en: 'Department of Artificial Intelligence' },
      head: { uk: 'Доц. Чала Л.Е.', en: 'Assoc. Prof. Chala L.E.' },
      email: 'd_ai@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  F6: {
    code: 'F6',
    legacyCode: '126',
    name: { uk: 'Інформаційні системи і технології', en: 'Information Systems & Technologies' },
    faculty: { uk: "Факультет комп'ютерних наук", en: 'Faculty of Computer Science' },
    facultyCode: 'КН',
    facultySlug: 'kn',
    departmentSlug: 'ius',
    track: 'it-ai',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Підготовка фахівців із проєктування, інтеграції та супроводу корпоративних інформаційних систем, баз даних, ERP/CRM-платформ і розподілених вебсервісів.',
      en: 'Prepares specialists in designing, integrating, and operating enterprise information systems, databases, and distributed cloud platforms.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['Systems Integration Engineer', 'Business Analyst', 'ERP/CRM Consultant', 'Backend Developer', 'Database Architect', 'IT Project Manager'],
      en: ['Systems Integration Engineer', 'Business Analyst', 'ERP/CRM Consultant', 'Backend Developer', 'Database Architect', 'IT Project Manager'],
    },
    skills: {
      uk: ['Проєктування БД та SQL/NoSQL', 'UML/BPMN моделювання', 'ERP та CRM інтеграції', 'Хмарні сервіси (AWS/Azure)', 'Вебтехнології та API', 'Управління IT-проєктами'],
      en: ['Database Engineering', 'UML/BPMN Modeling', 'ERP & CRM Integrations', 'Cloud Infrastructure', 'Web APIs', 'Project Delivery'],
    },
    subjects: {
      uk: ['Інформаційні системи підприємств', 'Системи керування базами даних', 'Вебтехнології', 'Бізнес-аналіз в IT', 'Хмарні технології', 'Системна інтеграція'],
      en: ['Enterprise Information Systems', 'Database Management', 'Web Technologies', 'IT Business Analysis', 'Cloud Computing', 'Systems Integration'],
    },
    contacts: {
      department: { uk: 'Кафедра інформаційних управляючих систем (ІУС)', en: 'Department of Information Control Systems' },
      head: { uk: 'Проф. Петров К.Е.', en: 'Prof. Petrov K.E.' },
      email: 'd_ius@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  F7: {
    code: 'F7',
    legacyCode: '123',
    name: { uk: "Комп'ютерна інженерія", en: 'Computer Engineering' },
    faculty: { uk: "Факультет комп'ютерної інженерії та інформаційних технологій", en: 'Faculty of Computer Engineering and IT' },
    facultyCode: 'КІІТ',
    facultySlug: 'kiit',
    departmentSlug: 'eom',
    track: 'hardware-robotics',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: "Спеціальність на межі апаратного та програмного забезпечення: архітектура комп'ютерів, вбудовані системи, FPGA, комп'ютерні мережі та високопродуктивні обчислення.",
      en: 'Bridges hardware and software engineering: computer architecture, embedded systems, FPGA design, networks, and high-performance computing.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['Embedded Developer', 'FPGA / ASIC Engineer', 'Hardware Engineer', 'Network Architect', 'Linux Kernel Developer', 'IoT Systems Engineer'],
      en: ['Embedded Developer', 'FPGA / ASIC Engineer', 'Hardware Engineer', 'Network Architect', 'Linux Kernel Developer', 'IoT Systems Engineer'],
    },
    skills: {
      uk: ['Цифрова схемотехніка', 'VHDL / Verilog та FPGA', 'ARM / RISC-V та C/C++', 'PCB Design', 'Адміністрування Linux і мереж', 'Системи реального часу'],
      en: ['Digital Circuit Design', 'VHDL / Verilog & FPGA', 'ARM / RISC-V & C/C++', 'PCB Layout', 'Linux & Networking', 'Real-Time Systems'],
    },
    subjects: {
      uk: ["Архітектура комп'ютерів", 'Мікропроцесорні системи', 'Проєктування на FPGA', "Комп'ютерні мережі", 'Системне програмування', 'Високопродуктивні обчислення'],
      en: ['Computer Architecture', 'Microprocessor Systems', 'FPGA Engineering', 'Computer Networks', 'Systems Programming', 'High-Performance Computing'],
    },
    contacts: {
      department: { uk: 'Кафедра електронних обчислювальних машин (ЕОМ)', en: 'Department of Electronic Computers' },
      head: { uk: 'Проф. Коваленко А.А.', en: 'Prof. Kovalenko A.A.' },
      email: 'd_ec@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  F5: {
    code: 'F5',
    legacyCode: '125',
    name: { uk: 'Кібербезпека та захист інформації', en: 'Cybersecurity & Information Protection' },
    faculty: { uk: 'Факультет кібербезпеки', en: 'Faculty of Cybersecurity' },
    facultyCode: 'КБ',
    facultySlug: 'kb',
    departmentSlug: 'bit',
    track: 'cyber-net',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Підготовка фахівців із захисту критичної інфраструктури, мереж та програмних систем: криптографія, тестування на проникнення, реагування на кіберінциденти та аудит безпеки.',
      en: 'Trains experts in protecting critical infrastructure, networks, and software: cryptography, penetration testing, incident response, and security auditing.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['Security Engineer', 'Penetration Tester', 'SOC Analyst', 'DevSecOps Engineer', 'Cryptographer', 'Incident Responder'],
      en: ['Security Engineer', 'Penetration Tester', 'SOC Analyst', 'DevSecOps Engineer', 'Cryptographer', 'Incident Responder'],
    },
    skills: {
      uk: ['Мережева безпека та Zero Trust', 'Прикладна криптографія', 'Pentest та аудит вразливостей', 'SIEM та аналіз логів', 'Безпека хмарних середовищ', 'Digital Forensics'],
      en: ['Network Security & Zero Trust', 'Applied Cryptography', 'Penetration Testing', 'SIEM & Threat Hunting', 'Cloud Security', 'Digital Forensics'],
    },
    subjects: {
      uk: ['Основи кібербезпеки', 'Криптографічні методи захисту', 'Безпека мереж і протоколів', 'Оцінка вразливостей', 'Безпека операційних систем', 'Кіберправо та стандарти ISO 27001'],
      en: ['Cybersecurity Fundamentals', 'Cryptographic Protection', 'Network Security', 'Vulnerability Assessment', 'OS Security', 'Cyber Law & ISO 27001'],
    },
    contacts: {
      department: { uk: 'Кафедра безпеки інформаційних технологій (БІТ)', en: 'Department of IT Security' },
      head: { uk: 'Проф. Сєвєрінов О.В.', en: 'Prof. Severinov O.V.' },
      email: 'd_bit@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  G5: {
    code: 'G5',
    legacyCode: '171 / 172',
    name: { uk: 'Електроніка, електронні комунікації, приладобудування та радіотехніка', en: 'Electronics, Electronic Communications & Radio Engineering' },
    faculty: { uk: 'Факультет інформаційних радіотехнологій і медіаінженерії', en: 'Faculty of Information Radio Technologies and Media Engineering' },
    facultyCode: 'ІРТМ',
    facultySlug: 'irtm',
    departmentSlug: 'mires',
    track: 'cyber-net',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Базовий профільний напрям ХНУРЕ, що об\'єднує 5G-комунікації, SDR-радіосистеми, оптичні мережі, аналогову й цифрову схемотехніку, антенні решітки та медіаінженерію.',
      en: "NURE's signature engineering domain uniting 5G communications, SDR systems, optical networks, analog/digital circuit design, and media engineering.",
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['RF / Telecom Engineer', 'Network Architect', 'Hardware Circuit Designer', 'SDR / DSP Engineer', '5G Infrastructure Specialist', 'Broadcast Media Engineer'],
      en: ['RF / Telecom Engineer', 'Network Architect', 'Hardware Circuit Designer', 'SDR / DSP Engineer', '5G Infrastructure Specialist', 'Broadcast Media Engineer'],
    },
    skills: {
      uk: ['Цифрова обробка сигналів (DSP)', 'RF-проєктування та SDR', '5G та оптичні мережі', 'PCB Layout та схемотехніка', 'Мікроконтролери та сенсори', 'Електромагнітна сумісність'],
      en: ['Digital Signal Processing', 'RF Design & SDR', '5G & Fiber Networks', 'PCB Layout & Circuits', 'Microcontrollers & Sensors', 'Electromagnetic Compatibility'],
    },
    subjects: {
      uk: ['Теорія сигналів і кіл', 'Антени та поширення радіохвиль', 'Мобільні мережі 5G', 'Оптичні телекомунікації', 'Мікроелектроніка та схемотехніка', 'Цифрові медіасистеми'],
      en: ['Signals & Circuits', 'Antennas & Wave Propagation', '5G Mobile Networks', 'Optical Telecommunications', 'Microelectronics & Circuits', 'Digital Media Systems'],
    },
    contacts: {
      department: { uk: 'Кафедра МІРЕС', en: 'Department of MIRES' },
      email: 'd_mires@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  G7: {
    code: 'G7',
    legacyCode: '151',
    name: { uk: "Автоматизація, комп'ютерно-інтегровані технології та робототехніка", en: 'Automation, Computer-Integrated Technologies & Robotics' },
    faculty: { uk: "Факультет автоматизації, комп'ютерно-інтегрованих технологій та систем", en: 'Faculty of Automation, CIT and Systems' },
    facultyCode: 'АКІТС',
    facultySlug: 'akits',
    departmentSlug: 'kitarbi',
    track: 'hardware-robotics',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Поєднує промислову робототехніку, інтернет речей (IoT), інтелектуальні системи управління, PLC/SCADA-автоматизацію та 3D-проєктування виробничих комплексів.',
      en: 'Combines industrial robotics, Internet of Things (IoT), intelligent control systems, PLC/SCADA automation, and CAD/CAM production engineering.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['Robotics Engineer', 'Automation & PLC Engineer', 'IoT Developer', 'SCADA Architect', 'Mechatronics Engineer', 'Embedded Control Developer'],
      en: ['Robotics Engineer', 'Automation & PLC Engineer', 'IoT Developer', 'SCADA Architect', 'Mechatronics Engineer', 'Embedded Control Developer'],
    },
    skills: {
      uk: ['Програмування PLC і SCADA', 'Робототехніка та ROS', 'IoT-протоколи та вбудоване ПЗ', 'Теорія автоматичного керування', 'CAD/CAM моделювання', 'Технічний зір для роботів'],
      en: ['PLC & SCADA Programming', 'Robotics & ROS', 'IoT Protocols & Firmware', 'Control Theory', 'CAD/CAM Modeling', 'Robotic Vision'],
    },
    subjects: {
      uk: ['Теорія автоматичного управління', 'Промислові контролери', 'Робототехнічні комплекси', 'SCADA-системи', 'Мікропроцесорні системи', 'Мехатроніка та приводи'],
      en: ['Automatic Control Theory', 'Industrial Controllers', 'Robotic Systems', 'SCADA Systems', 'Microprocessor Systems', 'Mechatronics & Drives'],
    },
    contacts: {
      department: { uk: 'Кафедра КІТАРБІ', en: 'Department of KITARBI' },
      head: { uk: 'Проф. Невлюдов І.Ш.', en: 'Prof. Nevliudov I.Sh.' },
      email: 'd_kitar@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  G20: {
    code: 'G20',
    legacyCode: '186',
    name: { uk: 'Видавництво та поліграфія', en: 'Publishing & Printing' },
    faculty: { uk: "Факультет автоматизації, комп'ютерно-інтегрованих технологій та систем", en: 'Faculty of Automation, CIT and Systems' },
    facultyCode: 'АКІТС',
    facultySlug: 'akits',
    departmentSlug: 'mst',
    track: 'media-publishing',
    degrees: ['bachelor', 'master'],
    description: {
      uk: 'Сучасне поєднання графічного та вебдизайну, типографіки, мультимедійних систем, управління кольором (ICC), додрукарської підготовки та цифрових платформ публікацій.',
      en: 'Modern synthesis of graphic and UI/UX design, typography, multimedia production systems, ICC color management, prepress, and digital publishing platforms.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk'],
    careers: {
      uk: ['UI/UX & Product Designer', 'Brand & Publication Designer', 'Prepress Engineer', 'Motion & Multimedia Specialist', 'Front-end / Web Designer', 'Print Production Lead'],
      en: ['UI/UX & Product Designer', 'Brand & Publication Designer', 'Prepress Engineer', 'Motion & Multimedia Specialist', 'Front-end / Web Designer', 'Print Production Lead'],
    },
    skills: {
      uk: ['Типографіка та редакційний дизайн', 'Figma та Adobe Creative Cloud', 'Управління кольором (ICC)', 'Додрукарська підготовка (Prepress)', 'Інтерактивні вебмедіа', 'Технології цифрового друку'],
      en: ['Typography & Editorial Design', 'Figma & Adobe Creative Cloud', 'Color Management (ICC)', 'Prepress Engineering', 'Interactive Web Media', 'Digital Printing Systems'],
    },
    subjects: {
      uk: ['Шрифтознавство та типографіка', "Комп'ютерна верстка та дизайн", 'Колориметрія та управління кольором', 'Мультимедійні вебтехнології', 'Додрукарська підготовка', 'Проєктування електронних видань'],
      en: ['Type Design & Typography', 'Desktop Publishing & Design', 'Colorimetry & Color Management', 'Multimedia Web Technologies', 'Prepress Workflows', 'Digital Publication Architecture'],
    },
    contacts: {
      department: { uk: 'Кафедра медіасистем та технологій (МСТ)', en: 'Department of Media Systems & Technologies' },
      head: { uk: 'Доц. Дейнеко Ж.В.', en: 'Assoc. Prof. Deineko Zh.V.' },
      email: 'd_mst@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  G22: {
    code: 'G22',
    legacyCode: '163',
    name: { uk: 'Біомедична інженерія', en: 'Biomedical Engineering' },
    faculty: { uk: 'ННІ лазерної та біомедичної інженерії', en: 'ERI of Laser and Biomedical Engineering' },
    facultyCode: 'ННІ ЛБІ',
    facultySlug: 'nnilbi',
    departmentSlug: 'bmi',
    track: 'biomed-physics',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Об\'єднує інженерію, медицину та IT: проєктування діагностичного обладнання, обробка біосигналів (ЕКГ, ЕЕГ), медична візуалізація, біомеханіка та телемедичні платформи.',
      en: 'Combines engineering, medicine, and software: diagnostic devices, biosignal processing (ECG, EEG), medical imaging, biomechanics, and telemedicine platforms.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk', 'en'],
    careers: {
      uk: ['Biomedical Engineer', 'Medical Device Developer', 'Clinical Systems Engineer', 'Medical Imaging AI Developer', 'Telemedicine Specialist'],
      en: ['Biomedical Engineer', 'Medical Device Developer', 'Clinical Systems Engineer', 'Medical Imaging AI Developer', 'Telemedicine Specialist'],
    },
    skills: {
      uk: ['Обробка біосигналів (MATLAB / Python)', 'Медична електроніка та датчики', 'КТ / МРТ візуалізація', 'Телемедичні системи', '3D-друк для медицини', 'Стандарти медобладнання ISO 13485'],
      en: ['Biosignal Processing', 'Medical Electronics & Sensors', 'CT/MRI Imaging', 'Telemedicine Systems', 'Medical 3D Printing', 'ISO 13485 Standards'],
    },
    subjects: {
      uk: ['Анатомія та фізіологія', 'Медична електроніка', 'Обробка біомедичних сигналів', 'Медична візуалізація', 'Телемедицина', 'Біомеханіка та реабілітаційна інженерія'],
      en: ['Anatomy & Physiology', 'Medical Electronics', 'Biosignal Processing', 'Medical Imaging', 'Telemedicine', 'Biomechanics & Rehabilitation Engineering'],
    },
    contacts: {
      department: { uk: 'Кафедра біомедичної інженерії (БМІ)', en: 'Department of Biomedical Engineering' },
      head: { uk: 'Проф. Аврунін О.Г.', en: 'Prof. Avrunin O.G.' },
      email: 'd_bme@nure.ua',
      phone: '+380 57 702 14 39',
    },
  },

  F4: {
    code: 'F4',
    legacyCode: '124',
    name: { uk: 'Системний аналіз та наука про дані', en: 'System Analysis & Data Science' },
    faculty: { uk: 'Факультет інформаційно-аналітичних технологій та менеджменту', en: 'Faculty of Information & Analytical Technologies and Management' },
    facultyCode: 'ІТМ',
    facultySlug: 'itm',
    departmentSlug: 'pm',
    track: 'analytics-econ',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Спеціальність на стику математики, Data Science та прийняття рішень: моделювання складних процесів, прогнозування ризиків, оптимізація та бізнес-аналітика.',
      en: 'Interdisciplinary blend of mathematics, Data Science, and decision engineering: modeling complex systems, forecasting, optimization, and analytics.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk'],
    careers: {
      uk: ['Data Scientist', 'Systems Analyst', 'Data Analyst', 'Business Analyst', 'Quantitative Analyst', 'Product Analyst'],
      en: ['Data Scientist', 'Systems Analyst', 'Data Analyst', 'Business Analyst', 'Quantitative Analyst', 'Product Analyst'],
    },
    skills: {
      uk: ['Математичне моделювання', 'Python / R та SQL', 'Статистичний аналіз і прогнозування', 'Теорія прийняття рішень', 'Методи оптимізації', 'Data Storytelling та BI'],
      en: ['Mathematical Modeling', 'Python / R & SQL', 'Statistical Forecasting', 'Decision Theory', 'Optimization Methods', 'BI & Data Storytelling'],
    },
    subjects: {
      uk: ['Теорія систем і прийняття рішень', 'Дослідження операцій', 'Математична статистика', 'Інтелектуальний аналіз даних', 'Моделювання складних систем', 'Машинне навчання'],
      en: ['Systems & Decision Theory', 'Operations Research', 'Mathematical Statistics', 'Data Mining', 'Complex Systems Modeling', 'Machine Learning'],
    },
    contacts: {
      department: { uk: 'Кафедра прикладної математики (ПМ)', en: 'Department of Applied Mathematics' },
      email: 'd_am@nure.ua',
      phone: '+380 57 702 13 35',
    },
  },

  F1: {
    code: 'F1',
    legacyCode: '113',
    name: { uk: 'Прикладна математика', en: 'Applied Mathematics' },
    faculty: { uk: 'Факультет інформаційно-аналітичних технологій та менеджменту', en: 'Faculty of Information & Analytical Technologies and Management' },
    facultyCode: 'ІТМ',
    facultySlug: 'itm',
    departmentSlug: 'pm',
    track: 'analytics-econ',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Потужна математична та алгоритмічна підготовка для розробки чисельних методів, криптографічних моделей, AI-алгоритмів та високоточних симуляцій.',
      en: 'Rigorous mathematical and algorithmic foundation for numerical methods, cryptographic modeling, AI algorithms, and scientific simulations.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk'],
    careers: {
      uk: ['Research Scientist', 'ML / Algorithm Engineer', 'Quant Developer', 'Data Engineer', 'Simulation Specialist'],
      en: ['Research Scientist', 'ML / Algorithm Engineer', 'Quant Developer', 'Data Engineer', 'Simulation Specialist'],
    },
    skills: {
      uk: ['Чисельні методи', 'Стохастичний та функціональний аналіз', 'C++, Python, MATLAB', 'Оптимізація та криптографія', 'Математична фізика'],
      en: ['Numerical Methods', 'Stochastic & Functional Analysis', 'C++, Python, MATLAB', 'Optimization & Crypto Math', 'Mathematical Physics'],
    },
    subjects: {
      uk: ['Диференціальні рівняння', 'Чисельні методи', 'Теорія ймовірностей', 'Теорія алгоритмів', 'Математичне програмування', 'Методи оптимізації'],
      en: ['Differential Equations', 'Numerical Methods', 'Probability Theory', 'Theory of Algorithms', 'Mathematical Programming', 'Optimization Methods'],
    },
    contacts: {
      department: { uk: 'Кафедра прикладної математики (ПМ)', en: 'Department of Applied Mathematics' },
      email: 'd_am@nure.ua',
      phone: '+380 57 702 13 35',
    },
  },

  C1: {
    code: 'C1',
    legacyCode: '051',
    name: { uk: 'Економіка та міжнародні економічні відносини', en: 'Economics & International Economic Relations' },
    faculty: { uk: 'Факультет інформаційно-аналітичних технологій та менеджменту', en: 'Faculty of Information & Analytical Technologies and Management' },
    facultyCode: 'ІТМ',
    facultySlug: 'itm',
    departmentSlug: 'ek',
    track: 'analytics-econ',
    degrees: ['bachelor', 'master'],
    description: {
      uk: 'Економічна кібернетика та фінансова аналітика у технічному виші: цифрові бізнес-моделі, IT-продуктова економіка, прогнозування ринків та управління економічною безпекою.',
      en: 'Economic cybernetics and financial analytics inside a tech university: digital business models, IT product economics, forecasting, and enterprise economic security.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk'],
    careers: {
      uk: ['IT Product Analyst', 'Financial Analyst', 'Economic Security Specialist', 'Business Intelligence Analyst', 'FinTech Specialist'],
      en: ['IT Product Analyst', 'Financial Analyst', 'Economic Security Specialist', 'Business Intelligence Analyst', 'FinTech Specialist'],
    },
    skills: {
      uk: ['Економетика та прогнозування', 'Power BI / Tableau / SQL', 'Оцінка ризиків та кібербезпека бізнесу', 'Фінансове моделювання', 'Управління IT-продуктом'],
      en: ['Econometrics & Forecasting', 'Power BI / Tableau / SQL', 'Enterprise Risk Modeling', 'Financial Modeling', 'IT Product Analytics'],
    },
    subjects: {
      uk: ['Економічна кібернетика', 'Економетрика', 'Управління фінансовими ризиками', 'Бізнес-аналітика', 'Цифрова економіка', 'Міжнародні економічні відносини'],
      en: ['Economic Cybernetics', 'Econometrics', 'Financial Risk Management', 'Business Analytics', 'Digital Economy', 'International Economics'],
    },
    contacts: {
      department: { uk: 'Кафедра економічної кібернетики (ЕК)', en: 'Department of Economic Cybernetics' },
      email: 'd_ek@nure.ua',
      phone: '+380 57 702 13 35',
    },
  },

  G6: {
    code: 'G6',
    legacyCode: '152',
    name: { uk: 'Інформаційно-вимірювальні технології', en: 'Information & Measuring Technologies' },
    faculty: { uk: 'Факультет кібербезпеки', en: 'Faculty of Cybersecurity' },
    facultyCode: 'КБ',
    facultySlug: 'kb',
    departmentSlug: 'ivt',
    track: 'hardware-robotics',
    degrees: ['bachelor', 'master'],
    description: {
      uk: 'Розумні вимірювальні комплекси, сенсорика, метрологічне забезпечення, стандартизація та контроль якості високотехнологічного виробництва.',
      en: 'Smart measurement systems, sensor engineering, metrology, technical standardization, and high-tech quality assurance.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk'],
    careers: {
      uk: ['Metrology Engineer', 'Sensor Systems Developer', 'QA & Certification Specialist', 'Instrumentation Engineer'],
      en: ['Metrology Engineer', 'Sensor Systems Developer', 'QA & Certification Specialist', 'Instrumentation Engineer'],
    },
    skills: {
      uk: ['Сенсорні системи та АЦП', 'Метрологічна сертифікація (ISO)', 'Обробка вимірювальних сигналів', 'Лабораторна автоматизація'],
      en: ['Sensor Systems & ADC', 'ISO Metrology & Calibration', 'Signal Conditioning', 'Lab Test Automation'],
    },
    subjects: {
      uk: ['Основи метрології', 'Інтелектуальні сенсори', 'Вимірювальні інформаційні системи', 'Стандартизація та сертифікація', 'Мікроконтролери у вимірюванні'],
      en: ['Metrology Fundamentals', 'Smart Sensors', 'Measuring Information Systems', 'Standardization & Certification', 'Embedded Instrumentation'],
    },
    contacts: {
      department: { uk: 'Кафедра інформаційно-вимірювальних технологій (ІВТ)', en: 'Department of Information & Measuring Technologies' },
      email: 'd_ivt@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },

  E6: {
    code: 'E6',
    legacyCode: '105',
    name: { uk: 'Прикладна фізика та наноматеріали', en: 'Applied Physics & Nanomaterials' },
    faculty: { uk: 'ННІ лазерної та біомедичної інженерії', en: 'ERI of Laser and Biomedical Engineering' },
    facultyCode: 'ННІ ЛБІ',
    facultySlug: 'nnilbi',
    departmentSlug: 'foet',
    track: 'biomed-physics',
    degrees: ['bachelor', 'master', 'phd'],
    description: {
      uk: 'Лазерні та оптичні технології, фотоніка, фізика напівпровідників і наноматеріалів для сучасної електроніки, зв\'язку й медицини.',
      en: 'Laser and optical engineering, photonics, semiconductor physics, and functional nanomaterials for electronics, telecom, and medicine.',
    },
    duration: { bachelor: '3 роки 10 місяців', master: '1 рік 4 місяці', phd: '4 роки' },
    credits: { bachelor: 240, master: 90 },
    languages: ['uk'],
    careers: {
      uk: ['Optics & Laser Engineer', 'Nanomaterials Researcher', 'Photonics Specialist', 'Semiconductor R&D Engineer'],
      en: ['Optics & Laser Engineer', 'Nanomaterials Researcher', 'Photonics Specialist', 'Semiconductor R&D Engineer'],
    },
    skills: {
      uk: ['Лазерна техніка та оптоелектроніка', 'Фізика наноматеріалів', 'Оптичне моделювання', 'Експериментальна спектроскопія'],
      en: ['Laser Engineering & Optoelectronics', 'Nanomaterials Physics', 'Optical Simulation', 'Experimental Spectroscopy'],
    },
    subjects: {
      uk: ['Квантова та оптоелектроніка', 'Фізика наноматеріалів', 'Лазерні технології', 'Фотонні системи', 'Комп\'ютерне моделювання фізичних процесів'],
      en: ['Quantum & Optoelectronics', 'Nanomaterials Physics', 'Laser Technologies', 'Photonic Systems', 'Computational Physics'],
    },
    contacts: {
      department: { uk: 'Кафедра фізичних основ електронної техніки (ФОЕТ)', en: 'Department of Physical Foundations of Electronic Engineering' },
      email: 'd_fote@nure.ua',
      phone: '+380 57 702 10 13',
    },
  },
};

export function getSpecialty(code: string): SpecialtyDetail | undefined {
  return specialties[code];
}

export function getAllSpecialtyCodes(): string[] {
  return Object.keys(specialties);
}

export function getRelatedSpecialties(code: string, limit = 3): SpecialtyDetail[] {
  const current = specialties[code];
  const others = Object.values(specialties).filter(s => s.code !== code);
  if (!current) return others.slice(0, limit);

  const sameTrack = others.filter(s => s.track === current.track);
  const sameFaculty = others.filter(s => s.facultySlug === current.facultySlug && s.track !== current.track);
  const rest = others.filter(s => s.track !== current.track && s.facultySlug !== current.facultySlug);

  return [...sameTrack, ...sameFaculty, ...rest].slice(0, limit);
}
