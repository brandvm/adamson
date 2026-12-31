// Content of every inner page's hero, by page id (src/site.ts). The markup is in src/sections/page-hero/.
//
// Three layouts, all a rounded dark panel under the navbar:
//   photo     a full photo, text bottom left                      (applications, company pages…)
//   product   the product on a dark backdrop, text bottom left    (product categories and products)
//   stage     taller, text centred on top, the product below it   (E Series, ArrayIntelligence, FletcherMachine)
// Links that start with # go to a section further down the same page.
import { pages, url } from './site';

export interface Action { label: string; href: string; style: 'primary' | 'secondary' | 'contrast'; icon?: 'arrow' | 'download' }
export interface Crumb { label: string; href?: string }
/** media/page-hero/word-<file>.svg: the letters' outline from Figma. Position and size in % of the panel's width. */
export interface Word { file: string; ratio: number; left: number; width: number; bottom: number; blur?: number }
export interface Hero {
  layout: 'photo' | 'product' | 'stage';
  title: string;
  small?: boolean;         // the h1 is a sentence at 24px, not a 64px name
  logo?: { file: string; width: number; height: number; after?: string };  // shown instead of the title
  eyebrow?: string;
  text?: string;
  actions?: Action[];
  crumbs?: Crumb[];
  specs?: [value: string, label: string][];
  number?: string;         // big number at the top right
  word?: Word;             // big frosted-glass word
  light?: boolean;         // the page itself is white around the panel
  middle?: boolean;        // text halfway up instead of at the bottom
}

const to = (label: string, href: string, style: Action['style'] = 'secondary'): Action => ({ label, href, style, icon: 'arrow' });
const file = (label: string, href = '#', style: Action['style'] = 'secondary'): Action => ({ label, href, style, icon: 'download' });
const main = (label: string, href: string): Action => ({ label, href, style: 'primary' });

/** Crumbs from the page tree: every page above it is a link, the page itself isn't. `extra` goes just before the last. */
function trail(id: string, extra: Crumb[] = [], last?: string): Crumb[] {
  const list: Crumb[] = [];
  const page = pages.find((p) => p.id === id)!;
  for (let p = pages.find((x) => x.id === page.parent); p; p = pages.find((x) => x.id === p!.parent)) list.unshift({ label: p.name, href: url(p.id) });
  return [...list, ...extra, { label: last ?? page.name }];
}

export const heroes: Record<string, Hero> = {
  // ---- Products ----
  products: {
    layout: 'product', middle: true, small: true, eyebrow: 'Products',
    title: 'Professional Audio Products: Loudspeakers, Amplifiers & Software',
    actions: [main('Explore all products', '#categories')],
    word: { file: 'products', ratio: 1511 / 212, left: 4.29, width: 92.1, bottom: 0.31, blur: 1.95 },
  },
  loudspeakers: {
    layout: 'product', light: true, title: 'Loudspeakers', crumbs: trail('loudspeakers'),
    text: 'Intelligently designed for the main stage.',
    actions: [main('View all loudspeakers', '#all-loudspeakers'), file('Full Line Brochure')],
  },
  series: {
    layout: 'stage', light: true, eyebrow: 'Loudspeakers', title: 'E Series', crumbs: trail('series'),
    text: 'E15, E12, E219 and E119 for touring and rental houses that need system flexibility and fast setup and teardown.',
    actions: [main('Download brochure', '#'), to('Explore Series', '#products')],
    word: { file: 'e-series', ratio: 1586 / 297, left: 2.16, width: 96.67, bottom: 3.4 },
  },
  'loudspeaker-product': {
    layout: 'product', light: true, title: 'VGt', logo: { file: 'logo-vgt.svg', width: 125, height: 42.5 },
    crumbs: trail('loudspeaker-product', [{ label: 'Vergence Group', href: url('series') }]),
    text: 'A large-format line array with eight transducers, onboard amplification, a networked DSP and Autolock rigging, in a light and compact cabinet.',
    actions: [main('Get in touch', url('contact')), file('Downloads', '#downloads')],
    specs: [['50 Hz – 20 kHz', 'Frequency range'], ['90° × 6°', 'Nominal directivity'], ['151 dB', 'Max peak SPL'], ['85 kg', 'Weight']],
  },
  electronics: {
    layout: 'product', light: true, title: 'Electronics', crumbs: trail('electronics'),
    text: 'Amplification, DSP, media conversion and audio distribution, designed and built in Port Perry, Ontario, Canada.',
    actions: [main('View all electronics', '#all-electronics'), file('Full Line Brochure')],
  },
  'electronics-product': {
    layout: 'product', light: true, title: 'XG8', logo: { file: 'logo-xg.svg', width: 114, height: 42, after: '8' },
    crumbs: trail('electronics-product', [{ label: 'Amplifiers', href: `${url('electronics')}#amplifiers` }]),
    text: '8 channels in 2RU. Up to 16 kW of highly efficient class D amplification, with native Milan-AVB for audio and control over a single cable.',
    actions: [main('Get in touch', url('contact')), file('Downloads', '#downloads')],
    specs: [['16 kW', 'Total power'], ['8', 'Channels'], ['2RU', 'Rack units'], ['1 ms', 'System latency']],
  },
  software: {
    layout: 'product', middle: true, title: 'Software', crumbs: trail('software'),
    text: 'The brilliance behind the scenes: free tools to design, deploy and monitor Adamson systems.',
    actions: [file('Download ArrayIntelligence', `${url('arrayintelligence')}#download`), file('Download Blueprint AV™')],
    word: { file: 'software', ratio: 1614 / 222, left: 0.7, width: 98.41, bottom: -3.91 },
  },
  arrayintelligence: {
    layout: 'stage', title: 'ArrayIntelligence', logo: { file: 'logo-arrayintelligence.svg', width: 376, height: 72 }, crumbs: trail('arrayintelligence'),
    text: 'A single software platform which allows the user to design and deploy a system, all from a single interface. From room design and simulation to connectivity and diagnostics.',
    actions: [main('Download ArrayIntelligence', '#download'), to('Watch tutorials', url('videos'))],
    word: { file: 'software', ratio: 1614 / 222, left: 0.7, width: 98.41, bottom: 4.38 },
  },
  fletchermachine: {
    layout: 'stage', title: 'FletcherMachine', logo: { file: 'logo-fletchermachine.svg', width: 375, height: 44 }, crumbs: trail('fletchermachine', [], 'Immersive'),
    // Figma repeats ArrayIntelligence's text here: to be written
    text: 'A single software platform which allows the user to design and deploy a system, all from a single interface. From room design and simulation to connectivity and diagnostics.',
    actions: [main('Download FletcherMachine Remote', '#downloads'), to('Watch tutorials', '#')],
    word: { file: 'immersive', ratio: 1599 / 225, left: 1.65, width: 97.45, bottom: 4.38 },
  },

  // ---- Technology ----
  technology: {
    layout: 'photo', middle: true, small: true, eyebrow: 'Fundamental Technology',
    title: 'Reproduce audio as naturally as possible, through fundamental loudspeaker design and refinement of components and processes.',
    actions: [to('Explore Technology', '#transducers')],
  },

  // ---- Applications ----
  applications: {
    layout: 'photo', title: 'Applications', text: 'Concert tours and festivals, stadiums, theatres, houses of worship and conference centres.',
    actions: [to('Explore Applications', '#applications')],
  },
  touring: {
    layout: 'photo', eyebrow: 'Applications', title: 'Touring and Festivals', crumbs: trail('touring', [], 'Touring'),
    text: 'Adamson systems carry top-grossing global tours, from D-Block Europe’s PTSD2 Arena Tour across the UK and Ireland to Rock Werchter 2025.',
    actions: [to('Explore touring systems', '#systems'), to('View touring projects', '#projects')],
  },
  'installed-sound': {
    layout: 'photo', eyebrow: 'Applications', title: 'Installed Sound', crumbs: trail('installed-sound'),
    text: 'The rider acceptance and performance of Adamson’s touring products, built for permanent installations.',
    actions: [to('Explore Applications', '#applications'), to('View projects', '#projects')],
  },
  'performing-arts': {
    layout: 'photo', eyebrow: 'Installed sound', title: 'Performing Arts', crumbs: trail('performing-arts'),
    text: 'From the historic Warsaw Theatre in Brooklyn to Republika’s tribute at ICE Kraków, Adamson brings tour-grade clarity to the stage.',
    actions: [to('Explore more', '#overview')],
  },
  'stadiums-arenas': {
    layout: 'photo', eyebrow: 'Installed sound', title: 'Stadiums & Arenas', crumbs: trail('stadiums-arenas'),
    text: 'Vergence Group line arrays powered D-Block Europe’s PTSD2 Arena Tour across the UK and Ireland.',
    actions: [to('Explore more', '#overview')],
  },
  'houses-of-worship': {
    layout: 'photo', eyebrow: 'Installed sound', title: 'Houses of Worship', crumbs: trail('houses-of-worship'),
    text: 'The IS-Series brings tour-grade sound to sanctuaries, from GBI Aruna in Indonesia to Grace City Church in Florida.',
    actions: [to('Explore more', '#overview')],
  },
  projects: {
    layout: 'photo', light: true, eyebrow: 'Applications', title: 'Projects', crumbs: trail('projects'),
    text: 'From arena tours to historic theatres and festivals, see where Adamson systems are heard.',
  },

  // ---- Support and company ----
  training: {
    layout: 'photo', title: 'Training & Education', crumbs: trail('training'),
    text: 'Hands-on training and tutorial videos for Adamson systems, at our head office and online.',
    actions: [to('Explore Programs', '#programs')],
  },
  company: {
    layout: 'photo', middle: true, small: true, eyebrow: 'Company',
    title: 'Since 1984, Adamson has had one goal: To advance the technology of professional audio products.',
    actions: [main('Our story', '#our-story'), to('History & Patents', '#history')],
  },
  history: {
    layout: 'photo', eyebrow: 'History & Patents', crumbs: trail('history'), number: '40',
    title: 'Driving the evolution of sound reinforcement for over 40 years.',
    text: 'Since 1984 · Port Perry, Ontario, Canada',
  },
  manufacturing: {
    layout: 'photo', middle: true, small: true, title: 'Every component developed, manufactured and assembled under one roof in Port Perry.',
    actions: [main('Inside Adamson', '#inside'), to('Quality', '#quality')],
  },
  careers: {
    layout: 'photo', middle: true, title: 'Do you stand out from the crowd?', crumbs: trail('careers'),
    actions: [to('Current openings', '#open-positions', 'contrast')],
    word: { file: 'careers', ratio: 1632 / 277, left: 0.27, width: 99.51, bottom: -0.2 },
  },
};

export const searchHeroes = {
  support: {
    eyebrow: 'Support', title: 'How can we help?', placeholder: 'Search manuals, software, training…', site: true,
    tags: [['AMER · support.amer@adamson.ai', 'mailto:support.amer@adamson.ai'], ['EMEA · support.emea@adamson.ai', 'mailto:support.emea@adamson.ai'], ['APAC · support.apac@adamson.ai', 'mailto:support.apac@adamson.ai']],
  },
  videos: {
    title: 'Video Library', text: 'ArrayIntelligence Education Series, webinars and Blueprint AV™ tutorials.', placeholder: 'Search videos', crumbs: trail('videos'),
  },
  downloads: {
    title: 'Downloads', text: 'Find and download Adamson assets, software and firmware by selecting the product you need.',
    placeholder: 'Search products, files or software', crumbs: trail('downloads'),
    popular: ['Full Line Brochure', 'EASE data', 'E-Series User Manual', 'E-Series 3D CAD', 'ArrayIntelligence'],
  },
} as Record<string, { eyebrow?: string; title: string; text?: string; placeholder: string; site?: boolean; crumbs?: Crumb[]; tags?: [string, string][]; popular?: string[] }>;
