import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nure-site.vercel.app',
  // output: 'hybrid',
  redirects: {
    '/services': '/ecosystem',
    '/en/services': '/en/ecosystem',
    '/faculties/ki': '/faculties/kiit',
    '/faculties/am': '/faculties/akits',
    '/faculties/ikm': '/faculties/kb',
    '/faculties/eb': '/faculties/nnilbi',
    '/en/faculties/ki': '/en/faculties/kiit',
    '/en/faculties/am': '/en/faculties/akits',
    '/en/faculties/ikm': '/en/faculties/kb',
    '/en/faculties/eb': '/en/faculties/nnilbi',
    '/applicants/specialties/121': '/applicants/specialties/F2',
    '/applicants/specialties/122': '/applicants/specialties/F3',
    '/applicants/specialties/123': '/applicants/specialties/F7',
    '/applicants/specialties/124': '/applicants/specialties/F4',
    '/applicants/specialties/125': '/applicants/specialties/F5',
    '/applicants/specialties/126': '/applicants/specialties/F6',
    '/applicants/specialties/151': '/applicants/specialties/G7',
    '/applicants/specialties/141': '/applicants/specialties/G7',
    '/applicants/specialties/163': '/applicants/specialties/G22',
    '/applicants/specialties/171': '/applicants/specialties/G5',
    '/applicants/specialties/172': '/applicants/specialties/G5',
    '/applicants/specialties/186': '/applicants/specialties/G20',
    '/applicants/specialties/113': '/applicants/specialties/F1',
    '/applicants/specialties/051': '/applicants/specialties/C1',
    '/applicants/specialties/105': '/applicants/specialties/E6',
    '/applicants/specialties/152': '/applicants/specialties/G6',
  },
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
