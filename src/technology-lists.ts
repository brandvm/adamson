// The technology list: which technologies each page shows, in order. The texts are shared.
// \u2060 after a hyphen keeps the word on one line.
export interface Technology { group: string; name: string; text: string }

const m140: Technology = { group: 'Transducers', name: 'M140 MF compression driver', text: 'A Kevlar diaphragm on a neodymium magnet, covering the range where voices live.' };
const cone: Technology = { group: 'Transducers', name: 'Advanced Cone Architecture', text: 'Raises the frequency of radial cone modes and extends the linear pass band of low-\u2060mid drivers.' };
const classD: Technology = { group: 'Amplification', name: 'Class-D inside the box', text: 'CS-Series and Vergence Group loudspeakers carry their own amplification and DSP.' };
const xg: Technology = { group: 'Amplification', name: 'XG Integration Amplifiers', text: '1RU and 2RU · 4 or 8 channels · native Milan AVB.' };
const dsp: Technology = { group: 'DSP and network', name: 'Onboard DSP and Milan AVB', text: 'A networked DSP endpoint in every powered box. Power, analog audio and a redundant network daisy-\u2060chain from box to box.' };

/** By page id (src/site.ts). */
export const technologyLists: Record<string, { title: string; text: string; items: Technology[] }> = {
  touring: { title: 'Touring technology', text: 'Tour-grade line arrays engineered, built and supported from Port Perry, Canada.', items: [m140, cone, classD, dsp] },
  'installed-sound': { title: 'Installed Sound technology', text: 'Integration-ready systems engineered, built and supported from Port Perry, Canada.', items: [classD, dsp, xg, cone] },
  'performing-arts': { title: 'Performing Arts technology', text: 'Systems engineered, built and supported from Port Perry, Canada.', items: [classD, dsp, xg] },
  'stadiums-arenas': { title: 'Stadiums & Arenas technology', text: 'Large-format systems engineered, built and supported from Port Perry, Canada.', items: [m140, cone, dsp] },
  'houses-of-worship': { title: 'Houses of Worship technology', text: 'Integration-ready systems engineered, built and supported from Port Perry, Canada.', items: [xg, cone] },
};
