// The homepage, top to bottom. Each entry is one Elementor section in the final build.
//
// A built section is a folder `src/sections/<id>/` holding:
//   Section.astro  markup (and `import './section.css'`)
//   section.css    styles, every class prefixed `ad-<name>`
//   motion.js      optional: `export default function init(root, { gsap, ScrollTrigger, lenis, reduced })`
//   NOTES.md       the motion spec for the developer (triggers, timing, easing, mobile, reduced motion)
//
// An entry without `component` renders as a placeholder until it is built.

import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import Header from './00-header/Section.astro';
import Hero from './01-hero/Section.astro';
import Categories from './02-categories/Section.astro';
import Technology from './03-technology/Section.astro';
import ProductsInAction from './04-products-in-action/Section.astro';
import Applications from './05-applications/Section.astro';
import WhyAdamson from './06-why-adamson/Section.astro';
import Timeline from './07-timeline/Section.astro';
import Trusted from './08-trusted/Section.astro';
import Videos from './09-videos/Section.astro';
import News from './10-news/Section.astro';
import GlobalSupport from './11-global-support/Section.astro';
import Connect from './12-connect/Section.astro';
import Footer from './13-footer/Section.astro';

export const FIGMA_FILE = 'https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson';
export const figmaLink = (node: string) => `${FIGMA_FILE}?node-id=${node.replace(':', '-')}`;

export interface SectionEntry {
  id: string;            // folder name, also the `data-section` attribute
  name: string;
  figma: string;         // Figma node id
  status: 'placeholder' | 'in-progress' | 'review' | 'approved';
  component?: AstroComponentFactory;
  height?: string;       // placeholder height, from the Figma frame (px at 1680 → em)
}

export const sections: SectionEntry[] = [
  { id: '00-header', name: 'Header', figma: '486:219', status: 'in-progress', component: Header },
  { id: '01-hero', name: 'Hero · VGx preloader + scroll video', figma: '783:7248', status: 'in-progress', component: Hero },
  { id: '02-categories', name: 'Product categories · drum scroll', figma: '712:7946', status: 'in-progress', component: Categories },
  { id: '03-technology', name: 'Technology · hover to open', figma: '463:894', status: 'in-progress', component: Technology },
  { id: '04-products-in-action', name: 'Products in action · horizontal scroll', figma: '463:767', status: 'in-progress', component: ProductsInAction },
  { id: '05-applications', name: 'Applications', figma: '463:871', status: 'in-progress', component: Applications },
  { id: '06-why-adamson', name: 'Why Adamson', figma: '463:922', status: 'in-progress', component: WhyAdamson },
  { id: '07-timeline', name: 'Timeline', figma: '463:969', status: 'in-progress', component: Timeline },
  { id: '08-trusted', name: 'Trusted by top engineers', figma: '463:1002', status: 'in-progress', component: Trusted },
  { id: '09-videos', name: 'Featured videos', figma: '1907:28266', status: 'in-progress', component: Videos },
  { id: '10-news', name: 'News', figma: '1907:28310', status: 'in-progress', component: News },
  { id: '11-global-support', name: 'Global support', figma: '1907:28316', status: 'in-progress', component: GlobalSupport },
  { id: '12-connect', name: "Let's connect", figma: '505:770', status: 'in-progress', component: Connect },
  { id: '13-footer', name: 'Footer', figma: '486:399', status: 'in-progress', component: Footer },
];
