import cover from '@/assets/cover.asset.json';
import tailoring from '@/assets/tailoring.asset.json';
import details from '@/assets/details.asset.json';
import couture from '@/assets/couture.asset.json';
import menswear from '@/assets/menswear.asset.json';
import { z } from 'zod';

export const images: Record<string, string> = { cover: cover.url, tailoring: tailoring.url, details: details.url, couture: couture.url, menswear: menswear.url };
export function imageUrl(value: string) { return images[value.replace('editorial:', '')] ?? value; }
export type ContentTable = 'articles' | 'brands' | 'designers';
export interface Entry { id: string; slug: string; title: string; excerpt: string; content: string; category?: string; image_url: string; image_alt: string; source_url: string; source_label: string; published_at: string; status: string; featured: boolean; demo: boolean; views?: number; author?: string; }
export interface Category { id: string; name: string; slug: string; description: string; position: number; }
export interface Catalog { articles: Entry[]; brands: Entry[]; designers: Entry[]; categories: Category[]; }
export const entrySchema = z.object({ table: z.enum(['articles','brands','designers']), id: z.string().uuid().optional(), title: z.string().trim().min(3).max(200), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(200), excerpt: z.string().trim().min(10).max(600), content: z.string().trim().min(40).max(80000), category: z.string().min(1), image_url: z.string().refine(v => v.startsWith('editorial:') || v.startsWith('storage:') || /^https:\/\//.test(v), 'Use uma imagem enviada ou endereço HTTPS.'), image_alt: z.string().trim().min(3).max(400), source_url: z.union([z.literal(''),z.url().refine(v => v.startsWith('https://'))]), source_label: z.string().max(200), published_at: z.string().refine(v => Number.isFinite(Date.parse(v))), status: z.enum(['draft','published']), featured: z.boolean(), demo: z.boolean() }).refine(v => v.demo || (v.source_url.length > 0 && v.source_label.length > 0), { message: 'Conteúdos factuais precisam de fonte e nome da fonte.', path: ['source_url'] });
export const newsletterSchema = z.object({ email: z.email().max(254).transform(v => v.trim().toLowerCase()), consent: z.literal(true) });
export function filterEntries(entries: Entry[], q = '', category = '') { const normalized = q.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); return entries.filter(e => (!category || e.category === category) && `${e.title} ${e.excerpt}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(normalized)); }
export function slugify(value: string) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
export function meta(title: string, description: string) { return { meta: [{ title: `${title} — ATELIER` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — ATELIER` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
export function dateLabel(value: string) { return new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value)); }
