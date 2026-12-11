// Motion runtime for the prototype. It mirrors what the Elementor site will load:
//   GSAP + ScrollTrigger (from the CDN there), Lenis smooth scroll, then each
//   section's motion.js run once on its own root element.
//
// `?nosmooth` in the URL turns Lenis off; `?reduced` forces the reduced-motion path,
// so the team can review both without changing system settings.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export type MotionContext = {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  lenis: Lenis | null;
  reduced: boolean;
};
type Init = (root: HTMLElement, ctx: MotionContext) => void | (() => void);

const modules = import.meta.glob<{ default: Init }>('../sections/*/motion.js', { eager: true });
const inits: Record<string, Init> = {};
for (const [path, mod] of Object.entries(modules)) {
  const id = path.split('/').at(-2)!;
  inits[id] = mod.default;
}

const params = new URLSearchParams(location.search);
const reduced = params.has('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;

gsap.registerPlugin(ScrollTrigger);
// House easing, matching --ad-ease-out in tokens.css
gsap.defaults({ ease: 'power3.out', duration: 0.6 });

let lenis: Lenis | null = null;
if (!reduced && !params.has('nosmooth')) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.documentElement.classList.toggle('ad-reduced', reduced);

const ctx: MotionContext = { gsap, ScrollTrigger, lenis, reduced };
document.querySelectorAll<HTMLElement>('[data-section]').forEach((root) => {
  const init = inits[root.dataset.section!];
  if (init) init(root, ctx);
});

// Fonts and images change layout: recalculate trigger positions once they are in.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());

// Handy in the console while reviewing
Object.assign(window, { gsap, ScrollTrigger, lenis });
