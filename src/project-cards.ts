// The projects on the Projects page, newest first as in Figma. Photos are in media/project-cards/.
import { url } from './site';

export interface Project { photo: string; tag: string; date: string; title: string; system?: string; href: string }

export const projectTags = ['Touring', 'Performing Arts', 'Stadiums & Arenas', 'Houses of Worship'];
/** How many show before Load more. */
export const firstProjects = 9;

// Rock Werchter 2025 is the template for all case studies, so every project leads to it for now
export const projects: Project[] = ([
  { photo: 'd-block', tag: 'Touring', date: 'Mar 25, 2026', title: 'D-\u2060Block Europe · PTSD2 Arena Tour', system: 'VGt · VGs · CS7p · CS10p' },
  { photo: 'druski', tag: 'Touring', date: 'Dec 16, 2025', title: 'Druski · The Coulda Fest Tour', system: 'E15 · E12 · E219 · CS7' },
  { photo: 'warsaw', tag: 'Performing Arts', date: 'Dec 8, 2025', title: 'Warsaw Theatre, Brooklyn', system: 'CS10n · CS119 · IS219 · IS7p · MG10' },
  { photo: 'vision-and-colour', tag: 'Touring', date: 'Nov 9, 2025', title: 'Vision and Colour Music Festival', system: 'VGt · VGs · E15 · E12 · E219 · S10' },
  { photo: 'drake', tag: 'Touring', date: 'Nov 5, 2025', title: 'Drake · Some Special Shows 4 U', system: 'E-Series' },
  { photo: 'vybz-kartel', tag: 'Touring', date: 'Nov 4, 2025', title: 'Vybz Kartel · Toronto', system: 'VGt · E119 · CS10 · S10n' },
  { photo: 'tamer-hosny', tag: 'Touring', date: 'Oct 14, 2025', title: 'Tamer Hosny · Beyon Al Dana Amphitheater', system: 'E15 · E119 · T21 · SpekTrix' },
  { photo: 'rock-werchter', tag: 'Touring', date: 'Jul 9, 2025', title: 'Rock Werchter 2025', system: 'VGt · E15 · E219 · CS10' },
  { photo: 'xu-wei', tag: 'Touring', date: 'Nov 2, 2023', title: 'Xu Wei · Endless Light Tour', system: 'E15 · E12 · S10 · E219' },
  { photo: 'winding-roads', tag: 'Touring', date: 'Sep 20, 2023', title: 'Winding Roads Festival', system: 'CS10 · CS119 · CS7p' },
  { photo: 'republika', tag: 'Performing Arts', date: '2023', title: 'Republika tribute, ICE Kraków' },
] as Omit<Project, 'href'>[]).map((p) => ({ ...p, href: url('case-study') }));
