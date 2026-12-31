// Specifications: the tabs of a product page. Each product has its own list of tabs.
import { url } from './site';

export interface SpecTab {
  id: string;      // address of the tab: #downloads opens it from anywhere on the page
  label: string;
  drawing?: { src: string; alt: string; width: number; height: number; share: number }; // share: % of the grey panel's width
  rows?: [name: string, value: string][];
  source?: string;
  groups?: { name: string; items: { name: string; number: string; picture?: string; placeholder?: string }[] }[];
  caption?: string;
  unit?: string;   // what the second figure counts per
  series?: { name: string; models: [model: string, perCircuit?: number, perUnit?: number][] }[]; // no figures = n/a
  files?: { type: string; size: string; name: string; href: string }[];
  all?: { text: string; brochure?: string; href: string }; // brochure: only when the series has its own
}
const media = 'media/specifications/';

/** By page id (src/site.ts). */
export const specifications: Record<string, SpecTab[]> = {
  'loudspeaker-product': [
    {
      id: 'specs', label: 'Specifications',
      drawing: { src: `${media}vgt.webp`, alt: 'Line drawing of the VGt', width: 1120, height: 926, share: 92 },
      rows: [
        ['Frequency range (±3 dB)', '50 Hz – 20 kHz'],
        ['Nominal directivity (−6 dB) H × V', '90° × 6°'],
        ['Maximum peak SPL', '151 dB'],
        ['Components', '2× 13″ LF neodymium driver · 2× M140 MF compression driver · 2× 3″ HF compression driver'],
        ['Rigging', 'Autolock'],
        ['Connection', '2× etherCON · analog XLR3 in/thru · powerCON TRUE1 TOP in/thru'],
        ['Dimensions (W × D × H)', '1306 × 562 × 338/286 mm'],
        ['Weight', '85 kg / 188 lbs'],
        ['Amplification', '2-\u2060channel Class-\u2060D, 2400 W total'],
        ['Input voltage', '100–240 V'],
        ['Current draw at 230 V', '0.45 A idle · 1.6 A long-\u2060term · 9 A peak'],
        ['Network', 'AVB Milan audio streaming, user-\u2060accessible DSP'],
        ['Total burst power', '12 kW'],
      ],
    },
    {
      id: 'accessories', label: 'Accessories',
      groups: [
        { name: 'Rigging', items: [
          { name: 'VGt to CS10 Adaptor Frame', number: '931-0011', picture: 'cs10-adaptor' },
          { name: 'Two Motor Adaptor', number: '936-0003', picture: 'motor-adaptor' },
          { name: 'VGt Rigging Frame Kit', number: '930-0038', picture: 'rigging-frame' },
        ] },
        { name: 'Transport', items: [
          { name: 'VGt Dolly', number: '938-0025', picture: 'dolly' },
          { name: 'VGt Flat Top Plate', number: '937-0001', picture: 'top-plate' },
          { name: 'VGt 4-\u2060up Cover', number: '907-0034', placeholder: '4-\u2060up' },
          { name: 'VGt 3-\u2060up Cover', number: '907-0035', placeholder: '3-\u2060up' },
        ] },
      ],
    },
    {
      id: 'downloads', label: 'Downloads',
      files: [
        { type: 'PDF', size: '925 KB', name: 'VGt Tech Specs', href: '#' },
        { type: 'PDF', size: '5.59 MB', name: 'VGt Brochure', href: '#' },
        { type: 'DOCX', size: '2.37 MB', name: 'Architect Specifications – VGt', href: '#' },
      ],
      all: { text: 'All Vergence Group downloads', brochure: '#', href: `${url('downloads')}?product=vergence-group` },
    },
  ],
  'electronics-product': [
    {
      id: 'specs', label: 'Specifications',
      drawing: { src: `${media}xg8.svg`, alt: 'Line drawing of the XG8, front', width: 454, height: 86, share: 81 },
      rows: [
        ['Height · depth', '2RU · 520 mm (20.5 in)'],
        ['Amplifier channels', '8'],
        ['All channels driven, per channel', '1,225 W at 16 Ω · 2,000 W at 8 Ω · 2,000 W at 4 Ω · 1,600 W at 2 Ω'],
        ['Single channel max', '1,225 W at 16 Ω · 2,500 W at 8 Ω · 2,900 W at 4 Ω · 1,600 W at 2 Ω'],
        ['Max output', '200 V · 35 A'],
        ['Inputs', '8 analog · 16 Milan'],
        ['Input connectors', '4× Phoenix MC'],
        ['Output connectors', '2× Phoenix PC'],
        ['Network', '2× etherCON primary · 2× etherCON secondary, Milan-\u2060AVB'],
        ['GPIO', '1× Phoenix MC'],
        ['DSP', '8 channels · 96 kHz / 24-\u2060bit · 1 ms fixed latency · 600 ms adjustable delay'],
        ['Filters', 'IIR: PEQ and shelf (max 25 per channel), plateau (max 3 per channel) · FIR: 1024 taps per channel'],
        ['Limiters', 'RMS, peak, thermal'],
        ['Power input', '90–265 V · Neutrik powerCON 32 A'],
        ['Made in', 'North America, USMCA-\u2060compliant'],
      ],
      source: 'Source: XG Preliminary Spec Sheet.',
    },
    {
      id: 'works-with', label: 'Works with',
      caption: 'Loudspeakers per circuit and per XG8. Source: XG Amplification Chart V1.1.', unit: 'XG8',
      series: [
        { name: 'Large Format', models: [['E15', 1, 2], ['E12', 1, 2], ['E219', 1, 2], ['E119', 1, 5], ['IS219']] },
        { name: 'Sub Compact', models: [['S10 / S10n / IS10 / IS10n', 2, 8], ['S10p / IS10p', 2, 8], ['S119 / IS119', 1, 6], ['IS213', 1, 6]] },
        { name: 'Ultra Compact', models: [['S7', 2, 8], ['IS7', 3, 12], ['S7p Bi-\u2060Amped / IS7p', 2, 8], ['S7p Passive / IS7px', 2, 13], ['IS7c', 4, 26], ['IS5c', 6, 48], ['S118 / IS118', 2, 16]] },
        { name: 'Monitor Series', models: [['M10 Bi-\u2060Amped', 2, 8], ['M10 Passive', 1, 8], ['M15A', 2, 8], ['M15P', 1, 8], ['M12A', 2, 8], ['M12P', 1, 8], ['M212']] },
        { name: 'Point Series', models: [['P8P', 3, 24], ['P115A', 2, 16], ['P215', 1, 8], ['PC5', 2, 16], ['PC8', 2, 16], ['P115P + P8P']] },
      ],
    },
    {
      id: 'downloads', label: 'Downloads',
      files: [
        { type: 'PDF', size: '1.55 MB', name: 'XG Integration Amplifiers Spec Sheet', href: '#' },
        { type: 'PDF', size: '703 KB', name: 'XG Amplification Chart', href: '#' },
      ],
      all: { text: 'All XG Integration Amplifier downloads', brochure: '#', href: `${url('downloads')}?product=xg-amplifiers` },
    },
  ],
};
