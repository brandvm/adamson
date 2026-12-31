// Reason cards: "Why work at Adamson" (Careers) and "Quality & Performance" (Manufacturing).
import { jobs } from './jobs';
import { url } from './site';

export interface Reason {
  title: string; text: string;
  /** The big figure: text before, the number, text after. `count` runs it up from 0 on arrival. */
  number?: { before?: string; value: number; after?: string; count?: boolean };
  background: 'photo' | 'raised' | 'glow' | 'drawing' | 'product';
  image?: string;  // in media/reason-cards/
  href?: string;   // no address: no arrow, the card is not a link
}
export interface Reasons {
  id: string; layout: 'grid' | 'row'; // grid: heading beside 2 × 2 cards; row: heading above four small cards
  eyebrow?: string; title: string; text: string; action: [label: string, href: string]; cards: Reason[];
}

/** By page id (src/site.ts). */
export const reasons: Record<string, Reasons> = {
  careers: {
    id: 'why', layout: 'grid', eyebrow: 'Why work at Adamson', title: 'Why work at Adamson',
    text: 'One of Scugog’s largest employers, building audio technology in Port Perry for over 35 years.',
    action: ['Current openings', '#open-positions'],
    cards: [
      { title: 'Craftsmen and women', text: 'From design and development through production.', number: { value: 100, after: '+', count: true }, background: 'photo', image: 'people' },
      { title: 'Sq ft headquarters', text: 'Port Perry, Ontario, Canada.', number: { value: 100000, count: true }, background: 'raised', href: url('manufacturing') },
      { title: 'Years developing audio technology', text: 'From loudspeakers to software.', number: { value: 35, after: '+', count: true }, background: 'glow' },
      { title: 'Open positions', text: 'Live list from careers.adamsonsystems.com.', number: { value: jobs.length }, background: 'photo', image: 'production-line', href: '#open-positions' },
    ],
  },
  manufacturing: {
    id: 'quality', layout: 'row', title: 'Quality & Performance',
    text: 'Manufactured to exacting specifications with the highest quality control standards available in the world.',
    action: ['Technology', url('technology')],
    cards: [
      { title: 'Leading technology', text: 'Quality & performance.', background: 'drawing', image: 'cone' },
      { title: 'Rider friendly', text: 'Quality & performance.', background: 'product', image: 'array' },
      { title: 'Power and control', text: 'Quality & performance.', background: 'photo', image: 'production-line' },
      { title: 'Premium service and support', text: 'Made in North America.', background: 'photo', image: 'case' },
    ],
  },
};
