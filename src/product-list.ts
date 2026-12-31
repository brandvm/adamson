// The product tiles on Loudspeakers, Electronics and E Series, by page id (src/site.ts). Markup: src/sections/product-list/.
// Photos: public/media/product-list/<image>.webp. In WordPress each product is a post with these fields.
import { url } from './site';

export interface Product {
  kind: 'product';
  name: string;
  type: string;               // the label top left; Loudspeakers can be filtered by it
  label: string;              // top right
  line: string;               // under the name
  value?: [value: string, label: string];
  image: string;
  href: string;
  whole?: boolean;            // show the whole picture instead of filling the tile
  featured?: { eyebrow: string; specs: [value: string, label: string][]; button: string };
}
export interface Photo { kind: 'photo'; image: string; eyebrow: string; title: string; text: string; alt: string; tall?: boolean; whole?: boolean }
export interface Stat { kind: 'stat' }  // the "1 cable" drawing, written out in Section.astro
export interface Group {
  id: string;                 // address of the group on the page (#cs-series) and its filter button (?group=cs-series)
  name: string;
  meta: string;
  href?: string;              // View series
  side: 'left' | 'right' | 'middle' | 'none';  // where the large tile stands
  tiles: (Product | Photo | Stat)[];
}
export interface ProductList {
  anchor: string;
  title: string;
  hideTitle?: boolean;        // the title is only for screen readers, and there is no filter bar
  noun: [one: string, many: string];
  groupNoun: string;
  search?: string;            // placeholder of the search field
  types?: boolean;            // filter by type
  groups: Group[];
}

const page: Record<string, string> = { VGt: url('loudspeaker-product'), XG8: url('electronics-product') };
const file = (name: string) => name.toLowerCase().replace(/[ .]/g, '-');

/** Loudspeakers. The large tile of a series has `big`: it shows its frequency range as a second figure. */
const speakers = (label: string, rows: [name: string, type: string, range: string, spl: string, big?: 'big', image?: string][], eyebrow = 'Featured'): Product[] =>
  rows.map(([name, type, range, spl, big, image]) => ({
    kind: 'product', name, type, label, line: range, value: [`${spl} dB`, 'Max peak SPL'], image: image ?? file(name), href: page[name] ?? '#',
    featured: big && { eyebrow, specs: [[`${spl} dB`, 'Max peak SPL'], [range, 'Frequency range']], button: `View ${name}` },
  }));

const L = 'Line Source', P = 'Point Source', S = 'Subwoofer', M = 'Stage Monitor';
const eSeries = (eyebrow?: string) => speakers('E Series', [
  ['E15', L, '60 Hz – 18 kHz', '147', 'big'], ['E12', L, '60 Hz – 18 kHz', '145'], ['E119', S, '30 Hz – 100 Hz', '138'], ['E219', S, '28 Hz – 90 Hz', '144'],
], eyebrow);

const device = (name: string, type: string, label: string, line: string, value?: [string, string], more: Partial<Product> = {}): Product =>
  ({ kind: 'product', name, type, label, line, value, image: file(name), href: page[name] ?? '#', ...more });

export const productLists: Record<string, ProductList> = {
  loudspeakers: {
    anchor: 'all-loudspeakers', title: 'All loudspeakers', noun: ['model', 'models'], groupNoun: 'series', search: 'Search model', types: true,
    groups: [
      { id: 'vergence-group', name: 'Vergence Group', meta: 'State-of-the-art', href: '#', side: 'left', tiles: speakers('Vergence Group', [
        ['VGt', L, '50 Hz – 20 kHz', '151', 'big'], ['VGx', L, '40 Hz – 18 kHz', '153'], ['VGs', S, '29 Hz – 100 Hz', '138'], ['VGd', S, '27 Hz – 100 Hz', '148'], ['VGo', S, '27 Hz – 100 Hz', '142'],
      ]) },
      { id: 'cs-series', name: 'CS Series', meta: 'Compact intelligence', href: '#', side: 'right', tiles: speakers('CS Series', [
        ['CS10', L, '60 Hz – 18 kHz', '141.3', 'big'], ['CS7', L, '80 Hz – 18 kHz', '138'], ['CS7p', P, '80 Hz – 18 kHz', '136.5'], ['CS10n', L, '60 Hz – 18 kHz', '141.3'],
        ['CS10p', P, '60 Hz – 18 kHz', '139'], ['CS118', S, '35 Hz – 100 Hz', '133'], ['CS119', S, '30 Hz – 100 Hz', '138'],
      ]) },
      { id: 'is-series', name: 'IS Series', meta: 'Integration focused', href: '#', side: 'left', tiles: speakers('IS Series', [
        ['IS10', L, '60 Hz – 18 kHz', '141.3', 'big'], ['IS5c', P, '95 Hz – 20 kHz', '123'], ['IS7', L, '80 Hz – 18 kHz', '138'], ['IS7c', P, '80 Hz – 20 kHz', '130'],
        ['IS7p', P, '80 Hz – 18 kHz', '136.5'], ['IS7px', P, '80 Hz – 18 kHz', '135', undefined, 'is7p'], ['IS10n', L, '60 Hz – 18 kHz', '141.3'], ['IS10p', P, '60 Hz – 18 kHz', '139'],
        ['IS118', S, '35 Hz – 100 Hz', '133'], ['IS119', S, '30 Hz – 100 Hz', '138'], ['IS213', S, '33 Hz – 100 Hz', '137'], ['IS219', S, '29 Hz – 100 Hz', '143'],
      ]) },
      { id: 'monitors', name: 'Monitors', meta: 'Stage worthy', href: '#', side: 'right', tiles: speakers('M Series', [
        ['M15', M, '50 Hz – 18 kHz', '137.8', 'big'], // Figma says Line Source here, Stage Monitor on the other four
        ['M10', M, '60 Hz – 20 kHz', '139'], ['M12', M, '60 Hz – 18 kHz', '136.9'], ['M212', M, '50 Hz – 18 kHz', '142.5'], ['MG10', M, '60 Hz – 20 kHz', '139'],
      ]) },
      { id: 'e-series', name: 'E Series', meta: 'Proven performance', href: url('series'), side: 'left', tiles: eSeries() },
      { id: 's-series', name: 'S Series', meta: 'Set the standard', href: '#', side: 'right', tiles: speakers('S Series', [
        ['S10', L, '60 Hz – 18 kHz', '141.3', 'big'], ['S7', L, '80 Hz – 18 kHz', '138'], ['S7p', P, '80 Hz – 18 kHz', '136.5'], ['S10n', L, '60 Hz – 18 kHz', '141.3'],
        ['S10p', P, '60 Hz – 18 kHz', '139'], ['S118', S, '35 Hz – 100 Hz', '133'], ['S119', S, '30 Hz – 100 Hz', '138'],
      ]) },
    ],
  },

  electronics: {
    anchor: 'all-electronics', title: 'All electronics', noun: ['product', 'products'], groupNoun: 'categories', search: 'Search product',
    groups: [
      { id: 'amplifiers', name: 'Amplifiers', meta: 'XG Series', side: 'left', tiles: [
        device('XG8', 'Amplifier', 'XG Series', '8 channels · 2RU', ['16 kW', 'Total power'], { whole: true, featured: { eyebrow: 'XG Integration Amplifiers', specs: [['16 kW', 'Total power'], ['8 ch · 2RU', 'Milan-\u2060AVB, one cable']], button: 'View product' } }),
        device('XG1', 'Amplifier', 'XG Series', '4 channels · 1RU', ['4,000 W', 'Total power']),
        device('XG2', 'Amplifier', 'XG Series', '4 channels · 1RU', ['10,000 W', 'Total power']),
        device('XG4', 'Amplifier', 'XG Series', '4 channels · 2RU', ['16,000 W', 'Total power']),
        { kind: 'photo', image: 'infocomm', eyebrow: 'New · 2025', title: 'InfoComm 2025', text: 'Launched in Orlando', alt: 'The back of the XG8 amplifier' },
      ] },
      { id: 'media-converters', name: 'Media Converters', meta: '', side: 'middle', tiles: [
        device('Gateway', 'Rack unit', 'Media Converters', 'Milan AVB to analog and AES/EBU', ['16×16', 'Matrix'], { whole: true, featured: { eyebrow: 'Media Converters', specs: [['16×16', 'Matrix'], ['Milan AVB', 'to analog and AES/EBU']], button: 'View product' } }),
        device('Bridge', 'Rack unit', 'Media Converters', 'Milan AVB to AES/EBU', ['6 ch', 'DSP per unit'], { whole: true }),
        device('USB Milan Bridge', 'Portable', 'Media Converters', 'USB-\u2060C bus powered · 96 kHz', ['16×16', 'Inputs × outputs']),
        { kind: 'photo', image: 'luna-luna', eyebrow: 'Live', title: 'Luna Luna', text: 'Gateway converts AVB to AES3', alt: 'A painted ferris wheel in the Luna Luna exhibition', tall: true },
      ] },
      { id: 'network', name: 'Network', meta: '', side: 'none', tiles: [
        device('MS8.2', 'Switch', 'Network', 'Milan AVB-\u2060ready', ['10', 'Gigabit ports']),
        device('NDS', 'Patch bay', 'Network', 'Redundant audio + control, one cable', ['6', 'Outputs'], { whole: true }),
        { kind: 'stat' },
      ] },
      { id: 'racks', name: 'Racks', meta: '', side: 'left', tiles: [
        device('E-Rack', 'Touring rack', 'Racks', 'Lab.gruppen PLM 20K44', ['10U', 'Suspended rack'], { featured: { eyebrow: 'Racks', specs: [['10U', 'Suspended rack'], ['8 or 12 ch', 'Lab.gruppen PLM 20K44']], button: 'View product' } }),
        device('S-Rack', 'Touring rack', 'Racks', 'Lab.gruppen PLM+', ['2–3', 'Amplifiers']),
        device('CS-Rack', 'Touring rack', 'Racks', 'PDS · NDS · 2 network switches'),
        device('PDS', 'Power', 'Racks', '110 V or 230 V models', ['6', '16 A circuits']),
        { kind: 'photo', image: 'tamer-hosny', eyebrow: 'Live', title: 'Tamer Hosny', text: 'E-\u2060Racks · PLM 20K44', alt: 'Tamer Hosny concert seen from the crowd, blue stage lights and confetti' },
      ] },
    ],
  },

  series: {
    anchor: 'products', title: 'E Series products', hideTitle: true, noun: ['model', 'models'], groupNoun: 'series',
    groups: [
      { id: 'e-series', name: 'E Series', meta: '', side: 'left', tiles: [
        ...eSeries('Line Source · E Series'),
        { kind: 'photo', image: 'metlife-stadium', eyebrow: 'Live', title: 'MetLife Stadium', text: 'E Series', alt: 'Adamson line arrays hanging beside a stadium stage' },
      ] },
    ],
  },
};
