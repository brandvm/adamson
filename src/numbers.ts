// The numbers on a photo: what each page shows. XX is a number still missing in Figma.
export type Stat = [number: string, label: string, note: string];
export interface Numbers { title: string; text?: string; focus?: string; stats: [Stat, Stat, Stat, Stat] }

const range: Stat = ['12', 'IS-Series models', 'Line source, point source and subwoofers.'];
const amplifiers: Stat = ['XX', 'XG Integration Amplifiers', 'XG1 · XG2 · XG4 · XG8.'];
const weather: Stat = ['IP55', 'Weatherized options', 'Weatherized IS-Series models, IP55 rated.'];

/** By page id (src/site.ts), which is also the photo's name. "focus" is the part of the photo that stays in view. */
export const numbers: Record<string, Numbers> = {
  touring: {
    title: 'Touring Highlights',
    stats: [
      ['74', 'VGt', 'D-Block Europe main PA, PTSD2 Arena Tour.'],
      ['151 dB', 'Max peak SPL', 'Vergence Group line source.'],
      ['15', 'Shows', 'D-Block Europe, PTSD2 Arena Tour.'],
      ['600+', 'Loudspeakers', 'Rock Werchter 2025, across four stages.'],
    ],
  },
  'installed-sound': {
    title: 'Installed Sound Highlights', focus: '50% 100%',
    stats: [range, amplifiers, weather, ['1,000', 'Capacity venue · Warsaw Theatre', 'Brooklyn, NY. Six CS10n in a stereo array.']],
  },
  'performing-arts': {
    title: 'Why Adamson for Performing Arts', text: 'Exceptional impact while preserving the clarity.', focus: '50% 98%',
    stats: [
      ['XX dB', 'Max peak SPL', 'CS10n main array, Warsaw Theatre.'],
      ['XX dB', 'Low end', 'CS119 subwoofer.'],
      ['5', 'Models in one room', 'CS10n, CS119, IS219, IS7p, MG10.'],
      ['XX dB', 'Max peak SPL', 'IS219 under the stage, Warsaw Theatre.'],
    ],
  },
  'stadiums-arenas': {
    title: 'Why Adamson for Stadiums & Arenas', text: 'Tour-grade line source with onboard DSP and Milan AVB networking.',
    stats: [
      ['74', 'VGt', 'D-Block Europe main PA.'],
      ['44', 'VGs', 'Subwoofers in the same main PA.'],
      ['139 dB', 'Max peak SPL', 'Subwoofer, 29 Hz – 100 Hz.'],
      ['50 Hz', 'Low end', 'VGt line source, 50 Hz – 20 kHz · Vybz Kartel, Toronto.'],
    ],
  },
  'houses-of-worship': {
    title: 'Why Adamson for Houses of Worship', text: 'Tour-grade line source with onboard DSP and Milan AVB networking.', focus: '50% 92%',
    stats: [['XX', range[1], range[2]], amplifiers, weather, ['XX', 'GBI Aruna, Bandung', 'IS7 arrays with IS118 and E218 subwoofers.']],
  },
};
