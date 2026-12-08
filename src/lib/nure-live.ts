import https from 'node:https';
import tls from 'node:tls';
import sectigoR36Pem from './certs/sectigo-r36.pem?raw';
import type { NewsItem } from './api';

const WP_FEED_URL =
  (import.meta.env.WP_API_URL || 'https://nure.ua/wp-json/wp/v2').replace(/\/$/, '') +
  '/posts?per_page=28&_embed';

const CIST_GROUPS_URL =
  (import.meta.env.CIST_API_URL || 'https://cist.nure.ua/ias/app/tt').replace(/\/$/, '') +
  '/P_API_GROUP_JSON';

const VERIFIED_CA = [...tls.rootCertificates, sectigoR36Pem];

export function getBuildSyncDate(lang: 'uk' | 'en' = 'uk'): string {
  const now = new Date();
  if (lang === 'en') {
    return now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
  return now.toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export interface LiveNewsResult {
  items: NewsItem[];
  isLive: boolean;
}

export interface LiveCistGroup {
  id: number;
  name: string;
  faculty: string;
}

export interface LiveCistDirectory {
  groups: LiveCistGroup[];
  faculties: string[];
  isLive: boolean;
}

const PRESERVED_ACRONYMS = new Set([
  'ХНУРЕ', 'NURE', 'QS', 'THE', 'IT', 'ІТ', 'AI', 'ШІ', 'STEM', 'IEEE', 'NATO',
  'НМТ', 'ЄДЕБО', 'ЕДЕБО', 'EDBO', 'PHD', 'CIST', 'МОН', 'ЗВО', 'БПЛА', 'КН',
  'КІІТ', 'АКІТС', 'ІТМ', 'КБ', 'ІРТМ', 'ННІ', 'ЛБІ', 'МСТ', 'MST', 'EU',
  'USA', 'UK', 'UA', 'UNESCO', 'CISCO', 'EPAM', 'NVIDIA', 'DLNURE', 'UI/UX',
  'UI', 'UX', 'ITSSI', 'SCOPUS', 'WOS', 'DOU', 'ISO', 'AR', 'VR', '3D', '5G',
  'PLC', 'SDR', 'SCADA', 'IOT', 'LMS', 'PDF', 'CERN', 'DAAD', 'USAID', 'ERASMUS',
  'ICPC', 'OSCE', 'ООН', 'РНБО', 'НАТО', 'США', 'ЄС', 'ТОП', 'TOP',
]);

const NAMED_ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#039;': "'",
  '&#39;': "'",
  '&apos;': "'",
  '&laquo;': '«',
  '&raquo;': '»',
  '&ldquo;': '«',
  '&rdquo;': '»',
  '&lsquo;': "'",
  '&rsquo;': "'",
  '&ndash;': '–',
  '&mdash;': '–',
  '&hellip;': '...',
};

export function httpsGetBuffer(url: string, timeoutMs = 20000, redirectsLeft = 3): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        ca: VERIFIED_CA,
        headers: {
          Connection: 'close',
          Accept: 'application/json, */*;q=0.8',
          'User-Agent': 'nure-site-astro/1.0',
        },
      },
      res => {
        const status = res.statusCode || 0;
        const location = res.headers.location;
        if ([301, 302, 303, 307, 308].includes(status) && location && redirectsLeft > 0) {
          res.resume();
          const nextUrl = new URL(location, url).toString();
          httpsGetBuffer(nextUrl, timeoutMs, redirectsLeft - 1).then(resolve, reject);
          return;
        }
        if (status < 200 || status >= 300) {
          res.resume();
          reject(new Error(`HTTP ${status} from ${url}`));
          return;
        }
        const chunks: Buffer[] = [];
        res.on('data', chunk => chunks.push(chunk));
        res.on('end', () => resolve(Buffer.concat(chunks)));
      }
    );

    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error(`Timeout after ${timeoutMs}ms fetching ${url}`));
    });
    req.on('error', reject);
  });
}

export function decodeEntities(input: string): string {
  if (!input) return '';
  let out = input.replace(
    /&(nbsp|amp|lt|gt|quot|#039|#39|apos|laquo|raquo|ldquo|rdquo|lsquo|rsquo|ndash|mdash|hellip);/gi,
    m => NAMED_ENTITIES[m.toLowerCase()] ?? m
  );
  out = out.replace(/&#(\d+);/g, (_, num) => {
    const code = Number(num);
    if (!Number.isFinite(code) || code <= 0) return '';
    return code === 8212 ? '–' : code === 160 ? ' ' : String.fromCodePoint(code);
  });
  out = out.replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
    const code = parseInt(hex, 16);
    if (!Number.isFinite(code) || code <= 0) return '';
    return code === 8212 ? '–' : code === 160 ? ' ' : String.fromCodePoint(code);
  });
  return out;
}

export function stripEmDashes(input: string): string {
  return input
    .replace(/\s*\u2014\s*/g, ' – ')
    .replace(/\u2014/g, '–')
    .replace(/\u00A0/g, ' ');
}

function normalizeCapsWord(word: string, isFirstWord: boolean): string {
  const cleanUpper = word.replace(/^[«"'(\[]+|[»"').,:;!?\]–-]+$/g, '').toUpperCase();
  if (cleanUpper === 'PHD') return word.replace(/phd/i, 'PhD');
  if (cleanUpper && PRESERVED_ACRONYMS.has(cleanUpper)) return word;

  const letters = word.replace(/[^A-Za-zА-Яа-яІіЇїЄєҐґ]/g, '');
  if (letters.length < 3) return word;

  const isAllUpper = letters === letters.toUpperCase() && letters !== letters.toLowerCase();
  if (!isAllUpper) return word;

  const lower = word.toLowerCase();
  if (!isFirstWord) return lower;
  return lower.replace(/[a-zа-яіїєґ]/i, ch => ch.toUpperCase());
}

export function cleanPlainText(rawHtml: string, normalizeCaps = false): string {
  const withoutTags = rawHtml.replace(/<[^>]*>/g, ' ');
  let text = stripEmDashes(decodeEntities(withoutTags))
    .replace(/\[…\]|\[\.\.\.\]/g, '...')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?)»])/g, '$1')
    .replace(/([(«])\s+/g, '$1')
    .trim();

  if (normalizeCaps && text) {
    const words = text.split(' ');
    text = words.map((w, idx) => normalizeCapsWord(w, idx === 0)).join(' ');
    text = text.replace(/^([^A-Za-zА-Яа-яІіЇїЄєҐґ]*)([a-zа-яіїєґ])/, (_, pre, ch) => `${pre}${ch.toUpperCase()}`);
  }
  return text;
}

export function sanitizeWpHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  let html = stripEmDashes(rawHtml);

  html = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
    .replace(/<object\b[^>]*>[\s\S]*?<\/object>/gi, '')
    .replace(/<embed\b[^>]*\/?>/gi, '')
    .replace(/<form\b[^>]*>[\s\S]*?<\/form>/gi, '');

  // Decode dash/quote entities inside prose while leaving structural angle brackets untouched
  html = html
    .replace(/&nbsp;|\u00A0/gi, ' ')
    .replace(/&#8212;|&mdash;/gi, '–')
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&laquo;/gi, '«')
    .replace(/&raquo;/gi, '»')
    .replace(/&#0?39;|&rsquo;/gi, "'")
    .replace(/&hellip;/gi, '...');

  // Unwrap wrapper divs/spans/fonts/figures while keeping semantic content
  html = html.replace(/<\/?(?:div|span|font|figure)\b[^>]*>/gi, '');
  html = html.replace(/<(\/?)figcaption\b[^>]*>/gi, '<$1em>');

  // Strip noisy WP attributes from remaining tags
  html = html.replace(
    /\s+(?:style|class|id|width|height|align|border|cellpadding|cellspacing|srcset|sizes|decoding|fetchpriority|data-[a-z0-9-]+)=("[^"]*"|'[^']*'|[^\s>]+)/gi,
    ''
  );

  // Enforce https for nure.ua media/links & safe external link attributes
  html = html.replace(/http:\/\/((?:[a-z0-9-]+\.)?nure\.ua)/gi, 'https://$1');
  html = html.replace(/<img\b(?![^>]*\bloading=)/gi, '<img loading="lazy"');
  html = html.replace(/<a\s+([^>]*href=["']https?:\/\/[^"']+["'][^>]*)>/gi, (_, attrs) => {
    const cleaned = attrs.replace(/\s+(?:target|rel)=("[^"]*"|'[^']*')/gi, '').trim();
    return `<a ${cleaned} target="_blank" rel="noopener">`;
  });

  // Drop empty paragraphs
  html = html.replace(/<p\b[^>]*>(?:\s|<br\s*\/?>)*<\/p>/gi, '');
  html = stripEmDashes(html).trim();
  return html;
}

function normalizeSlug(rawSlug: string, id: number): string {
  const clean = (rawSlug || '').toLowerCase().trim();
  if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(clean) && clean.length >= 3 && clean.length <= 160) {
    return clean;
  }
  return `nure-${id}`;
}

function mapCategoryTag(categories: Array<{ slug?: string; name?: string }>, title: string): NewsItem['tag'] {
  const corpus = (
    categories.map(c => `${c.slug || ''} ${c.name || ''}`).join(' ') +
    ' ' +
    title
  ).toLowerCase();

  if (/(рейтинг|ranking|\bqs\b|\bthe\b|scopus|webometrics|uniRank)/i.test(corpus)) return 'rankings';
  if (/(наук|science|research|horizon|горизонт|дисерт|lab|лабор|конференц|conference|grant|грант)/i.test(corpus)) return 'science';
  if (/(поді|event|seminar|семінар|форум|forum|день відкритих|open day|olymp|олімп|hackathon|конкурс|awards?|нагород)/i.test(corpus)) return 'events';
  return 'university';
}

function cyrillicRatio(text: string): number {
  const letters = text.match(/[A-Za-zА-Яа-яІіЇїЄєҐґ]/g) || [];
  if (letters.length === 0) return 0;
  const cyr = text.match(/[А-Яа-яІіЇїЄєҐґ]/g) || [];
  return cyr.length / letters.length;
}

interface RawWPPost {
  id: number;
  slug: string;
  link?: string;
  date: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url?: string }>;
    'wp:term'?: Array<Array<{ slug?: string; name?: string }>>;
  };
}

interface ParsedNewsBuckets {
  uk: NewsItem[];
  en: NewsItem[];
}

const CATEGORY_FALLBACK_IMAGE: Record<NewsItem['tag'], string> = {
  rankings: '/images/news/qs-ranking.webp',
  science: '/images/campus/lab.webp',
  events: '/images/campus/students.webp',
  university: '/images/hero.webp',
};

function probeRemoteImageOk(url: string, timeoutMs = 2500): Promise<boolean> {
  return new Promise(resolve => {
    try {
      const req = https.get(
        url,
        {
          ca: VERIFIED_CA,
          headers: {
            Connection: 'close',
            Range: 'bytes=0-64',
            'User-Agent': 'nure-site-astro/1.0',
          },
        },
        res => {
          const ok = (res.statusCode || 0) >= 200 && (res.statusCode || 0) < 400;
          res.resume();
          resolve(ok);
        }
      );
      req.setTimeout(timeoutMs, () => {
        req.destroy();
        resolve(false);
      });
      req.on('error', () => resolve(false));
    } catch {
      resolve(false);
    }
  });
}

let wpFeedPromise: Promise<ParsedNewsBuckets | null> | null = null;

async function loadWpFeedOnce(): Promise<ParsedNewsBuckets | null> {
  try {
    const buf = await httpsGetBuffer(WP_FEED_URL, 22000);
    const rawPosts = JSON.parse(buf.toString('utf8')) as RawWPPost[];
    if (!Array.isArray(rawPosts) || rawPosts.length === 0) return null;

    // Validate distinct remote featuredmedia URLs so 404 WP uploads never leak into static cards
    const rawUrls = new Set<string>();
    for (const p of rawPosts) {
      const u = p?._embedded?.['wp:featuredmedia']?.[0]?.source_url;
      if (typeof u === 'string' && u.startsWith('http')) {
        rawUrls.add(u.replace(/^http:\/\//i, 'https://'));
      }
    }
    const urlValidity = new Map<string, boolean>();
    await Promise.all(
      Array.from(rawUrls).map(async u => {
        urlValidity.set(u, await probeRemoteImageOk(u));
      })
    );

    const uk: NewsItem[] = [];
    const en: NewsItem[] = [];
    const seenSlugsUk = new Set<string>();
    const seenSlugsEn = new Set<string>();

    for (const post of rawPosts) {
      if (!post || typeof post.id !== 'number') continue;
      const isEnUrl = typeof post.link === 'string' && post.link.includes('/en/');
      const title = cleanPlainText(post.title?.rendered || '', true);
      if (!title) continue;

      const excerptRaw = cleanPlainText(post.excerpt?.rendered || '', false);
      const excerpt = excerptRaw.length > 220 ? excerptRaw.slice(0, 217).trimEnd() + '...' : excerptRaw;
      const content = sanitizeWpHtml(post.content?.rendered || '');
      const terms = post._embedded?.['wp:term']?.[0] || [];
      const tag = mapCategoryTag(terms, title);

      const rawImg = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
      const candidateImg = rawImg ? rawImg.replace(/^http:\/\//i, 'https://') : undefined;
      const image = candidateImg && urlValidity.get(candidateImg) ? candidateImg : CATEGORY_FALLBACK_IMAGE[tag];
      const date = (post.date || '').split('T')[0] || '2026-12-01';
      let slug = normalizeSlug(post.slug, post.id);

      const itemBase: NewsItem = {
        id: post.id,
        slug,
        title,
        excerpt: excerpt || title,
        content: content || `<p>${excerpt || title}</p>`,
        date,
        tag,
        image,
        sourceUrl: post.link,
      };

      if (isEnUrl) {
        if (cyrillicRatio(title) >= 0.15) continue;
        if (seenSlugsEn.has(slug)) slug = `${slug}-${post.id}`;
        seenSlugsEn.add(slug);
        en.push({ ...itemBase, slug });
      } else {
        if (seenSlugsUk.has(slug)) slug = `${slug}-${post.id}`;
        seenSlugsUk.add(slug);
        uk.push({ ...itemBase, slug });
      }
    }

    if (uk[0]) uk[0].featured = true;
    if (en[0]) en[0].featured = true;

    return {
      uk: uk.slice(0, 12),
      en: en.slice(0, 12),
    };
  } catch (err) {
    console.warn('[nure-live] WordPress API unavailable, falling back to local mock dataset:', (err as Error).message);
    return null;
  }
}

export async function fetchLiveWpNews(lang: 'uk' | 'en'): Promise<LiveNewsResult> {
  if (!wpFeedPromise) {
    wpFeedPromise = loadWpFeedOnce();
  }
  const buckets = await wpFeedPromise;
  if (!buckets) return { items: [], isLive: false };

  const items = buckets[lang];
  if (!items || items.length < 3) {
    return { items: [], isLive: false };
  }
  return { items, isLive: true };
}

let cistGroupsPromise: Promise<LiveCistDirectory | null> | null = null;

function cleanFacultyLabel(raw: string): string {
  const s = stripEmDashes(raw || '').replace(/\s+/g, ' ').trim();
  return s || 'Інше';
}

async function loadCistGroupsOnce(): Promise<LiveCistDirectory | null> {
  try {
    const buf = await httpsGetBuffer(CIST_GROUPS_URL, 7000);
    const decoded = new TextDecoder('windows-1251').decode(buf);
    const data = JSON.parse(decoded);
    const rawFaculties = data?.university?.faculties;
    if (!Array.isArray(rawFaculties)) return null;

    const byId = new Map<number, LiveCistGroup>();
    const facultyCounts = new Map<string, number>();

    const collectGroup = (g: any, facLabel: string) => {
      if (!g || typeof g.id !== 'number' || typeof g.name !== 'string') return;
      const cleanName = stripEmDashes(g.name).trim();
      if (!cleanName || byId.has(g.id)) return;
      byId.set(g.id, { id: g.id, name: cleanName, faculty: facLabel });
      facultyCounts.set(facLabel, (facultyCounts.get(facLabel) || 0) + 1);
    };

    for (const faculty of rawFaculties) {
      const facLabel = cleanFacultyLabel(faculty?.short_name || faculty?.full_name || '');
      for (const dir of faculty?.directions || []) {
        for (const g of dir?.groups || []) collectGroup(g, facLabel);
        for (const spec of dir?.specialities || []) {
          for (const g of spec?.groups || []) collectGroup(g, facLabel);
        }
      }
    }

    const groups = Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name, 'uk'));
    if (groups.length < 20) return null;

    const faculties = Array.from(facultyCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);

    return { groups, faculties, isLive: true };
  } catch (err) {
    console.warn('[nure-live] CIST P_API_GROUP_JSON unavailable, using local fallback:', (err as Error).message);
    return null;
  }
}

export async function fetchLiveCistGroups(): Promise<LiveCistDirectory | null> {
  if (!cistGroupsPromise) {
    cistGroupsPromise = loadCistGroupsOnce();
  }
  return cistGroupsPromise;
}
