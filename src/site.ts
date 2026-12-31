// Every page of the site: its address, place in the tree and Figma frame.
// The pages themselves, the menus' links and /sitemap are all generated from this list.
export interface SitePage {
  id: string;        // also the thumbnail name in public/sitemap/ and `data-page` on the page wrapper
  path: string;      // '' = home; no leading or trailing slash
  name: string;
  figma: string;     // desktop frame on "Clean Up Pages"
  parent?: string;   // id of the page above it
  note?: string;     // shown on /sitemap
}

export const pages: SitePage[] = [
  { id: 'home', path: '', name: 'Home', figma: '463:596' },

  { id: 'products', path: 'products', name: 'Products', figma: '796:8164' },
  { id: 'loudspeakers', path: 'products/loudspeakers', name: 'Loudspeakers', figma: '1725:23954', parent: 'products' },
  { id: 'series', path: 'products/loudspeakers/e-series', name: 'E Series', figma: '977:9343', parent: 'loudspeakers', note: 'Template for all 6 series' },
  { id: 'loudspeaker-product', path: 'products/loudspeakers/vgt', name: 'VGt', figma: '941:8690', parent: 'loudspeakers', note: 'Template for all loudspeakers' },
  { id: 'electronics', path: 'products/electronics', name: 'Electronics', figma: '867:6196', parent: 'products' },
  { id: 'electronics-product', path: 'products/electronics/xg8', name: 'XG8', figma: '1069:10032', parent: 'electronics', note: 'Template for all electronics' },
  { id: 'software', path: 'products/software', name: 'Software', figma: '869:6506', parent: 'products' },
  { id: 'arrayintelligence', path: 'products/software/arrayintelligence', name: 'ArrayIntelligence', figma: '898:7136', parent: 'software' },
  { id: 'fletchermachine', path: 'products/fletchermachine', name: 'FletcherMachine', figma: '927:8072', parent: 'products' },

  { id: 'technology', path: 'technology', name: 'Technology', figma: '1108:11351' },

  { id: 'applications', path: 'applications', name: 'Applications', figma: '1179:12771' },
  { id: 'touring', path: 'applications/touring-and-festivals', name: 'Touring and Festivals', figma: '1115:11588', parent: 'applications' },
  { id: 'installed-sound', path: 'applications/installed-sound', name: 'Installed Sound', figma: '1180:12935', parent: 'applications' },
  { id: 'performing-arts', path: 'applications/installed-sound/performing-arts', name: 'Performing Arts', figma: '1182:13256', parent: 'installed-sound' },
  { id: 'stadiums-arenas', path: 'applications/installed-sound/stadiums-and-arenas', name: 'Stadiums & Arenas', figma: '1183:13540', parent: 'installed-sound' },
  { id: 'houses-of-worship', path: 'applications/installed-sound/houses-of-worship', name: 'Houses of Worship', figma: '1184:13810', parent: 'installed-sound' },
  { id: 'projects', path: 'applications/projects', name: 'Projects', figma: '1156:12141', parent: 'applications' },
  { id: 'case-study', path: 'applications/projects/rock-werchter-2025', name: 'Rock Werchter 2025', figma: '1158:12194', parent: 'projects', note: 'Template for all case studies' },

  { id: 'support', path: 'support', name: 'Support', figma: '1186:14080' },
  { id: 'training', path: 'support/training', name: 'Training & Education', figma: '1187:14226', parent: 'support' },
  { id: 'videos', path: 'support/training/videos', name: 'Videos', figma: '1313:17557', parent: 'training' },
  { id: 'downloads', path: 'support/downloads', name: 'Downloads', figma: '1314:17511', parent: 'support' },

  { id: 'company', path: 'company', name: 'Company', figma: '1207:15303' },
  { id: 'history', path: 'company/history-and-patents', name: 'History & Patents', figma: '1164:12400', parent: 'company' },
  { id: 'manufacturing', path: 'company/manufacturing', name: 'Manufacturing & Innovation', figma: '1191:14957', parent: 'company' },
  { id: 'careers', path: 'company/careers', name: 'Careers', figma: '1190:14793', parent: 'company' },
  { id: 'contact', path: 'company/contact', name: 'Contact', figma: '1192:15078', parent: 'company' },

  { id: '404', path: '404.html', name: '404', figma: '1224:15761', note: 'Shown when a page is not found' },
];

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Address of a page by id. Throws at build time on a wrong id, so links can't silently break. */
export function url(id: string) {
  const page = pages.find((p) => p.id === id);
  if (!page) throw new Error(`No page "${id}" in src/site.ts`);
  return base + page.path;
}
export const childrenOf = (id: string) => pages.filter((p) => p.parent === id);
