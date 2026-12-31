// The case study slider: the case studies designed so far, and which ones each page shows.
import { url } from './site';

export interface CaseStudy { photo: string; tag: string; date: string; title: string; text: string; facts: [string, string][] }
export interface CaseSlider { title: string; text?: string; light?: boolean; all?: boolean; read?: string; cases: CaseStudy[] }

const rockWerchter: CaseStudy = {
  photo: 'rock-werchter', tag: 'Touring', date: 'Jul 9, 2025', title: 'Rock Werchter 2025',
  text: 'One of Europe’s largest and most prestigious multi-genre festivals.',
  facts: [['158,000', 'people from 90+ countries'], ['4', 'days'], ['4', 'stages'], ['600+', 'loudspeakers']],
};
const dBlock: CaseStudy = {
  photo: 'd-block', tag: 'Touring', date: 'Mar 25, 2026', title: 'D-Block Europe · PTSD2 Arena Tour',
  text: '15 arena shows, from The O2 in London to 3Arena in Dublin.',
  facts: [['15', 'arena shows'], ['74', 'VGt'], ['44', 'VGs'], ['8', 'CS7p']],
};
const warsaw: CaseStudy = {
  photo: 'warsaw-hall', tag: 'Performing Arts', date: 'Dec 8, 2025', title: 'Warsaw Theatre, Brooklyn',
  text: 'Upgraded to a new Adamson system in summer 2025, with Clair Global Integration.',
  facts: [['1,000', 'capacity'], ['6', 'CS10n in a stereo array'], ['CS119', 'low end'], ['IS7p', 'front fills']],
};
const gbiAruna: CaseStudy = {
  photo: 'gbi-aruna', tag: 'Houses of Worship', date: '2018', title: 'GBI Aruna',
  text: 'Flagship sanctuary in Bandung, Indonesia. IS7 arrays with IS118 and E218 subwoofers, designed in Blueprint AV by Big Knob Audio.',
  facts: [['1,600', 'capacity'], ['16', 'IS7 cabinets'], ['IDN', 'location'], ['2018', 'year']],
};

/** By page id (src/site.ts). "read" is where Read case study goes: Rock Werchter 2025 is the template for all case studies. */
export const caseSliders: Record<string, CaseSlider> = {
  projects: { title: 'Featured case studies', text: 'Recent tours, venues and festivals powered by Adamson.', light: true, read: url('case-study'), cases: [rockWerchter, warsaw, dBlock] },
  touring: { title: 'Touring projects', text: 'Recent tours and festivals powered by Adamson.', all: true, cases: [rockWerchter, dBlock] },
  'installed-sound': { title: 'Featured projects', light: true, read: url('case-study'), cases: [warsaw, gbiAruna] },
  'performing-arts': { title: 'Featured venues', text: 'Theatres and live shows powered by Adamson.', all: true, cases: [{ ...warsaw, photo: 'warsaw-ceiling' }, rockWerchter] },
  'stadiums-arenas': { title: 'Featured installations', text: 'Arena tours and stadium shows powered by Adamson.', all: true, cases: [dBlock, rockWerchter] },
  'houses-of-worship': { title: 'Featured installations', text: 'Churches running on the IS-Series.', all: true, cases: [gbiAruna] },
};
