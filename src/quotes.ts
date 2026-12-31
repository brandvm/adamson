// The full-screen quotes: what each page shows.
export interface Quote { text: string; name: string; role: string }

const boothroyd: Quote = { text: 'The best delivery of high-\u2060mid I hear today.', name: 'Paul (PAB) Boothroyd', role: 'FOH — Paul McCartney, AC/DC' };
const kawakami: Quote = { text: 'The E15 speaker brings out an abundance of information across the whole frequency range.', name: 'Ryuichi Kawakami', role: 'System engineer, Nippon Budokan, Tokyo' };
// Figma's slider says "/ 03" but only has the first quote: these two are from the homepage design (Trusted by top engineers)
const hamilton: Quote = { text: 'The clarity is impeccable. I rank it number one.', name: 'Kyle Hamilton', role: 'FOH — Pharrell Williams, Rihanna' };
const rabold: Quote = { text: 'The low end capabilities from the flown rig and flown subs were about as big as I’ve heard.', name: 'Chris Rabold', role: 'FOH — Lady Gaga' };

/** By page id (src/site.ts). One photo per page, from media/quotes/; with one quote there are no arrows. */
export const quoteSliders: Record<string, { photo?: string; quotes: Quote[] }> = {
  touring: { photo: 'rigging', quotes: [boothroyd, hamilton, rabold] },
  'installed-sound': { photo: 'rigging', quotes: [boothroyd, hamilton, rabold] },
  series: { quotes: [kawakami] }, // no photo and no other E Series quote in Figma yet
};
