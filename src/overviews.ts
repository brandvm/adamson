// The overview: a statement and one or two facts. XX is a number still missing in Figma.
// \u2060 after a hyphen keeps the word on one line.

import { url } from './site';

/** The number, a small gold unit after it, and what it counts. */
export type Fact = [number: string, unit: string, label: string];
export interface Overview {
  eyebrow: string; statement: string; facts: Fact[];
  /** Photo in media/overview/ and its caption: a link to the next section. */
  photo: string; caption: string;
  action?: [label: string, href: string];
}

/** By page id (src/site.ts). */
export const overviews: Record<string, Overview> = {
  'performing-arts': {
    eyebrow: 'Performing arts overview', photo: 'performing-arts', caption: 'Why Adamson for Performing Arts',
    statement: 'From a 1,000-\u2060capacity theatre in Brooklyn to 1,800 guests at one of the first immersive live concerts in Poland.',
    facts: [['1,000', '', 'capacity Warsaw Theatre, Brooklyn (2025)'], ['1,800', '', 'guests at the Republika tribute, ICE Kraków (2023)']],
  },
  'stadiums-arenas': {
    eyebrow: 'Stadiums & Arenas overview', photo: 'stadiums-arenas', caption: 'Why Adamson for Stadiums & Arenas',
    statement: 'From 15 arena shows on D-\u2060Block Europe’s PTSD2 tour to three sold-\u2060out nights for Vybz Kartel at Scotiabank Arena.',
    facts: [['15', '', 'arena shows, D-Block Europe PTSD2 Tour'], ['3', '', 'sold-out nights, Vybz Kartel at Scotiabank Arena, Toronto']],
  },
  'houses-of-worship': {
    eyebrow: 'Houses of Worship overview', photo: 'houses-of-worship', caption: 'Why Adamson for Houses of Worship',
    statement: 'From a XX-\u2060seat sanctuary in Bandung to a XX-\u2060seat auditorium in Lakeland, IS-\u2060Series fits the room and keeps the focus on the service.',
    facts: [['XX', '', 'seats, GBI Aruna, Bandung (2018)'], ['XX', '', 'seats, Grace City Church, Lakeland, FL']],
  },
  company: {
    eyebrow: 'Who we are', photo: 'team', caption: 'Adamson team',
    statement: 'Our 100,000 square foot headquarters in Port Perry, Canada house our dedicated team who eat, sleep and dream audio.',
    facts: [['100k', 'sq ft', 'Square foot headquarters'], ['100', '+', 'Highly skilled craftsmen and women']],
  },
  manufacturing: {
    eyebrow: 'Innovation & engineering', photo: 'production-floor', caption: 'Port Perry production floor',
    statement: 'We try to ignore conventions in order to engineer a product that only we can make.',
    facts: [['$4M', '', 'Electronics production expansion, 2024'], ['188k', '/hr', 'Components placed per hour on the new PCB line']],
    action: ['Read: $4M electronics expansion', `${url('company')}#news`], // the news row on Company; there is no article in Figma yet
  },
  careers: {
    eyebrow: 'Careers at Adamson', photo: 'team', caption: 'Adamson team',
    statement: 'Turn up the volume on your career at Adamson Systems Engineering. Over 35 years developing audio technology, from loudspeakers to software.',
    facts: [['35', '+', 'years developing audio technology, from loudspeakers to software.']],
  },
};
