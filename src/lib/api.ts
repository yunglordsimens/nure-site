/**
 * WordPress REST API Client
 *
 * Toggle between mock and live data:
 *   .env: PUBLIC_USE_MOCK=true   -> local typed dataset (default)
 *   .env: PUBLIC_USE_MOCK=false  -> live WordPress API
 *   .env: WP_API_URL=https://nure.ua/wp-json/wp/v2
 */

import { articles } from './articles';
import { specialties, type TrackId } from './specialties';
import { fetchLiveWpNews } from './nure-live';

const WP_API_URL = import.meta.env.WP_API_URL || 'https://nure.ua/wp-json/wp/v2';
const USE_MOCK = import.meta.env.PUBLIC_USE_MOCK === 'true';

export interface NewsItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  tag: 'rankings' | 'science' | 'events' | 'university';
  image?: string;
  imageCaption?: string;
  featured?: boolean;
  related?: string[];
  sourceUrl?: string;
}

export interface Program {
  code: string;
  legacyCode: string;
  name: { uk: string; en: string };
  degrees: ('bachelor' | 'master' | 'phd')[];
  faculty: string;
  facultySlug: string;
  track: TrackId;
}

export interface Partner {
  name: string;
  url: string;
  logoUrl?: string;
  tier: 'global' | 'regional' | 'international';
}

export interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  featured_media: number;
  categories: number[];
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>;
    'wp:term'?: Array<Array<{ slug: string; name: string }>>;
  };
}

function mapWPTagToTag(categories: string[]): NewsItem['tag'] {
  if (categories.some(c => c.includes('рейтинг') || c.includes('ranking'))) return 'rankings';
  if (categories.some(c => c.includes('наук') || c.includes('science'))) return 'science';
  if (categories.some(c => c.includes('подія') || c.includes('event') || c.includes('поді'))) return 'events';
  return 'university';
}

function stripHTML(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\n+/g, ' ').trim();
}

function mapWPPost(post: WPPost): NewsItem {
  const cats = post._embedded?.['wp:term']?.[0]?.map(t => t.slug) || [];
  const image = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  return {
    id: post.id,
    slug: post.slug,
    title: stripHTML(post.title.rendered),
    excerpt: stripHTML(post.excerpt.rendered),
    content: post.content.rendered,
    date: post.date.split('T')[0],
    tag: mapWPTagToTag(cats),
    image,
  };
}

async function wpFetch<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${WP_API_URL}${endpoint}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      console.error(`WP API ${res.status}: ${endpoint}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error(`WP API error: ${endpoint}`, err);
    return null;
  }
}

function buildMockNews(lang: 'uk' | 'en'): NewsItem[] {
  return Object.values(articles)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(article => ({
      id: article.id,
      slug: article.slug,
      title: article.title[lang],
      excerpt: article.excerpt[lang],
      content: article.content[lang],
      date: article.date,
      tag: (['rankings', 'science', 'events', 'university'].includes(article.tag)
        ? article.tag
        : 'university') as NewsItem['tag'],
      image: article.image,
      imageCaption: article.imageCaption?.[lang],
      featured: article.slug === 'nure-qs-europe-2026',
      related: article.related,
    }));
}

export const mockNews: { uk: NewsItem[]; en: NewsItem[] } = {
  uk: buildMockNews('uk'),
  en: buildMockNews('en'),
};

export const programs: Program[] = Object.values(specialties).map(spec => ({
  code: spec.code,
  legacyCode: spec.legacyCode,
  name: spec.name,
  degrees: spec.degrees,
  faculty: spec.facultyCode,
  facultySlug: spec.facultySlug,
  track: spec.track,
}));

export const partners: Partner[] = [
  { name: 'Microsoft', url: 'https://www.microsoft.com/', logoUrl: '/images/partners/microsoft.svg', tier: 'global' },
  { name: 'EPAM', url: 'https://www.epam.com/', logoUrl: '/images/partners/epam.svg', tier: 'global' },
  { name: 'GlobalLogic', url: 'https://www.globallogic.com/', logoUrl: '/images/partners/globallogic.svg', tier: 'global' },
  { name: 'Cisco', url: 'https://www.cisco.com/', logoUrl: '/images/partners/cisco.svg', tier: 'global' },
  { name: 'SoftServe', url: 'https://www.softserveinc.com/', logoUrl: '/images/partners/softserve.svg', tier: 'global' },
  { name: 'Sigma Software', url: 'https://sigma.software/', logoUrl: '/images/partners/sigma.svg', tier: 'global' },
  { name: 'NIX Solutions', url: 'https://www.nixsolutions.com/', logoUrl: '/images/partners/nix.svg', tier: 'regional' },
  { name: 'Gameloft', url: 'https://www.gameloft.com/', logoUrl: '/images/partners/gameloft.svg', tier: 'regional' },
  { name: 'DataArt', url: 'https://dataart.team/', logoUrl: '/images/partners/dataart.svg', tier: 'regional' },
  { name: 'Andersen', url: 'https://www.andersenlab.com/', logoUrl: '/images/partners/andersen.svg', tier: 'regional' },
  { name: 'Promodo', url: 'https://promodo.ua/', logoUrl: '/images/partners/promodo.svg', tier: 'regional' },
  { name: 'Erasmus+', url: 'https://ec.europa.eu/programmes/erasmus-plus/', tier: 'international' },
  { name: 'IT Ukraine Association', url: 'https://itukraine.org.ua/', tier: 'international' },
  { name: 'IT Cluster Kharkiv', url: 'https://it-kharkiv.com/', tier: 'international' },
];

// ─── Public API ───

export async function getNewsWithMeta(lang: 'uk' | 'en' = 'uk'): Promise<{ items: NewsItem[]; isLive: boolean }> {
  if (USE_MOCK) return { items: mockNews[lang], isLive: false };

  const live = await fetchLiveWpNews(lang);
  if (live.isLive && live.items.length >= 3) {
    return { items: live.items, isLive: true };
  }
  return { items: mockNews[lang], isLive: false };
}

export async function getNews(lang: 'uk' | 'en' = 'uk'): Promise<NewsItem[]> {
  const { items } = await getNewsWithMeta(lang);
  return items;
}

export async function getNewsPost(slug: string, lang: 'uk' | 'en' = 'uk'): Promise<NewsItem | null> {
  const items = await getNews(lang);
  return items.find(n => n.slug === slug) || mockNews[lang].find(n => n.slug === slug) || null;
}

export async function getAllNewsSlugs(lang: 'uk' | 'en' = 'uk'): Promise<string[]> {
  const news = await getNews(lang);
  return news.map(n => n.slug);
}

export async function getFeaturedNews(lang: 'uk' | 'en' = 'uk'): Promise<NewsItem | undefined> {
  const news = await getNews(lang);
  return news.find(n => n.featured) || news[0];
}

export function getPrograms(): Program[] {
  return programs;
}

export function getPartnersByTier(tier: Partner['tier']): Partner[] {
  return partners.filter(p => p.tier === tier);
}

export function formatDate(dateStr: string, lang: 'uk' | 'en' = 'uk'): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(lang === 'uk' ? 'uk-UA' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
