// The news section: the articles designed so far, and which three each page shows.
// In WordPress this is a Posts / Loop Grid of the latest three, filtered by category.
export interface Article { photo: string; date: string; iso: string; title: string }
export interface NewsRow { title: string; eyebrow?: string; articles: [Article, Article, Article] }

/** Placeholder from Figma, the same on every card. */
export const excerpt = 'Short excerpt from the article, up to two lines. [TBC]';

const software: Article = { photo: 'software-firmware', date: 'Oct 15, 2026', iso: '2026-10-15', title: 'Fall 2026 Software & Firmware Updates' };
const warsaw: Article = { photo: 'warsaw-theatre', date: 'Dec 8, 2025', iso: '2025-12-08', title: 'Adamson Powers Historic Warsaw Theatre in Brooklyn' };
const dBlock: Article = { photo: 'd-block-europe', date: 'Mar 25, 2026', iso: '2026-03-25', title: 'D-Block Europe’s PTSD2 Arena Tour' };
const ai141: Article = { photo: 'arrayintelligence-1-4-1', date: 'Oct 30, 2026', iso: '2026-10-30', title: 'ArrayIntelligence V1.4.1' };
const ai13: Article = { photo: 'arrayintelligence-1-3', date: 'Sep 22, 2025', iso: '2025-09-22', title: 'ArrayIntelligence V1.3' };
const republika: Article = { photo: 'fletchermachine', date: '2023', iso: '2023', title: 'Republika tribute, ICE Kraków' };
const ise: Article = { photo: 'fletchermachine', date: '2023', iso: '2023', title: 'Spatial audio demo at ISE 2023' };
const v2: Article = { photo: 'fletchermachine', date: '2024', iso: '2024', title: 'FletcherMachine V2 release' };

const makingWaves: NewsRow = { eyebrow: 'News', title: 'Making Waves', articles: [software, warsaw, dBlock] };
const softwareNews: NewsRow = { title: 'Software news', articles: [software, ai141, ai13] };

/** By page id (src/site.ts). */
export const newsRows: Record<string, NewsRow> = {
  home: makingWaves,
  company: makingWaves,
  software: softwareNews,
  arrayintelligence: softwareNews,
  fletchermachine: { eyebrow: 'News', title: 'Immersive in action', articles: [republika, ise, v2] },
};
