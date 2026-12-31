// The product card slider: every product it can show, and what each page puts in it.
import { url } from './site';

export interface Product { name: string; type: string; series: string; detail: string; value: string; label: string; href: string; note?: string }
export interface ProductSlider {
  id: string;              // anchor on the page
  title: string;
  text: string;
  eyebrow?: string;
  dark?: boolean;
  narrow?: boolean;        // text wraps at 512px
  tight?: boolean;         // half the space below: the next section is white too
  products: Product[];
  action: { label: string; href: string };
}

// Only VGt and XG8 have a page in the prototype: each is the template for its kind, so the others lead there
const speaker = (name: string, type: string, series: string, detail: string, spl: string): Product =>
  ({ name, type, series, detail, value: `${spl} dB`, label: 'Max peak SPL', href: url('loudspeaker-product') });
const amp = (name: string, detail: string, watts: string): Product =>
  ({ name, type: 'Amplifier', series: 'XG Series', detail, value: `${watts} W`, label: 'Total power', href: url('electronics-product') });

const VG = 'Vergence Group';
const p = {
  vgt: speaker('VGt', 'Line Source', VG, '50 Hz – 20 kHz', '151'),
  vgx: speaker('VGx', 'Line Source', VG, '40 Hz – 18 kHz', '153'),
  vgd: speaker('VGd', 'Subwoofer', VG, '27 Hz – 100 Hz', '148'),
  vgo: speaker('VGo', 'Subwoofer', VG, '27 Hz – 100 Hz', '142'),
  vgs: speaker('VGs', 'Subwoofer', VG, '29 Hz – 100 Hz', '138'),
  e15: speaker('E15', 'Line Source', 'E Series', '60 Hz – 18 kHz', '147'),
  e219: speaker('E219', 'Subwoofer', 'E Series', '28 Hz – 90 Hz', '144'),
  cs10n: speaker('CS10n', 'Line Source', 'CS Series', '60 Hz – 18 kHz', '141.3'),
  cs119: speaker('CS119', 'Subwoofer', 'CS Series', '30 Hz – 100 Hz', '138'),
  is10: speaker('IS10', 'Line Source', 'IS Series', '60 Hz – 18 kHz', '141.3'),
  is7p: speaker('IS7p', 'Point Source', 'IS Series', '80 Hz – 18 kHz', '136.5'),
  is5c: speaker('IS5c', 'Point Source', 'IS Series', '95 Hz – 20 kHz', '123'),
  is118: speaker('IS118', 'Subwoofer', 'IS Series', '35 Hz – 100 Hz', '133'),
  is219: speaker('IS219', 'Subwoofer', 'IS Series', '29 Hz – 100 Hz', '143'),
  mg10: speaker('MG10', 'Stage Monitor', 'M Series', '60 Hz – 20 kHz', '139'),
  xg1: amp('XG1', '4 channels · 1RU', '4,000'),
  xg2: amp('XG2', '4 channels · 1RU', '10,000'),
  xg4: amp('XG4', '4 channels · 2RU', '16,000'),
  xg8: amp('XG8', '8 channels · 2RU', '16,000'),
  // Racks may not get pages of their own (to be confirmed)
  erack: { name: 'E-Rack', type: 'Touring rack', series: 'Racks', detail: 'Lab.gruppen PLM 20K44', value: '10U', label: 'Rack size', href: url('electronics') } as Product,
};
const allLoudspeakers = { label: 'All loudspeakers', href: url('loudspeakers') };

/** By page id (src/site.ts) */
export const productSliders: Record<string, ProductSlider> = {
  series: {
    id: 'powered-by', dark: true, title: 'Powered by',
    text: 'E Series loudspeakers run on external amplification. Rack it, or integrate it.',
    products: [
      { ...p.erack, note: 'Touring rack · for E Series' },
      { ...p.xg2, note: '1× E15 per amplifier' },
      { ...p.xg4, note: '2× E15 per amplifier' },
      { ...p.xg8, note: '2× E15 per amplifier' },
    ],
    action: { label: 'All electronics', href: url('electronics') },
  },
  'loudspeaker-product': {
    id: 'related', title: 'Related products', text: 'Other models in the Vergence Group.',
    products: [p.vgx, p.vgd, p.vgo],
    action: { label: 'All Vergence Group', href: url('series') },
  },
  'electronics-product': {
    id: 'related', title: 'Related products', text: 'Other models in the XG Integration Amplifiers.',
    products: [p.xg1, p.xg2, p.xg4],
    action: { label: 'All XG amplifiers', href: `${url('electronics')}#amplifiers` },
  },
  touring: {
    id: 'systems', title: 'Series used in touring', narrow: true, tight: true,
    text: 'Vergence Group, E-Series and S-Series line arrays, the systems touring engineers deploy worldwide.',
    products: [p.vgt, p.vgx, p.vgd, p.vgo], action: allLoudspeakers,
  },
  'installed-sound': {
    id: 'systems', eyebrow: 'Featured systems', title: 'Built for installation', tight: true,
    text: 'From the IS-Series and XG Integration Amplifiers.',
    products: [p.is10, p.is7p, p.is219, p.xg8], action: allLoudspeakers,
  },
  'performing-arts': {
    id: 'systems', eyebrow: 'Featured systems', title: 'The Warsaw Theatre system',
    text: 'CS10n main array, CS119 low end, IS219 under the stage, IS7p front fills and MG10 monitors.',
    products: [p.cs10n, p.cs119, p.is219, p.is7p, p.mg10], action: allLoudspeakers,
  },
  'stadiums-arenas': {
    id: 'systems', eyebrow: 'Featured systems', title: 'Systems for arenas',
    text: 'Vergence Group and E-Series line arrays, from arena tours to festival main stages.',
    products: [p.vgt, p.vgs, p.e15, p.e219], action: allLoudspeakers,
  },
  'houses-of-worship': {
    id: 'systems', eyebrow: 'Featured systems', title: 'Built for installation',
    text: 'IS7, IS118 and E218: the system chosen for GBI Aruna’s 1,600-capacity sanctuary.',
    products: [p.is5c, p.is7p, p.is10, p.is118], action: allLoudspeakers,
  },
};
