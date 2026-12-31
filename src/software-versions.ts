// The software and firmware table on Downloads.
export interface Software { name: string; text: string; version: string; released: string; notes?: string; href?: string }

export const softwareNote = 'Fall 2026 Software & Firmware Updates announced Oct 15, 2026.';
export const software: Software[] = [
  { name: 'ArrayIntelligence', text: 'Design, display and diagnose.', version: '1.3', released: 'Sep 22, 2025' },
  { name: 'FletcherMachine', text: 'Immersive processing software.', version: 'V2', released: 'Jul 4, 2024' },
  { name: 'Lake Library', text: 'Adamson Lake Library.', version: '6.1', released: 'Jan 31, 2025' },
  { name: 'Load Library', text: 'Presets for IPD & IPX amplifiers.', version: '5.4', released: 'Apr 25, 2023' },
  { name: 'Blueprint AV™', text: 'Free design and simulation software. PC and Mac.', version: '', released: '' },
];
