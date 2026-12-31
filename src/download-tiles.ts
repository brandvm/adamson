// Downloads and Learn online: a list of files, or three picture tiles that lead to other pages.
import { url } from './site';

export interface FileRow { type: string; name: string; text: string; product: string; size: string; href: string }
export interface Tile { name: string; text: string; picture: string; href: string } // media/download-tiles/<picture>.webp
interface Content { id: string; title: string; all?: string; files?: FileRow[]; tiles?: Tile[] } // all: address of "View all downloads"

const fletcher = 'FletcherMachine';
/** By page id (src/site.ts). */
export const downloadTiles: Record<string, Content> = {
  series: {
    id: 'downloads', title: 'Downloads', all: `${url('downloads')}?product=e-series`,
    files: [
      { type: 'PDF', name: 'Full Line Brochure', text: 'An overview of Adamson’s complete product line.', product: 'All products', size: '6.20 MB', href: '#' },
      { type: 'PDF', name: 'E-\u2060Series Full Line Brochure', text: 'Models, specs and system overview.', product: 'E-\u2060Series', size: '3.65 MB', href: '#' },
      { type: 'PDF', name: 'E-\u2060Series Configurations Brochure', text: 'Factory recommended configurations.', product: 'E-\u2060Series', size: '7.31 MB', href: '#' },
      { type: 'PDF', name: 'E-\u2060Rack Brochure', text: 'E-\u2060Series amplifier rack.', product: 'E-\u2060Series', size: '1.99 MB', href: '#' },
    ],
  },
  fletchermachine: {
    id: 'downloads', title: 'Downloads',
    files: [
      { type: 'PDF', name: 'FletcherMachine Brochure 2024', text: 'Immersive processing.', product: fletcher, size: '123.93 MB', href: '#' },
      { type: 'APP', name: 'FletcherMachine Remote', text: 'Control software for the engine. Mac and Windows\u00a0· V2.4.', product: fletcher, size: '[TBC]', href: '#' },
      { type: 'APP', name: 'FletcherMachine Virtual', text: 'Free stand-\u2060alone app to design immersive mixes on headphones. Mac and Windows.', product: fletcher, size: '[TBC]', href: '#' },
      { type: 'VST / AU', name: 'FletcherMachine Plug-\u2060In', text: 'Plug-\u2060in for your DAW.', product: fletcher, size: '[TBC]', href: '#' },
      { type: 'FW', name: 'FletcherMachine Engine Firmware', text: 'Firmware for Traveler and Stage engines.', product: fletcher, size: '[TBC]', href: '#' },
    ],
  },
  training: {
    id: 'learn-online', title: 'Learn online',
    tiles: [
      { name: 'Education Series', text: 'ArrayIntelligence training videos and webinars.', picture: 'education-series', href: `${url('videos')}#education` },
      { name: 'Blueprint AV™ Tutorial', text: 'Step-\u2060by-\u2060step tutorial series.', picture: 'blueprint-av', href: `${url('videos')}#blueprint` },
      { name: 'Downloads', text: 'User manuals and guides.', picture: 'downloads', href: url('downloads') },
    ],
  },
};
