export interface Department {
  slug: string;
  code: string;
  name: { uk: string; en: string };
  description: { uk: string; en: string };
  head?: string;
  email?: string;
  phone?: string;
  legacySubdomain?: string;
  legacyNote?: { uk: string; en: string };
  specialties: string[];
  labs?: { uk: string[]; en: string[] };
}

export interface Faculty {
  slug: string;
  code: string;
  unitType: 'faculty' | 'institute';
  legacyCodes?: string[];
  legacyNote?: { uk: string; en: string };
  name: { uk: string; en: string };
  fullName: { uk: string; en: string };
  leaderRole: { uk: string; en: string };
  dean: string;
  email: string;
  phone: string;
  building: string;
  room: string;
  description: { uk: string; en: string };
  specialties: string[];
  departments: Department[];
}

export const faculties: Record<string, Faculty> = {
  kn: {
    slug: 'kn',
    code: 'КН',
    unitType: 'faculty',
    name: { uk: "Комп'ютерних наук", en: 'Computer Science' },
    fullName: { uk: "Факультет комп'ютерних наук", en: 'Faculty of Computer Science' },
    leaderRole: { uk: 'Декан', en: 'Dean' },
    dean: 'Золотухін О.В.',
    email: 'f_cs@nure.ua',
    phone: '+380 57 702 10 13',
    building: 'А',
    room: '261–263',
    description: {
      uk: "Найбільший IT-факультет ХНУРЕ. Готує фахівців із програмної інженерії, комп'ютерних наук, штучного інтелекту та інформаційних систем у співпраці з EPAM, GlobalLogic, SoftServe, Sigma Software та NIX.",
      en: "NURE's largest IT faculty, training specialists in software engineering, computer science, artificial intelligence, and information systems in partnership with leading global tech companies.",
    },
    specialties: ['F2', 'F3', 'F6'],
    departments: [
      {
        slug: 'pi',
        code: 'ПІ',
        name: { uk: 'Кафедра програмної інженерії', en: 'Department of Software Engineering' },
        description: {
          uk: 'Підготовка інженерів програмного забезпечення за повним циклом розробки: архітектура, тестування, DevOps та командна робота.',
          en: 'Training software engineers across the full SDLC: system architecture, QA, DevOps, and agile team delivery.',
        },
        head: 'Смеляков К.С.',
        email: 'd_se@nure.ua',
        phone: '+380 57 702 13 54',
        legacySubdomain: 'software.nure.ua',
        specialties: ['F2'],
        labs: {
          uk: ['Лабораторія хмарних технологій та DevOps', 'Центр розробки програмних систем'],
          en: ['Cloud & DevOps Lab', 'Software Systems Engineering Center'],
        },
      },
      {
        slug: 'ai',
        code: 'ШІ',
        name: { uk: 'Кафедра штучного інтелекту', en: 'Department of Artificial Intelligence' },
        description: {
          uk: 'Дослідження та підготовка фахівців з машинного навчання, комп\'ютерного зору, обробки природної мови та інтелектуальних систем.',
          en: 'Research and training in machine learning, computer vision, NLP, and intelligent decision systems.',
        },
        head: 'Чала Л.Е.',
        email: 'd_ai@nure.ua',
        legacySubdomain: 'ai.nure.ua',
        specialties: ['F3'],
        labs: {
          uk: ['Лабораторія інтелектуального аналізу даних', 'Дослідницька група комп\'ютерного зору'],
          en: ['Intelligent Data Analysis Lab', 'Computer Vision Research Group'],
        },
      },
      {
        slug: 'ius',
        code: 'ІУС',
        name: { uk: 'Кафедра інформаційних управляючих систем', en: 'Department of Information Control Systems' },
        description: {
          uk: 'Розробка корпоративних інформаційних систем, сховищ даних, ERP/CRM рішень та високонавантажених вебсервісів.',
          en: 'Designing enterprise information systems, data warehouses, ERP/CRM solutions, and distributed web services.',
        },
        head: 'Петров К.Е.',
        email: 'd_ius@nure.ua',
        legacySubdomain: 'ius.nure.ua',
        specialties: ['F6', 'F3'],
        labs: {
          uk: ['Лабораторія корпоративних інформаційних систем'],
          en: ['Enterprise Information Systems Lab'],
        },
      },
      {
        slug: 'kmit',
        code: 'КМІТ',
        name: { uk: "Кафедра комп'ютерного моделювання та інтелектуальних технологій", en: 'Department of Computer Modeling & Intelligent Technologies' },
        description: {
          uk: 'Комп\'ютерне моделювання складних систем, візуалізація, 3D-графіка та інтелектуальні обчислення.',
          en: 'Computational modeling of complex systems, visualization, 3D graphics, and intelligent computing.',
        },
        email: 'd_kmit@nure.ua',
        legacySubdomain: 'kmit.nure.ua',
        specialties: ['F3'],
      },
    ],
  },

  kiit: {
    slug: 'kiit',
    code: 'КІІТ',
    unitType: 'faculty',
    legacyCodes: ['КІУ', 'КІ'],
    legacyNote: { uk: 'раніше КІУ', en: 'formerly CE (КІУ)' },
    name: { uk: "Комп'ютерної інженерії та ІТ", en: 'Computer Engineering & IT' },
    fullName: { uk: "Факультет комп'ютерної інженерії та інформаційних технологій", en: 'Faculty of Computer Engineering and Information Technologies' },
    leaderRole: { uk: 'Декан', en: 'Dean' },
    dean: 'Ляшенко О.С.',
    email: 'f_kiit@nure.ua',
    phone: '+380 57 702 10 13',
    building: 'А',
    room: '378, 380',
    description: {
      uk: "Факультет готує фахівців на перетині апаратного та програмного забезпечення: комп'ютерні системи, вбудоване ПЗ, FPGA, системне програмування та інформаційні технології.",
      en: 'Trains engineers at the intersection of hardware and software: computer architecture, embedded systems, FPGA design, and information technologies.',
    },
    specialties: ['F7', 'F6'],
    departments: [
      {
        slug: 'eom',
        code: 'ЕОМ',
        name: { uk: 'Кафедра електронних обчислювальних машин', en: 'Department of Electronic Computers' },
        description: {
          uk: 'Архітектура обчислювальних систем, високопродуктивні кластери, комп\'ютерні мережі та апаратно-програмні комплекси.',
          en: 'Computer systems architecture, high-performance clusters, computer networks, and hardware-software platforms.',
        },
        head: 'Коваленко А.А.',
        email: 'd_ec@nure.ua',
        legacySubdomain: 'dec.nure.ua',
        specialties: ['F7'],
        labs: {
          uk: ['Центр високопродуктивних обчислень (HPC)', 'Лабораторія мережевих академій Cisco'],
          en: ['High-Performance Computing Center', 'Cisco Networking Academy Lab'],
        },
      },
      {
        slug: 'apot',
        code: 'АПОТ',
        name: { uk: 'Кафедра автоматизації проєктування обчислювальної техніки', en: 'Department of Computer-Aided Design' },
        description: {
          uk: 'Проєктування цифрових систем на кристалі, SoC, FPGA, вбудовані системи та методи тестування апаратури.',
          en: 'Digital SoC and FPGA design, embedded hardware systems, and hardware verification.',
        },
        head: 'Чумаченко С.В.',
        email: 'd_ad@nure.ua',
        legacySubdomain: 'ad.nure.ua',
        specialties: ['F7'],
      },
      {
        slug: 'ist',
        code: 'ІСТ',
        name: { uk: 'Кафедра інформаційних технологій і систем', en: 'Department of Information Technologies & Systems' },
        description: {
          uk: 'Інформаційні системи, вебплатформи, мережева інфраструктура та адміністрування хмарних середовищ.',
          en: 'Information systems, web platforms, network infrastructure, and cloud systems administration.',
        },
        email: 'd_ist@nure.ua',
        legacySubdomain: 'ist.nure.ua',
        specialties: ['F6', 'F7'],
      },
    ],
  },

  akits: {
    slug: 'akits',
    code: 'АКІТС',
    unitType: 'faculty',
    legacyCodes: ['АКТ', 'АМ'],
    legacyNote: { uk: 'раніше АКТ · приєднано кафедру МСТ', en: 'formerly ACT · includes MST dept.' },
    name: { uk: 'Автоматизації, КІТ та систем', en: 'Automation, CIT & Systems' },
    fullName: { uk: "Факультет автоматизації, комп'ютерно-інтегрованих технологій та систем", en: 'Faculty of Automation, Computer-Integrated Technologies and Systems' },
    leaderRole: { uk: 'Декан', en: 'Dean' },
    dean: 'Филипенко О.І.',
    email: 'f_act@nure.ua',
    phone: '+380 57 702 10 13',
    building: 'І',
    room: '303',
    description: {
      uk: "Факультет об'єднує промислову автоматизацію, робототехніку, IoT, проєктування електронних апаратів та медіасистеми з видавничо-поліграфічними технологіями.",
      en: 'Brings together industrial automation, robotics, IoT, electronic hardware manufacturing, and media systems with publishing and printing technologies.',
    },
    specialties: ['G7', 'G20'],
    departments: [
      {
        slug: 'mst',
        code: 'МСТ',
        name: { uk: 'Кафедра медіасистем та технологій', en: 'Department of Media Systems & Technologies' },
        description: {
          uk: 'Цифрові медіасистеми, графічний та UI/UX дизайн, типографіка, колориметрія, додрукарська підготовка та мультимедійне виробництво.',
          en: 'Digital media systems, graphic and UI/UX design, typography, colorimetry, prepress engineering, and multimedia production.',
        },
        head: 'Дейнеко Ж.В.',
        email: 'd_mst@nure.ua',
        legacySubdomain: 'mst.nure.ua',
        legacyNote: { uk: 'раніше на факультеті КН', en: 'formerly at CS faculty' },
        specialties: ['G20'],
        labs: {
          uk: ['Лабораторія мультимедійних систем та верстки', 'Лабораторія управління кольором (ICC) і додрукарських процесів'],
          en: ['Multimedia Systems & Layout Lab', 'Color Management (ICC) & Prepress Lab'],
        },
      },
      {
        slug: 'kitarbi',
        code: 'КІТАРБІ',
        name: { uk: "Кафедра комп'ютерно-інтегрованих технологій, автоматизації, робототехніки та безпекової інженерії", en: 'Department of CIT, Automation, Robotics & Safety Engineering' },
        description: {
          uk: 'Робототехнічні комплекси, PLC/SCADA-системи, інтелектуальне виробництво, мехатроніка та інженерна безпека.',
          en: 'Robotic systems, PLC/SCADA automation, smart manufacturing, mechatronics, and safety engineering.',
        },
        head: 'Невлюдов І.Ш.',
        email: 'd_kitar@nure.ua',
        legacySubdomain: 'kitar.nure.ua',
        legacyNote: { uk: 'утворено у лютому 2026', en: 'formed in February 2026' },
        specialties: ['G7'],
        labs: {
          uk: ['Лабораторія IoT, мехатроніки та вбудованих контролерів'],
          en: ['IoT, Mechatronics & Embedded Controllers Lab'],
        },
      },
      {
        slug: 'peea',
        code: 'ПЕЕА',
        name: { uk: 'Кафедра проєктування та експлуатації електронних апаратів', en: 'Department of Design & Operation of Electronic Devices' },
        description: {
          uk: 'Конструювання радіоелектронної апаратури, PCB-проєктування, САПР електроніки та надійність апаратних комплексів.',
          en: 'Electronic device engineering, PCB layout, EDA tools, and hardware reliability.',
        },
        email: 'd_peea@nure.ua',
        legacySubdomain: 'peea.nure.ua',
        specialties: ['G7', 'G5'],
      },
      {
        slug: 'phys',
        code: 'Фізика',
        name: { uk: 'Кафедра фізики', en: 'Department of Physics' },
        description: {
          uk: 'Фундаментальна фізична підготовка інженерів, дослідження матеріалів, оптоелектроніки та хвильових процесів.',
          en: 'Fundamental engineering physics, materials research, optoelectronics, and wave phenomena.',
        },
        email: 'd_phys@nure.ua',
        legacySubdomain: 'phys.nure.ua',
        specialties: ['E6'],
      },
    ],
  },

  itm: {
    slug: 'itm',
    code: 'ІТМ',
    unitType: 'faculty',
    name: { uk: 'Інформаційно-аналітичних технологій та менеджменту', en: 'Information & Analytical Technologies & Management' },
    fullName: { uk: 'Факультет інформаційно-аналітичних технологій та менеджменту', en: 'Faculty of Information and Analytical Technologies and Management' },
    leaderRole: { uk: 'Декан', en: 'Dean' },
    dean: 'Руденко Д.О.',
    email: 'f_amm@nure.ua',
    phone: '+380 57 702 13 35',
    building: 'А',
    room: '373',
    description: {
      uk: 'Сильний математичний та аналітичний фундамент університету: прикладна математика, системний аналіз, наука про дані (Data Science), економічна кібернетика та бізнес-аналітика.',
      en: "The university's mathematical and analytical core: applied mathematics, systems analysis, data science, economic cybernetics, and business analytics.",
    },
    specialties: ['F1', 'F4', 'C1'],
    departments: [
      {
        slug: 'inf',
        code: 'ІНФ',
        name: { uk: 'Кафедра інформатики', en: 'Department of Informatics' },
        description: {
          uk: 'Алгоритміка, інтелектуальна обробка даних, математичні методи в IT та програмування складних обчислювальних задач.',
          en: 'Algorithms, intelligent data processing, mathematical methods in IT, and scientific computing.',
        },
        email: 'd_inf@nure.ua',
        legacySubdomain: 'inf.nure.ua',
        specialties: ['F3', 'F1'],
      },
      {
        slug: 'pm',
        code: 'ПМ',
        name: { uk: 'Кафедра прикладної математики', en: 'Department of Applied Mathematics' },
        description: {
          uk: 'Математичне моделювання, стохастичні процеси, оптимізація, Data Science та фінансово-математичні моделі.',
          en: 'Mathematical modeling, stochastic processes, optimization, Data Science, and quantitative modeling.',
        },
        email: 'd_am@nure.ua',
        legacySubdomain: 'am.nure.ua',
        specialties: ['F1', 'F4'],
      },
      {
        slug: 'ek',
        code: 'ЕК',
        name: { uk: 'Кафедра економічної кібернетики та управління економічною безпекою', en: 'Department of Economic Cybernetics & Economic Security' },
        description: {
          uk: 'Цифрова економіка, бізнес-аналіз, економіко-математичні моделі прийняття рішень та фінансова аналітика.',
          en: 'Digital economy, business analysis, decision-making models, and financial analytics.',
        },
        email: 'd_ek@nure.ua',
        legacySubdomain: 'ek.nure.ua',
        specialties: ['C1'],
      },
      {
        slug: 'sgn',
        code: 'СГН',
        name: { uk: 'Кафедра соціальних та гуманітарних наук', en: 'Department of Social Sciences & Humanities' },
        description: {
          uk: 'Філософія технологій, правове регулювання ІТ, інженерна етика та міжкультурна комунікація.',
          en: 'Philosophy of technology, IT law, engineering ethics, and intercultural communication.',
        },
        email: 'd_sgn@nure.ua',
        specialties: [],
      },
    ],
  },

  kb: {
    slug: 'kb',
    code: 'КБ',
    unitType: 'faculty',
    legacyCodes: ['ІКМ'],
    legacyNote: { uk: "оновлено у лютому 2026 · об'єднав ІКМ та захист інформації", en: 'updated Feb 2026 · unified ICT & Security' },
    name: { uk: 'Кібербезпеки', en: 'Cybersecurity' },
    fullName: { uk: 'Факультет кібербезпеки', en: 'Faculty of Cybersecurity' },
    leaderRole: { uk: 'Декан', en: 'Dean' },
    dean: 'Снігуров А.В.',
    email: 'f_tme@nure.ua',
    phone: '+380 57 702 10 13',
    building: 'А',
    room: '238–241',
    description: {
      uk: 'Профільний факультет захисту інформації, криптографії, мережевої безпеки, інфокомунікаційних систем та інформаційно-вимірювальних технологій.',
      en: 'Specialized faculty covering information security, cryptography, network defense, infocommunication engineering, and metrology.',
    },
    specialties: ['F5', 'G6'],
    departments: [
      {
        slug: 'bit',
        code: 'БІТ',
        name: { uk: 'Кафедра безпеки інформаційних технологій', en: 'Department of Information Technology Security' },
        description: {
          uk: 'Постквантова криптографія, пентест, аналіз вразливостей, безпека програмних комплексів та SOC-моніторинг.',
          en: 'Post-quantum cryptography, penetration testing, vulnerability assessment, and SOC operations.',
        },
        head: 'Сєвєрінов О.В.',
        email: 'd_bit@nure.ua',
        legacySubdomain: 'bit.nure.ua',
        specialties: ['F5'],
        labs: {
          uk: ['Центр кібербезпеки та тестування на проникнення'],
          en: ['Cybersecurity & Penetration Testing Center'],
        },
      },
      {
        slug: 'iki',
        code: 'ІКІ',
        name: { uk: 'Кафедра інфокомунікаційної інженерії ім. В.В. Поповського', en: 'V.V. Popovskyy Department of Infocommunication Engineering' },
        description: {
          uk: 'Захищені телекомунікаційні мережі, Software-Defined Networking, маршрутизація, 5G та кіберстійкість зв\'язку.',
          en: 'Secure telecommunications networks, SDN, routing, 5G infrastructure, and network resilience.',
        },
        head: 'Лемешко О.В.',
        email: 'd_ice@nure.ua',
        legacySubdomain: 'ice.nure.ua',
        specialties: ['F5', 'G5'],
      },
      {
        slug: 'imi',
        code: 'ІМІ',
        name: { uk: 'Кафедра інформаційно-мережної інженерії', en: 'Department of Information Network Engineering' },
        description: {
          uk: 'Проєктування та захист високошвидкісних оптичних, бездротових і корпоративних мереж передачі даних.',
          en: 'Engineering and securing high-speed optical, wireless, and enterprise data networks.',
        },
        email: 'd_imi@nure.ua',
        legacySubdomain: 'imi.nure.ua',
        specialties: ['F5', 'G5'],
      },
      {
        slug: 'ivt',
        code: 'ІВТ',
        name: { uk: 'Кафедра інформаційно-вимірювальних технологій', en: 'Department of Information & Measuring Technologies' },
        description: {
          uk: 'Інтелектуальні сенсорні системи, метрологія, сертифікація та точність апаратних вимірювань.',
          en: 'Intelligent sensor systems, metrology, technical certification, and precision instrumentation.',
        },
        email: 'd_ivt@nure.ua',
        legacySubdomain: 'ivt.nure.ua',
        specialties: ['G6'],
      },
    ],
  },

  irtm: {
    slug: 'irtm',
    code: 'ІРТМ',
    unitType: 'faculty',
    legacyCodes: ['ІРТЗІ'],
    legacyNote: { uk: 'з лютого 2026 · раніше ІРТЗІ', en: 'from Feb 2026 · formerly IRTZI' },
    name: { uk: 'Інформаційних радіотехнологій і медіаінженерії', en: 'Information Radio Technologies & Media Engineering' },
    fullName: { uk: 'Факультет інформаційних радіотехнологій і медіаінженерії', en: 'Faculty of Information Radio Technologies and Media Engineering' },
    leaderRole: { uk: 'Декан', en: 'Dean' },
    dean: 'Горєлов Д.Ю.',
    email: 'f_re@nure.ua',
    phone: '+380 57 702 10 13',
    building: 'А',
    room: '213–215',
    description: {
      uk: 'Історичне серце ХНУРЕ: радіоелектроніка, бездротові та супутникові технології, SDR, медіаінженерія, мікроелектроніка та технічний захист інформації.',
      en: "NURE's historical core: radio electronics, wireless and satellite communications, SDR, media engineering, microelectronics, and technical information protection.",
    },
    specialties: ['G5'],
    departments: [
      {
        slug: 'mires',
        code: 'МІРЕС',
        name: { uk: 'Кафедра медіаінженерії та інформаційних радіоелектронних систем', en: 'Department of Media Engineering & Information Radioelectronic Systems' },
        description: {
          uk: 'Цифрові медіасистеми, обробка аудіо- та відеопотоків, SDR, радіоінформаційні технології та телекомунікації.',
          en: 'Digital media systems, audio/video signal processing, SDR, and radio-information technologies.',
        },
        email: 'd_mires@nure.ua',
        legacySubdomain: 'mires.nure.ua',
        specialties: ['G5'],
        labs: {
          uk: ['Радіотехнічна лабораторія SDR та 5G'],
          en: ['SDR & 5G Radio Engineering Lab'],
        },
      },
      {
        slug: 'irtzi',
        code: 'ІРТЗІ',
        name: { uk: 'Кафедра інформаційних радіотехнологій і технічного захисту інформації', en: 'Department of Information Radio Technologies & Technical Security' },
        description: {
          uk: 'Радіолокація, антенні системи, бездротові канали передачі даних та технічний захист об\'єктів інформації.',
          en: 'Radar systems, antenna arrays, wireless links, and technical information protection.',
        },
        email: 'd_irtzi@nure.ua',
        legacySubdomain: 'irtzi.nure.ua',
        specialties: ['G5'],
      },
      {
        slug: 'meepp',
        code: 'МЕЕПП',
        name: { uk: 'Кафедра мікроелектроніки, електронних приладів та пристроїв', en: 'Department of Microelectronics & Electronic Devices' },
        description: {
          uk: 'Твердотільна та вакуумна електроніка, напівпровідникові сенсори, сонячна енергетика та інтегральні схеми.',
          en: 'Solid-state electronics, semiconductor sensors, solar cells, and integrated microcircuits.',
        },
        email: 'd_meepp@nure.ua',
        legacySubdomain: 'meepp.nure.ua',
        specialties: ['G5'],
      },
      {
        slug: 'fl',
        code: 'ІМ',
        name: { uk: 'Кафедра іноземних мов', en: 'Department of Foreign Languages' },
        description: {
          uk: 'Англійська та європейські мови для інженерів, підготовка до академічної мобільності Erasmus+ та міжнародних сертифікацій.',
          en: 'Technical English and European languages, preparing students for Erasmus+ mobility and international certifications.',
        },
        email: 'd_fl@nure.ua',
        specialties: [],
      },
    ],
  },

  nnilbi: {
    slug: 'nnilbi',
    code: 'ННІ ЛБІ',
    unitType: 'institute',
    legacyCodes: ['ЕЛБІ', 'ЕБ'],
    legacyNote: { uk: 'раніше факультет ЕЛБІ', en: 'formerly ELBI faculty' },
    name: { uk: 'Лазерної та біомедичної інженерії', en: 'Laser & Biomedical Engineering Institute' },
    fullName: { uk: 'Навчально-науковий інститут лазерної та біомедичної інженерії', en: 'Educational and Research Institute of Laser and Biomedical Engineering' },
    leaderRole: { uk: 'Директор інституту', en: 'Institute Director' },
    dean: 'Омаров М.А.',
    email: 'd_fote@nure.ua',
    phone: '+380 57 702 10 13',
    building: 'А',
    room: '220',
    description: {
      uk: 'Поєднує медицину, лазерну фізику та електроніку: розробка медичних діагностичних систем, обробка біосигналів, прикладна фізика та оптоелектроніка.',
      en: 'Bridges medicine, laser physics, and electronics: diagnostic medical devices, biosignal processing, applied physics, and optoelectronics.',
    },
    specialties: ['G22', 'E6'],
    departments: [
      {
        slug: 'bmi',
        code: 'БМІ',
        name: { uk: 'Кафедра біомедичної інженерії', en: 'Department of Biomedical Engineering' },
        description: {
          uk: 'Проєктування медичної техніки, обробка біосигналів (ЕКГ, ЕЕГ), медична візуалізація, 3D-моделювання та телемедицина.',
          en: 'Medical device engineering, biosignal processing (ECG, EEG), medical imaging, 3D modeling, and telemedicine.',
        },
        head: 'Аврунін О.Г.',
        email: 'd_bme@nure.ua',
        legacySubdomain: 'bme.nure.ua',
        specialties: ['G22'],
        labs: {
          uk: ['Лабораторія біомедичної електроніки та медичної візуалізації'],
          en: ['Biomedical Electronics & Medical Imaging Lab'],
        },
      },
      {
        slug: 'foet',
        code: 'ФОЕТ',
        name: { uk: 'Кафедра фізичних основ електронної техніки', en: 'Department of Physical Foundations of Electronic Engineering' },
        description: {
          uk: 'Лазерні технології, фотоніка, наноматеріали, прикладна фізика та квантова електроніка.',
          en: 'Laser technologies, photonics, nanomaterials, applied physics, and quantum electronics.',
        },
        email: 'd_fote@nure.ua',
        legacySubdomain: 'foet.nure.ua',
        specialties: ['E6'],
      },
      {
        slug: 'fvs',
        code: 'ФВС',
        name: { uk: 'Кафедра фізичного виховання та спорту', en: 'Department of Physical Education & Sports' },
        description: {
          uk: 'Спортивні секції, оздоровчі програми та підготовка університетських команд.',
          en: 'University sports clubs, wellness programs, and athletic teams.',
        },
        email: 'd_fvs@nure.ua',
        specialties: [],
      },
    ],
  },
};

export function getFaculty(code: string): Faculty | undefined {
  return faculties[code];
}

export function getAllFacultyCodes(): string[] {
  return Object.keys(faculties);
}

export function getAllDepartments(): { department: Department; faculty: Faculty }[] {
  const result: { department: Department; faculty: Faculty }[] = [];
  for (const faculty of Object.values(faculties)) {
    for (const department of faculty.departments) {
      result.push({ department, faculty });
    }
  }
  return result;
}

export function getDepartmentBySlug(slug: string): { department: Department; faculty: Faculty } | undefined {
  for (const faculty of Object.values(faculties)) {
    const department = faculty.departments.find(d => d.slug === slug);
    if (department) return { department, faculty };
  }
  return undefined;
}
